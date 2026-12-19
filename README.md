<p align="center"><img src="icons/icon128.png" width="96" alt=""></p>

# New Tab Next to Current

A tiny Chrome extension that **opens new tabs right after the tab you are on**, instead of at the far end of the tab strip.

- **Option+T** (Alt+T on Windows/Linux) by default.
- **Prefer Cmd+T?** Set it yourself in one step (below). Chrome doesn't let extensions take over Cmd+T, so only you can assign it.

Free, open source, no ads, no tracking: about 70 lines of code that do one thing.

![Demo: without the extension Cmd+T opens the new tab at the far end; with it, right next to your tab](store/demo.gif)

## Install

- **Chrome Web Store:** [New Tab Next to Current](https://chromewebstore.google.com/detail/new-tab-next-to-current/ecckhadadhcehnjhnhjojpojendecmji)
- **From source:** clone this repo, open `chrome://extensions`, turn on **Developer mode**, click **Load unpacked**, and pick the repo folder.

## Shortcut: Option+T by default, Cmd+T if you set it

- **Option+T** (Alt+T) opens a new tab right after the current one, just like "New tab to the right", and keeps it in the current tab's group. It works as soon as the extension is installed. If another extension already uses Option+T, Chrome leaves it unset; pick a key as below.
- **To use Cmd+T (Ctrl+T) instead:** on first install the extension opens `chrome://extensions/shortcuts` for you (or open it yourself). Under **New Tab Next to Current**, click the pencil and press **Cmd+T**. Cmd+T then opens new tabs in place and Option+T is freed up. To undo, clear the shortcut on the same page.
- **If you leave Cmd+T to Chrome,** it still works: Chrome adds the tab at the far end, and the extension moves it next to yours a moment later. The same goes for the **+** button. With more tabs than fit, the tab strip scrolls to the end and back, so the tabs around yours shift in view. Setting Cmd+T yourself avoids that.
- **Prefer the mouse?** Pin the extension (puzzle-piece menu → pin) and click its toolbar button: it does the same as Option+T.

## Where new tabs go

| You open a tab with… | Where it goes |
| --- | --- |
| Option+T, Cmd+T once you set it, or the toolbar button | Created right after the tab you're on |
| Chrome's own Cmd/Ctrl+T, or the **+** button | Moved right after the tab you were on |
| …while on the last tab | Stays at the end (already next to you) |
| …while on a pinned tab | First spot after your pinned tabs |
| A link, Cmd+Shift+T, "New tab to the right", a new window | Left where Chrome puts it |

## Privacy

No data is collected, stored, or sent anywhere; the extension makes no network requests. It needs the `tabs` permission only to recognize Chrome's New Tab page and to find the tab you were on. See [PRIVACY.md](PRIVACY.md).

## Development

No build step; the extension is plain JavaScript (Chrome 121+).

```bash
npm test          # unit tests for the placement rules (Node 20+)
npm run package   # zip for the Chrome Web Store -> dist/
npm run assets    # re-render icons and store images with headless Chrome (macOS)
npm run webstore -- status   # Chrome Web Store API: status | upload | publish | cancel (needs CWS_* env vars)
```

- `background.js`: opens the tab in place from the shortcut, moves Chrome's new tabs next to yours, and opens the shortcuts page on first install.
- `placement.js`: decides where a new tab should go (pure functions, unit-tested in `placement.test.js`).

## License

[MIT](LICENSE)
