"use strict";
const test = require("node:test");
const assert = require("node:assert/strict");
const fs = require("node:fs");
const vm = require("node:vm");
const path = require("node:path");

const sandbox = {
  window: {},
  document: { documentElement: { lang: "ar" } },
  console
};
vm.createContext(sandbox);

for (const file of ["professional-catalogue-data.js", "professional-enrichment.js"]) {
  vm.runInContext(
    fs.readFileSync(path.join(__dirname, "..", file), "utf8"),
    sandbox,
    { filename: file }
  );
}

const records = sandbox.window.InstrumentationProfessionalCatalogue;
const enrichment = sandbox.window.InstrumentationProfessionalEnrichment;
const byId = id => records.find(record => record.id === id);

test("visual enrichment loads after the 127-record catalogue", () => {
  assert.equal(records.length, 127);
  assert.equal(enrichment.recordCount, 127);
  assert.equal(enrichment.version, "1.1.0");
  assert.equal(new Set(records.map(record => record.id)).size, records.length);
});

test("every catalogue record receives a labelled SVG identification drawing", () => {
  for (const record of records) {
    assert.match(record.drawingSvg, /^<svg /, "missing drawing: " + record.id);
    assert.match(record.symbolSvg, /^<svg /, "missing symbol/reference: " + record.id);
    assert.ok(record.detailedParts.length > 0, "missing component list: " + record.id);
    assert.ok(record.recordCompleteness.partsTotal > 0, "missing completeness metadata: " + record.id);
  }
});

test("priority field instruments include detailed bilingual component labels", () => {
  const expectations = [
    ["pressure-pt", 6, "Sensor module / diaphragm"],
    ["pressure-pdt", 5, "High-pressure port (HP)"],
    ["temperature-te-rtd", 5, "Platinum sensing element"],
    ["temperature-te-tc", 4, "Thermocouple junction"],
    ["level-lt-radar", 5, "Antenna / lens"],
    ["flow-ft-mag", 5, "Measuring electrodes"],
    ["switches-px-ind", 5, "Sensing face"],
    ["switches-pickup", 5, "Pickup coil"],
    ["valves-fcv", 6, "Actuator diaphragm / piston"],
    ["valves-pos", 6, "I/P transducer"],
    ["piping-flange-joint", 5, "Stud bolts"],
    ["bolting-stud-b7", 4, "Grade / heat identification"],
    ["automation-plc", 6, "CPU"]
  ];
  for (const [id, minimum, label] of expectations) {
    const record = byId(id);
    assert.ok(record, "missing record: " + id);
    assert.ok(record.detailedParts.length >= minimum, "too few detailed parts: " + id);
    assert.ok(record.detailedParts.some(part => part.en === label), "missing component label: " + id + " / " + label);
    assert.ok(record.detailedParts.every(part => part.ar), "missing Arabic component name: " + id);
  }
});

test("similar-device links point to existing catalogue records", () => {
  const ids = new Set(records.map(record => record.id));
  for (const record of records) {
    for (const relatedId of record.relatedIds) {
      assert.ok(ids.has(relatedId), "broken related-device link: " + record.id + " -> " + relatedId);
    }
  }
  assert.ok(byId("pressure-pt").relatedIds.includes("pressure-pdt"));
  assert.ok(byId("switches-px-ind").relatedIds.includes("switches-px-cap"));
  assert.ok(byId("bolting-stud-b7").relatedIds.includes("bolting-stud-b7m"));
});

test("priority comparisons distinguish similar measurement principles", () => {
  for (const id of ["pressure-pt", "pressure-pdt", "temperature-te-rtd", "level-lt-radar",
    "flow-ft-mag", "switches-px-ind", "switches-pickup", "valves-fcv", "valves-pos",
    "bolting-stud-b7", "piping-flange-joint"]) {
    const record = byId(id);
    assert.ok(record.comparisonNote?.ar && record.comparisonNote?.en, "missing comparison: " + id);
  }
});

test("curated images carry traceable source, caption and licence metadata", () => {
  for (const id of ["pressure-pg", "valves-fcv", "switches-px-ind", "flow-ft-mag",
    "piping-flange-joint", "mechanical-pump-cent"]) {
    const record = byId(id);
    assert.ok(record.photos.length > 0, "missing curated visual: " + id);
    for (const photo of record.photos) {
      assert.match(photo.url, /^https:\/\//);
      assert.match(photo.sourceUrl, /^https:\/\//);
      assert.ok(photo.alt && photo.caption && photo.source && photo.license);
      assert.ok(["specific-model", "product-family", "application", "comparison-only"].includes(photo.kind));
    }
  }
});

test("manufacturer and standards links are retained as labelled references", () => {
  for (const id of ["pressure-pt", "valves-pos", "flow-ft-mag", "bolting-stud-b7", "piping-flg-wn"]) {
    const record = byId(id);
    assert.ok(record.manufacturerPages.length > 0, "missing manufacturer/standard links: " + id);
    for (const [, url] of record.manufacturerPages) assert.match(url, /^https:\/\//);
  }
});

test("simplified instrument bubble is not mislabelled as an official ISA drawing", () => {
  const pt = byId("pressure-pt");
  const bolt = byId("bolting-stud-b7");
  assert.equal(pt.symbolIsIsaBubble, true);
  assert.equal(bolt.symbolIsIsaBubble, false);
  assert.match(enrichment.tr("tagNote"), /ISA-5\.1/);
});
