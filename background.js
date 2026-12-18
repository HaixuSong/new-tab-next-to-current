import { isBlankNewTab, targetIndexFor } from "./placement.js";

const MOVE_ATTEMPTS = 3;
const RETRY_DELAY_MS = 60;

const sleep = (ms) => new Promise((resolve) => setTimeout(resolve, ms));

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
