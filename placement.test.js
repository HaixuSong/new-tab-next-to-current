import { test } from "node:test";
import assert from "node:assert/strict";
import { isBlankNewTab, targetIndexFor } from "./placement.js";

const tab = (id, index, extra = {}) => ({ id, index, active: false, pinned: false, lastAccessed: id, ...extra });

test("Cmd+T tab is a blank new tab (Chrome gives it an opener too); link-opened tabs are not", () => {
  assert.equal(isBlankNewTab({ pendingUrl: "chrome://newtab/" }), true);
  assert.equal(isBlankNewTab({ url: "chrome://newtab/" }), true);
  assert.equal(isBlankNewTab({ pendingUrl: "chrome://newtab/", openerTabId: 4 }), true);
  assert.equal(isBlankNewTab({ pendingUrl: "https://example.com/", openerTabId: 4 }), false);
  assert.equal(isBlankNewTab({ pendingUrl: "https://example.com/" }), false);
  assert.equal(isBlankNewTab({}), false);
});

test("moves a new tab from the end to right after the tab the user was on", () => {
  const tabs = [
    tab(1, 0),
    tab(2, 1, { lastAccessed: 500 }), // the tab the user was on
    tab(3, 2),
    tab(4, 3),
    tab(9, 4, { active: true, lastAccessed: 900 }),
  ];
  assert.equal(targetIndexFor(9, tabs), 2);
});

test("leaves the tab alone when the user was already on the last tab", () => {
  const tabs = [tab(1, 0), tab(2, 1, { lastAccessed: 500 }), tab(9, 2, { active: true, lastAccessed: 900 })];
  assert.equal(targetIndexFor(9, tabs), null);
});

test("does not touch tabs Chrome placed somewhere other than the end", () => {
  const tabs = [tab(1, 0, { lastAccessed: 500 }), tab(9, 1, { active: true, lastAccessed: 900 }), tab(3, 2)];
  assert.equal(targetIndexFor(9, tabs), null);
});

test("does not touch background (inactive) tabs, e.g. session restore", () => {
  const tabs = [tab(1, 0, { lastAccessed: 500 }), tab(2, 1), tab(9, 2, { lastAccessed: 900 })];
  assert.equal(targetIndexFor(9, tabs), null);
});

test("after a pinned tab, goes to the first unpinned slot", () => {
  const tabs = [
    tab(1, 0, { pinned: true, lastAccessed: 500 }),
    tab(2, 1, { pinned: true }),
    tab(3, 2),
    tab(9, 3, { active: true, lastAccessed: 900 }),
  ];
  assert.equal(targetIndexFor(9, tabs), 2);
});

test("only tab in a new window (Cmd+N) is left alone", () => {
  assert.equal(targetIndexFor(9, [tab(9, 0, { active: true })]), null);
});
