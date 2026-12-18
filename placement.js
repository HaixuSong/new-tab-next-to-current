// Pure placement rules, kept apart from chrome.* calls so they can be unit-tested.

const NEW_TAB_URLS = new Set(["chrome://newtab/", "chrome://new-tab-page/"]);

/**
 * True for a tab opened on Chrome's New Tab page (Cmd/Ctrl+T, the + button).
 * Chrome sets openerTabId on these too, so the URL is what tells them apart from link-opened tabs.
 */
export function isBlankNewTab(tab) {
  return NEW_TAB_URLS.has(tab.pendingUrl || tab.url || "");
}

/**
 * Index to move the new tab to so it sits right after the tab the user was on,
 * or null to leave it where Chrome put it.
 * `windowTabs` is every tab in the new tab's window (the new tab included), as
 * returned by chrome.tabs.query after the tab was created.
 */
export function targetIndexFor(newTabId, windowTabs) {
  const newTab = windowTabs.find((t) => t.id === newTabId);
  if (!newTab || !newTab.active) return null;

  // Only reposition tabs Chrome appended to the end (Cmd+T, the + button).
  // "New tab to the right" from the tab menu already lands where the user asked,
  // and reopened (Cmd+Shift+T) tabs go back to their old spot.
  const lastIndex = Math.max(...windowTabs.map((t) => t.index));
  if (newTab.index !== lastIndex) return null;

  // The tab the user was on is the most recently active one other than the new tab.
  let previous = null;
  for (const t of windowTabs) {
    if (t.id === newTab.id) continue;
    if (!previous || (t.lastAccessed ?? 0) > (previous.lastAccessed ?? 0)) previous = t;
  }
  if (!previous) return null;

  // An unpinned tab cannot sit among pinned tabs: after a pinned tab, use the first unpinned slot.
  const firstUnpinned = windowTabs.filter((t) => t.pinned && t.id !== newTab.id).length;
  const target = Math.max(previous.index + 1, firstUnpinned);
  return target === newTab.index ? null : target;
}
