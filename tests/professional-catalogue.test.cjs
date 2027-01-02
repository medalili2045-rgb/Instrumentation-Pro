"use strict";
const test = require("node:test");
const assert = require("node:assert/strict");
const fs = require("node:fs");
const vm = require("node:vm");
const path = require("node:path");

const sandbox = {
  window: {},
  document: { readyState: "loading", addEventListener() {} },
  console
};
vm.createContext(sandbox);
vm.runInContext(
  fs.readFileSync(path.join(__dirname, "../professional-catalogue-data.js"), "utf8"),
  sandbox,
  { filename: "professional-catalogue-data.js" }
);
vm.runInContext(
  fs.readFileSync(path.join(__dirname, "../professional-catalogue-coverage.js"), "utf8"),
  sandbox,
  { filename: "professional-catalogue-coverage.js" }
);
vm.runInContext(
  fs.readFileSync(path.join(__dirname, "../technical-dossiers.js"), "utf8"),
  sandbox,
  { filename: "technical-dossiers.js" }
);
vm.runInContext(
  fs.readFileSync(path.join(__dirname, "../professional-enrichment.js"), "utf8"),
  sandbox,
  { filename: "professional-enrichment.js" }
);
vm.runInContext(
  fs.readFileSync(path.join(__dirname, "../professional-catalogue.js"), "utf8"),
  sandbox,
  { filename: "professional-catalogue.js" }
);
vm.runInContext(
  fs.readFileSync(path.join(__dirname, "../transmitter-center.js"), "utf8"),
  sandbox,
  { filename: "transmitter-center.js" }
);
const records = sandbox.window.InstrumentationProfessionalCatalogue;
const search = sandbox.window.InstrumentationCatalogueSearch;

test("expanded catalogue has broad industrial coverage", () => {
  assert.ok(records.length >= 80, "catalogue should contain at least 80 records");
  for (const category of ["pressure","temperature","level","flow","analysis","switches","valves","piping","mechanical","bolting","automation","speed","calibration"]) {
    assert.ok(records.some(record => record.category === category), "missing category: " + category);
  }
});

