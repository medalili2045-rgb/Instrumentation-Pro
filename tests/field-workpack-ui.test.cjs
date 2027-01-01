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


test("print view includes project identity and prepared-by details outside editable forms", () => {
  const html = read("index.html");
  const css = read("styles.css");
  assert.match(html, /id="wpPrintMeta"/);
  assert.match(css, /workpack-print-meta/);
});

test("saved workpack records expose their structured fields for review and handover", () => {
  const ui = read("field-workpack.js");
  assert.match(ui, /workpack-record-details/);
  assert.match(ui, /fieldLabel/);
});

test("CSV export carries project, area and preparer metadata with every row", () => {
  const ui = read("field-workpack.js");
  assert.match(ui, /project: state\.data\.meta\.project/);
  assert.match(ui, /area: state\.data\.meta\.area/);
  assert.match(ui, /preparedBy: state\.data\.meta\.preparedBy/);
});
