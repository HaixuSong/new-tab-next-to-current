# Chrome Web Store listing

The text for the Chrome Web Store developer dashboard, kept here so the store, the README and the extension say the same thing. When the behavior or the shortcut changes, update this file, `README.md`, `manifest.json` and the images in `store/src/` together.

## Summary

Comes from `manifest.json` (`description`, 132 characters max):

> Opens new tabs right after the tab you're on, not at the end. Option+T by default; set it to Cmd+T yourself if you prefer.

## Description (Store listing tab)

```text
Chrome opens new tabs at the far end of the tab strip. New Tab Next to Current opens them right after the tab you're on, where you're already looking.

Shortcut: Option+T by default, Cmd+T if you set it
• Option+T (Alt+T on Windows/Linux) opens a new tab right after your current tab, like "New tab to the right", and keeps it in the same tab group.
• Prefer Cmd+T (Ctrl+T)? Chrome doesn't let extensions take over Cmd+T, so you set it yourself, once. On first install the extension opens chrome://extensions/shortcuts for you: click the pencil next to New Tab Next to Current and press Cmd+T. To undo, clear it on the same page.
• If you leave Cmd+T to Chrome, it still works: Chrome adds the tab at the end and the extension moves it next to yours a moment later. The same goes for the + button. With many tabs, the tab strip may scroll briefly; setting Cmd+T yourself avoids that.

Where new tabs go
• Right after the tab you're on.
• On the last tab: at the end, which is already next to you.
• On a pinned tab: the first spot after your pinned tabs.
• Links, reopened tabs (Cmd/Ctrl+Shift+T), "New tab to the right" and new windows are left exactly where Chrome puts them.

Private by design
• No data is collected, stored, or sent anywhere. The extension makes no network requests.
• One permission (tabs), used only to recognize Chrome's New Tab page and find the tab you were on.

Free and open source (MIT), about 70 lines of code: https://github.com/HaixuSong/new-tab-next-to-current
```

## Privacy tab

Single purpose:

```text
Opens new tabs right after the current tab instead of at the end of the tab strip: with its own keyboard shortcut (Option/Alt+T by default, which the user can change to Cmd/Ctrl+T), and by moving tabs created with Chrome's Cmd/Ctrl+T or the + button.
```

Justification for the `tabs` permission:

```text
Needed to tell whether a newly created tab is Chrome's New Tab page and to read the position and last-active time of the tabs in that window, so the new tab can be placed right after the tab the user was on. This is used only in memory when a tab opens; nothing is stored or transmitted.
```

- Remote code: No.
- Data usage: no data types collected.
- Privacy policy: https://github.com/HaixuSong/new-tab-next-to-current/blob/main/PRIVACY.md

## Other fields

- Category: Tools (Productivity)
- Language: English
- Store icon: `icons/icon128.png`
- Screenshot: `store/screenshot-1280x800.png`
- Small promo tile: `store/promo-small-440x280.png`
- Homepage URL: https://github.com/HaixuSong/new-tab-next-to-current
- Support URL: https://github.com/HaixuSong/new-tab-next-to-current/issues
