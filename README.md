<p align="center"><img src="icons/icon128.png" width="96" alt=""></p>

# New Tab Next to Current

A tiny Chrome extension: **Cmd+T (Ctrl+T) opens the new tab right after the tab you are on**, instead of at the far end of the tab strip.

Free, open source, no ads, no tracking: about 55 lines of code that do one thing.

![Demo: without the extension Cmd+T opens the new tab at the far end; with it, right next to your tab](store/demo.gif)

## Install

- **Chrome Web Store:** coming soon.
- **From source:** clone this repo, open `chrome://extensions`, turn on **Developer mode**, click **Load unpacked**, and pick the repo folder.

## What it does

| You open a tab with… | Where it goes |
| --- | --- |
| Option+T (Alt+T), Cmd/Ctrl+T, or the **+** button | Right after the tab you were on |
| …while on the last tab | Stays at the end (already next to you) |
| …while on a pinned tab | First spot after your pinned tabs |
| A link, Cmd+Shift+T, "New tab to the right", a new window | Left where Chrome puts it |

### Option+T vs Cmd+T

- **Option+T** (Alt+T on Windows/Linux) is the extension's own shortcut. The tab is created in place, just like "New tab to the right", and joins the current tab's group. The tab strip doesn't move.
- **Cmd/Ctrl+T** and the **+** button belong to Chrome, which doesn't let extensions take them over. Chrome adds the tab at the end and the extension moves it next to yours a moment later. With more tabs than fit, the tab strip scrolls to the end and back, so the tabs around yours shift in view.

Change the shortcut at `chrome://extensions/shortcuts`.

## Privacy

No data is collected, stored, or sent anywhere; the extension makes no network requests. It needs the `tabs` permission only to recognize Chrome's New Tab page and to find the tab you were on. See [PRIVACY.md](PRIVACY.md).

## Development

No build step; the extension is plain JavaScript (Chrome 121+).

```bash
npm test          # unit tests for the placement rules (Node 20+)
npm run package   # zip for the Chrome Web Store -> dist/
npm run assets    # re-render icons and store images with headless Chrome (macOS)
```

- `background.js`: handles the Option+T shortcut and moves Cmd+T tabs next to yours.
- `placement.js`: decides where a new tab should go (pure functions, unit-tested in `placement.test.js`).

## License

[MIT](LICENSE)
