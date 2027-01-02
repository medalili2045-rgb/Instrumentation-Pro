"use strict";
const test = require("node:test");
const assert = require("node:assert/strict");
const fs = require("node:fs");
const vm = require("node:vm");
const path = require("node:path");
const root = path.join(__dirname, "..");
const sandbox = {
  window: {},
  document: { documentElement: { lang: "ar" }, readyState: "loading", addEventListener() {} },
  console
};
vm.createContext(sandbox);
for (const file of ["professional-catalogue-data.js","professional-arabic-enrichment.js","professional-enrichment.js","transmitter-center.js"]) {
  vm.runInContext(fs.readFileSync(path.join(root, file), "utf8"), sandbox, { filename:file });
}
const api = sandbox.window.InstrumentationTransmitterCenter;
const records = sandbox.window.InstrumentationProfessionalCatalogue;

test("transmitter centre covers five primary families and 17 transmitter types", () => {
  assert.ok(api);
  assert.equal(api.version, "1.0.0");
  assert.equal(api.definitions.length, 17);
  for (const family of ["pressure","temperature","level","flow","analysis"]) assert.ok(api.definitions.some(x=>x.group===family));
});
test("every card is linked to an existing bilingual catalogue record and model index", () => {
  for (const d of api.definitions) {
    const r=records.find(x=>x.id===d.id);
    assert.ok(r, "missing record "+d.id);
    assert.ok(r.name.ar&&r.name.en&&r.models.length>0);
    assert.ok(r.principle&&r.components&&r.inspection&&r.faults&&r.safety);
  }
});
test("every transmitter has a dedicated illustrative SVG and bilingual troubleshooting cases", () => {
  for(const d of api.definitions) {
    const svg=api.renderIllustration(d.id);
    assert.match(svg,/^<svg/);
    assert.match(svg,/linearGradient/);
    assert.match(svg,/tx-beam/);
    assert.doesNotMatch(svg,/<script|https?:\/\//i);
    const rows=api.diagnostics[d.id];
    assert.ok(rows?.length,"missing diagnostics "+d.id);
    for(const row of rows) for(const item of row) assert.ok(item.ar&&item.en);
  }
});
test("AMS Trex guidance sets HART/Fieldbus and DD revision compatibility boundaries", () => {
  assert.match(api.toolGuide.trex.en,/HART/);
  assert.match(api.toolGuide.trex.en,/FOUNDATION Fieldbus/);
  assert.match(api.toolGuide.trex.en,/DD\/device revision/);
  assert.match(api.toolGuide.notTrex.en,/pressure source/);
  assert.match(api.toolGuide.notTrex.en,/RTD\/TC simulator/);
});
test("web, PWA, Android and CI wiring include the new centre and preferences", () => {
  const h=fs.readFileSync(path.join(root,"index.html"),"utf8");
  const sw=fs.readFileSync(path.join(root,"sw.js"),"utf8");
  const a=fs.readFileSync(path.join(root,"scripts/prepare-android-web.mjs"),"utf8");
  const w=fs.readFileSync(path.join(root,".github/workflows/validate.yml"),"utf8");
  assert.match(h,/data-tab="transmitters"/);
  assert.match(h,/id="transmitters"/);
  assert.match(h,/data-tab="settings"/);
  assert.match(h,/src="transmitter-center.js"/);
  assert.match(h,/href="transmitter-center.css"/);
  assert.match(sw,/instr-pro-v3\.23\.0/);
  assert.match(sw,/"\.\/transmitter-center\.js"/);
  assert.match(sw,/"\.\/transmitter-center\.css"/);
  assert.match(a,/"transmitter-center\.js"/);
  assert.match(a,/"transmitter-center\.css"/);
  assert.match(w,/node --check transmitter-center\.js/);
});
