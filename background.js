import { isBlankNewTab, targetIndexFor } from "./placement.js";

const MOVE_ATTEMPTS = 3;
const RETRY_DELAY_MS = 60;

const sleep = (ms) => new Promise((resolve) => setTimeout(resolve, ms));

// Only the user can give Cmd/Ctrl+T to an extension, so on first install (not updates) open the
// shortcuts page, where this extension's entry says to set it to Cmd/Ctrl+T.
chrome.runtime.onInstalled.addListener(({ reason }) => {
  if (reason === chrome.runtime.OnInstalledReason.INSTALL) {
    chrome.tabs.create({ url: "chrome://extensions/shortcuts" });
  }
});

// Opens a new tab right after `tab`, straight into place like Chrome's "New tab to the right", so the
// tab strip never scrolls to the end and back.
async function openTabNextTo(tab) {
  const current = tab ?? (await chrome.tabs.query({ active: true, lastFocusedWindow: true }))[0];
  let created;
  try {
    created = await chrome.tabs.create({
      windowId: current.windowId,
      index: current.index + 1,
      openerTabId: current.id,
    });
  } catch {
    // No current tab, or a window that can't hold tabs (popup, app): still open a tab.
    await chrome.tabs.create({});
    return;
  }
  // Like "New tab to the right", keep it in the current tab's group.
  if (current.groupId > -1) {
    await chrome.tabs.group({ groupId: current.groupId, tabIds: created.id }).catch(() => {});
  }
}

// The extension's own shortcut: Option/Alt+T by default, or Cmd/Ctrl+T once the user assigns it at
// chrome://extensions/shortcuts (it then replaces Chrome's own).
chrome.commands.onCommand.addListener((command, tab) => {
  if (command === "open-new-tab-next-to-current") openTabNextTo(tab);
});

// The toolbar button does the same. Declaring it also keeps Chrome from greying out the pinned icon.
chrome.action.onClicked.addListener((tab) => openTabNextTo(tab));

// Cmd/Ctrl+T and the + button: Chrome has already added the tab at the end; move it next to yours.
chrome.tabs.onCreated.addListener(async (created) => {
  if (!isBlankNewTab(created)) return;

  const windowTabs = await chrome.tabs.query({ windowId: created.windowId });
  const index = targetIndexFor(created.id, windowTabs);
  if (index === null) return;

  // Chrome refuses tab edits while the user is dragging a tab; retry briefly.
  for (let attempt = 1; attempt <= MOVE_ATTEMPTS; attempt++) {
    try {
      await chrome.tabs.move(created.id, { index });
      return;
    } catch (error) {
      if (attempt === MOVE_ATTEMPTS) {
        console.warn("[NewTabNextToCurrent] could not move tab", error);
        return;
      }
      await sleep(RETRY_DELAY_MS);
    }
  }
});
