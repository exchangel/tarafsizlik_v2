import assert from "node:assert/strict";
import { test } from "node:test";

import { esc, safeUrl, timeAgo } from "../site/js/util.js";

const NOW = Date.parse("2026-12-28T16:00:00Z");

test("a wrong clock never shows a time in the future", () => {
  assert.equal(timeAgo("2026-12-28T18:00:00Z", "tr", NOW), timeAgo("2026-12-28T16:00:00Z", "tr", NOW));
  assert.match(timeAgo("2026-12-28T14:00:00Z", "tr", NOW), /2 sa/);
});

test("text and links from the feeds are made safe", () => {
  assert.equal(esc(`<img src=x onerror="a('b')">`), "&lt;img src=x onerror=&quot;a(&#39;b&#39;)&quot;&gt;");
  assert.equal(safeUrl("javascript:alert(1)"), "");
  assert.equal(safeUrl("https://a.b/c"), "https://a.b/c");
});
