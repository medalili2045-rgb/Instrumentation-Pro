"use strict";
const test=require("node:test");
const assert=require("node:assert/strict");
const fs=require("node:fs");
const path=require("node:path");
const vm=require("node:vm");
const root=path.join(__dirname,"..");
const sandbox={window:{},document:{documentElement:{lang:"en"}}};
vm.createContext(sandbox);
for(const file of [
  "professional-catalogue-data.js",
  "professional-catalogue-coverage.js",
  "professional-enrichment.js",
  "professional-arabic-enrichment.js",
  "industrial-equipment-expansion.js",
  "technical-dossiers.js"
]) vm.runInContext(fs.readFileSync(path.join(root,file),"utf8"),sandbox,{filename:file});
const records=sandbox.window.InstrumentationProfessionalCatalogue;
const api=sandbox.window.InstrumentationTechnicalDossiers;
const ids=[
 "mechanical-compressor-screw","mechanical-compressor-reciprocating",
 "mechanical-heat-exchanger-shell-tube","mechanical-heat-exchanger-plate",
 "mechanical-boiler-steam-generator","mechanical-turbine-steam","mechanical-cooling-tower",
 "mechanical-separator","mechanical-pressure-vessel","mechanical-reactor",
 "mechanical-mixer-agitator","mechanical-filter-strainer",
 "automation-motor-induction","automation-generator","automation-transformer",
 "automation-vfd","automation-mcc-switchgear","automation-ups-battery",
 "utilities-instrument-air-system","utilities-steam-condensate-system",
 "safety-fire-gas-system","safety-firefighting-system","mechanical-lifting-hoist-crane"
];
const byId=id=>records.find(item=>item.id===id);

test("industrial equipment expansion adds 23 unique family dossiers",()=>{
 assert.equal(sandbox.window.InstrumentationIndustrialEquipmentExpansion.added,23);
 assert.equal(new Set(records.map(item=>item.id)).size,records.length,"catalogue IDs must remain unique");
 for(const id of ids) assert.ok(byId(id),"missing industrial equipment record: "+id);
});

test("each added equipment dossier has bilingual technical fields and five named functional parts",()=>{
 for(const id of ids){
  const r=byId(id);
  assert.ok(["mechanical","automation","utilities","safety","workshop"].includes(r.category),id+" has unexpected catalogue category");
  assert.ok(r.name?.ar&&r.name?.en&&r.tag&&r.aliases?.length,id+" identity incomplete");
  assert.ok(r.manufacturers?.length&&r.models?.length,id+" brand/model discovery fields missing");
  assert.equal(r.evidenceScope,"family-reference");
  assert.ok(r.scopeNote&&r.scopeNote.includes("exact"));
  for(const key of ["principle","components","inspection","faults","safety"])
   assert.ok(r[key]?.length>60,id+" missing English "+key);
  for(const key of ["principle","components","inspection","faults","safety"])
   assert.ok(r.arabicTechnical?.[key]?.length>60,id+" missing Arabic "+key);
  assert.equal(r.detailedParts.length,5,id+" must expose five named components");
  for(const p of r.detailedParts){
   assert.ok(p.en?.length>=3,id+" part missing English label");
   assert.ok(p.ar?.length>=2,id+" part missing Arabic label");
   assert.ok(p.functionEn?.length>10,id+" part missing English function");
   assert.ok(p.functionAr?.length>10,id+" part missing Arabic function");
  }
  assert.ok(r.references.length>0,id+" needs source references");
  for(const source of r.references) assert.match(source.url,/^https:\/\//,id+" has a non-HTTPS source");
  assert.ok(api.searchText(id).length>100,id+" dossier is not searchable");
  assert.match(api.render(r,"en"),/family|FAMILY|technical/i,id+" dossier renderer returned no family guidance");
 }
});

test("utilities, safety and workshop records appear under their own home domains",()=>{
 const config=require(path.join(root,"home-settings-config.js"));
 const categories=Object.fromEntries(config.categories.map(item=>[item.id,item]));
 assert.ok(categories.utilities.subcategories.some(item=>item[0]==="utilities"));
 assert.ok(categories.safety.subcategories.some(item=>item[0]==="safety"));
 assert.ok(categories["calibration-workshop"].subcategories.some(item=>item[0]==="workshop"));
 assert.equal(byId("utilities-instrument-air-system").category,"utilities");
 assert.equal(byId("safety-fire-gas-system").category,"safety");
 assert.equal(byId("mechanical-lifting-hoist-crane").category,"workshop");
});
test("equipment relationships connect process, utilities, electrical drives and safety both ways",()=>{
 const pairs=[
  ["mechanical-compressor-screw","utilities-instrument-air-system"],
  ["mechanical-heat-exchanger-shell-tube","mechanical-heat-exchanger-plate"],
  ["mechanical-boiler-steam-generator","utilities-steam-condensate-system"],
  ["mechanical-turbine-steam","mechanical-boiler-steam-generator"],
  ["mechanical-mixer-agitator","mechanical-reactor"],
  ["automation-motor-induction","mechanical-pump-cent"],
  ["automation-vfd","automation-motor-induction"],
  ["automation-mcc-switchgear","automation-transformer"],
  ["safety-fire-gas-system","analysis-gd"],
  ["safety-firefighting-system","mechanical-pump-cent"]
 ];
 for(const [a,b] of pairs){
  assert.ok(byId(a)?.relatedIds?.includes(b),a+" must link to "+b);
  assert.ok(byId(b)?.relatedIds?.includes(a),b+" must link back to "+a);
 }
});

test("catalogue UI exposes manufacturers and product families as separate discovery levels",()=>{
 const ui=fs.readFileSync(path.join(root,"professional-catalogue.js"),"utf8");
 assert.match(ui,/brands:"Manufacturers \/ brands"/);
 assert.match(ui,/brands:"الشركات المصنعة"/);
 assert.match(ui,/r\.manufacturers/);
 assert.match(ui,/tr\("brands"\)/);
 assert.match(ui,/tr\("models"\)/);
 assert.match(ui,/\[displayName\(r\),\.\.\.brands,\.\.\.models\]/);
});
