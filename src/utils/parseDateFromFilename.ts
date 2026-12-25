/**
 * Date parser utility inspired by exiftool's approach.
 *
 * Extracts date/time from filenames using a sequential digit extraction algorithm:
 * 1. First 4 consecutive digits → Year (YYYY)
 * 2. Next 2 digits → Month (MM)
 * 3. Next 2 digits → Day (DD)
 * 4. Next 2 digits → Hour (HH) [optional]
 * 5. Next 2 digits → Minute (MM) [optional]
 * 6. Next 2 digits → Second (SS) [optional]
 *
 * This is separator-agnostic, meaning any non-digit characters between
 * numbers are ignored (e.g., "2023-05-15", "20230515", "2023_05_15" all work).
 *
 * A time counts only next to the date: a later one can be when the file was printed or exported.
 */

export interface ParsedDate {
  timestamp: number;
  year: number;
  month: number;
  day: number;
  hour: number;
  minute: number;
  second: number;
  /** The name says that its time is UTC (a Z after the time). */
  isUtc?: true;
  /** The offset written after the time, e.g. "+0900", in milliseconds. */
  utcOffset?: number;
}

function extractDigitSequences(str: string): Array<{ value: string; index: number }> {
  const sequences: Array<{ value: string; index: number }> = [];
  const regex = /\d+/g;
  let match: RegExpExecArray | null;

  while ((match = regex.exec(str)) !== null) {
    sequences.push({ value: match[0], index: match.index });
  }

  return sequences;
}

function isValidDate(year: number, month: number, day: number, hour: number, minute: number, second: number): boolean {
  if (year < 1900 || year > 2100) return false;
  if (month < 1 || month > 12) return false;
  if (day < 1 || day > 31) return false;
  if (hour < 0 || hour > 23) return false;
  if (minute < 0 || minute > 59) return false;
  if (second < 0 || second > 59) return false;

  // Checked in UTC: this browser's summer time must not reject a time that exists elsewhere.
  const date = new Date(Date.UTC(year, month - 1, day));
  return date.getUTCMonth() === month - 1 && date.getUTCDate() === day;
}

/**
 * Parse a date from a filename using exiftool's sequential digit extraction approach.
 *
 * The algorithm:
 * 1. Extract all digit sequences from the filename
 * 2. Find a 4-digit sequence that could be a valid year (1900-2100)
 * 3. Look for subsequent 2-digit sequences for month, day, hour, minute, second
 * 4. Validate the resulting date
 *
 * @param filename - The filename to parse (can include path and extension)
 * @returns ParsedDate object if a valid date was found, null otherwise
 */
export function parseDateFromFilename(filename: string): ParsedDate | null {
  // A copy number, e.g. "(12)" in "2023-05-15 14.30 (12).jpg", is not part of the time.
  const baseName = normalizeDatesAndTimes(filename.normalize('NFC').replace(/^.*[\\/]/, '').replace(/(?:\s*\(\d{1,3}\))+(?=\.[^.]*$|$)/, ''));

  const sequences = extractDigitSequences(baseName);

  if (sequences.length === 0) return null;

  for (let startIdx = 0; startIdx < sequences.length; startIdx++) {
    const result = tryParseDateWithTime(baseName, sequences[startIdx].index) ?? tryParseFromSequence(baseName, sequences, startIdx);
    if (result) return result;
  }

  return null;
}

const MONTH_NAMES = ['jan', 'feb', 'mar', 'apr', 'may', 'jun', 'jul', 'aug', 'sep', 'oct', 'nov', 'dec'];
const MONTH_NAME = '(jan(?:uary)?|feb(?:ruary)?|mar(?:ch)?|apr(?:il)?|may|june?|july?|aug(?:ust)?|sept?(?:ember)?|oct(?:ober)?|nov(?:ember)?|dec(?:ember)?)';
const MONTH_NAME_FIRST = new RegExp(`(?<![A-Za-z])${MONTH_NAME}[\\s_.-]+(\\d{1,2})[\\s_.,-]+(\\d{4})(?!\\d)`, 'gi');
const DAY_BEFORE_MONTH_NAME = new RegExp(`(?<!\\d)(\\d{1,2})[\\s_.-]+${MONTH_NAME}[\\s_.,-]+(\\d{4})(?!\\d)`, 'gi');
/** "29-10-2021", but not "01-02" in front of "2023-05-15" or "05_15_2042" in "2023_05_15_2042". */
const YEAR_LAST = /(@)?(?<!\d)(?<!(?:19|20)\d{2}[._-])(\d{2})([._-])(\d{2})\3((?:19|20)\d{2})(?!\d)(?!\3\d)/g;
/** Korean, Japanese and Chinese put AM/PM before the time. */
const LEADING_HALF_OF_DAY = /(오전|午前|上午|오후|午後|下午)[\s_]*(\d{1,2}(?:[.:_\s-]\d{2}){1,2})(?!\d)/g;
const MORNING_WORDS = ['오전', '午前', '上午'];

