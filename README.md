# Google Photos Toolkit

Bulk organize your media

This is a fork of [xob0t/Google-Photos-Toolkit](https://github.com/xob0t/Google-Photos-Toolkit), based on version 3.3.2. [What this fork changes](#changes-in-this-fork)

![demo](media/demo.png)

## How It Works

In your browser, utilizing GP's undocumented web api

## How To Install

1. Install [Tampermonkey](https://www.tampermonkey.net/) userscript manager for your browser
   - If you're on Android, try [Firefox](https://www.mozilla.org/firefox/browsers/mobile/android/), it supports Tampermonkey
2. Click [Install](https://raw.githubusercontent.com/antonchungfrantisak/Google-Photos-Toolkit/main/google_photos_toolkit.user.js)
3. Accept installation
4. If the original Google Photos Toolkit is installed too, turn it off in Tampermonkey. Both use the same window.

Tampermonkey then updates the script from this repository.

## Changes in this fork

### 3.4.1

- **Date from Name:** reads Telegram (`photo_2@29-10-2021_09-30-00.jpg`) and Dropbox (`Photo Dec 26 2024, 11 15 30 PM.jpg`) names, AM/PM in Korean, Japanese and Chinese screenshot names, UTC times in OneDrive names from iOS, and time zones such as `+0900`. Dates that can be read two ways, such as `05-10-2021`, are skipped.

### 3.4.0

- **Location filter:** "No Location" also matched photos that have a location when the source was Search, Favorites, Albums, Shared or "Date Uploaded", because Google leaves the location out of those lists. The script now looks it up in the library. Items whose location stays unknown match neither choice.
- **Date from Name:** keeps the time in names such as `PXL_20230515_143022123.jpg`, in times just after midnight and in AM/PM names. It reads only the time next to the date, ignores copy numbers such as "(12)", and uses the photo's own time zone instead of the browser's.
- **Date interval:** a reversed interval with "Exclude" matched the whole library. It now stops with an error.
- **Exclude Albums and Exclude Shared:** if Google returns no data for an album, the task stops. Before, it treated the album as empty and excluded nothing.
- **Similarity:** a photo that is in two selected albums no longer counts as its own duplicate, and one unreadable thumbnail no longer ends the task.
- **Export Metadata:** correct location columns in decimal degrees, and accents and non-Latin letters open correctly in Excel.
- **Many albums or shared links:** read a few at a time instead of all at once. "Max Concurrent Bulk Requests" sets how many.
- **Advanced Settings:** an empty number is reported instead of processing nothing.
- The script also starts when another userscript has already created a default Trusted Types policy.

### Finding space-consuming media

This example groups all space-consuming media in one album.

1. Make sure "Library" is the selected source
2. Select `SPACE-CONSUMING` in the `Space` filter
3. Select action `Add to new album`

### Identify media not in any albums

Select all albums in the `Exclude albums` filter, then use appropriate action.

### Identifying duplicates/similar images

Use `Similarity` filter with action `Add to new album`
Media with similar thumbnails will be added to the album.

### Deleting all media in the library

As simple as selecting "Library" source, clicking `Move to trash`, then clearing it.

### Use GPTK's api

GPTK exports it's api class globally so you can use it in your browser's console.  
It's much more powerful than the UI!

Example usage.
Scan the whole library for media owned by `ownerName` and move it to trash if found.

```js
let nextPageId = null;
const ownerName = 'John';
do {
  const page = await gptkApi.getItemsByUploadedDate(nextPageId);
  for (const item of page.items) {
    if (item.isOwned) continue;
    const itemInfo = await gptkApi.getItemInfoExt(item.mediaKey);
    console.log(`${item.mediaKey} is shared by ${itemInfo.owner.name}`);
    if (itemInfo.owner.name == ownerName) {
      await gptkApi.moveItemsToTrash([itemInfo.dedupKey]);
      console.log(`${item.mediaKey} moved to trash`);
    }
  }
  nextPageId = page.nextPageId;
} while (nextPageId);
console.log('DONE');
```

### Use with AI agents (MCP)

GPTK exposes `window.gptkApi`, `window.gptkApiUtils`, and `window.gptkCore` on `photos.google.com`, so any MCP-capable agent (Claude, Codex, Cursor, Gemini CLI, etc.) can interact with your Google Photos library through a universal browser MCP server using your existing browser session.

#### Setup (Chrome DevTools MCP)

1. Install GPTK and open [Google Photos](https://photos.google.com) in Chrome (144+) or a Chromium-based browser.
2. Open `chrome://inspect/#remote-debugging` and enable remote debugging for the browser instance.
3. Add [chrome-devtools-mcp](https://github.com/ChromeDevTools/chrome-devtools-mcp) to your MCP client config:

```json
{
  "mcpServers": {
    "chrome-devtools": {
      "command": "npx",
      "args": ["-y", "chrome-devtools-mcp@latest", "--autoConnect"]
    }
  }
}
```

> Using a Chromium-based browser other than Google Chrome (e.g., Brave, Edge, Vivaldi, Helium)? Also pass `"--userDataDir=<path to your browser's User Data directory>"` in `args` so `--autoConnect` finds its `DevToolsActivePort` file.  
> [Playwright MCP](https://github.com/microsoft/playwright-mcp) (`@playwright/mcp`, via `--cdp-endpoint` or its browser extension) works as a drop-in alternative.  
> Browser MCP servers can access other open tabs in the same profile — use a separate browser profile if you want to isolate Google Photos.

1. Approve the browser's connection prompt when the agent connects.

## Contributions welcome

If you want to learn more about how GP's api works, read [https://kovatch.medium.com/deciphering-google-batchexecute-74991e4e446c](https://kovatch.medium.com/deciphering-google-batchexecute-74991e4e446c)  
I just found this post, after doing all the work from zero :D

Also, i've made a userscript that parses all responses and logs them to console in a more readable way, you can find it here - [https://github.com/xob0t/Google-Photos-Toolkit/tree/main/tools](https://github.com/xob0t/Google-Photos-Toolkit/tree/main/tools)

## BUGS

If something does not work, open an [issue](https://github.com/xob0t/Google-Photos-Toolkit/issues) and describe it in detail

If you have a question, open a [discussion](https://github.com/xob0t/Google-Photos-Toolkit/discussions)

## Credits

Borrowed some code and UI inspiration from [undiscord](https://github.com/victornpb/undiscord)

## My Other Google Photos Projects

- Python client with unlimited uploads: [https://github.com/xob0t/gphotos_mobile_client](https://github.com/xob0t/gphotos_mobile_client)
- Disguise any file as media for GP to accept and store it: [https://github.com/xob0t/gp-file-hide](https://github.com/xob0t/gp-file-hide)

## ♥

If GPTK is useful to you, please consider supporting the project:

BTC `12znTocLytrrYhQT4AJVeJdR8KTULWbKb7`  
BTC Cash `qq7w48d6s3rddgxshl6ae48k7c5jyck76crvppqenn`  
DOGE `DQjBzT2qMuXkLMawUXG7umTf3k9VeT4Y6K`  
Etherium `0xcfe559D9F6056F82a6CFdEDA51c00132035955c8`  
Litecoin `ltc1qcgc873py5k28qm85sk5d53yfwzle4cztmvkh6l`
