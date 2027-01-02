const test = require("node:test");
const assert = require("node:assert/strict");
const fs = require("node:fs");
const path = require("node:path");

const root = path.join(__dirname, "..");
const read = file => fs.readFileSync(path.join(root, file), "utf8");

test("Instrumentation Pro UI contains no retired Vayron observer entry", () => {
  const html = read("index.html");
  assert.doesNotMatch(html, /vayron|observer/i);
  assert.doesNotMatch(html, /data-tab=["']vayron|data-go=["']vayron|id=["']vayron/i);
});

test("retired observer script is not loaded, cached, or packaged for Android", () => {
  const html = read("index.html");
  const sw = read("sw.js");
  const android = read("scripts/prepare-android-web.mjs");
  assert.doesNotMatch(html, /vayron-observer\.js/i);
  assert.doesNotMatch(sw, /vayron-observer\.js/i);
  assert.doesNotMatch(android, /vayron-observer\.js/i);
  assert.equal(fs.existsSync(path.join(root, "vayron-observer.js")), false);
});

test("previous opt-in observer data is removed from this device on app startup", () => {
  const app = read("app.js");
  assert.match(app, /localStorage\?\.removeItem\("instrumentationpro\.vayron-observer\.v1"\)/);
});

test("Android package checks no longer require the retired observer asset", () => {
  assert.doesNotMatch(read("tests/android-package.test.cjs"), /vayron-observer/i);
});