/** Rewrites other date orders as "2021-10-29" and a leading AM/PM word as a trailing "AM" or "PM". */
function normalizeDatesAndTimes(baseName: string): string {
  const toIsoDate = (year: string, month: number, day: string): string => `${year}-${String(month).padStart(2, '0')}-${day.padStart(2, '0')}`;
  const monthNumber = (name: string): number => MONTH_NAMES.indexOf(name.slice(0, 3).toLowerCase()) + 1;
  return baseName
    .replace(MONTH_NAME_FIRST, (_match, month: string, day: string, year: string) => toIsoDate(year, monthNumber(month), day))
    .replace(DAY_BEFORE_MONTH_NAME, (_match, day: string, month: string, year: string) => toIsoDate(year, monthNumber(month), day))
    .replace(YEAR_LAST, (match, telegramMark: string | undefined, first: string, _separator: string, second: string, year: string) => {
      if (Number(first) > 12 && Number(second) > 12) return match;
      // Telegram writes "photo_2@29-10-2021_09-30-00.jpg", always with the day first.
      if (telegramMark || Number(first) > 12 || first === second) return `${telegramMark ?? ''}${toIsoDate(year, Number(second), first)}`;
      if (Number(second) > 12) return toIsoDate(year, Number(first), second);
      // Day or month first? A guess could write a wrong date, so this is no date.
      return '#';
    })
    .replace(LEADING_HALF_OF_DAY, (_match, word: string, time: string) => `${time} ${MORNING_WORDS.includes(word) ? 'AM' : 'PM'}`);
}

// Up to two short words may connect date and time: "at", "um", "alle", "a las". "printed at" may not.
const DATE_AND_SEPARATOR = /(\d{4})[._-]?(\d{2})[._-]?(\d{2})(?:[\s_.,-]+(?:[\p{L}\p{M}()]{1,5}[\s_.,]+){1,2}|[\s_.,-]+|(T))?/iuy;
const SEPARATED_TIME = /(\d{1,2})[.:_\s-]([0-5]\d)(?:[.:_\s-]([0-5]\d))?(?!\d)/y;
const COMPACT_TIME = /(\d{2})([0-5]\d)([0-5]\d)(?:\d{3})?(?!\d)/y;
const COMPACT_HOUR_AND_MINUTE = /(\d{2})([0-5]\d)(?!\d)/y;
const HOUR_ONLY = /(\d{1,2})(?!\d)/y;
const TWELVE_HOUR_MARK = /[\s_]*([AP])(?:\.\s?)?M(?![A-Za-z])/iy;
/** "+0900"; a minus is only read after a "T" time, because "-0042" can be a counter. */
const UTC_OFFSET = /(?:[.,]\d{1,9})?([+-])(0\d|1[0-4]):?(00|30|45)(?!\d)/y;
const UTC_MARK = /(?:[.,]\d{1,9})?Z(?![A-Za-z0-9])/iy;

function matchAt(pattern: RegExp, text: string, index: number): RegExpExecArray | null {
  pattern.lastIndex = index;
  return pattern.exec(text);
}

/**
 * Reads a date at `startIndex` with a time directly after it, e.g. "2023-05-15 at 2.30.22 PM",
 * "20230515_143022123" or "2023-05-15T14-30-22Z". Returns null if there is no such time.
 */
