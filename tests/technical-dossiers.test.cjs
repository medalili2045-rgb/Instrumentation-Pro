"use strict";
const test=require("node:test"),assert=require("node:assert/strict"),fs=require("node:fs"),vm=require("node:vm"),path=require("node:path");
const sandbox={window:{}};vm.createContext(sandbox);vm.runInContext(fs.readFileSync(path.join(__dirname,"../technical-dossiers.js"),"utf8"),sandbox);
const api=sandbox.window.InstrumentationTechnicalDossiers;
test("specialist dossiers are unique and bilingual",()=>{assert.equal(api.version,"1.10.0");assert.ok(api.count>=52);assert.equal(new Set(api.profileIds).size,api.profileIds.length);for(const id of api.profileIds){const p=api.get(id);assert.ok(p[0]&&p[1]&&p[2]&&p[3]);assert.ok(p[4].length>=2);for(const s of p[4])assert.ok(s[0]&&s[1]&&s[2]&&s[3]);}});
test("expanded pressure-switch, vibrating-fork, vortex and ultrasonic dossiers remain bilingual and evidence-scoped",()=>{
  for(const id of ["pressure-ps","level-ls-vib","flow-ft-vortex","flow-ft-ult"]){
    const p=api.get(id);assert.ok(p,id+" dossier missing");assert.ok(p[0]&&p[1]&&p[2]&&p[3]);
    assert.ok(p[4].length>=2,id+" dossier needs practical sections");
    for(const section of p[4])assert.ok(section[0]&&section[1]&&section[2]&&section[3]);
  }
  assert.match(api.searchText("flow-ft-vortex"),/signal strength/i);
  assert.match(api.searchText("level-ls-vib"),/vibration/i);
});

test("float, capacitance and thermal-flow dossiers include bilingual field guidance",()=>{
  for(const id of ["level-ls-float","level-ls-cap","flow-ft-thermal"]){
    const p=api.get(id);assert.ok(p,id+" dossier missing");assert.ok(p[0]&&p[1]&&p[2]&&p[3]);
    assert.ok(p[4].length>=2,id+" dossier needs practical sections");
    for(const section of p[4])assert.ok(section[0]&&section[1]&&section[2]&&section[3]);
  }
  assert.match(api.searchText("level-ls-float"),/float/i);
  assert.match(api.searchText("level-ls-cap"),/capacitance/i);
  assert.match(api.searchText("flow-ft-thermal"),/sensor/i);
});

test("new family fault cases use the unified symptom-cause-check-action-safety schema",()=>{
  for(const id of ["pressure-ps","level-ls-vib","flow-ft-vortex","flow-ft-ult","level-ls-float","level-ls-cap","flow-ft-thermal"]){
    const cases=api.getDiagnostics(id);assert.ok(cases.length>0,id+" structured diagnostic cases missing");
    for(const item of cases){
      for(const field of ["symptom","causes","verification","correctiveAction","safety","evidenceScope"]){
        assert.ok(item[field]?.ar&&item[field]?.en,id+" missing bilingual "+field);
      }
    }
  }
  assert.match(api.render({id:"flow-ft-vortex"},"en"),/Diagnostic cases/);
  assert.match(api.render({id:"flow-ft-vortex"},"en"),/no actual flow/i);
});

test("RTD, thermocouple, magnetic flow, DP flow, valve, gas, pH and proximity faults are structured",()=>{
  const ids=["temperature-te-rtd","temperature-te-tc","flow-ft-mag","flow-ft-dp","valves-fcv","valves-pos","analysis-gd","analysis-ait-ph","switches-px-ind"];
  for(const id of ids){
    const cases=api.getDiagnostics(id);assert.ok(cases.length>0,id+" structured diagnostic case missing");
    for(const item of cases)for(const field of ["symptom","causes","verification","correctiveAction","safety","evidenceScope"])
      assert.ok(item[field]?.ar&&item[field]?.en,id+" missing bilingual "+field);
    const html=api.render({id},"en");assert.match(html,/Diagnostic cases/);assert.match(html,/Safety/);
    assert.ok(api.searchText(id).length>100);
  }
  assert.match(api.searchText("analysis-gd"),/Zero Calibration Fault/);
  assert.match(api.searchText("valves-fcv"),/Travel Deviation/);
});

