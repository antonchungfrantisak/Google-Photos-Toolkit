import { afterEach, beforeEach, describe, expect, it, vi } from 'vitest';
import fs from 'fs';

vi.mock('../src/windowGlobalData', () => ({ windowGlobalData: {} }));

import Core from '../src/gptk-core';
import ApiUtils from '../src/api/api-utils';
import parser from '../src/api/parser';
import * as filters from '../src/filters';
import { parseDateFromFilename } from '../src/utils/parseDateFromFilename';
import { mapWithConcurrency } from '../src/utils/helpers';
import type { Action, ApiSettings, Filter, LibraryGenericPage, LibraryTimelinePage, MediaItem } from '../src/types';

const settings: ApiSettings = {
  maxConcurrentSingleApiReq: 1,
  maxConcurrentBatchApiReq: 2,
  operationSize: 10,
  lockedFolderOpSize: 10,
  infoSize: 10,
};

function makeItem(key: string, extra: Partial<MediaItem> = {}): MediaItem {
  return { mediaKey: key, dedupKey: key, timestamp: 1000, creationTimestamp: 1000, ...extra };
}

function runningCore(): Core {
  const core = new Core();
  core.isProcessRunning = true;
  core.apiUtils = new ApiUtils(core, settings);
  return core;
}

function readFixture(rpcid: string): unknown {
  return JSON.parse(fs.readFileSync(new URL(`./fixtures/parser/${rpcid}.json`, import.meta.url), 'utf8'));
}

afterEach(() => {
  vi.restoreAllMocks();
  vi.unstubAllGlobals();
});

describe('location', () => {
  const libraryItems = [
    makeItem('with', { mediaKey: 'library-with', geoLocation: { coordinates: [407127752, -740059728] } }),
    makeItem('without', { mediaKey: 'library-without', geoLocation: {} }),
  ];
  libraryItems[0].dedupKey = 'with';
  libraryItems[1].dedupKey = 'without';

  it('is unknown in recorded search responses and known in timeline responses', () => {
    const searchPage = parser(readFixture('EzkLib'), 'EzkLib') as LibraryGenericPage;
    const timelinePage = parser(readFixture('lcxiM'), 'lcxiM') as LibraryTimelinePage;
    expect(searchPage.items!.every((item) => item.geoLocation === undefined)).toBe(true);
    expect(timelinePage.items!.every((item) => item.geoLocation !== undefined)).toBe(true);
    expect(filters.filterByLocation(searchPage.items!, { hasLocation: 'false' })).toEqual([]);
    expect(filters.filterByLocation(timelinePage.items!, { hasLocation: 'false' })).toHaveLength(499);
  });

  it.each([
    ['true', ['with']],
    ['false', ['without']],
  ] as const)('is looked up in the library for other sources (hasLocation %s)', async (hasLocation, expectedKeys) => {
    const core = runningCore();
    vi.spyOn(core, 'getLibraryItemsByTakenDate').mockResolvedValue(libraryItems);
    const albumItems = ['with', 'without', 'not-in-library'].map((key) => makeItem(key));

    const result = await core.applyFilters(albumItems, { hasLocation }, 'albums');

    expect(result.map((item) => item.mediaKey)).toEqual(expectedKeys);
  });

  it('is not looked up when the source already has it', async () => {
    const core = runningCore();
    const readLibrary = vi.spyOn(core, 'getLibraryItemsByTakenDate');
    await core.applyFilters(libraryItems, { hasLocation: 'true' }, 'library');
    expect(readLibrary).not.toHaveBeenCalled();
  });

  it('is exported as decimal degrees, and left blank when unknown', async () => {
    const core = runningCore();
    vi.spyOn(core, 'getLibraryItemsByTakenDate').mockResolvedValue(libraryItems);
    vi.spyOn(core.apiUtils, 'getBatchMediaInfoChunked').mockResolvedValue([]);
    const download = vi.spyOn(core.apiUtils as never, 'downloadTextFile' as never).mockReturnValue(undefined as never);

    await core.executeAction({ elementId: 'exportMetadata' } as Action, {
      mediaItems: ['with', 'without', 'not-in-library'].map((key) => makeItem(key)),
      source: 'albums',
      preserveOrder: false,
    });

    const csv = (download.mock.calls[0] as unknown as string[])[1];
    expect(csv.startsWith('\uFEFFmediaKey,')).toBe(true);
    const [headers, ...rows] = csv.slice(1).trim().split('\n').map((line) => line.split(','));
    const column = (name: string): string[] => rows.map((row) => row[headers.indexOf(name)]);
    expect(column('hasLocation')).toEqual(['true', 'false', '']);
    expect(column('latitude')).toEqual(['40.7127752', '', '']);
    expect(column('longitude')).toEqual(['-74.0059728', '', '']);
  });
});

