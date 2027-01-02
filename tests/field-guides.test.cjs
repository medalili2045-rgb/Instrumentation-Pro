const test = require("node:test");
const assert = require("node:assert/strict");
const guides = require("../field-guides.js");

test("field guide library contains the expected practical topics", () => {
  const ids = new Set(guides.map(guide => guide.id));
  for (const id of ["loop-check", "dp-impulse-lines", "control-valve", "temperature-sensors", "hart-commissioning", "gas-detection", "analyzer-sampling", "analog-io-modules", "hazardous-area-is", "instrument-air", "sis-proof-testing", "pid-reading", "instrument-commissioning"]) {
    assert.ok(ids.has(id), "missing guide: " + id);
  }
});

test("every field guide has complete bilingual content and sourced references", () => {
  assert.ok(guides.length >= 8);
  for (const guide of guides) {
    assert.match(guide.id, /^[a-z0-9-]+$/);
    for (const key of ["ar", "en"]) {
      assert.equal(typeof guide.title[key], "string");
      assert.ok(guide.title[key].trim().length >= 8);
      assert.equal(typeof guide.summary[key], "string");
      assert.ok(guide.summary[key].trim().length >= 20);
      assert.equal(typeof guide.warning[key], "string");
      assert.ok(guide.warning[key].trim().length >= 20);
    }
    assert.ok(Array.isArray(guide.sections) && guide.sections.length >= 3);
    for (const section of guide.sections) {
      for (const key of ["ar", "en"]) {
        assert.ok(section.heading[key] && section.heading[key].trim().length >= 3);
        assert.ok(Array.isArray(section.points[key]) && section.points[key].length >= 2);
        assert.ok(section.points[key].every(point => typeof point === "string" && point.trim().length >= 12));
      }
    }
    assert.ok(Array.isArray(guide.sources) && guide.sources.length >= 1);
    assert.ok(guide.sources.every(source => /^https:\/\//.test(source.url) && source.title));
  }
});

test("field guide content marks safety functions and live-process boundaries", () => {
  const safety = guides.find(guide => guide.id === "sis-proof-testing");
  const pid = guides.find(guide => guide.id === "pid-reading");
  const commissioning = guides.find(guide => guide.id === "instrument-commissioning");
  assert.ok(pid.warning.en.includes("approved drawing"));
  assert.ok(commissioning.warning.en.includes("LOTO"));
  assert.ok(commissioning.sections.some(section => section.heading.en.includes("Handover")));
  const loop = guides.find(guide => guide.id === "loop-check");
  assert.ok(safety.warning.ar.includes("تجاوز") || safety.warning.ar.includes("تعطيل"));
  assert.ok(loop.warning.ar.includes("حية"));
});


test("field guides render as dedicated modal records rather than expanding below the list", () => {
  const fs = require("node:fs");
  const source = fs.readFileSync(require.resolve("../field-guides.js"), "utf8");
  assert.match(source, /data-open-guide/);
  assert.match(source, /recordDialogContent/);
  assert.match(source, /showModal\(\)/);
  assert.match(source, /guide-dialog-sections/);
});


test("open field guide remains bilingual when interface language changes", () => {
  const fs = require("node:fs");
  const source = fs.readFileSync(require.resolve("../field-guides.js"), "utf8");
  assert.match(source, /activeGuideId/);
  assert.match(source, /content\?\.dataset\.contentType === "field-guide"/);
});
