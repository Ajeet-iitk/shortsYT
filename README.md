# YouTube Shorts Remover

A Manifest V3 extension that hides Shorts across YouTube so the feed stays long-form only.

## What it does

YouTube's Shorts shelves have a habit of appearing everywhere - the home feed, search, subscriptions, channel pages. This extension removes them, along with the Shorts entry in the sidebar, so the interface is left with ordinary videos.

## Features

- Manifest V3 content script that runs at `document_start`, before the feed paints
- Matching stylesheet that removes Shorts shelves and links
- No permissions beyond `https://www.youtube.com/*` - no storage, no network access
- Toolbar icons at 16, 48 and 128 pixels

## Install (unpacked)

1. Download or clone this repository.
2. Open `chrome://extensions` and enable **Developer mode**.
3. Choose **Load unpacked** and select this folder.
4. Reload any open YouTube tab.

## Files

| File | Purpose |
| --- | --- |
| `manifest.json` | Manifest V3 definition |
| `content.js` | Removes Shorts nodes as the page renders |
| `styles.css` | Hides Shorts shelves and navigation links |
| `icon16/48/128.png` | Toolbar icons |

---

Part of [my collection of small projects](https://github.com/Ajeet-iitk).