test("manifold, conductivity, flame and magnetic-pickup dossiers are structured",()=>{
  for(const id of ["pressure-msv","analysis-ait-cond","analysis-fd","switches-pickup"]){
    const p=api.get(id);assert.ok(p,id+" profile missing");assert.ok(p[0]&&p[1]&&p[2]&&p[3]);
    assert.ok(p[4].length>=3,id+" needs field sections");
    const cases=api.getDiagnostics(id);assert.ok(cases.length>0,id+" diagnostic case missing");
    for(const item of cases)for(const field of ["symptom","causes","verification","correctiveAction","safety","evidenceScope"])
      assert.ok(item[field]?.ar&&item[field]?.en,id+" missing "+field);
    assert.match(api.render({id},"en"),/Diagnostic cases/);
  }
  assert.match(api.searchText("switches-pickup"),/M155/);
  assert.match(api.searchText("analysis-fd"),/COPM Fault/);
});

test("DO ORP OXYMAT and ULTRAMAT analyzer dossiers are bilingual and evidence-scoped",()=>{
  for(const id of ["analysis-ait-do","analysis-ait-orp","analysis-ait-o2","analysis-ait-gas"]){
    const p=api.get(id);assert.ok(p,id+" profile missing");assert.ok(p[0]&&p[1]&&p[2]&&p[3]);assert.ok(p[4].length>=3);
    const cases=api.getDiagnostics(id);assert.ok(cases.length>0,id+" diagnostic case missing");
    for(const item of cases)for(const field of ["symptom","causes","verification","correctiveAction","safety","evidenceScope"])
      assert.ok(item[field]?.ar&&item[field]?.en,id+" missing "+field);
    assert.match(api.render({id},"en"),/Diagnostic cases/);
  }
  assert.match(api.searchText("analysis-ait-o2"),/OXYMAT 7/);
  assert.match(api.searchText("analysis-ait-gas"),/ULTRAMAT 23/);
});

test("high low switch, conductive level, magnetostrictive, rotameter and PSV dossiers are structured",()=>{
  for(const id of ["pressure-psh-psl","level-ls-con","level-lt-mag","flow-ft-rotameter","valves-cv-psv"]){
    const p=api.get(id);assert.ok(p,id+" profile missing");assert.ok(p[0]&&p[1]&&p[2]&&p[3]);assert.ok(p[4].length>=3);
    const cases=api.getDiagnostics(id);assert.ok(cases.length>0,id+" diagnostic case missing");
    for(const item of cases)for(const field of ["symptom","causes","verification","correctiveAction","safety","evidenceScope"])
      assert.ok(item[field]?.ar&&item[field]?.en,id+" missing "+field);
    assert.match(api.render({id},"en"),/Diagnostic cases/);
  }
  assert.match(api.searchText("level-lt-mag"),/Missing Magnet/);
  assert.match(api.searchText("valves-cv-psv"),/set pressure/i);
});

test("pressure gauge flow switch dew point limit switch and barrier dossiers are structured",()=>{
  for(const id of ["pressure-dpg","flow-fs","analysis-ait-dp","switches-ls-limit","automation-barrier"]){
    const p=api.get(id);assert.ok(p,id+" profile missing");assert.ok(p[0]&&p[1]&&p[2]&&p[3]);assert.ok(p[4].length>=3);
    const cases=api.getDiagnostics(id);assert.ok(cases.length>0,id+" diagnostic case missing");
    for(const item of cases)for(const field of ["symptom","causes","verification","correctiveAction","safety","evidenceScope"])
      assert.ok(item[field]?.ar&&item[field]?.en,id+" missing "+field);
    assert.match(api.render({id},"en"),/Diagnostic cases/);
  }
  assert.match(api.searchText("analysis-ait-dp"),/ErrH/);
  assert.match(api.searchText("automation-barrier"),/Line Fault Detection/);
});

test("turbine orifice venturi and averaging pitot dossiers are structured",()=>{
  for(const id of ["flow-ft-turb","flow-fe-orifice","flow-fe-venturi","flow-fe-pitot"]){
    const p=api.get(id);assert.ok(p,id+" profile missing");assert.ok(p[0]&&p[1]&&p[2]&&p[3]);assert.ok(p[4].length>=3);
    const cases=api.getDiagnostics(id);assert.ok(cases.length>0,id+" diagnostic case missing");
    for(const item of cases)for(const field of ["symptom","causes","verification","correctiveAction","safety","evidenceScope"])
      assert.ok(item[field]?.ar&&item[field]?.en,id+" missing "+field);
    assert.match(api.render({id},"en"),/Diagnostic cases/);
  }
  assert.match(api.searchText("flow-fe-pitot"),/Flo-Tap/);
  assert.match(api.searchText("flow-fe-orifice"),/beta ratio/);
});

