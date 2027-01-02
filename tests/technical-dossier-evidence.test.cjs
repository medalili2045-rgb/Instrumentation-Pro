"use strict";
const test = require("node:test");
const assert = require("node:assert/strict");
const fs = require("node:fs");
const path = require("node:path");
const vm = require("node:vm");

const source = fs.readFileSync(path.join(__dirname, "..", "technical-dossiers.js"), "utf8");
const sandbox = { window: { InstrumentationProfessionalCatalogue: [] } };
vm.runInNewContext(source, sandbox, { filename: "technical-dossiers.js" });
const dossiers = sandbox.window.InstrumentationTechnicalDossiers;

test("family fallback is not reported as a specialist dossier", () => {
  const familyRecord = {
    id: "family-only-test",
    principle: "Family principle",
    components: "Family components",
    inspection: "Family inspection",
    faults: "Family faults",
    safety: "Family safety",
    detailedParts: [],
    photos: [],
    references: []
  };
  const html = dossiers.renderCoverage(familyRecord, "ar");
  assert.match(html, /دليل عائلي/);
  assert.doesNotMatch(html, /ملف متخصص/);
});

test("specialist profile is distinguished from a family fallback", () => {
  const html = dossiers.renderCoverage({
    id: "pressure-pt",
    detailedParts: [],
    photos: [],
    references: []
  }, "ar");
  assert.match(html, /مثال موديل محدد/);
  assert.doesNotMatch(html, /دليل عائلي/);
});

test("family dossier explicitly retains family-level wording", () => {
  const html = dossiers.render({
    id: "family-only-test",
    name: { ar: "عنصر تجريبي", en: "Test family" },
    principle: "Family principle",
    components: "Family components",
    inspection: "Family inspection",
    faults: "Family faults",
    safety: "Family safety",
    references: []
  }, "ar");
  assert.match(html, /FAMILY \/ FIELD GUIDE/);
  assert.match(html, /على مستوى عائلة الجهاز/);
});
