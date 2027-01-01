"use strict";
const test = require("node:test");
const assert = require("node:assert/strict");
const Core = require("../global-search-core.js");

test("normalization handles Arabic diacritics, punctuation and case", () => {
  assert.equal(Core.normalize("مُرَسِّلُ الضَّغْط PT-101"), "مرسل الضغط pt 101");
});

test("exact and title matches rank above broad body matches", () => {
  const rows = [
    { id: "body", title: "Calibration guide", body: "Rosemount 3051 pressure transmitter" },
    { id: "title", title: "Rosemount 3051 pressure transmitter", body: "Field guide" }
  ];
  const results = Core.search(rows, "Rosemount 3051", 10);
  assert.equal(results[0].id, "title");
});

test("all query tokens must match", () => {
  const rows = [
    { id: "a", title: "Pressure transmitter", body: "Rosemount" },
    { id: "b", title: "Pressure gauge", body: "WIKA" }
  ];
  assert.deepEqual(Core.search(rows, "pressure rose", 10).map(x => x.id), ["a"]);
});

test("short queries are ignored and result ordering is deterministic", () => {
  const rows = [
    { id: "b", title: "Pressure transmitter" },
    { id: "a", title: "Pressure transmitter" }
  ];
  assert.deepEqual(Core.search(rows, "P", 10), []);
  assert.deepEqual(Core.search(rows, "pressure transmitter", 10).map(x => x.id), ["b", "a"]);
});