test("Dynalco M155 dossier is model-linked, bilingual and has structured fault cases",()=>{
  const p=api.get("speed-m155");
  assert.ok(p,"M155 dossier missing");
  assert.equal(p[0],"حساس Dynalco M155 المغناطيسي للسرعة");
  assert.ok(p[4].length>=7);
  const specs=p[4].find(section=>section[0].includes("المواصفات الكهربائية"));
  assert.ok(specs,"M155 drawing-backed specifications section missing");
  assert.match(specs[2],/2000–2300/);
  assert.match(specs[2],/850mH/);
  assert.match(specs[2],/−65 إلى \+225°F/);
  const wiring=p[4].find(section=>section[0]==="البنية والتوصيل");
  assert.match(wiring[2],/MS3106A-10SL-4S/);
  assert.match(wiring[2],/B موجباً بالنسبة إلى A/);
  const output=p[4].find(section=>section[0]==="التغذية والجهد");
  assert.match(output[2],/1000 in\/s/);
  assert.match(output[2],/0.005 in/);
  for(const section of p[4])assert.ok(section[0]&&section[1]&&section[2]&&section[3]);
  const cases=api.getDiagnostics("speed-m155");
  assert.equal(cases.length,3);
  for(const item of cases)for(const field of ["symptom","causes","verification","correctiveAction","safety","evidenceScope"])
    assert.ok(item[field]?.ar&&item[field]?.en,"M155 case missing bilingual "+field);
  assert.match(api.render({id:"speed-m155"},"en"),/Diagnostic cases/);
  assert.match(api.searchText("speed-m155"),/does not require a 3 V DC supply/i);
  assert.match(api.searchText("speed-m155"),/High Sensitivity/);
  assert.match(api.searchText("speed-m155"),/2000–2300/);
});

test("calibration equipment dossiers cover Fluke 754, Beamex MC6 and Druck DPI 611",()=>{
  for(const id of ["calibration-f754","calibration-mc6","calibration-dpi611"]){
    const p=api.get(id);assert.ok(p,id+" profile missing");
    assert.ok(p[0]&&p[1]&&p[2]&&p[3]&&p[4].length>=6);
    for(const section of p[4])assert.ok(section[0]&&section[1]&&section[2]&&section[3]);
    const cases=api.getDiagnostics(id);assert.equal(cases.length,id==="calibration-f754"?4:3);
    for(const item of cases)for(const field of ["symptom","causes","verification","correctiveAction","safety","evidenceScope"])
      assert.ok(item[field]?.ar&&item[field]?.en,id+" missing bilingual "+field);
  }
  assert.match(api.searchText("calibration-f754"),/HART/);
  assert.match(api.searchText("calibration-f754"),/700Pxx/);
  assert.match(api.searchText("calibration-f754"),/750P\/750R/);
  assert.match(api.searchText("calibration-mc6"),/FOUNDATION Fieldbus/);
  assert.match(api.searchText("calibration-dpi611"),/K0571/);
});

test("valve actuators, MAXUM II GC and GuardLogix 5580 have model-scoped dossiers",()=>{
  for(const id of ["valves-act-657-667","analysis-gc-maxum-ii","automation-sis-1756-l84es"]){
    const p=api.get(id);assert.ok(p,id+" profile missing");
    assert.ok(p[0]&&p[1]&&p[2]&&p[3]&&p[4].length>=6);
    for(const section of p[4])assert.ok(section[0]&&section[1]&&section[2]&&section[3]);
    const cases=api.getDiagnostics(id);assert.equal(cases.length,3);
    for(const item of cases)for(const field of ["symptom","causes","verification","correctiveAction","safety","evidenceScope"])
      assert.ok(item[field]?.ar&&item[field]?.en,id+" missing bilingual "+field);
  }
  assert.match(api.searchText("valves-act-657-667"),/direct-acting/);
  assert.match(api.searchText("analysis-gc-maxum-ii"),/TCD/);
  assert.match(api.searchText("automation-sis-1756-l84es"),/SIL 3/);
});

