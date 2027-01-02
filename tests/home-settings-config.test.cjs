"use strict";
const test = require("node:test");
const assert = require("node:assert/strict");
const fs = require("node:fs");
const path = require("node:path");
const configPath = path.join(__dirname, "..", "home-settings-config.js");

test("home category catalogue covers all agreed industrial domains without splitting device workflows", () => {
  assert.ok(fs.existsSync(configPath), "home-settings-config.js must exist");
  const config = require(configPath);
  const ids = config.categories.map(item => item.id);
  for (const id of ["instrumentation", "process-analysis", "control-systems", "actuation-valves", "mechanical-equipment", "piping-fittings", "fasteners-hardware", "electrical", "pneumatic-hydraulic", "safety", "utilities", "calibration-workshop"]) {
    assert.ok(ids.includes(id), "missing home category: " + id);
  }
  for (const id of ["faults", "wiring", "maintenance", "calibration"]) {
    assert.ok(!ids.includes(id), id + " belongs inside an equipment dossier, not as a home category");
  }
});

test("settings preferences are safe, bounded and default to the agreed field-ready profile", () => {
  assert.ok(fs.existsSync(configPath), "home-settings-config.js must exist");
  const config = require(configPath);
  assert.equal(config.defaults.theme, "dark");
  assert.equal(config.defaults.language, "ar");
  assert.equal(config.defaults.units, "metric");\n  assert.equal(config.defaults.searchPriority, "tags");
  assert.equal(config.normalizePreferences({ theme: "unknown", language: "xx", units: "other", fontScale: 9 }).theme, "dark");
  const normalized = config.normalizePreferences({ theme: "field", language: "en", units: "imperial", fontScale: 9, voiceRate: 0.1 });
  assert.equal(normalized.theme, "field");
  assert.equal(normalized.language, "en");
  assert.equal(normalized.units, "imperial");
  assert.equal(normalized.fontScale, 1.25);
  assert.equal(normalized.voiceRate, 0.7);\n  assert.equal(config.normalizePreferences({searchPriority:"names"}).searchPriority, "names");\n  assert.equal(config.normalizePreferences({searchPriority:"invalid"}).searchPriority, "tags");
});