describe('date interval', () => {
  const page = (key: string, timestamp: number, nextPageId?: string): LibraryTimelinePage => ({
    items: [makeItem(key, { timestamp })],
    lastItemTimestamp: timestamp,
    nextPageId,
  });

  it.each(['include', 'exclude'] as const)('refuses a reversed interval (%s)', (intervalType) => {
    const filter: Filter = { intervalType, lowerBoundaryDate: '2024-01-01T00:00', higherBoundaryDate: '2023-01-01T00:00' };
    expect(() => new Core().preChecks(filter)).toThrow('Invalid Date Interval');
  });

  it('accepts an interval with one or no date', () => {
    expect(() => new Core().preChecks({ lowerBoundaryDate: '2024-01-01T00:00' })).not.toThrow();
    expect(() => new Core().preChecks({ higherBoundaryDate: '2024-01-01T00:00' })).not.toThrow();
    expect(() => new Core().preChecks({})).not.toThrow();
  });

  it('stops at the "To" date when excluding without a "From" date', async () => {
    const core = runningCore();
    const readPage = vi
      .spyOn(core.api, 'getItemsByTakenDate')
      .mockResolvedValueOnce(page('newer', 9000, 'p2'))
      .mockResolvedValueOnce(page('older', 3000, 'p3'))
      .mockRejectedValue(new Error('read past the interval'));

    const items = await core.getLibraryItemsByTakenDate({ intervalType: 'exclude', higherBoundaryDate: new Date(5000).toISOString() });

    expect(items.map((item) => item.mediaKey)).toEqual(['newer']);
    expect(readPage).toHaveBeenCalledTimes(2);
  });

  it('jumps over the excluded interval when both dates are set', async () => {
    const core = runningCore();
    const readPage = vi
      .spyOn(core.api, 'getItemsByTakenDate')
      .mockResolvedValueOnce(page('newer', 9000, 'p2'))
      .mockResolvedValueOnce(page('excluded', 4000, 'p3'))
      .mockResolvedValueOnce(page('older', 1000));

    const items = await core.getLibraryItemsByTakenDate({
      intervalType: 'exclude',
      lowerBoundaryDate: new Date(2000).toISOString(),
      higherBoundaryDate: new Date(5000).toISOString(),
    });

    expect(items.map((item) => item.mediaKey)).toEqual(['newer', 'older']);
    expect(readPage.mock.calls[2][0]).toBe(2000);
  });
});

describe('similarity', () => {
  it('does not compare a photo with itself when it is in two albums', async () => {
    const core = runningCore();
    const filterSimilar = vi.spyOn(filters, 'filterSimilar').mockResolvedValue([]);
    const itemInTwoAlbums = [makeItem('a', { sourceAlbumMediaKey: 'A' }), makeItem('a', { sourceAlbumMediaKey: 'B' }), makeItem('b')];

    await core.applyFilters(itemInTwoAlbums, { similarityThreshold: '0.9' }, 'albums');

    expect(filterSimilar.mock.calls[0][1].map((item) => item.dedupKey)).toEqual(['a', 'b']);
  });
});

