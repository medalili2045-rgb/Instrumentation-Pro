"use strict";
(function attachHomeSettings(root) {
  const categories = Object.freeze([
    {id:"instrumentation",icon:"◉",ar:"أجهزة القياس Instrumentation",en:"Instrumentation",descAr:"الضغط والحرارة والمستوى والتدفق والحساسات",descEn:"Pressure, temperature, level, flow and sensors",subcategories:[["pressure","الضغط","Pressure"],["temperature","الحرارة","Temperature"],["level","المستوى","Level"],["flow","التدفق","Flow"],["speed","السرعة والحساسات المغناطيسية","Speed & magnetic pickups"],["switches","المفاتيح والحساسات","Switches & sensors"]]},
    {id:"process-analysis",icon:"⌁",ar:"أجهزة التحليل Process Analysis",en:"Process Analysis",descAr:"pH وORP والتوصيلية والأكسجين والغاز",descEn:"pH, ORP, conductivity, oxygen and gas analysis",subcategories:[["analysis","أجهزة التحليل وكشف الغاز","Analyzers & gas detection"]]},
    {id:"control-systems",icon:"⌘",ar:"أنظمة التحكم Control Systems",en:"Control Systems",descAr:"PLC وDCS وSCADA وHMI والاتصالات الصناعية",descEn:"PLC, DCS, SCADA, HMI and industrial communications",subcategories:[["automation","التحكم والأتمتة","Automation & control"]]},
    {id:"actuation-valves",icon:"◈",ar:"المشغلات والصمامات Actuation & Valves",en:"Actuators & Valves",descAr:"Control valves وActuators وPositioners وSolenoids",descEn:"Control valves, actuators, positioners and solenoids",subcategories:[["valves","الصمامات والمشغلات","Valves & actuators"]]},
    {id:"mechanical-equipment",icon:"⚙",ar:"المعدات الميكانيكية",en:"Mechanical Equipment",descAr:"المضخات والضواغط والتوربينات والمبادلات",descEn:"Pumps, compressors, turbines and exchangers",subcategories:[["mechanical","المعدات الميكانيكية","Mechanical equipment"]]},
    {id:"piping-fittings",icon:"∿",ar:"الأنابيب والوصلات Piping & Fittings",en:"Piping & Fittings",descAr:"Pipes وFlanges وNPT وBSP وTube fittings",descEn:"Pipes, flanges, NPT/BSP threads and tube fittings",subcategories:[["piping","الأنابيب والفلنجات والوصلات","Piping, flanges & fittings"]]},
    {id:"fasteners-hardware",icon:"⛓",ar:"عناصر التثبيت Fasteners",en:"Fasteners & Hardware",descAr:"Bolts وNuts وWashers وPins وSeals وBearings",descEn:"Bolts, nuts, washers, pins, seals and bearings",subcategories:[["bolting","المسامير وعناصر التثبيت","Bolting & fasteners"]]},
    {id:"electrical",icon:"ϟ",ar:"المعدات الكهربائية",en:"Electrical Equipment",descAr:"المحركات والحماية والتغذية وVFD وMCC",descEn:"Motors, protection, power supplies, VFD and MCC",subcategories:[["automation","التحكم والكهرباء","Automation & electrical"]]},
    {id:"pneumatic-hydraulic",icon:"⇄",ar:"الأنظمة الهوائية والهيدروليكية",en:"Pneumatic & Hydraulic",descAr:"FRL وCylinders وHPU وPumps وValves",descEn:"FRL, cylinders, HPU, pumps and directional valves",subcategories:[["mechanical","المعدات الميكانيكية","Mechanical equipment"],["valves","الصمامات والمشغلات","Valves & actuators"]]},
    {id:"safety",icon:"⬡",ar:"السلامة والحماية Safety",en:"Safety Systems",descAr:"SIS وESD وF&G وكواشف الغاز واللهب والحواجز",descEn:"SIS, ESD, F&G, gas/flame detection and barriers",subcategories:[["analysis","كشف الغاز والتحليل","Gas detection & analysis"],["switches","المفاتيح والحساسات","Switches & sensors"],["automation","أنظمة التحكم والحماية","Control & protection"],["safety","أنظمة مكافحة الحريق والغاز","Fire and gas protection"]]},
    {id:"utilities",icon:"≋",ar:"المرافق الصناعية Utilities",en:"Utilities",descAr:"Instrument Air وSteam وCooling Water وNitrogen",descEn:"Instrument air, steam, cooling water and nitrogen",subcategories:[["utilities","المرافق الصناعية","Utilities"]]},
    {id:"calibration-workshop",icon:"⊕",ar:"المعايرة والورش",en:"Calibration & Workshop",descAr:"Calibrators وPressure pumps وأدوات الاختبار والورشة",descEn:"Calibrators, pressure pumps, test and workshop tools",subcategories:[["calibration","أجهزة المعايرة والاختبار","Calibration & test equipment"],["workshop","معدات الورش والرفع","Workshop & lifting equipment"]]}
  ]);
  const defaults = Object.freeze({theme:"dark",language:"ar",units:"metric",haptics:false,rememberSearches:false,searchPriority:"tags",fontScale:1,voiceRate:1});
  function bounded(value,min,max,fallback){const n=Number(value);return Number.isFinite(n)?Math.min(max,Math.max(min,n)):fallback;}
  function normalizePreferences(input) {
    const p=input&&typeof input==="object"?input:{};
    return {
      theme:["dark","light","field"].includes(p.theme)?p.theme:"dark",
      language:["ar","en"].includes(p.language)?p.language:"ar",
      units:["metric","imperial"].includes(p.units)?p.units:"metric",
      haptics:p.haptics===true,
      rememberSearches:p.rememberSearches===true,
      searchPriority:["tags","names"].includes(p.searchPriority)?p.searchPriority:"tags",
      fontScale:bounded(p.fontScale,.88,1.25,1),
      voiceRate:bounded(p.voiceRate,.7,1.3,1)
    };
  }
  const api=Object.freeze({categories,defaults,normalizePreferences});
  if(typeof module!=="undefined"&&module.exports)module.exports=api;
  if(root)root.InstrumentationHomeSettingsConfig=api;
})(typeof window!=="undefined"?window:null);