function tryParseDateWithTime(baseName: string, startIndex: number): ParsedDate | null {
  const dateMatch = matchAt(DATE_AND_SEPARATOR, baseName, startIndex);
  if (!dateMatch) return null;
  const timeIndex = startIndex + dateMatch[0].length;
  const hasDateTimeMark = dateMatch[4] !== undefined;

  for (const timePattern of [SEPARATED_TIME, COMPACT_TIME, COMPACT_HOUR_AND_MINUTE, HOUR_ONLY]) {
    const timeMatch = matchAt(timePattern, baseName, timeIndex);
    if (!timeMatch) continue;
    const timeEnd = timeIndex + timeMatch[0].length;
    const halfOfDay = matchAt(TWELVE_HOUR_MARK, baseName, timeEnd)?.[1].toUpperCase();
    const isUtc = matchAt(UTC_MARK, baseName, timeEnd) !== null;
    // "0042" in IMG_20230515_0042 is a counter and a lone number can be anything: these need a mark.
    if (timePattern === COMPACT_HOUR_AND_MINUTE && !hasDateTimeMark && !isUtc && !halfOfDay) continue;
    if ((timePattern === HOUR_ONLY || timeMatch[1].length === 1) && !halfOfDay) continue;

    let hour = Number(timeMatch[1]);
    // Some phones add AM/PM to a 24-hour time; "14.30 PM" stays 14.30.
    if (halfOfDay && hour >= 1 && hour <= 12) hour = (hour % 12) + (halfOfDay === 'P' ? 12 : 0);
    const [year, month, day] = dateMatch.slice(1, 4).map(Number);
    const minute = Number(timeMatch[2] ?? 0);
    const second = Number(timeMatch[3] ?? 0);
    if (!isValidDate(year, month, day, hour, minute, second)) continue;
    const timestamp = new Date(year, month - 1, day, hour, minute, second).getTime();
    const offsetMatch = matchAt(UTC_OFFSET, baseName, timeEnd);
    const hasOffset = offsetMatch !== null && (offsetMatch[1] === '+' || hasDateTimeMark);
    const utcOffset = hasOffset ? (offsetMatch[1] === '-' ? -1 : 1) * (Number(offsetMatch[2]) * 60 + Number(offsetMatch[3])) * 60_000 : 0;
    return { timestamp, year, month, day, hour, minute, second, ...(isUtc ? { isUtc } : {}), ...(hasOffset ? { utcOffset } : {}) };
  }
  return null;
}

/** The text between a number and the one before it. */
function gapBefore(baseName: string, sequences: Array<{ value: string; index: number }>, sequenceIdx: number): string {
  const previous = sequences[sequenceIdx - 1];
  return baseName.slice(previous.index + previous.value.length, sequences[sequenceIdx].index);
}

/** Symbols and short words such as "T", "um" or "a la(s)" connect a date and a time; "printed at" does not. */
const DATE_TIME_CONNECTOR = /^[^\p{L}]*(?:[\p{L}\p{M}]{1,5}(?![\p{L}\p{M}])[^\p{L}]*){0,3}$/u;
/** Separators inside a time, also "h" and "m". */
const MAX_GAP_IN_TIME = 2;

function tryParseFromSequence(
  baseName: string,
  sequences: Array<{ value: string; index: number }>,
  startIdx: number
): ParsedDate | null {
  const firstSeq = sequences[startIdx];

  // Case 1: First sequence is exactly 4 digits (year)
  if (firstSeq.value.length === 4) {
    return tryParseWithSeparateComponents(baseName, sequences, startIdx);
  }

  // Case 2: First sequence is 8 digits (YYYYMMDD) - look for separate time sequence
  if (firstSeq.value.length === 8) {
    const dateResult = tryParseConcatenatedFormat(firstSeq.value);
    if (dateResult && startIdx + 1 < sequences.length) {
      const nextSeq = sequences[startIdx + 1];
      // HHMMSS, or HHMMSS plus milliseconds as in PXL_20230515_143022123.jpg
      if ((nextSeq.value.length === 6 || nextSeq.value.length === 9) && DATE_TIME_CONNECTOR.test(gapBefore(baseName, sequences, startIdx + 1))) {
        const timeResult = tryParseTimeSequence(nextSeq.value);
        if (timeResult) {
          const fullDate = new Date(
            dateResult.year,
            dateResult.month - 1,
            dateResult.day,
            timeResult.hour,
            timeResult.minute,
            timeResult.second
          );
          return {
            ...dateResult,
            hour: timeResult.hour,
            minute: timeResult.minute,
            second: timeResult.second,
            timestamp: fullDate.getTime(),
          };
        }
      }
    }
    return dateResult;
  }

  // Case 3: First sequence is 14 digits (YYYYMMDDHHMMSS)
  if (firstSeq.value.length === 14) {
    return tryParseConcatenatedFormat(firstSeq.value);
  }

  // Case 4: First sequence is more than 8 but less than 14 digits
  if (firstSeq.value.length > 8 && firstSeq.value.length < 14) {
    return tryParseConcatenatedFormat(firstSeq.value);
  }

  return null;
}

function tryParseTimeSequence(digits: string): { hour: number; minute: number; second: number } | null {
  const hour = parseInt(digits.substring(0, 2), 10);
  const minute = parseInt(digits.substring(2, 4), 10);
  const second = parseInt(digits.substring(4, 6), 10);

  if (hour < 0 || hour > 23) return null;
  if (minute < 0 || minute > 59) return null;
  if (second < 0 || second > 59) return null;

  return { hour, minute, second };
}

/**
 * Parse date when digits are in a single concatenated sequence.
 * Handles formats like: 20230515, 20230515143022
 */