describe('findings of the second review', () => {
  it('keeps every album of a similar photo', async () => {
    const core = runningCore();
    vi.spyOn(filters, 'filterSimilar').mockImplementation((_core, items) => Promise.resolve(items));
    const items = [makeItem('a', { sourceAlbumMediaKey: 'A' }), makeItem('a', { sourceAlbumMediaKey: 'B' }), makeItem('b', { sourceAlbumMediaKey: 'A' })];
    await expect(core.applyFilters(items, { similarityThreshold: '0.9' }, 'albums')).resolves.toEqual(items);
  });

  it('stops when Google returns no data for an excluded album, but accepts an empty album', async () => {
    const core = runningCore();
    const getAlbumPage = vi.spyOn(core.apiUtils.api, 'getAlbumPage');
    getAlbumPage.mockResolvedValue(null as never);
    await expect(core.excludeAlbumItems([makeItem('a')], { albumsExclude: ['A', 'B'] })).rejects.toThrow('no data for an album');
    getAlbumPage.mockResolvedValue({ mediaKey: 'A', items: [] });
    await expect(core.excludeAlbumItems([makeItem('a')], { albumsExclude: 'A' })).resolves.toHaveLength(1);
  });

  it('stops when an excluded album reports items but lists none, or lists an item without its key', async () => {
    const core = runningCore();
    const getAlbumPage = vi.spyOn(core.apiUtils.api, 'getAlbumPage');
    getAlbumPage.mockResolvedValue({ mediaKey: 'A', itemCount: 1, items: [] });
    await expect(core.excludeAlbumItems([makeItem('a')], { albumsExclude: 'A' })).rejects.toThrow('no data for an album');
    getAlbumPage.mockResolvedValue({ mediaKey: 'A', items: [makeItem('a', { dedupKey: null as never })] });
    await expect(core.excludeAlbumItems([makeItem('a')], { albumsExclude: 'A' })).rejects.toThrow('without its key');
  });

  it('never treats photos without a key as the same photo', async () => {
    const core = runningCore();
    const noKey = { dedupKey: null as never };
    vi.spyOn(filters, 'filterSimilar').mockImplementation((_core, items) => Promise.resolve([items[0], items[2]]));
    const items = [makeItem('a', noKey), makeItem('b', noKey), makeItem('c')];
    const similar = await core.applyFilters(items, { similarityThreshold: '0.9' }, 'albums');
    expect(similar.map((item) => item.mediaKey)).toEqual(['a', 'c']);

    vi.spyOn(core, 'getLibraryItemsByTakenDate').mockResolvedValue([makeItem('x', { ...noKey, geoLocation: {} })]);
    await expect(core.applyFilters([makeItem('a', noKey)], { hasLocation: 'false' }, 'albums')).resolves.toEqual([]);
  });

  it('compares the copy that has a thumbnail', async () => {
    const core = runningCore();
    const filterSimilar = vi.spyOn(filters, 'filterSimilar').mockResolvedValue([]);
    await core.applyFilters([makeItem('a'), makeItem('a', { thumb: 't' })], { similarityThreshold: '0.9' }, 'albums');
    expect(filterSimilar.mock.calls[0][1]).toMatchObject([{ thumb: 't' }]);
  });

  it('puts an item with half a coordinate pair in no box', () => {
    const item = makeItem('a', { geoLocation: { coordinates: [null as never, 515000000] } });
    expect(filters.filterByLocation([item], { boundSouth: '-1', boundNorth: '1', boundWest: '51', boundEast: '52' })).toEqual([]);
  });

  it('scales both coordinates of a pair alike', () => {
    expect(filters.toDecimalDegrees([50, 515000000])).toEqual([0.000005, 51.5]);
    expect(filters.toDecimalDegrees([50, 8])).toEqual([50, 8]);
  });

  it('looks up locations when an item has no date', async () => {
    const core = runningCore();
    const known = makeItem('a', { geoLocation: {} });
    vi.spyOn(core, 'getLibraryItemsByTakenDate').mockResolvedValue([known]);
    const items = await core.addLocationsFromLibrary([makeItem('a'), makeItem('b', { timestamp: undefined as never })]);
    expect(items.map((item) => item.geoLocation)).toEqual([{}, undefined]);
  });

  it('accepts equal dates', () => {
    expect(() => new Core().preChecks({ lowerBoundaryDate: '2024-01-01T00:00', higherBoundaryDate: '2024-01-01T00:00' })).not.toThrow();
  });

  it('reads a second page of photos taken exactly at "From"', async () => {
    const core = runningCore();
    vi.spyOn(core.api, 'getItemsByTakenDate')
      .mockResolvedValueOnce({ items: [makeItem('a')], lastItemTimestamp: 1000, nextPageId: 'p2' })
      .mockResolvedValueOnce({ items: [makeItem('b')], lastItemTimestamp: 1000 });
    const items = await core.getLibraryItemsByTakenDate({ intervalType: 'include', lowerBoundaryDate: new Date(1000).toISOString() });
    expect(items.map((item) => item.mediaKey)).toEqual(['a', 'b']);
  });

  it('stops when the same page without a token repeats', async () => {
    const core = runningCore();
    const readPage = vi.spyOn(core.api, 'getItemsByTakenDate').mockImplementation(() => {
      if (readPage.mock.calls.length > 5) throw new Error('endless loop');
      return Promise.resolve({ items: [makeItem('a', { timestamp: 5000 })], lastItemTimestamp: 5000 });
    });
    const items = await core.getLibraryItemsByTakenDate({ intervalType: 'include', lowerBoundaryDate: new Date(1000).toISOString() });
    expect(items).toHaveLength(1);
  });

  it('rethrows the failure that came first', async () => {
    const fail = async (delay: number): Promise<never> => {
      await new Promise((resolve) => setTimeout(resolve, delay));
      throw new Error(`after ${delay}`);
    };
    await expect(mapWithConcurrency([30, 1], 2, fail)).rejects.toThrow('after 1');
  });
});