test("specialist view distinguishes family explanation from exact-model instruction",()=>{const html=api.render({id:"pressure-pt"},"ar");assert.match(html,/مرسل الضغط/);assert.match(html,/عائلة المنتج/);assert.match(html,/لكل موديل/);assert.match(html,/(رمز|رقم) الطلب/);assert.match(html,/LOTO/);});
test("all records receive a model and safety verification fallback",()=>{const html=api.render({id:"not-listed"},"en");assert.match(html,/General verification dossier/);assert.match(html,/Complete model, order code and serial number/);assert.match(html,/approved procedure/);});
test("coverage counts recorded content without claiming readiness",()=>{const html=api.renderCoverage({id:"pressure-pt",detailedParts:[{en:"Sensor",ar:"حساس",functionEn:"Measures",functionAr:"يقيس"}],photos:[{}],references:[{}],manufacturerPages:[[]]},"ar");assert.match(html,/تغطية المعلومات المسجلة/);assert.match(html,/أجزاء مسماة/);assert.match(html,/لا يمثل درجة دقة/);});

test("Rosemount 3051P HART terminal guidance is explicitly model-scoped and manufacturer-linked",()=>{
  const html=api.render({id:"pressure-pt"},"en");
  assert.match(html,/Rosemount 3051P/);
  assert.match(html,/pwr\/comm\+/);
  assert.match(html,/pwr\/comm−/);
  assert.match(html,/RL ≥ 250 Ω/);
  assert.match(html,/TEST terminals/);
  assert.match(html,/00809-0700-4001/);
  const indexed=api.searchText("pressure-pt");
  assert.match(indexed,/Rosemount 3051P In-Line/);
  assert.match(indexed,/April 2024/);
});

test("Rosemount 3051P dossier includes model identity, terminal schematic, loop limits and trim decision logic",()=>{
  const html=api.render({id:"pressure-pt"},"en");
  for(const term of ["Rosemount 3051P","PWR / COMM +","PWR / COMM −","TEST","10.5–42.4 Vdc","16.6 V","250 Ω","Sensor Trim","Analog Output Trim","00809-0700-4001"])
    assert.ok(html.includes(term),"missing model-specific content: "+term);
  assert.match(html,/tech-dossier-model-diagram/);
  assert.match(html,/not the physical terminal order/i);
  const indexed=api.searchText("pressure-pt");
  assert.match(indexed,/piezoresistive/);
  assert.match(indexed,/shielded twisted-pair/);
});

test("family-level fallback dossier renders bilingual technical and safety sections for uncatalogued specialist profiles",()=>{
  const record={id:"bolting-stud-b7m",name:{en:"ASTM A193 Grade B7M stud bolt",ar:"مسمار ربط B7M"},category:"bolting",principle:"Alloy steel bolting material; verify the governing specification and product marking.",components:"Stud, nuts, washers where specified, threads and coating.",inspection:"Check markings, heat/lot traceability, dimensions, thread condition and material certificates.",faults:"Wrong grade, mixed lots, damaged threads, corrosion, incorrect lubrication or tightening method.",safety:"Use approved joint procedure and engineered torque/tension data; never infer tightening values from grade name alone.",references:[]};
  for(const language of ["en","ar"]){
    const html=api.render(record,language);
    assert.match(html,/FAMILY \/ FIELD GUIDE|دليل/);
    assert.match(html,/bolting|التركيب|مبدأ العمل/);
    assert.match(html,/Safety boundary|حدود السلامة/);
    assert.match(html,/Exact-model settings|الموديل/);
    assert.match(api.renderCoverage(record,language),/Recorded content coverage|تغطية المعلومات/);
  }
});

