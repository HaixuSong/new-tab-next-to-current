<p align="center"><img src="icons/icon128.png" width="96" alt=""></p>

# New Tab Next to Current

A tiny Chrome extension: **Cmd+T (Ctrl+T) opens the new tab right after the tab you are on**, instead of at the far end of the tab strip.

Free, open source, no ads, no tracking: about 70 lines of code that do one thing.

![Demo: without the extension Cmd+T opens the new tab at the far end; with it, right next to your tab](store/demo.gif)

## Install

- **Chrome Web Store:** coming soon.
- **From source:** clone this repo, open `chrome://extensions`, turn on **Developer mode**, click **Load unpacked**, and pick the repo folder.

Then give Cmd+T to the extension (recommended, takes 10 seconds). On first install the extension opens `chrome://extensions/shortcuts` for you: under **New Tab Next to Current**, click the pencil and press **Cmd+T** (Ctrl+T on Windows/Linux). Chrome only lets you, not the extension, assign Cmd+T.

## What it does

| You open a tab with… | Where it goes |
| --- | --- |
| Cmd/Ctrl+T, the **+** button, or Option+T (Alt+T) | Right after the tab you were on |
| …while on the last tab | Stays at the end (already next to you) |
| …while on a pinned tab | First spot after your pinned tabs |
| A link, Cmd+Shift+T, "New tab to the right", a new window | Left where Chrome puts it |

### Why give it Cmd+T?

- **With Cmd+T assigned** (steps above), Cmd+T runs the extension instead of Chrome's own command. The tab is created in place, just like "New tab to the right", and joins the current tab's group. The tab strip doesn't move. (The **+** button still goes through Chrome, as below.)
- **Without it**, Cmd+T and the **+** button belong to Chrome, which adds the tab at the far end; the extension moves it next to yours a moment later. With more tabs than fit, the tab strip scrolls to the end and back, so the tabs around yours shift in view. The extension's own shortcut, **Option+T** (Alt+T), still opens tabs in place.

To undo, clear the shortcut at `chrome://extensions/shortcuts`.

## Privacy

No data is collected, stored, or sent anywhere; the extension makes no network requests. It needs the `tabs` permission only to recognize Chrome's New Tab page and to find the tab you were on. See [PRIVACY.md](PRIVACY.md).

## Development

No build step; the extension is plain JavaScript (Chrome 121+).

```bash
npm test          # unit tests for the placement rules (Node 20+)
npm run package   # zip for the Chrome Web Store -> dist/
npm run assets    # re-render icons and store images with headless Chrome (macOS)
```

- `background.js`: opens the tab in place from the shortcut, and moves other new tabs next to yours.
- `placement.js`: decides where a new tab should go (pure functions, unit-tested in `placement.test.js`).

## License

[MIT](LICENSE)