test("every catalogue record has a stable unique identifier and core fields", () => {
  const ids = records.map(record => record.id);
  assert.equal(new Set(ids).size, ids.length, "duplicate record ids found");
  for (const record of records) {
    assert.ok(record.category && record.tag, "record needs a category and tag: " + record.id);
    assert.ok(record.name && record.name.en && record.name.ar, "record needs bilingual names: " + record.id);
    assert.ok(Array.isArray(record.aliases), "record needs searchable aliases: " + record.id);
    assert.ok(Array.isArray(record.models), "record needs a model-family array: " + record.id);
    assert.ok(Array.isArray(record.manufacturers) && Array.isArray(record.modelCodes), "record needs manufacturer/model index fields: " + record.id);
    assert.ok(Array.isArray(record.partNumbers) && Array.isArray(record.orderCodes), "record needs explicit code lookup fields: " + record.id);
    assert.ok(record.principle && record.components && record.inspection && record.faults && record.safety,
      "record needs technical and safety content: " + record.id);
    for (const ref of record.references) {
      assert.match(ref.url, /^https:\/\//, "reference must use HTTPS: " + record.id);
    }
  }
});


test("new thread standards, tube fittings, small hardware and fluid-power families are searchable",()=>{
  const byId=id=>records.find(record=>record.id===id);
  for(const [id,q] of [
    ["piping-thread-npt","NPT"],["piping-thread-nptf","Dryseal"],["piping-thread-bspt","BSPT"],
    ["piping-thread-bspp","BSPP"],["piping-thread-metric","M12x1.5"],["piping-thread-un-unf","UNF adapter"],
    ["piping-nps-dimension","NPS 2"],["piping-dimensions-od-id","12mm OD tube"],
    ["piping-nipple","Close Nipple"],["piping-union-coupling","Half Union"],
    ["piping-adapters-bushings-plugs-caps","Hex Bushing"],
    ["piping-adapters-bushings-plugs-caps",'1/2" NPT Male × 12mm OD Tube'],["piping-compression-tube-fittings","Double Ferrule"],
    ["piping-ferrules-single-double","Front Ferrule"],["piping-bulkhead-tube-connectors","Bulkhead Connector"],
    ["piping-hydraulic-jic-37","37 degree flare"],["piping-hydraulic-sae-orb","SAE ORB"],
    ["piping-hydraulic-orfs","ORFS"],["piping-hydraulic-bsp-metric-npt-adapters","BSP hydraulic adapter"],
    ["piping-hydraulic-quick-disconnect-hose","Quick Disconnect"],["piping-branch-olets","Weldolet"],
    ["piping-elbows-tees-reducers-crosses","Concentric Reducer"],["piping-gaskets-and-sealing","O-Ring"],
    ["bolting-circlips-pins-keys","Circlip"],["bolting-o-rings-springs-rivets","Helicoil"],
    ["mechanical-bearings-bushings","bearing"],["pneumatic-air-preparation-cylinders","FRL"],
    ["hydraulic-hpu-valves-accumulators","Hydraulic Power Unit"]
  ])assert.ok(search.scoreRecord(byId(id),q)>0,id+" did not match "+q);
});

test("unified index removes exact duplicate entries across existing catalogues", () => {
  sandbox.window.InstrumentationBaseCatalogue = [{
    tag:"PT", name:"Pressure Transmitter", ar:"مرسل ضغط", cat:"pressure",
    principle:{ar:"",en:""}, checks:{ar:"",en:""}, notes:{ar:"",en:""}
  }];
  sandbox.window.InstrumentationExtendedCatalogue = [{
    tag:"PT", en:"Pressure Transmitter", ar:"مرسل ضغط",
    principleEn:"duplicate core record", principleAr:"سجل مكرر",
    checkEn:"check", checkAr:"فحص", limitEn:"limit", limitAr:"حد"
  }];
  const merged=search.buildIndex();
  const matches=merged.filter(record=>record.tag==="PT" && record.name?.en?.toLowerCase()==="pressure transmitter");
  assert.equal(matches.length,1,"matching base/specialist records should not appear twice");
});

test("fault symptoms, causes, diagnostic checks and corrective actions find their exact equipment profile", () => {
  const byId = id => records.find(record => record.id === id);
  const dp = byId("pressure-pdt");
  assert.ok(search.scoreRecord(dp, "Equalizing path") > 0, "DP equalizing-path symptom/cause must find its transmitter");
  assert.ok(search.scoreRecord(dp, "HP LP crossed") > 0, "HP/LP fault must find its DP transmitter");
  assert.ok(search.scoreRecord(dp, "zero trim") > 0, "corrective-action caution must be searchable");
  const pt = byId("pressure-pt");
  assert.ok(search.scoreRecord(pt, "0 mA") > 0, "zero-current symptom must find its pressure transmitter");
  assert.ok(search.scoreRecord(pt, "loop supply") > 0, "loop-supply cause must find its pressure transmitter");
});

test("structured fault symptoms from new dossiers resolve to their owning equipment",()=>{
  const byId=id=>records.find(record=>record.id===id);
  assert.ok(search.scoreRecord(byId("pressure-ps"),"does not change state")>0);
  assert.ok(search.scoreRecord(byId("flow-ft-vortex"),"no actual flow")>0);
  assert.ok(search.scoreRecord(byId("flow-ft-ult"),"weak signal")>0);
});

test("float, capacitance and thermal-flow dossier content is searchable",()=>{
  const byId=id=>records.find(record=>record.id===id);
  assert.ok(search.scoreRecord(byId("level-ls-float"),"float switch")>0);
  assert.ok(search.scoreRecord(byId("level-ls-cap"),"capacitance")>0);
  assert.ok(search.scoreRecord(byId("flow-ft-thermal"),"sensor dirty")>0);
});

test("new pressure-switch, vibrating-fork and flow dossiers are searchable",()=>{
  const byId=id=>records.find(record=>record.id===id);
  assert.ok(search.scoreRecord(byId("pressure-ps"),"CUT-IN")>0);
  assert.ok(search.scoreRecord(byId("level-ls-vib"),"vibration")>0);
  assert.ok(search.scoreRecord(byId("flow-ft-vortex"),"signal strength")>0);
  assert.ok(search.scoreRecord(byId("flow-ft-ult"),"sound velocity")>0);
});

test("nine new equipment diagnostic cases are discoverable in English Arabic and French",()=>{
  const byId=id=>records.find(record=>record.id===id);
  for(const [id,query] of [
    ["temperature-te-rtd","sensor open"],["temperature-te-tc","cold junction"],
    ["flow-ft-mag","empty pipe"],["flow-ft-dp","square root"],
    ["valves-fcv","travel deviation"],["valves-pos","sluggish"],
    ["analysis-gd","zero calibration fault"],["analysis-ait-ph","glass electrode"],
    ["switches-px-ind","inductive proximity"]
  ])assert.ok(search.scoreRecord(byId(id),query)>0,id+" did not match "+query);
  assert.ok(search.scoreRecord(byId("analysis-gd"),"غاز صفر")>0);
  assert.ok(search.scoreRecord(byId("temperature-te-rtd"),"حساس")>0);
  assert.ok(search.scoreRecord(byId("temperature-te-rtd"),"sonde")>0);
  assert.ok(search.scoreRecord(byId("analysis-gd"),"détecteur")>0);
  assert.ok(search.scoreRecord(byId("flow-ft-mag"),"débit")>0);
  assert.ok(search.scoreRecord(byId("valves-fcv"),"vanne")>0);
});

test("manifold conductivity flame and pickup diagnostics are reverse searchable",()=>{
  const byId=id=>records.find(record=>record.id===id);
  for(const [id,q] of [
    ["pressure-msv","manifold leakage"],["analysis-ait-cond","conductivity outside range"],
    ["analysis-fd","copm fault"],["switches-pickup","M155"]
  ])assert.ok(search.scoreRecord(byId(id),q)>0,id+" did not match "+q);
  assert.ok(search.scoreRecord(byId("analysis-ait-cond"),"توصيلية")>0);
  assert.ok(search.scoreRecord(byId("analysis-fd"),"détecteur")>0);
  assert.ok(search.scoreRecord(byId("switches-pickup"),"سرعة")>0);
});

test("DO ORP OXYMAT and ULTRAMAT diagnostics are reverse searchable",()=>{
  const byId=id=>records.find(record=>record.id===id);
  for(const [id,q] of [
    ["analysis-ait-do","fluorescence cap"],["analysis-ait-orp","PTFE junction"],
    ["analysis-ait-o2","warm-up time exceeded"],["analysis-ait-gas","logbook faults"]
  ])assert.ok(search.scoreRecord(byId(id),q)>0,id+" did not match "+q);
  assert.ok(search.scoreRecord(byId("analysis-ait-do"),"اكسجين")>0);
  assert.ok(search.scoreRecord(byId("analysis-ait-orp"),"redox")>0);
  assert.ok(search.scoreRecord(byId("analysis-ait-gas"),"gaz")>0);
});

test("pressure switch conductive level magnetostrictive rotameter and PSV faults are searchable",()=>{
  const byId=id=>records.find(record=>record.id===id);
  for(const [id,q] of [
    ["pressure-psh-psl","HP cut-out differential"],["level-ls-con","F270"],
    ["level-lt-mag","missing magnet"],["flow-ft-rotameter","DK32 float impact"],
    ["valves-cv-psv","set pressure"]
  ])assert.ok(search.scoreRecord(byId(id),q)>0,id+" did not match "+q);
  assert.ok(search.scoreRecord(byId("pressure-psh-psl"),"pressostat")>0);
  assert.ok(search.scoreRecord(byId("flow-ft-rotameter"),"rotametre")>0);
  assert.ok(search.scoreRecord(byId("valves-cv-psv"),"soupape")>0);
  assert.ok(search.scoreRecord(byId("level-ls-con"),"موصلية")>0);
});

test("pressure gauge flow switch dew point limit switch and IS barrier faults are searchable",()=>{
  const byId=id=>records.find(record=>record.id===id);
  for(const [id,q] of [
    ["pressure-dpg","differential pressure gauge"],["flow-fs","DTT31"],
    ["analysis-ait-dp","ErrH"],["switches-ls-limit","NO NC COM"],
    ["automation-barrier","line fault detection"]
  ])assert.ok(search.scoreRecord(byId(id),q)>0,id+" did not match "+q);
  assert.ok(search.scoreRecord(byId("pressure-dpg"),"manometre")>0);
  assert.ok(search.scoreRecord(byId("analysis-ait-dp"),"rosee")>0);
  assert.ok(search.scoreRecord(byId("automation-barrier"),"barriere")>0);
  assert.ok(search.scoreRecord(byId("automation-barrier"),"حاجز")>0);
});

test("turbine orifice venturi and pitot fault guidance is reverse searchable",()=>{
  const byId=id=>records.find(record=>record.id===id);
  for(const [id,q] of [
    ["flow-ft-turb","K-Factor"],["flow-fe-orifice","beta ratio"],
    ["flow-fe-venturi","ISO 5167-4"],["flow-fe-pitot","Flo-Tap"]
  ])assert.ok(search.scoreRecord(byId(id),q)>0,id+" did not match "+q);
  assert.ok(search.scoreRecord(byId("flow-fe-pitot"),"بيتوت")>0);
  assert.ok(search.scoreRecord(byId("flow-fe-orifice"),"صفيحة")>0);
});

test("specialist dossier symptoms and checks are searchable from non-transmitter equipment profiles", () => {
  const byId = id => records.find(record => record.id === id);
  assert.ok(search.scoreRecord(byId("temperature-te-tc"), "CJC") > 0, "thermocouple CJC diagnostics must find the thermocouple profile");
  assert.ok(search.scoreRecord(byId("level-lt-radar"), "Echo diagnostics") > 0, "radar echo diagnostics must find the radar profile");
  assert.ok(search.scoreRecord(byId("analysis-gd"), "Bump test") > 0, "gas detector bump-test guidance must find the gas detector profile");
  assert.ok(search.scoreRecord(byId("valves-fcv"), "fail action") > 0, "control-valve fail-action guidance must find the valve profile");
  assert.ok(search.scoreRecord(byId("flow-ft-mag"), "débit") > 0, "French flow terminology must find a flowmeter profile");
  assert.ok(search.scoreRecord(byId("valves-fcv"), "vanne") > 0, "French valve terminology must find a control-valve profile");
  assert.ok(search.scoreRecord(byId("pressure-pt"), "ضغط") > 0, "Arabic pressure terminology must find a pressure profile");
});

test("specialist dossier search text is bilingual and preserves family-level evidence scope", () => {
  const dossier = sandbox.window.InstrumentationTechnicalDossiers;
  assert.ok(dossier.searchText("temperature-te-tc").includes("CJC"));
  assert.ok(dossier.searchText("temperature-te-tc").includes("التحقق والتشخيص"));
  assert.equal(dossier.searchText("not-a-dossier"), "");
});

test("search matches product families, model identifiers, aliases and equipment grades", () => {
  const byId = id => records.find(record => record.id === id);
  assert.ok(search.scoreRecord(byId("pressure-pt"), "3051") > 0, "Rosemount 3051 model family must be searchable");
  assert.ok(search.scoreRecord(byId("pressure-pt"), "Emerson") > 0, "manufacturer must be searchable");
  assert.ok(search.scoreRecord(byId("switches-pickup"), "M155") > 0, "Dynalco M155 must be searchable");
  assert.ok(search.scoreRecord(byId("bolting-stud-b7m"), "B7M") > 0, "B7M grade must be searchable");
  assert.ok(search.scoreRecord(byId("valves-pos"), "DVC6200") > 0, "Fisher DVC6200 must be searchable");
  assert.ok(search.scoreRecord(byId("flow-ft-mag"), "magmeter") > 0, "magmeter alias must be searchable");
  assert.ok(search.scoreRecord(byId("pressure-psh-psl"), "PSH") > 0, "ISA/function tag must be searchable");
});

test("pressure and fastener records carry manufacturer or standards references", () => {
  const pressure = records.find(record => record.id === "pressure-pt");
  const bolt = records.find(record => record.id === "bolting-stud-b7");
  const nut = records.find(record => record.id === "bolting-nut-2h");
  assert.ok(pressure.references.some(ref => ref.url.includes("emerson.com")));
  assert.ok(pressure.references.some(ref => ref.url.includes("siemens.com")));
  assert.ok(bolt.references.some(ref => ref.url.includes("astm.org")));
  assert.ok(nut.references.some(ref => ref.url.includes("astm.org")));
});

test("selected catalogue photos include source, caption and attribution", () => {
  const pressure=records.find(record=>record.id==="pressure-pt");
  const valve=records.find(record=>record.id==="valves-pos");
  const radar=records.find(record=>record.id==="level-lt-radar");
  assert.ok(pressure.photos.some(photo=>photo.kind==="manufacturer" && photo.sourceUrl.includes("emerson.com")));
  for (const record of [pressure,valve,radar]) {
    assert.ok(record.photos.length>0, "expected a documented image for "+record.id);
    for (const photo of record.photos) {
      assert.match(photo.url,/^https:\/\//);
      assert.ok(photo.alt && photo.caption && photo.source && photo.sourceUrl && photo.license);
    }
  }
});

test("Dynalco M155 has a sourced reseller photo and model-linked bilingual component record",()=>{
  const record=records.find(item=>item.id==="speed-m155");
  assert.ok(record,"M155 catalogue record missing");
  assert.equal(record.category,"speed");
  assert.ok(record.models.some(model=>model.includes("M155")));
  assert.match(record.principle,/High Sensitivity/);
  assert.match(record.principle,/2000–2300 Ω/);
  assert.ok(record.references.some(ref=>ref.url.includes("345dff7d8f903503")));
  assert.ok(record.detailedParts.length>=5);
  const photo=record.photos.find(item=>item.sourceUrl.includes("radwell.com"));
  assert.ok(photo && photo.kind==="specific-model");
  assert.match(photo.caption,/Reseller|reseller|illustrative/i);
  assert.ok(record.references.some(item=>item.url.includes("barksdale.com")));
});

test("calibration tool catalogue contains three source-linked model records",()=>{
  for(const [id,host] of [["calibration-f754","fluke.com"],["calibration-mc6","beamex.com"],["calibration-dpi611","druck.com"]]){
    const r=records.find(x=>x.id===id);assert.ok(r,id+" missing");
    if(id==="calibration-f754")assert.match(r.principle,/700Pxx/);
    if(id==="calibration-f754")assert.ok(r.detailedParts.some(part=>part.functionEn.includes("700Pxx")&&part.functionEn.includes("750P/750R")));if(id==="calibration-f754")assert.match(r.principle,/750P\/750R/);
    if(id==="valves-act-657-667")assert.ok(r.references.some(ref=>ref.url.includes("d100310x012"))&&r.references.some(ref=>ref.url.includes("d100311x012")));
    assert.equal(r.category,"calibration");
    assert.ok(r.models.length>0);
    assert.ok(r.references.some(ref=>ref.url.includes(host)),id+" missing manufacturer source");
    assert.ok(r.detailedParts.length>=6,id+" missing component detail");
    assert.ok(r.photos.some(photo=>photo.kind==="specific-model"),id+" missing model image");
  }
});

test("valve actuator, process GC and SIS controller records have scoped manufacturer documentation",()=>{
  for(const [id,host] of [["valves-act-657-667","emerson.com"],["analysis-gc-maxum-ii","siemens.com"],["automation-sis-1756-l84es","rockwellautomation.com"]]){
    const r=records.find(x=>x.id===id);assert.ok(r,id+" missing");
    assert.ok(r.references.some(ref=>ref.url.includes(host)),id+" missing manufacturer source");
    assert.ok(r.detailedParts.length>=6,id+" missing named components");
    assert.ok(r.manufacturerPages.length>=3,id+" missing manufacturer documents");
    if(["valves-act-657-667","analysis-gc-maxum-ii","automation-sis-1756-l84es"].includes(id))assert.ok(r.photos.some(photo=>photo.kind==="specific-model"||photo.kind==="family"),id+" missing sourced image");
  }
  const safety=records.find(x=>x.id==="automation-sis-1756-l84es");
  assert.ok(safety.models.some(x=>x.includes("1756-L84ES")));
  assert.ok(safety.models.some(x=>x.includes("1756-L8SP")));
});

test("catalogue keeps exact order-code selection explicit instead of inventing full order codes", () => {
  for (const record of records) {
    assert.deepEqual(Array.from(record.orderCodes), [], "unverified full order codes must stay empty: " + record.id);
    assert.deepEqual(Array.from(record.partNumbers), [], "unverified part numbers must stay empty: " + record.id);
  }
});


test("priority records load reviewed Arabic technical explanations without changing source fields", () => {
  vm.runInContext(
    fs.readFileSync(path.join(__dirname, "../professional-arabic-enrichment.js"), "utf8"),
    sandbox,
    { filename: "professional-arabic-enrichment.js" }
  );
  const layer = sandbox.window.InstrumentationArabicTechnicalContent;
  assert.ok(layer && layer.translatedRecordCount >= 76);
  for (const id of [
    "pressure-pt","pressure-pdt","pressure-pg","pressure-ps",
    "temperature-te-rtd","temperature-te-tc","level-lt-radar","level-lt-dp",
    "flow-ft-mag","flow-ft-coriolis","flow-fe-orifice","analysis-gd",
    "switches-px-ind","valves-fcv","valves-pos","bolting-stud-b7",
    "piping-flange-joint","automation-plc","automation-dcs","automation-hart","speed-m155","calibration-f754","calibration-mc6","calibration-dpi611","valves-act-657-667","analysis-gc-maxum-ii","automation-sis-1756-l84es"
  ]) {
    const record=records.find(item=>item.id===id);
    assert.ok(record, "missing priority record "+id);
    assert.ok(record.arabicTechnical, "missing Arabic technical fields "+id);
    for (const key of ["principle","components","inspection","faults","safety"]) {
      assert.ok(record.arabicTechnical[key]?.trim().length >= 70, id+" missing detailed Arabic field "+key);
    }
  }
});


test("second Arabic technical batch covers field-critical devices and assemblies", () => {
  const layer=sandbox.window.InstrumentationArabicTechnicalContent;
  assert.ok(layer.translatedRecordCount >= 48);
  for(const id of [
    "pressure-psh-psl","pressure-dpg","pressure-vac",
    "temperature-tt","temperature-tw","temperature-ts","temperature-ir",
    "level-lt-gwr","level-lt-ult","level-ls-float","level-ls-vib","level-lg",
    "flow-ft-vortex","flow-ft-turb","flow-ft-ult","flow-ft-dp",
    "analysis-ait-ph","analysis-ait-cond","analysis-ait-o2",
    "switches-dpsw","switches-pickup","valves-aov","piping-flg-wn",
    "mechanical-pump-cent","bolting-stud-b7m","bolting-nut-2h",
    "automation-ai","automation-di-do"
  ]) {
    const record=records.find(item=>item.id===id);
    assert.ok(record?.arabicTechnical, "missing Arabic coverage: "+id);
    for(const key of ["principle","components","inspection","faults","safety"]) {
      assert.ok(record.arabicTechnical[key]?.trim().length>=70,id+" incomplete "+key);
    }
  }
});


test("valve, piping, mechanical and bolting Arabic references are complete", () => {
  const layer=sandbox.window.InstrumentationArabicTechnicalContent;
  assert.ok(layer.translatedRecordCount >= 76);
  for(const id of [
    "valves-cv-globe","valves-cv-ball","valves-cv-gate","valves-cv-check",
    "valves-cv-prv","valves-cv-psv","valves-cv-sol","valves-mov",
    "piping-flg-so","piping-flg-bl","piping-gsk-sw","piping-gsk-rtj","piping-str","piping-trap",
    "mechanical-pump-pd","mechanical-comp-recip","mechanical-comp-screw","mechanical-motor","mechanical-gearbox","mechanical-hx-st",
    "bolting-stud-l7","bolting-stud-b16","bolting-stud-b8","bolting-nut-4",
    "bolting-bolt-f3125","bolting-washer-f436","bolting-anchor","bolting-bolt-types"
  ]) {
    const record=records.find(item=>item.id===id);
    assert.ok(record?.arabicTechnical, "missing Arabic coverage: "+id);
    for(const key of ["principle","components","inspection","faults","safety"]) {
      assert.ok(record.arabicTechnical[key]?.trim().length>=70,id+" incomplete "+key);
    }
  }
});


test("all 162 catalogue records have full Arabic technical base fields", () => {
  const layer=sandbox.window.InstrumentationArabicTechnicalContent;
  assert.equal(records.length,162);
  assert.equal(layer.translatedRecordCount,records.length);
  assert.equal(new Set(layer.recordIds).size,records.length);
  for(const record of records) {
    assert.ok(record.arabicTechnical, "Arabic field coverage missing for "+record.id);
    for(const key of ["principle","components","inspection","faults","safety"]) {
      assert.ok(record.arabicTechnical[key]?.trim().length>=70,record.id+" incomplete "+key);
    }
  }
});


test("expanded component detail is available for another set of field-critical devices", () => {
  vm.runInContext(
    fs.readFileSync(path.join(__dirname, "../professional-enrichment.js"), "utf8"),
    sandbox,
    { filename: "professional-enrichment.js" }
  );
  for (const id of [
    "pressure-msv","pressure-ds","pressure-pcal","temperature-tw","temperature-ti",
    "level-ls-cap","level-lt-mag","flow-ft-turb","flow-fe-venturi","flow-ft-rotameter",
    "analysis-fd","switches-ls-limit","switches-esd-pb","valves-cv-bfly","valves-ip",
    "valves-afr","piping-trap","mechanical-pump-pd","mechanical-air-dryer","automation-jb"
  ]) {
    const record=records.find(item=>item.id===id);
    assert.ok(record.detailedParts.length>=5,"missing component breakdown for "+id);
    for(const part of record.detailedParts.slice(0,5)) {
      assert.ok(part.en && part.ar && part.functionEn && part.functionAr,"part needs bilingual name and function: "+id);
    }
  }
});

test("newly expanded diagnostic equipment retains detailed parts, photos and manufacturer sources",()=>{
  const byId=id=>records.find(record=>record.id===id);
  const expected=[
    ["temperature-te-rtd","emerson.com"],["temperature-te-tc","emerson.com"],
    ["flow-ft-mag","endress.com"],["flow-ft-dp","siemens.com"],
    ["valves-fcv","emerson.co.jp"],["valves-pos","emerson.co.jp"],
    ["analysis-gd","msasafety.com",false],["analysis-ait-ph","endress.com",true],
    ["switches-px-ind","pepperl-fuchs.com",true],["pressure-msv","emerson.com",true],
    ["analysis-ait-cond","endress.com",true],["analysis-fd","msasafety.com",true],
    ["switches-pickup","barksdale.com",true],["analysis-ait-do","endress.com",true],
    ["analysis-ait-orp","endress.com",true],["analysis-ait-o2","siemens.com",true],
    ["pressure-psh-psl","danfoss.com",true],["level-ls-con","endress.com",true],
    ["level-lt-mag","temposonics.com",false],["flow-ft-rotameter","krohne.com",false],
    ["valves-cv-psv","emerson.com",true],["flow-ft-turb","hofferflow.com",true],
    ["flow-fe-orifice","daniel.com",false],["flow-fe-venturi","krohne.com",false],
    ["flow-fe-pitot","emerson.com",false],["pressure-dpg","wika.com",false],
    ["flow-fs","endress.com",false],["analysis-ait-dp","processsensing.com",false],
    ["switches-ls-limit","honeywell.com",false],["automation-barrier","pepperl-fuchs.com",false],
    ["analysis-ait-gas","siemens.com",false],
    ["speed-m155","barksdale.com",true]
  ];
  for(const [id,host,hasPhoto] of expected){
    const record=byId(id);assert.ok(record,id+" record missing");
    assert.ok(record.detailedParts.length>=3,id+" needs named component detail");
    if(hasPhoto!==false)assert.ok(record.photos.length>0,id+" needs sourced visual reference");
    else assert.ok(record.references.some(ref=>ref.url.includes(host)),id+" must retain its official reference while product image is pending");
    assert.ok(record.references.some(ref=>ref.url.includes(host)),id+" missing manufacturer manual");
  }
});

test("manufacturer source links include verified model/product manuals and exact model-family scope", () => {
  vm.runInContext(
    fs.readFileSync(path.join(__dirname, "../professional-enrichment.js"), "utf8"),
    sandbox,
    { filename: "professional-enrichment.js" }
  );
  const byId=id=>records.find(record=>record.id===id);
  for(const [id,fragment] of [
    ["pressure-pg","wika.com"],
    ["level-lt-radar","emerson.com"],
    ["level-lt-ult","endress.com"],
    ["flow-ft-mag","endress.com"],
    ["valves-pos","emerson.com"]
  ]) {
    assert.ok(byId(id).manufacturerPages.some(page=>page[1].includes(fragment)),"missing official manufacturer link for "+id);
  }
  for(const record of records) for(const page of record.manufacturerPages||[]) assert.ok(page[1].startsWith("https://"),"manufacturer URL must use HTTPS");
});


test("official manufacturer product photos are labelled and traceable to their product pages", () => {
  vm.runInContext(
    fs.readFileSync(path.join(__dirname, "../professional-enrichment.js"), "utf8"),
    sandbox,
    { filename: "professional-enrichment.js" }
  );
  for (const [id,host] of [
    ["pressure-pt","emerson.com"],
    ["level-lt-radar","emerson.com"],
    ["flow-ft-mag","endress.com"],
    ["valves-pos","emerson.com"]
  ]) {
    const record=records.find(item=>item.id===id);
    const photo=record.photos.find(item=>item.kind==="specific-model" && item.sourceUrl.includes(host));
    assert.ok(photo,"missing manufacturer product image for "+id);
    assert.ok(photo.url.startsWith("https://"));
    assert.ok(photo.source && photo.sourceUrl && photo.caption && photo.license);
  }
});


test("new specialist profiles include model-labelled manufacturer photographs",()=>{
  for(const [id,host] of [
    ["pressure-ps","danfoss.com"],["level-ls-vib","endress.com"],["flow-ft-ult","endress.com"],
    ["level-ls-float","endress.com"],["level-ls-cap","endress.com"],["flow-ft-thermal","sierrainstruments.com"]
  ]){
    const record=records.find(item=>item.id===id);assert.ok(record,id+" missing");
    const photo=record.photos.find(item=>item.kind==="specific-model"&&item.sourceUrl.includes(host));
    assert.ok(photo,"missing model-labelled manufacturer photo for "+id);
    assert.ok(photo.url.startsWith("https://")&&photo.alt&&photo.caption&&photo.license);
  }
});

test("manufacturer image metadata is kept in photo galleries, not rendered as device components", () => {
  vm.runInContext(
    fs.readFileSync(path.join(__dirname, "../professional-enrichment.js"), "utf8"),
    sandbox,
    { filename: "professional-enrichment.js" }
  );
  for (const id of ["pressure-pt","level-lt-radar","flow-ft-mag","valves-pos"]) {
    const record=records.find(item=>item.id===id);
    assert.ok(record);
    assert.ok(record.detailedParts.every(part => !part.url), "image object leaked into detailedParts: "+id);
    assert.ok(record.photos.some(photo => photo.kind==="specific-model"), "missing manufacturer photo: "+id);
  }
});

test("Fluke 754 pressure-module compatibility is bilingual and linked to the official 750P/750R instruction sheet",()=>{
  const record=records.find(item=>item.id==="calibration-f754");
  assert.ok(record,"Fluke 754 record missing");
  const pressure=record.detailedParts.find(part=>part.en==="Pressure module interface");
  assert.ok(pressure,"Fluke 754 pressure-module component missing");
  assert.match(pressure.functionEn,/700Pxx/);
  assert.match(pressure.functionEn,/750P\/750R/);
  assert.match(pressure.functionAr,/700Pxx/);
  assert.match(pressure.functionAr,/750P\/750R/);
  assert.ok(record.references.some(ref=>ref.url==="https://assets.fluke.com/manuals/750P____iseng0000.pdf"),
    "official Fluke 750P/750R instruction sheet must be linked");
  const dossier=sandbox.window.InstrumentationTechnicalDossiers.get("calibration-f754");
  const pressureSection=dossier[4].find(section=>section[0]==="قياس الضغط");
  assert.ok(pressureSection,"Fluke 754 pressure section missing");
  assert.match(pressureSection[2],/750P\/750R/);
  assert.match(pressureSection[3],/750P\/750R/);
});


test("catalogue detail modal uses one technical dossier renderer",()=>{
  const source=fs.readFileSync(path.join(__dirname,"../professional-catalogue.js"),"utf8");
  const start=source.indexOf("function openRecord");
  const end=source.indexOf("window.InstrumentationProfessionalCatalogueUI",start);
  assert.ok(start>=0&&end>start,"catalogue record renderer must exist");
  const body=source.slice(start,end);
  assert.match(body,/dialog\.showModal\(\)/,"device details must open in the dedicated modal");
  assert.equal((body.match(/InstrumentationTechnicalDossiers\?\.render\(r,lang\(\)\)/g)||[]).length,1,
    "the technical dossier must be rendered exactly once in the device detail window");
});

test("all catalogue records receive a visible specialist or family-level dossier, not an empty fallback",()=>{
  const dossiers=sandbox.window.InstrumentationTechnicalDossiers;
  assert.equal(records.length,162);
  const without=[];
  for(const record of records){
    const html=dossiers.render(record,"en");
    if(!html.includes("tech-dossier"))without.push(record.id);
    assert.match(dossiers.renderCoverage(record,"en"),/tech-coverage/);
  }
  assert.deepEqual(without,[]);
});

test("hydraulic valve actuator is indexed as a valve-family record and has no invented model codes",()=>{
  const record=records.find(item=>item.id==="hydraulic-valve-actuator");
  assert.ok(record,"hydraulic valve actuator must be searchable in the catalogue");
  assert.equal(record.category,"valves");
  assert.equal(record.evidenceScope,"family-reference");
  assert.equal(record.models.length,0);
  assert.ok(record.aliases.includes("hydraulic rotary actuator"));
  assert.ok(record.relatedIds.includes("valves-pos"));
  assert.ok(record.relatedIds.includes("hydraulic-hpu-valves-accumulators"));
});

test("piping, bolting and mechanical records link to primary standards-publisher sources",()=>{
  for(const id of ["bolting-stud-b7","bolting-stud-b7m","bolting-nut-2h","piping-flg-wn","piping-gsk-sw","mechanical-pump-cent","mechanical-tank"]){
    const record=records.find(x=>x.id===id);assert.ok(record,id+" missing");
    assert.ok(record.references.length>0,id+" missing source register");
    assert.ok(record.references.some(x=>/astm\.org|asme\.org|apiwebstore\.org|api\.org/.test(x.url)),id+" missing primary publisher link");
  }
});
test("family-level dossiers are searchable through the technical dossier index",()=>{
  const dossiers=sandbox.window.InstrumentationTechnicalDossiers;
  for(const id of ["bolting-stud-b7","piping-flg-wn","mechanical-pump-cent","automation-plc"]){
    const record=records.find(x=>x.id===id);assert.ok(record);
    assert.ok(dossiers.searchText(id).length>100,id+" should be indexed");
  }
});

test("tags-first and names-first preferences adjust search ranking predictably",()=>{
  const sample={tag:"PT",name:{en:"Pressure transmitter",ar:"مرسل ضغط"}};
  assert.equal(search.searchPriorityBonus(sample,"PT","tags"),18);
  assert.equal(search.searchPriorityBonus(sample,"PT","names"),0);
  assert.equal(search.searchPriorityBonus(sample,"Pressure","names"),18);
  assert.equal(search.searchPriorityBonus(sample,"Pressure","tags"),0);
});

test("category browsing returns the selected category when the search field is blank",()=>{
  search.buildIndex();
  assert.ok(search.searchRecords("","piping").length>0);
  assert.ok(search.searchRecords("","bolting").length>0);
  assert.ok(search.searchRecords("","mechanical").length>0);
  assert.equal(search.searchRecords("","all").length,0);
});

test("valve actuator catalogue covers pneumatic, electric and hydraulic power types",()=>{
 for(const id of ["valves-aov","valves-mov","hydraulic-valve-actuator"]){
  const r=records.find(item=>item.id===id);assert.ok(r,id+" catalogue record missing");
  assert.ok(r.name?.ar&&r.name?.en);assert.ok(r.principle&&r.components&&r.inspection&&r.faults&&r.safety);
  assert.ok(r.references?.length>0,id+" official references missing");
 }
 const hydraulic=records.find(item=>item.id==="hydraulic-valve-actuator");
 assert.match(hydraulic.principle,/hydraulic actuators/i);
 assert.ok(hydraulic.references.some(ref=>/rotork|bettis|parker/i.test(ref.url)), "hydraulic actuator needs manufacturer references");
});

test("pneumatic electric and hydraulic actuator records include sourced manufacturer photos",()=>{
 for(const id of ["valves-aov","valves-mov","hydraulic-valve-actuator"]){
  const r=records.find(item=>item.id===id);assert.ok(r,id+" record missing");
  assert.ok(r.photos?.length>0,id+" manufacturer photo missing");
  for(const photo of r.photos){
   assert.match(photo.url,/^https:\/\//);assert.ok(photo.alt&&photo.caption&&photo.source&&photo.sourceUrl&&photo.license);
  }
 }
});
