"use strict";
const test = require("node:test");
const assert = require("node:assert/strict");
const fs = require("node:fs");
const path = require("node:path");

const read = file => fs.readFileSync(path.join(__dirname, "..", file), "utf8");

test("Field Workpack is reachable from navigation and includes all four field registers", () => {
  const html = read("index.html");
  assert.match(html, /data-tab="workpack"/);
  assert.match(html, /id="workpack"/);
  for (const id of ["wpAssetForm", "wpLoopForm", "wpCalibrationForm", "wpPunchForm"]) {
    assert.match(html, new RegExp('id="' + id + '"'));
  }
});

test("Field Workpack scripts are linked, precached and included in the Android bundle", () => {
  const html = read("index.html");
  const sw = read("sw.js");
  const android = read("scripts/prepare-android-web.mjs");
  for (const file of ["field-workpack-core.js", "field-workpack.js"]) {
    assert.ok(html.includes('src="' + file + '"'), "missing script tag: " + file);
    assert.ok(sw.includes("./" + file), "missing PWA cache entry: " + file);
    assert.ok(android.includes('"' + file + '"'), "missing Android bundle entry: " + file);
  }
});

test("Field Workpack exposes safe local-only and non-certificate scope", () => {
  const ui = read("field-workpack.js");
  const html = read("index.html");
  assert.match(ui, /ip_field_workpack_v1/);
  assert.doesNotMatch(ui, /fetch\s*\(/);
  assert.match(html, /ليست? شهادة معايرة|ليس شهادة معايرة|not an approved calibration certificate/i);
});
