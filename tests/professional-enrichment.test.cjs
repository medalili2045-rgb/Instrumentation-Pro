"use strict";
const test = require("node:test");
const assert = require("node:assert/strict");
const fs = require("node:fs");
const vm = require("node:vm");
const path = require("node:path");

const sandbox = {
  window: {},
  document: { documentElement: { lang: "ar" }, getElementById(){ return null; } },
  console
};
vm.createContext(sandbox);

for (const file of ["engineering-visuals.js", "professional-catalogue-data.js", "professional-catalogue-coverage.js", "professional-enrichment.js"]) {
  vm.runInContext(
    fs.readFileSync(path.join(__dirname, "..", file), "utf8"),
    sandbox,
    { filename: file }
  );
}

const records = sandbox.window.InstrumentationProfessionalCatalogue;
const enrichment = sandbox.window.InstrumentationProfessionalEnrichment;
const byId = id => records.find(record => record.id === id);

test("visual enrichment loads after the expanded 161-record catalogue", () => {
  assert.equal(records.length, 161);
  assert.equal(enrichment.recordCount, 161);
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


test("all 161 catalogue records have Arabic-English component labels", () => {
  assert.equal(records.length,161);
  const missing=[];
  for(const record of records){
    assert.ok(record.detailedParts.length>0,"empty component list: "+record.id);
    for(const part of record.detailedParts){
      if(!part.ar || !part.en) missing.push(record.id+" / "+part.en);
    }
  }
  assert.deepEqual(missing,[]);
});

test("priority instrument records reuse detailed engineering cutaway drawings", () => {
  const expected = [
    ["pressure-pt","pressure-cutaway"],
    ["valves-fcv","control-valve-cutaway"],
    ["valves-pos","control-valve-cutaway"],
    ["flow-ft-mag","mag-flowmeter"],
    ["level-lt-radar","radar-level-tank"]
  ];
  for (const [recordId, modelId] of expected) {
    const record=byId(recordId);
    assert.ok(record.drawingSvg.includes("role="), "missing accessible cutaway SVG: "+recordId);
    assert.equal(record.drawingSource,"original-engineering-cutaway");
    assert.ok(record.drawingConcept?.ar && record.drawingConcept?.en);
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
    ["automation-plc", 6, "CPU"],
    ["flow-fe-orifice", 6, "Orifice plate body"],
    ["flow-ft-coriolis", 5, "Measuring tube(s)"],
    ["switches-px-cap", 4, "Sensing electrode"],
    ["switches-px-photo", 4, "Emitter / light source"],
    ["level-ls-vib", 4, "Vibrating fork tines"],
    ["valves-cv-bfly", 5, "Disc"],
    ["valves-cv-gate", 5, "Gate / wedge"],
    ["valves-cv-check", 4, "Disc / flap / ball"],
    ["piping-flg-wn", 5, "Weld neck"],
    ["piping-flg-bl", 4, "Blind flange body"],
    ["piping-gsk-sw", 5, "Metal winding"],
    ["analysis-gd", 5, "Sensor element"],
    ["analysis-ait-ph", 5, "Glass measuring electrode"],
    ["automation-ao", 4, "Output channel"],
    ["automation-barrier", 4, "Field-side terminals"]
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
  const categoryCounts = new Map();
  for (const record of records) categoryCounts.set(record.category, (categoryCounts.get(record.category)||0)+1);
  for (const record of records) {
    if (categoryCounts.get(record.category)>1) {
      assert.ok(record.relatedIds.length>0, "same-category comparison links missing: " + record.id);
    }
  }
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
  for (const id of ["pressure-pg", "pressure-pdt", "temperature-te-rtd", "valves-fcv", "switches-px-ind", "flow-ft-mag", "flow-ft-coriolis", "flow-fe-orifice", "temperature-te-tc",
    "piping-flange-joint", "mechanical-pump-cent", "level-lt-dp", "level-lt-radar", "bolting-stud-b7", "bolting-nut-2h", "valves-pos"]) {
    const record = byId(id);
    assert.ok(record.photos.length > 0, "missing curated visual: " + id);
    for (const photo of record.photos) {
      assert.match(photo.url, /^https:\/\//);
      assert.match(photo.sourceUrl, /^https:\/\//);
      assert.ok(photo.alt && photo.caption && photo.source && photo.license);
      assert.ok(["specific-model", "product-family", "application", "comparison-only", "diagram"].includes(photo.kind));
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

test("common mechanical and electrical part names are translated when mapped", () => {
  const partMap = [
    ["body", "جسم الجهاز"], ["shaft", "العمود"], ["cable gland", "جلاند الكابل"],
    ["terminal box", "صندوق أطراف التوصيل"], ["studs", "مسامير الربط الملولبة"],
    ["nuts", "الصواميل"], ["washers", "الوردات"], ["gearbox", "علبة التروس"],
    ["coalescing filter", "مرشح تجميعي"], ["backplane", "اللوحة الخلفية"]
  ];
  for (const [source, expected] of partMap) {
    assert.equal(enrichment.translatePart(source), expected, "missing Arabic part label: " + source);
  }
});

test("additional photos are correctly typed as family or application visuals", () => {
  assert.equal(byId("pressure-pdt").photos.at(-1).kind, "product-family");
  assert.equal(byId("temperature-te-rtd").photos.length,2);
  assert.equal(byId("temperature-te-rtd").photos[0].source,"Bitjungle");
  assert.equal(byId("temperature-te-rtd").photos[1].source,"Suyash Dwivedi");
  assert.equal(byId("temperature-te-tc").photos.at(-1).kind, "application");
  assert.equal(byId("flow-ft-coriolis").photos.at(-1).kind, "product-family");
  assert.equal(byId("flow-fe-orifice").photos.at(-1).kind, "specific-model");
  assert.equal(byId("valves-pos").photos.at(-1).kind, "diagram");
  assert.ok(byId("pressure-pt").photos.some(photo => photo.source === "Hannes Grobe" && photo.kind === "specific-model"));
  assert.ok(byId("pressure-pdt").photos.some(photo => photo.source === "Bitjungle" && photo.kind === "product-family"));
  assert.ok(byId("level-lt-dp").photos.some(photo => photo.source === "Bitjungle" && photo.kind === "application"));
  assert.ok(byId("level-lt-radar").photos.some(photo => photo.source === "Steve Mueller 1919"));
  assert.ok(byId("valves-pos").photos.some(photo => photo.source === "Bitjungle" && photo.kind === "product-family"));
  assert.ok(byId("bolting-stud-b7").photos.some(photo => photo.source === "Jibiki" && photo.license === "Public domain"));
  assert.ok(byId("bolting-nut-2h").photos.some(photo => photo.source === "Gausanchennai"));
});

test("simplified instrument bubble is not mislabelled as an official ISA drawing", () => {
  const pt = byId("pressure-pt");
  const bolt = byId("bolting-stud-b7");
  assert.equal(pt.symbolIsIsaBubble, true);
  assert.equal(bolt.symbolIsIsaBubble, false);
  assert.match(enrichment.tr("tagNote"), /ISA-5\.1/);
});
