"use strict";
const test = require("node:test");
const assert = require("node:assert/strict");
const {
  createEmptyWorkpack,
  normalizeWorkpack,
  evaluateCalibration,
  toCSV
} = require("../field-workpack-core.js");

test("creates the complete versioned workpack schema", () => {
  assert.deepEqual(createEmptyWorkpack(), {
    schemaVersion: 1,
    meta: { project: "", area: "", preparedBy: "" },
    assets: [],
    loopChecks: [],
    calibrations: [],
    punchItems: []
  });
});

test("recovers safely from missing, malformed and obsolete local data", () => {
  assert.deepEqual(normalizeWorkpack(null), createEmptyWorkpack());
  assert.deepEqual(normalizeWorkpack("{broken"), createEmptyWorkpack());
  const recovered = normalizeWorkpack({
    schemaVersion: 0,
    meta: { project: "Unit A" },
    assets: [{ id: "A-1", tag: "PT-101" }, null, { tag: "missing-id" }],
    loopChecks: "not-an-array",
    calibrations: [],
    punchItems: []
  });
  assert.equal(recovered.schemaVersion, 1);
  assert.equal(recovered.meta.project, "Unit A");
  assert.equal(recovered.assets.length, 1);
  assert.deepEqual(recovered.loopChecks, []);
});

test("calculates five as-found points and passes inside engineering-unit tolerance", () => {
  const result = evaluateCalibration({
    lrv: 0,
    urv: 100,
    tolerance: 0.5,
    asFound: [0, 25.1, 50, 74.8, 100]
  });
  assert.equal(result.valid, true);
  assert.equal(result.status, "pass");
  assert.deepEqual(result.results.map(point => point.percent), [0, 25, 50, 75, 100]);
  assert.deepEqual(result.results.map(point => point.expected), [0, 25, 50, 75, 100]);
  assert.equal(result.maxAbsError, 0.2);
});

test("fails when any as-found point exceeds the entered tolerance", () => {
  const result = evaluateCalibration({
    lrv: 0,
    urv: 100,
    tolerance: 0.5,
    asFound: [0, 25, 50.8, 75, 100]
  });
  assert.equal(result.valid, true);
  assert.equal(result.status, "fail");
  assert.equal(result.maxAbsError, 0.8);
});

test("supports descending engineering ranges without reversing signed errors", () => {
  const result = evaluateCalibration({
    lrv: 100,
    urv: 0,
    tolerance: 1,
    asFound: [100, 75, 50, 25, 0]
  });
  assert.equal(result.valid, true);
  assert.equal(result.status, "pass");
  assert.deepEqual(result.results.map(point => point.expected), [100, 75, 50, 25, 0]);
});

test("rejects equal endpoints, negative tolerance and incomplete or nonnumeric points", () => {
  for (const input of [
    { lrv: 10, urv: 10, tolerance: 1, asFound: [10, 10, 10, 10, 10] },
    { lrv: 0, urv: 100, tolerance: -1, asFound: [0, 25, 50, 75, 100] },
    { lrv: 0, urv: 100, tolerance: 1, asFound: [0, 25, 50, 75] },
    { lrv: 0, urv: 100, tolerance: 1, asFound: [0, 25, "bad", 75, 100] }
  ]) {
    const result = evaluateCalibration(input);
    assert.equal(result.valid, false);
    assert.equal(result.status, "invalid");
    assert.ok(result.errors.length > 0);
  }
});

test("CSV output quotes commas, quotes and line breaks without losing Unicode", () => {
  const csv = toCSV([{ tag: "PT-101", note: "valve, \"A\"\nتم التحقق" }], ["tag", "note"]);
  assert.equal(csv, '\uFEFFtag,note\r\nPT-101,"valve, ""A""\nتم التحقق"');
});
