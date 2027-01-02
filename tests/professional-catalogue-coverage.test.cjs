"use strict";
const test=require("node:test");
const assert=require("node:assert/strict");
const fs=require("node:fs");
const path=require("node:path");
const vm=require("node:vm");
const root=path.join(__dirname,"..");
const coveragePath=path.join(root,"professional-catalogue-coverage.js");
const added=["piping-thread-npt","piping-thread-nptf","piping-thread-bspt","piping-thread-bspp","piping-thread-metric","piping-thread-un-unf","piping-nps-dimension","piping-dimensions-od-id","piping-nipple","piping-union-coupling","piping-adapters-bushings-plugs-caps","piping-compression-tube-fittings","piping-ferrules-single-double","piping-bulkhead-tube-connectors","piping-hydraulic-jic-37","piping-hydraulic-sae-orb","piping-hydraulic-orfs","piping-hydraulic-bsp-metric-npt-adapters","piping-hydraulic-quick-disconnect-hose","piping-branch-olets","piping-elbows-tees-reducers-crosses","piping-gaskets-and-sealing","bolting-circlips-pins-keys","bolting-o-rings-springs-rivets","mechanical-bearings-bushings","pneumatic-air-preparation-cylinders","hydraulic-hpu-valves-accumulators","hydraulic-valve-actuator"];
function load(){assert.ok(fs.existsSync(coveragePath),"professional-catalogue-coverage.js must exist");const sandbox={window:{}};for(const file of ["professional-catalogue-data.js","professional-catalogue-coverage.js"])vm.runInNewContext(fs.readFileSync(path.join(root,file),"utf8"),sandbox,{filename:file});return sandbox.window.InstrumentationProfessionalCatalogue;}
test("expanded coverage adds distinct thread standards, pipe/tube fittings and small mechanical components",()=>{
 const records=load();const ids=records.map(r=>r.id);assert.equal(new Set(ids).size,ids.length,"coverage additions must not create duplicate record IDs");
 for(const id of added){const r=records.find(x=>x.id===id);assert.ok(r,"missing coverage record: "+id);assert.ok(r.category&&r.tag&&r.name?.ar&&r.name?.en);assert.ok(Array.isArray(r.aliases)&&Array.isArray(r.models)&&Array.isArray(r.manufacturers)&&Array.isArray(r.modelCodes));assert.ok(r.principle&&r.components&&r.inspection&&r.faults&&r.safety);assert.ok(r.references.length>0,"missing source references: "+id);for(const ref of r.references)assert.match(ref.url,/^https:\/\//,"invalid source URL: "+id);assert.equal(r.evidenceScope,"family-reference");assert.ok(r.arabicTechnical&&r.arabicTechnicalScope);for(const key of ["principle","components","inspection","faults","safety"])assert.ok(r.arabicTechnical[key]?.length>=70,"Arabic technical field incomplete: "+id+" / "+key);}
});
test("thread standards, nominal pipe size and tube OD/ID remain distinct concepts",()=>{
 const rows=load();const get=id=>rows.find(r=>r.id===id);
 assert.match(get("piping-thread-npt").principle,/B1\.20\.1/);
 assert.match(get("piping-thread-bspt").principle,/ISO 7-1/);
 assert.match(get("piping-thread-bspp").principle,/ISO 228-1/);
 assert.notEqual(get("piping-thread-npt").id,get("piping-thread-bspt").id);
 assert.match(get("piping-dimensions-od-id").principle,/OD|Outside Diameter/);
 assert.match(get("piping-nps-dimension").principle,/nominal pipe size|NPS/i);
 assert.match(get("piping-thread-bspp").safety,/seal|sealing/i);
});

test("hydraulic valve actuation is represented separately from the hydraulic power-unit family",()=>{
 const records=load();const r=records.find(x=>x.id==="hydraulic-valve-actuator");
 assert.ok(r,"hydraulic valve actuator family record missing");
 assert.equal(r.category,"valves");
 assert.equal(r.evidenceScope,"family-reference");
 assert.match(r.principle,/linear or part-turn motion/);
 assert.match(r.components,/directional control valve/);
 assert.match(r.safety,/depressurize/i);
 assert.ok(r.references.some(ref=>ref.url.includes("rotork.com")));
 assert.ok(r.references.some(ref=>ref.url.includes("parker.com")));
 assert.equal(r.models.length,0,"a generic family reference must not invent exact model variants");
});