describe('mapWithConcurrency', () => {
  it('keeps the order and the limit', async () => {
    let running = 0;
    let mostRunning = 0;
    const doubled = await mapWithConcurrency([5, 1, 4, 2, 3], 2, async (value) => {
      mostRunning = Math.max(mostRunning, ++running);
      await new Promise((resolve) => setTimeout(resolve, value));
      running--;
      return value * 2;
    });
    expect(doubled).toEqual([10, 2, 8, 4, 6]);
    expect(mostRunning).toBe(2);
  });

  it('starts nothing new after a failure and rethrows it', async () => {
    const mapItem = vi.fn((value: number) => (value === 1 ? Promise.reject(new Error('failed')) : Promise.resolve(value)));
    await expect(mapWithConcurrency([1, 2, 3, 4, 5, 6], 1, mapItem)).rejects.toThrow('failed');
    expect(mapItem).toHaveBeenCalledTimes(1);
  });

  it.each([NaN, 0, undefined as unknown as number])('still reads every item with an invalid limit (%s)', async (limit) => {
    await expect(mapWithConcurrency([1, 2, 3], limit, (value) => Promise.resolve(value))).resolves.toEqual([1, 2, 3]);
  });

  it('returns an empty list for no items', async () => {
    await expect(mapWithConcurrency([], 3, () => Promise.resolve(1))).resolves.toEqual([]);
  });
});