function tryParseConcatenatedFormat(digits: string): ParsedDate | null {
  if (digits.length < 8) return null;

  const year = parseInt(digits.substring(0, 4), 10);
  const month = parseInt(digits.substring(4, 6), 10);
  const day = parseInt(digits.substring(6, 8), 10);

  let hour = 0;
  let minute = 0;
  let second = 0;

  if (digits.length >= 10) {
    hour = parseInt(digits.substring(8, 10), 10);
  }
  if (digits.length >= 12) {
    minute = parseInt(digits.substring(10, 12), 10);
  }
  if (digits.length >= 14) {
    second = parseInt(digits.substring(12, 14), 10);
  }

  if (!isValidDate(year, month, day, hour, minute, second)) {
    return null;
  }

  const date = new Date(year, month - 1, day, hour, minute, second);

  return {
    timestamp: date.getTime(),
    year,
    month,
    day,
    hour,
    minute,
    second,
  };
}

/**
 * Parse date when components are separated (e.g., 2023-05-15-14-30-22).
 */
function tryParseWithSeparateComponents(
  baseName: string,
  sequences: Array<{ value: string; index: number }>,
  yearIdx: number
): ParsedDate | null {
  if (yearIdx >= sequences.length) return null;

  const yearSeq = sequences[yearIdx];

  if (yearSeq.value.length !== 4) return null;

  const year = parseInt(yearSeq.value, 10);
  if (year < 1900 || year > 2100) return null;

  let month = 1;
  let day = 1;
  let hour = 0;
  let minute = 0;
  let second = 0;
  let foundMonth = false;
  let foundDay = false;
  let foundHour = false;
  let foundMinute = false;

  let seqIdx = yearIdx + 1;

  if (seqIdx < sequences.length) {
    const monthVal = extractTwoDigitValue(sequences[seqIdx].value);
    if (monthVal !== null && monthVal >= 1 && monthVal <= 12) {
      month = monthVal;
      foundMonth = true;
      seqIdx++;
    }
  }

  if (foundMonth && seqIdx < sequences.length) {
    const dayVal = extractTwoDigitValue(sequences[seqIdx].value);
    if (dayVal !== null && dayVal >= 1 && dayVal <= 31) {
      day = dayVal;
      foundDay = true;
      seqIdx++;
    }
  }

  const gapAfterDate = foundDay && seqIdx < sequences.length ? gapBefore(baseName, sequences, seqIdx) : '';
  const isTimeNext = foundDay && seqIdx < sequences.length && DATE_TIME_CONNECTOR.test(gapAfterDate);
  const compactTime = isTimeNext && [6, 9].includes(sequences[seqIdx].value.length) ? tryParseTimeSequence(sequences[seqIdx].value) : null;
  if (compactTime) ({ hour, minute, second } = compactTime);

  if (isTimeNext && sequences[seqIdx].value.length === 2) {
    const hourVal = extractTwoDigitValue(sequences[seqIdx].value);
    if (hourVal !== null && hourVal >= 0 && hourVal <= 23) {
      hour = hourVal;
      foundHour = true;
      seqIdx++;
    }
  }

  if (foundHour && seqIdx < sequences.length && sequences[seqIdx].value.length === 2 && gapBefore(baseName, sequences, seqIdx).length <= MAX_GAP_IN_TIME) {
    const minuteVal = extractTwoDigitValue(sequences[seqIdx].value);
    if (minuteVal !== null && minuteVal >= 0 && minuteVal <= 59) {
      minute = minuteVal;
      foundMinute = true;
      seqIdx++;
    }
  }

  // After a word, a lone number is no hour: "2023-05-15 beach 12".
  if (foundHour && !foundMinute && /\p{L}/u.test(gapAfterDate)) hour = 0;

  if (foundMinute && seqIdx < sequences.length && sequences[seqIdx].value.length === 2 && gapBefore(baseName, sequences, seqIdx).length <= MAX_GAP_IN_TIME) {
    const secondVal = extractTwoDigitValue(sequences[seqIdx].value);
    if (secondVal !== null && secondVal >= 0 && secondVal <= 59) {
      second = secondVal;
    }
  }

  if (!foundMonth || !foundDay) return null;

  if (!isValidDate(year, month, day, hour, minute, second)) {
    return null;
  }

  const date = new Date(year, month - 1, day, hour, minute, second);

  return {
    timestamp: date.getTime(),
    year,
    month,
    day,
    hour,
    minute,
    second,
  };
}

function extractTwoDigitValue(seq: string): number | null {
  if (seq.length < 2) return null;
  const val = parseInt(seq.substring(0, 2), 10);
  return isNaN(val) ? null : val;
}

export function formatParsedDate(parsed: ParsedDate): string {
  const pad = (n: number): string => n.toString().padStart(2, '0');
  return `${parsed.year}-${pad(parsed.month)}-${pad(parsed.day)} ${pad(parsed.hour)}:${pad(parsed.minute)}:${pad(parsed.second)}`;
}