test("previously uncovered core families now have bilingual diagnostics with manufacturer source links",()=>{
 const ids=["pressure-pt","pressure-pdt","pressure-pg","temperature-te-rtd","temperature-tt","level-lt-radar","level-lt-gwr","level-lt-ult","level-lt-dp","flow-ft-coriolis","valves-cv-sol","calibration-f754"];
 for(const id of ids){
  const cases=api.getDiagnostics(id);assert.ok(cases.length>0,id+" diagnostic case missing");
  for(const item of cases){
   for(const field of ["symptom","causes","verification","correctiveAction","safety","evidenceScope"])assert.ok(item[field]?.ar&&item[field]?.en,id+" missing "+field);
   if(item.sources?.length)for(const ref of item.sources)assert.match(ref.url,/^https:\/\//);
  }
  const sourced=cases.filter(item=>item.sources?.length);assert.ok(sourced.length>0,id+" sourced diagnostic case missing");
  const html=api.render({id},"en");assert.match(html,/Diagnostic cases/);assert.match(html,/Manufacturer references/);assert.match(api.searchText(id),/sources/);
 }
 assert.match(api.searchText("pressure-pt"),/Plugged Impulse Line/);
 assert.match(api.searchText("level-lt-ult"),/Confidence Threshold/);
 assert.match(api.searchText("calibration-f754"),/HART Mode/);
});
test("new diagnostic families are discoverable through French field synonyms",()=>{
 const checks={"pressure-pt":"transmetteur de pression","pressure-pdt":"pression différentielle","pressure-pg":"manomètre bourdon","temperature-te-rtd":"Pt100","temperature-tt":"transmetteur température","level-lt-radar":"courbe écho","level-lt-gwr":"radar guidé","level-lt-ult":"perte écho LOE","level-lt-dp":"wet leg","flow-ft-coriolis":"débitmètre coriolis","valves-cv-sol":"électrovanne","calibration-f754":"calibrateur Fluke 754"};
 for(const [id,term] of Object.entries(checks))assert.ok(api.searchText(id).toLowerCase().includes(term.toLowerCase()),id+" missing French search alias "+term);
});

test("pneumatic, electric and hydraulic actuators have dedicated bilingual dossiers and diagnostics",()=>{
 for(const id of ["valves-aov","valves-mov","hydraulic-valve-actuator"]){
  const p=api.get(id);assert.ok(p,id+" specialist dossier missing");assert.ok(p[0]&&p[1]&&p[2]&&p[3]);assert.ok(p[4].length>=5);
  for(const section of p[4])assert.ok(section[0]&&section[1]&&section[2]&&section[3]);
  const cases=api.getDiagnostics(id);assert.ok(cases.length>0,id+" diagnostic case missing");
  for(const item of cases)for(const field of ["symptom","causes","verification","correctiveAction","safety","evidenceScope"])assert.ok(item[field]?.ar&&item[field]?.en);
  assert.match(api.render({id},"en"),/Diagnostic cases/);
  assert.ok(api.searchText(id).length>300);
 }
 assert.match(api.searchText("hydraulic-valve-actuator"),/Accumulator/);
 assert.match(api.searchText("valves-mov"),/Torque Trip/);
 assert.match(api.searchText("valves-aov"),/Spring Return/);
});

test("pneumatic electric and hydraulic actuator dossiers include labeled conceptual schematics",()=>{
 for(const id of ["valves-aov","valves-mov","hydraulic-valve-actuator"]){
  const p=api.get(id);assert.ok(p,id+" dossier missing");
  const diagram=p[4].find(section=>section[4]&&section[4].includes("<svg"));
  assert.ok(diagram,id+" conceptual diagram missing");
  assert.match(diagram[4],/role="img"/);
  assert.match(api.render({id},"en"),/tech-dossier-model-diagram/);
  assert.match(diagram[4],/Conceptual only/);
 }
});


test("six selected device dossiers embed accessible detailed bilingual technical drawings",()=>{
  const ids=["pressure-pt","pressure-pdt","temperature-te-rtd","flow-ft-coriolis","valves-fcv","mechanical-pump-cent"];
  assert.equal(api.version,"1.10.0");
  for(const id of ids){
    const p=api.get(id);assert.ok(p,id+" dossier missing");
    const drawing=p[4].find(section=>section[4]&&section[4].includes("<svg"));
    assert.ok(drawing,id+" inline drawing missing");
    assert.ok(drawing[0]&&drawing[1]&&drawing[2]&&drawing[3],id+" drawing notes must be bilingual");
    assert.match(drawing[4],/<title(?:\\s|>)/);assert.match(drawing[4],/<desc(?:\\s|>)/);assert.match(drawing[4],/role="img"/);
    const html=api.render({id}, "en");
    assert.match(html,/tech-dossier-model-diagram/);
    assert.ok(html.includes(drawing[4]),id+" diagram must render inside its own dossier");
  }
  assert.match(api.render({id:"mechanical-pump-cent"},"en"),/FAMILY \/ FIELD GUIDE/);
  assert.match(api.renderCoverage({id:"mechanical-pump-cent"},"en"),/Family-level guide/);
});