describe('dates from filenames', () => {
  it.each([
    ['PXL_20230515_143022123.jpg', [14, 30, 22]],
    ['PXL_20230515_143022123.MP.jpg', [14, 30, 22]],
    ['Screenshot_2023-05-15-00-30-22.png', [0, 30, 22]],
    ['Screenshot_2023-05-15-14-00-22.png', [14, 0, 22]],
    ['WhatsApp Image 2023-05-15 at 2.30.22 PM.jpeg', [14, 30, 22]],
    ['Screenshot 2023-05-15 at 10.30.22\u202fPM.png', [22, 30, 22]],
    ['Screenshot 2023-05-15 at 12.05.09 AM.png', [0, 5, 9]],
    ['Screenshot 2023-05-15 at 12.05.09 PM.png', [12, 5, 9]],
    ['Screenshot 2023-05-15 at 14.30.22.png', [14, 30, 22]],
    ['Screenshot 20230515_2.30.22 PM.png', [14, 30, 22]],
    ['2023-05-15-10 PM.jpg', [22, 0, 0]],
    ['Screenshot 2023-05-15 14.30.22 - printed at 3.14.15 PM.png', [14, 30, 22]],
    ['2023-05-15 00.00 (12).jpg', [0, 0, 0]],
    ['Scan 2023-05-15 14.00 (12) (1).jpg', [14, 0, 0]],
    ['IMG_20230515_143022 - printed 2023-05-15 at 3.14.15 PM.jpg', [14, 30, 22]],
    ['2023-05-15 00.00 - printed at 03.14.15 PM.png', [0, 0, 0]],
    ['2023-05-15 - printed at 03.14.15 PM.png', [0, 0, 0]],
    ['20230515 exported 143022.png', [0, 0, 0]],
    ['Screenshot 2023-05-15 143022.png', [14, 30, 22]],
    ['signal-2023-05-15-143022.jpg', [14, 30, 22]],
    ['signal-2023-05-15-14-30-22-123.jpg', [14, 30, 22]],
    ['IMG_20230515T1430Z.jpg', [14, 30, 0]],
    ['20230515_14-30-22.jpg', [14, 30, 22]],
    ['20230515143022123.jpg', [14, 30, 22]],
    ['2023-05-15T10-30-22 PM.jpg', [22, 30, 22]],
    ['2023-05-15 14.30.22 PM.jpg', [14, 30, 22]],
    ['IMG_20230515_0042.jpg', [0, 0, 0]],
    ['IMG-20230515-WA0012.jpg', [0, 0, 0]],
    ['Bildschirmfoto 2023-05-15 um 14.30.22.png', [14, 30, 22]],
    ['Captura de pantalla 2023-05-15 a las 14.30.22.png', [14, 30, 22]],
    ['Captura de pantalla 2023-05-15 a la(s) 14.30.22.png', [14, 30, 22]],
    ['Captura de pantalla 2023-05-15 a las 2.30.22\u00a0p.\u00a0m..png', [14, 30, 22]],
    ['Captura de pantalla 2023-05-15 a les 14.30.22.png', [14, 30, 22]],
    ['vlc-record 2023-05-15 a las 14h30m22s.mp4', [14, 30, 22]],
    ['Photo 2023 05 15 a las 14 30 22.jpg', [14, 30, 22]],
    ['Photo 2023 05 15 143022.jpg', [14, 30, 22]],
    ['Bild 2023-05-15 um 14\ua78930\ua78922.png', [14, 30, 22]],
    ['2023-05-15 beach 12.jpg', [0, 0, 0]],
    ['photo_2@15-05-2023_14-30-22.jpg', [14, 30, 22]],
    ['Photo May 15 2023, 2 30 22 PM.jpg', [14, 30, 22]],
    ['Photo May 15, 2023, 14 30 22.jpg', [14, 30, 22]],
    ['15 May 2023 14.30.22.jpg', [14, 30, 22]],
    ['15.05.2023 14.30.22.jpg', [14, 30, 22]],
    ['01-02-2023-05-15.jpg', [0, 0, 0]],
    ['2023-05-15 14-30-22-1920x1080.jpg', [14, 30, 22]],
    ['20230515_14_30_22_2048x1536.jpg', [14, 30, 22]],
    ['2023-05-15 May 2023 trip.jpg', [0, 0, 0]],
    ['2023-05-15 14.30.22 May 2023.jpg', [14, 30, 22]],
    ['2023-05-15 14.30.22 - 29-10-2021.jpg', [14, 30, 22]],
    ['2023-05-15 14.30 10x15.jpg', [14, 30, 0]],
    ['2023-05-15 14-30 15-06-2022.jpg', [14, 30, 0]],
    ['20230515_12 15-06-2022.jpg', [0, 0, 0]],
    ['2023-05-15T14-30_22Z.jpg', [14, 30, 22]],
    ['2023-05-15 02.30-22 PM.jpg', [14, 30, 22]],
    ['2023-05-15_14-30-22 x265.mp4', [14, 30, 22]],
    ['IMG_2023-05-15_1920x1080_crop_12_15.jpg', [0, 0, 0]],
    ['2023__05__15 May 2023 trip.jpg', [0, 0, 0]],
    ['Project 2022 - May 15, 2023 picnic.jpg', [0, 0, 0]],
    ['Project 2022 May 15, 2023 picnic.jpg', [0, 0, 0]],
    ['20230515 pages 12 15 20.jpg', [0, 0, 0]],
    ['Photo May 15 2023 14 30 +0900.jpg', [14, 30, 0]],
    ['Scan_15-05-2023_10x15cm.jpg', [0, 0, 0]],
    ['photo_1@15-05-2023_14-30-22-1920x1080.jpg', [14, 30, 22]],
    ['IMG_2023-May-15_2042.jpg', [0, 0, 0]],
    ['15-05-2023-14-30-22.jpg', [14, 30, 22]],
    ['\u622a\u5c4f2023\u5e7405\u670815\u65e5 \u4e0b\u53482.30.22.png', [14, 30, 22]],
    ['\uc2a4\ud06c\ub9b0\uc0f7 2023-05-15 \uc624\ud6c4 2\uc2dc 30\ubd84 22\ucd08.png', [14, 30, 22]],
    ['2023\ub144 5\uc6d4 15\uc77c 14\uc2dc 30\ubd84.png', [14, 30, 0]],
    ['KakaoTalk_20230515_143022123.jpg', [14, 30, 22]],
    ['KakaoTalk_Photo_2023-05-15-14-30-22-1.jpg', [14, 30, 22]],
    ['2023_05_15_0042.jpg', [0, 0, 0]],
    ['2023_05_15_2042.jpg', [0, 0, 0]],
    ['DSC_0001_15-05-2023_14-30-22.jpg', [14, 30, 22]],
    ['스크린샷 2023-05-15 오후 2.30.22.png', [14, 30, 22]],
    ['스크린샷 2023-05-15 오전 12.05.09.png', [0, 5, 9]],
    ['스크린샷 2023-05-15 오후 2.30.22.png'.normalize('NFD'), [14, 30, 22]],
    ['截屏2023-05-15 下午2.30.22.png', [14, 30, 22]],
    ['Schermata 2023-05-15 alle 14.30.22.png', [14, 30, 22]],
    ['Capture d\u2019e\u0301cran 2023-05-15 a\u0300 14.30.22.png', [14, 30, 22]],
    ['Captura de Tela 2023-05-15 \u00e0s 14.30.22.png', [14, 30, 22]],
    ['Sk\u00e6rmbillede 2023-05-15 kl. 14.30.22.png', [14, 30, 22]],
    ['\u0421\u043d\u0438\u043c\u043e\u043a \u044d\u043a\u0440\u0430\u043d\u0430 2023-05-15 \u0432 14.30.22.png', [14, 30, 22]],
    ['2023年05月15日14時30分22秒.jpg', [14, 30, 22]],
    ['2023-05-15 14.30 (12).jpg', [14, 30, 0]],
    ['photo_20230515.jpg', [0, 0, 0]],
  ])('reads the time in %s', (fileName, expectedTime) => {
    const parsedDate = parseDateFromFilename(fileName)!;
    expect([parsedDate.year, parsedDate.month, parsedDate.day]).toEqual([2023, 5, 15]);
    expect([parsedDate.hour, parsedDate.minute, parsedDate.second]).toEqual(expectedTime);
    const localDate = new Date(parsedDate.timestamp);
    expect([localDate.getHours(), localDate.getMinutes(), localDate.getSeconds()]).toEqual(expectedTime);
  });

  it.each(['IMG_05-10-2021_09-30-00.jpg', 'July4_BBQ@07-04-2023.jpg', '05.10.2021.jpg'])('skips a date that can be read two ways (%s)', (fileName) => {
    expect(parseDateFromFilename(fileName)).toBeNull();
  });

  it('reads the day first in Telegram names', () => {
    expect(parseDateFromFilename('photo_2@05-10-2021_09-30-00.jpg')).toMatchObject({ year: 2021, month: 10, day: 5, hour: 9, minute: 30 });
  });

  it('reads a PM time whose AM twin is skipped by summer time in some zones', () => {
    const parsedDate = parseDateFromFilename('Screenshot 2024-03-10 at 02.30.00 PM.png')!;
    expect([parsedDate.month, parsedDate.day, parsedDate.hour, parsedDate.minute]).toEqual([3, 10, 14, 30]);
  });

  describe('sent to Google', () => {
    const hour = 3_600_000;
    let sentItems: Array<{ timestampSec: number; timezoneSec: number }>;

    async function setDate(fileName: string, timezoneOffset?: number, timestamp?: number): Promise<void> {
      const utils = new ApiUtils({ isProcessRunning: true } as unknown as Core, settings);
      vi.spyOn(utils, 'getBatchMediaInfoChunked').mockResolvedValue([{ mediaKey: 'a', fileName, timezoneOffset, timestamp }]);
      vi.spyOn(utils.api, 'setItemsTimestamp').mockImplementation((items) => {
        sentItems = items;
        return Promise.resolve(null);
      });
      await utils.setTimestampFromFilename([makeItem('a')]);
    }

    beforeEach(() => {
      sentItems = [];
    });

    it.each([9 * hour, 5.75 * hour, 0, -5 * hour])('uses the time zone of the photo (%d ms)', async (timezoneOffset) => {
      await setDate('IMG_20230515_143022.jpg', timezoneOffset);
      const { timestampSec, timezoneSec } = sentItems[0];
      // The time shown in the photo's own time zone is the time in its name.
      expect(new Date((timestampSec + timezoneSec) * 1000).toISOString()).toBe('2023-05-15T14:30:22.000Z');
    });

    it('uses the time zone of the browser when the photo has none', async () => {
      await setDate('IMG_20230515_143022.jpg');
      const { timestampSec, timezoneSec } = sentItems[0];
      expect(timestampSec * 1000).toBe(new Date(2023, 4, 15, 14, 30, 22).getTime());
      expect(new Date((timestampSec + timezoneSec) * 1000).toISOString()).toBe('2023-05-15T14:30:22.000Z');
    });

    it('follows summer time when the photo is in the time zone of the browser', async () => {
      const winter = new Date(2023, 0, 15, 12).getTime();
      await setDate('IMG_20230715_143022.jpg', -new Date(winter).getTimezoneOffset() * 60_000, winter);
      expect(sentItems[0].timestampSec * 1000).toBe(new Date(2023, 6, 15, 14, 30, 22).getTime());
      expect(sentItems[0].timezoneSec).toBe(-new Date(2023, 6, 15, 14, 30, 22).getTimezoneOffset() * 60);
    });

    it('reads OneDrive names from iOS as UTC', async () => {
      await setDate('20230515_143022123_iOS.jpg', 9 * hour);
      expect(sentItems[0]).toMatchObject({ timestampSec: Date.UTC(2023, 4, 15, 14, 30, 22) / 1000, timezoneSec: 9 * 3600 });
    });

    it.each([['+0900', 9], ['-05:00', -5], ['+0530', 5.5]] as const)('uses the time zone in the name (%s)', async (text, offsetHours) => {
      await setDate(`2023-05-15T14-30-22.123${text}.jpg`, 3 * hour);
      expect(sentItems[0]).toMatchObject({ timestampSec: Date.UTC(2023, 4, 15, 14, 30, 22) / 1000 - offsetHours * 3600, timezoneSec: offsetHours * 3600 });
    });

    it.each(['Photo May 15 2023, 2 30 22 PM +0900.jpg', '2023-05-15 14.30.22 +0900.jpg'])('uses a time zone after a space or PM (%s)', async (fileName) => {
      await setDate(fileName, 3 * hour);
      expect(sentItems[0]).toMatchObject({ timestampSec: Date.UTC(2023, 4, 15, 5, 30, 22) / 1000, timezoneSec: 9 * 3600 });
    });

    it.each([['Photo May 15 2023 14 30 +0900.jpg', 9, 0], ['2023-05-15 14.30.22 +0900ms.jpg', 3, 22], ['20230515_143022123_iOS17 beta.png', 3, 22]] as const)('decides the time zone of %s', async (fileName, offsetHours, second) => {
      await setDate(fileName, 3 * hour);
      expect(sentItems[0]).toMatchObject({ timestampSec: Date.UTC(2023, 4, 15, 14 - offsetHours, 30, second) / 1000, timezoneSec: offsetHours * 3600 });
    });

    it('reads no time zone from an image size', async () => {
      await setDate('2023-05-15T14-30-22-0800x0600.jpg', 3 * hour);
      expect(sentItems[0]).toMatchObject({ timestampSec: Date.UTC(2023, 4, 15, 11, 30, 22) / 1000, timezoneSec: 3 * 3600 });
    });

    it('ignores a Z that belongs to another time', async () => {
      await setDate('IMG_20230515_143022 - exported 1800Z.jpg', 5.75 * hour);
      expect(new Date((sentItems[0].timestampSec + sentItems[0].timezoneSec) * 1000).toISOString()).toBe('2023-05-15T14:30:22.000Z');
    });

    it.each(['Screenshot 2024-03-10 at 2.30.00 AM.png', 'IMG_2024-03-10_02-30-00.jpg'])('accepts a time that summer time skips in some browsers (%s)', async (fileName) => {
      await setDate(fileName, 9 * hour);
      expect(new Date((sentItems[0].timestampSec + sentItems[0].timezoneSec) * 1000).toISOString()).toBe('2024-03-10T02:30:00.000Z');
    });

    it('uses the browser offset at the UTC moment of a Pixel name', async () => {
      await setDate('PXL_20240310_070000123.jpg');
      const moment = Date.UTC(2024, 2, 10, 7);
      expect(sentItems[0]).toMatchObject({ timestampSec: moment / 1000, timezoneSec: -new Date(moment).getTimezoneOffset() * 60 });
    });

    it.each(['IMG_2023-05-15T14-30-22Z.jpg', 'IMG_2023-05-15T14-30-22.123Z.jpg'])('reads a time ending in Z as UTC (%s)', async (fileName) => {
      await setDate(fileName, 9 * hour);
      expect(new Date(sentItems[0].timestampSec * 1000).toISOString()).toBe('2023-05-15T14:30:22.000Z');
    });

    it.each(['PXL_20230515_143022123.jpg', 'pxl_20230515_143022123.jpg'])('reads Pixel names as UTC (%s)', async (fileName) => {
      await setDate(fileName, 9 * hour);
      expect(new Date(sentItems[0].timestampSec * 1000).toISOString()).toBe('2023-05-15T14:30:22.000Z');
      expect(sentItems[0].timezoneSec).toBe(9 * 3600);
    });
  });
});
