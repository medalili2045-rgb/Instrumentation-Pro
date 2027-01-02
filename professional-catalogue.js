"use strict";
(() => {
  const $ = (id) => document.getElementById(id);
  const lang = () => document.documentElement?.lang === "en" ? "en" : "ar";
  const categoryNames = {
    all:{ar:"كل الفئات",en:"All categories"},
    pressure:{ar:"الضغط",en:"Pressure"},
    temperature:{ar:"الحرارة",en:"Temperature"},
    level:{ar:"المستوى",en:"Level"},
    flow:{ar:"التدفق",en:"Flow"},
    speed:{ar:"السرعة والحساسات المغناطيسية",en:"Speed & magnetic pickups"},
    calibration:{ar:"أجهزة المعايرة والاختبار",en:"Calibration & test equipment"},
    analysis:{ar:"التحليل وكشف الغاز",en:"Analysis & gas detection"},
    switches:{ar:"المفاتيح والحساسات",en:"Switches & sensors"},
    valves:{ar:"الصمامات والمشغلات",en:"Valves & actuators"},
    piping:{ar:"الأنابيب والفلنجات",en:"Piping & flanges"},
    mechanical:{ar:"المعدات الميكانيكية",en:"Mechanical equipment"},
    bolting:{ar:"المسامير والبولونات",en:"Bolting & fasteners"},
    automation:{ar:"التحكم والكهرباء",en:"Automation & electrical"},
    utilities:{ar:"المرافق الصناعية",en:"Utilities"},
    safety:{ar:"أنظمة السلامة",en:"Safety Systems"},
    workshop:{ar:"معدات الورش والرفع",en:"Workshop & Lifting"}
  };
  const copy = {
    ar:{
      title:"الموسوعة التقنية الشاملة",sub:"ابحث بالاسم، الاختصار، ISA Tag، الشركة، الموديل، الرقم أو الاسم البديل.",
      placeholder:"مثال: Rosemount 3051 أو PT أو B7M أو Proximity M155",
      result:"نتيجة",open:"فتح الملف التقني",back:"العودة إلى النتائج",aliases:"الأسماء والاختصارات",brands:"الشركات المصنعة",models:"عائلات وموديلات معروفة",principle:"المبدأ",components:"المكونات",inspection:"الفحص والتحقق",faults:"أعراض وأسباب شائعة",safety:"حدود السلامة",refs:"مصادر رسمية",photos:"صور هذا النوع / الموديل",photosNote:"تظهر هنا الصور التي أمكن توثيق مصدرها. بعض الصور صور تطبيق عامة وليست للموديل نفسه؛ راجع التعليق والترخيص. بقية الموديلات تتوفر لها وصلة بحث صور خارجية، وتحتاج الإنترنت.",orderCode:"رقم الطلب / Part Number",orderNote:"رقم الطلب الكامل يتغير باختلاف خيارات المادة والمدى والاتصال والشهادات. لا تستنتجه من اسم العائلة؛ طابق لوحة البيانات أو configurator ودليل المصنع.",noResults:"لا توجد نتائج مطابقة. جرّب الاختصار أو رقم الموديل أو الاسم بالإنجليزية.",catalogue:"سجل موسع",base:"المكتبة الأساسية",specialist:"المكتبة التخصصية",searchWeb:"بحث في المراجع والـ Manuals",searchImages:"بحث صور لهذا الموديل",photoTitle:"البحث بمساعدة صورة لوحة البيانات",photoHint:"التقط صورة للوحة البيانات أو اخترها من الهاتف. ستبقى الصورة على جهازك؛ لا يوجد رفع تلقائي أو تعرف آلي داخل التطبيق في هذه النسخة.",choosePhoto:"التقاط / اختيار صورة",lens:"فتح Google Lens يدوياً",textLabel:"اكتب النص المقروء من لوحة البيانات",textPlaceholder:"الشركة، Model، Serial، Order code...",searchText:"ابحث بالنص",noPhoto:"لم تختر صورة بعد",clear:"مسح",records:"سجل تقني",disclaimer:"معلومات التعريف والعائلات هنا للفهرسة الأولية. التوصيل والإعداد والمعايرة والاختبارات يجب أن تتبع دليل الموديل الدقيق ورسومات المشروع وإجراءات الموقع.",
      manufacturer:"الشركة / العائلة",tag:"الرمز",category:"الفئة"
    },
    en:{
      title:"Industrial Technical Catalogue",sub:"Search by name, abbreviation, ISA tag, manufacturer, model, number or alias.",
      placeholder:"Example: Rosemount 3051, PT, B7M, Proximity M155",
      result:"results",open:"Open technical record",back:"Back to results",aliases:"Aliases & abbreviations",brands:"Manufacturers / brands",models:"Known product families / models",principle:"Principle",components:"Main components",inspection:"Inspection & verification",faults:"Common symptoms / causes",safety:"Safety boundary",refs:"Official references",photos:"Images for this type / model",photosNote:"Only images with traceable sources are shown here. Some are generic application photos, not the exact model; check each caption and licence. Other models open an external image search and require internet.",orderCode:"Order code / Part number",orderNote:"The complete order code changes with material, range, connection and approval options. Do not infer it from a family name; match the nameplate or official configurator and manual.",noResults:"No matching records. Try a tag, model number or English name.",catalogue:"Expanded catalogue",base:"Core catalogue",specialist:"Specialist catalogue",searchWeb:"Search manuals and references",searchImages:"Search model images",photoTitle:"Photo-assisted nameplate lookup",photoHint:"Take or choose a nameplate photo. It stays on your device; this release does not upload it or perform automatic visual recognition.",choosePhoto:"Take / choose photo",lens:"Open Google Lens manually",textLabel:"Type text visible on the nameplate",textPlaceholder:"Manufacturer, Model, Serial, Order code...",searchText:"Search text",noPhoto:"No photo selected",clear:"Clear",records:"records",disclaimer:"Identification and family names are for initial indexing. Wiring, setup, calibration and testing must follow the exact model manual, project drawings and site procedures.",
      manufacturer:"Manufacturer / family",tag:"Tag",category:"Category"
    }
  };
  const tr = (key) => copy[lang()][key] || key;
  const esc = (value) => String(value ?? "").replace(/[&<>"']/g, ch => ({
    "&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"
  })[ch]);
  const textValue = (v) => typeof v === "string" ? v : (v && typeof v === "object" ? (v[lang()] || v.en || v.ar || "") : "");
  const normalize = (value) => String(value ?? "")
    .normalize("NFKD")
    .replace(/[\u0300-\u036f]/g,"")
    .toLocaleLowerCase()
    .replace(/[\u064B-\u065F\u0670]/g,"")
    .replace(/[^\p{L}\p{N}]+/gu," ")
    .trim();

  const QUERY_SYNONYMS = {
    "pression":["pressure"], "niveau":["level"], "debit":["flow","flowmeter"],
    "transmetteur":["transmitter"], "capteur":["sensor"], "vanne":["valve"],
    "positionneur":["positioner"], "etalonnage":["calibration"], "defaut":["fault","failure"],
    "panne":["failure","fault"], "diagnostic":["diagnostics"], "courant":["current"],
    "sonde":["probe","sensor","rtd","thermocouple"], "detecteur":["detector","gas"],
    "electrode":["sensor","probe"], "proximite":["proximity","sensor"],
    "vibration":["vibration","oscillation"], "deviation":["travel deviation","position deviation"],
    "conductivite":["conductivity","conductance"], "flamme":["flame","fire"],
    "oxygene":["oxygen","dissolved oxygen"], "redox":["orp","oxidation reduction potential"],
    "analyseur":["analyzer"], "gaz":["gas","gas analyzer"],
    "pressostat":["pressure switch"], "rotametre":["rotameter","variable area flowmeter"],
    "soupape":["relief valve","safety valve"], "manometre":["pressure gauge"],
    "rosee":["dew point"], "barriere":["barrier"],
    "turbine":["turbine flowmeter"], "orifice":["orifice plate"],
    "venturi":["venturi tube"], "pitot":["pitot tube","averaging pitot"],
    "thermocouple":["temperature sensor"],
    "ضغط":["pressure"], "مستوى":["level"], "تدفق":["flow"], "حرارة":["temperature"],
    "حساس":["sensor"], "مسبار":["probe","sensor"], "كاشف":["detector","gas"],
    "قطب":["electrode"], "اهتزاز":["vibration"], "انحراف":["deviation"],
    "توصيلية":["conductivity"], "لهب":["flame"], "مانيفولد":["manifold"], "سرعة":["speed"],
    "اكسجين":["oxygen"], "مذاب":["dissolved"], "اكسدة":["oxidation"], "اختزال":["reduction"],
    "محلل":["analyzer"], "غاز":["gas"],
    "موصلية":["conductivity"], "عوامة":["float"], "أمان":["safety"], "تنفيس":["relief"],
    "مقياس":["gauge"], "ندى":["dew point"], "نهاية":["limit"], "حاجز":["barrier"],
    "توربيني":["turbine"], "صفيحة":["orifice plate"], "فنتوري":["venturi"], "بيتوت":["pitot"],
    "صمام":["valve"], "معايرة":["calibration"], "عطل":["fault","failure"],
    "تشخيص":["diagnostics"], "مرسل":["transmitter"]
  };

  function buildIndex() {
    const result = [];
    const add = (record) => {
      if (!record || !record.id) return;
      const identity = normalize([record.tag,record.name?.en].join("|"));
      if (result.some(existing => existing.id===record.id ||
        normalize([existing.tag,existing.name?.en].join("|"))===identity)) return;
      result.push(record);
    };
    (window.InstrumentationProfessionalCatalogue || []).forEach(add);
    (window.InstrumentationBaseCatalogue || []).forEach(x => add({
      id:"base-"+x.tag, category:x.cat || "automation", tag:x.tag,
      name:{en:x.name,ar:x.ar}, aliases:[x.tag,x.name,x.ar],
      models:[], principle:textValue(x.principle), components:"",
      inspection:textValue(x.checks), faults:"", safety:textValue(x.notes),
      references:[], origin:"base"
    }));
    (window.InstrumentationExtendedCatalogue || []).forEach(x => add({
      id:"specialist-"+x.tag, category:"automation", tag:x.tag,
      name:{en:x.en,ar:x.ar}, aliases:[x.tag,x.en,x.ar],
      models:[], principle:lang()==="ar"?x.principleAr:x.principleEn,
      components:"", inspection:lang()==="ar"?x.checkAr:x.checkEn,
      faults:"", safety:lang()==="ar"?x.limitAr:x.limitEn,
      references:[], origin:"specialist"
    }));
    return result;
  }

  function linkedDiagnosticText(record) {
    const rows=window.InstrumentationTransmitterCenter?.diagnostics?.[record?.id]||[];
    return rows.flatMap(row=>(row||[]).flatMap(value=>{
      if(value&&typeof value==="object")return [value.ar,value.en].filter(Boolean);
      return value==null?[]:[String(value)];
    })).join(" ");
  }

  function linkedDossierText(record) {
    return window.InstrumentationTechnicalDossiers?.searchText(record?.id)||"";
  }

  function scoreRecord(record, query) {
    const q=normalize(query);
    if(!q) return 0;
    const tokens=q.split(" ").filter(Boolean).map(token=>({
      token, variants:[token,...(QUERY_SYNONYMS[token]||[])]
    }));
    const fields=[
      normalize(record.tag),
      normalize(record.name?.ar), normalize(record.name?.en),
      normalize((record.aliases||[]).join(" ")),
      normalize([...(record.models||[]),...(record.modelCodes||[]),...(record.manufacturers||[]),...(record.partNumbers||[]),...(record.orderCodes||[])].join(" ")),
      normalize([record.principle,record.components,record.inspection,record.faults,record.safety].join(" ")),
      normalize(linkedDiagnosticText(record)),
      normalize(linkedDossierText(record))
    ];
    if(fields.some(f=>f===q)) return 100;
    let score=0;
    for(const item of tokens){
      const has=field=>item.variants.some(term=>field.includes(term));
      if(fields[0].split(" ").some(x=>item.variants.includes(x))) score+=14;
      else if(has(fields[1])||has(fields[2])) score+=10;
      else if(has(fields[3])) score+=9;
      else if(has(fields[4])) score+=11;
      else if(has(fields[5])) score+=2;
      else if(has(fields[6])) score+=5;
      else if(has(fields[7])) score+=5;
      else return 0;
    }
    if(fields[0].startsWith(q)) score+=12;
    if(fields[4].startsWith(q)) score+=10;
    return score;
  }

  window.InstrumentationCatalogueSearch = {normalize, scoreRecord, buildIndex, searchRecords, searchPriorityBonus};
  const state={query:"",category:"all",selected:null,records:[]};
  function searchPriorityBonus(record,query,priority) {
    const q=normalize(query);
    if(!q)return 0;
    const tagMatch=normalize(record?.tag).includes(q);
    const nameMatch=normalize([record?.name?.ar,record?.name?.en].join(" ")).includes(q);
    return priority==="names"?(nameMatch?18:0):(tagMatch?18:0);
  }
  function searchRecords(query, category) {
    const q=normalize(query);
    const sourceRecords=state.records.length?state.records:buildIndex();
    if(!q) return category==="all"?[]:sourceRecords.filter(record=>record.category===category);
    let priority="tags";
    try { priority=JSON.parse(window.localStorage?.getItem("ip.home-settings.v1")||"{}").searchPriority==="names"?"names":"tags"; } catch (_) {}
    return sourceRecords.map(record=>({record,score:scoreRecord(record,query)+searchPriorityBonus(record,query,priority)}))
      .filter(x=>x.score>0 && (category==="all" || x.record.category===category))
      .sort((a,b)=>b.score-a.score || String(a.record.name?.en).localeCompare(String(b.record.name?.en)))
      .map(x=>x.record);
  }
  function displayName(r){return textValue(r.name);}
  function cardHtml(r, compact=false) {
    const models=(r.models||[]).slice(0,3).join(" · ");
    const brands=(r.manufacturers||[]).slice(0,3).join(" · ");
    let html='<button type="button" class="pro-result-card" data-pro-record="'+esc(r.id)+'">';
    html+='<span class="pro-result-top"><b>'+esc(r.tag||"—")+'</b><small>'+esc(categoryNames[r.category]?.[lang()]||r.category||"")+'</small></span>';
    html+='<strong>'+esc(displayName(r))+'</strong>';
    if(brands)html+='<span class="pro-result-model pro-result-brand">'+esc(brands)+'</span>';
    html+='<span class="pro-result-model">'+esc(models || (r.origin==="base"?tr("base"):r.origin==="specialist"?tr("specialist"):""))+'</span>';
    if(!compact)html+='<span class="pro-result-action">'+esc(tr("open"))+' ›</span>';
    return html+'</button>';
  }

  function renderResults(queryInput, categoryInput, host, countHost) {
    if(!host) return [];
    const q=String(queryInput||"").trim();
    const rows=q.length<2 && categoryInput==="all" ? [] : searchRecords(q,categoryInput);
    const subset=rows.slice(0,80);
    host.innerHTML=subset.map(r=>cardHtml(r,true)).join("") ||
      (q.length>=2 ? '<p class="pro-empty">'+esc(tr("noResults"))+'</p>' : "");
    if(countHost) countHost.textContent=String(rows.length)+" "+tr("result");
    return rows;
  }

  function linkedDiagnosticsHtml(record) {
    const rows=window.InstrumentationTransmitterCenter?.diagnostics?.[record?.id]||[];
    if(!rows.length)return "";
    const language=lang(),ar=language==="ar";
    return '<section class="tx-detail-section pro-linked-diagnostics"><h4>'+(ar?"الأعطال والتشخيص والإصلاح المرتبط بهذا الجهاز":"Device-linked faults, diagnosis and corrective actions")+'</h4><div class="tx-diagnostic-list">'+rows.map(row=>{
      const pick=value=>value&&typeof value==="object"?(value[language]||value.en||value.ar||""):String(value??"");
      return '<article class="tx-diagnostic"><h5>'+esc(pick(row[0]))+'</h5><div><b>'+(ar?"الأسباب المحتملة":"Likely causes")+'</b><p>'+esc(pick(row[1]))+'</p></div><div><b>'+(ar?"خطوات التحقق":"Verification steps")+'</b><p>'+esc(pick(row[2]))+'</p></div><div class="tx-remedy"><b>'+(ar?"الإجراء التصحيحي الأولي":"Initial corrective action")+'</b><p>'+esc(pick(row[3]))+'</p></div></article>';
    }).join("")+'</div></section>';
  }

  const dossierTabs = [
    ["overview", "نظرة عامة", "Overview"],
    ["parts", "الأجزاء", "Parts"],
    ["specs", "المواصفات", "Specs"],
    ["install", "التركيب", "Install"],
    ["wiring", "التوصيلات", "Wiring"],
    ["config", "الإعدادات", "Config"],
    ["calibration", "المعايرة", "Calibration"],
    ["faults", "الأعطال", "Faults"],
    ["maintenance", "الصيانة", "Maintenance"],
    ["safety", "السلامة", "Safety"],
    ["related", "أجهزة مرتبطة", "Related"],
    ["manuals", "الأدلة", "Manuals"]
  ];

  function dossierSectionForHeading(value) {
    const title=String(value||"").trim().toLowerCase();
    if(/principle|overview|مبدأ العمل|نظرة عامة/.test(title)) return "overview";
    if(/part|component|أجزاء|مكونات/.test(title)) return "parts";
    if(/spec|range|rating|dimension|مواصف|مدى|تصنيف|أبعاد/.test(title)) return "specs";
    if(/install|inspection|mount|تركيب|فحص/.test(title)) return "install";
    if(/wire|terminal|connection diagram|توصيل|أطراف|مخطط/.test(title)) return "wiring";
    if(/config|commission|parameter|communicat|إعداد|تهيئة|اتصال|معلمات/.test(title)) return "config";
    if(/calibrat|verification|zero|span|معاير|تحقق|صفر|مدى/.test(title)) return "calibration";
    if(/fault|diagnos|symptom|عطل|تشخيص|أعراض/.test(title)) return "faults";
    if(/mainten|service|spare|صيانة|خدمة|قطع غيار/.test(title)) return "maintenance";
    if(/safety|hazard|safe|سلامة|خطر/.test(title)) return "safety";
    if(/related|accessor|مرتبط|ملحقات/.test(title)) return "related";
    if(/manual|document|reference|دليل|مرجع|وثائق/.test(title)) return "manuals";
    return "overview";
  }

  function mountDossierTabs(panel, record) {
    if(!panel||panel.querySelector(".ip-dossier-tabs")) return;
    const heading=panel.querySelector(".pro-detail-heading");
    if(!heading) return;
    const language=lang(), ar=language==="ar";
    const tablist=document.createElement("div");
    tablist.className="ip-dossier-tabs";
    tablist.setAttribute("role","tablist");
    tablist.setAttribute("aria-label",ar?"أقسام الملف الفني":"Technical dossier sections");
    tablist.setAttribute("aria-orientation","horizontal");
    const content=document.createElement("div");
    content.className="ip-dossier-panels";
    const panes={};
    const buttons={};

    dossierTabs.forEach(([id,labelAr,labelEn],index)=>{
      const button=document.createElement("button");
      button.type="button";
      button.className="ip-dossier-tab";
      button.id="ip-dossier-tab-"+id;
      button.dataset.ipDossierTab=id;
      button.setAttribute("role","tab");
      button.setAttribute("aria-controls","ip-dossier-panel-"+id);
      button.setAttribute("aria-selected",index===0?"true":"false");
      button.tabIndex=index===0?0:-1;
      button.textContent=ar?labelAr:labelEn;
      tablist.appendChild(button);
      buttons[id]=button;

      const pane=document.createElement("section");
      pane.className="ip-dossier-panel";
      pane.id="ip-dossier-panel-"+id;
      pane.dataset.ipDossierPanel=id;
      pane.setAttribute("role","tabpanel");
      pane.setAttribute("aria-labelledby",button.id);
      pane.tabIndex=0;
      pane.hidden=index!==0;
      panes[id]=pane;
      content.appendChild(pane);
    });

    function group(id,className){
      let node=panes[id].querySelector(":scope > ."+className);
      if(!node){node=document.createElement("div");node.className=className;panes[id].appendChild(node);}
      return node;
    }
    function move(id,node,groupClass){
      if(!node) return;
      (groupClass?group(id,groupClass):panes[id]).appendChild(node);
    }
    function moveMatching(selector,id,groupClass){
      panel.querySelectorAll(selector).forEach(node=>move(id,node,groupClass));
    }

    // Model identity and evidence status are always visible in Overview.
    moveMatching(".pro-detail-models","overview");
    moveMatching(".tech-coverage","overview");
    moveMatching(".tech-dossier-title","overview");
    moveMatching(".tech-dossier-intro","overview");
    moveMatching(".tech-dossier-scope","overview");
    moveMatching(".pro-photo-block","overview");
    moveMatching(".pro-photo-gallery","overview");
    moveMatching(".pro-photo-caution","overview");

    const dossier=panel.querySelector(".tech-dossier");
    if(dossier){
      dossier.querySelectorAll(".tech-dossier-grid").forEach(grid=>{
        Array.from(grid.children).forEach(card=>{
          const title=card.querySelector("h5")?.textContent||"";
          move(dossierSectionForHeading(title),card,"tech-dossier-grid");
        });
      });
      dossier.querySelectorAll(".tech-dossier-subsection").forEach(section=>{
        const title=section.querySelector("h5")?.textContent||"";
        move(dossierSectionForHeading(title),section);
      });
      dossier.remove();
    }

    // Split the existing base dossier cards into the matching tabs.
    panel.querySelectorAll(".pro-detail-grid > article").forEach(card=>{
      const title=card.querySelector("h4")?.textContent||"";
      move(dossierSectionForHeading(title),card,"pro-detail-grid");
    });
    panel.querySelectorAll(".pro-detail-grid").forEach(grid=>{
      if(!grid.children.length) grid.remove();
    });

    moveMatching(".pro-linked-diagnostics","faults");
    moveMatching(".pro-visual-identification","wiring");
    moveMatching(".pro-parts-section","parts");
    moveMatching(".pro-order-note","specs");
    moveMatching(".pro-comparison-note","related");
    moveMatching(".pro-related-section","related");
    moveMatching(".pro-reference-list","manuals");
    moveMatching(".pro-disclaimer","safety");

    // Add explicit limits where an illustrative diagram might be mistaken for
    // a terminal schedule, or where no model-specific record is present.
    const notes={
      specs: ar
        ?"لا تُعد أسماء الموديلات أو الدليل العائلي تصنيفاً فنياً. لا تعتمد مدى الضغط أو الحرارة أو المواد أو حدود التشغيل ما لم تطابق لوحة البيانات ورمز الطلب ودليل المصنع للموديل نفسه."
        :"Model names and family guidance are not technical ratings. Do not rely on pressure, temperature, material or operating limits until they are matched to the nameplate, order code and exact manufacturer manual.",
      wiring: ar
        ?"الرسم التوضيحي في هذا الملف ليس مخطط أطراف أو توصيل مصنع. طابق رقم الموديل والخيارات مع Wiring Diagram المعتمد وLoop Diagram قبل أي توصيل."
        :"The illustration in this dossier is not a manufacturer terminal or wiring diagram. Match the model and options to the approved wiring diagram and loop drawing before making connections.",
      config: ar
        ?"لا توجد هنا إعدادات مؤكدة لهذا الموديل. راجع إصدار الجهاز والبرنامج والخيارات ودليل الإعداد الخاص برمز الطلب قبل تغيير أي معامل."
        :"No verified configuration set is recorded for this model. Check device revision, firmware, installed options and the order-code-specific setup manual before changing parameters.",
      calibration: ar
        ?"لا توجد هنا خطوات معايرة أو حدود قبول موثقة لهذا الموديل. استخدم إجراء المصنع المعتمد ومعدات اختبار ذات شهادة سارية، وسجل As-found وAs-left."
        :"No model-specific calibration steps or acceptance limits are documented here. Use the approved manufacturer procedure and in-date test equipment; record as-found and as-left results.",
      maintenance: ar
        ?"لا توجد قائمة صيانة دورية خاصة بالموديل في هذا السجل. حدد الفترات وقطع الغيار من دليل الصيانة ورقم الطلب الفعليين."
        :"This record does not contain a model-specific preventive-maintenance schedule. Obtain intervals and spare parts from the exact maintenance manual and order code."
    };
    Object.entries(notes).forEach(([id,text])=>{
      const note=document.createElement("aside");
      note.className="ip-dossier-evidence-note";
      note.textContent=text;
      panes[id].appendChild(note);
    });

    Object.entries(panes).forEach(([id,pane])=>{
      if(!pane.children.length){
        const empty=document.createElement("div");
        empty.className="ip-dossier-empty";
        empty.innerHTML=ar
          ?"<b>لا توجد بيانات موثقة لهذا القسم في السجل الحالي.</b><p>طابق الموديل الكامل ورمز الطلب والرقم التسلسلي مع دليل الشركة وإصدار الوثيقة قبل تنفيذ أي إجراء. لا تستخدم بيانات عائلة أخرى كأنها بيانات هذا الموديل.</p>"
          :"<b>No verified information is recorded for this section.</b><p>Match the complete model, order code and serial number to the manufacturer manual and document revision before taking action. Do not treat another family member's data as this model's data.</p>";
        pane.appendChild(empty);
      }
    });

    heading.insertAdjacentElement("afterend",tablist);
    tablist.insertAdjacentElement("afterend",content);

    function activate(id,focus=false){
      dossierTabs.forEach(([tabId])=>{
        const selected=tabId===id;
        buttons[tabId].setAttribute("aria-selected",selected?"true":"false");
        buttons[tabId].tabIndex=selected?0:-1;
        panes[tabId].hidden=!selected;
      });
      if(focus) buttons[id].focus();
    }
    tablist.addEventListener("click",event=>{
      const button=event.target.closest("[data-ip-dossier-tab]");
      if(button&&tablist.contains(button)) activate(button.dataset.ipDossierTab);
    });
    tablist.addEventListener("keydown",event=>{
      const current=dossierTabs.findIndex(([id])=>buttons[id]===event.target);
      if(current<0) return;
      const direction=document.documentElement.dir==="rtl"?-1:1;
      let next=current;
      if(event.key==="ArrowRight") next=(current+direction+dossierTabs.length)%dossierTabs.length;
      else if(event.key==="ArrowLeft") next=(current-direction+dossierTabs.length)%dossierTabs.length;
      else if(event.key==="Home") next=0;
      else if(event.key==="End") next=dossierTabs.length-1;
      else return;
      event.preventDefault();
      activate(dossierTabs[next][0],true);
    });
  }

  function openRecord(id, returnToSearch=true) {
    const etr = key => window.InstrumentationProfessionalEnrichment?.tr(key) || tr(key);
    const r=state.records.find(x=>x.id===id);
    if(!r) return;
    state.selected=id;
    const panel=$("recordDialogContent");
    if(!panel) return;
    const models=(r.models||[]);
    const brands=(r.manufacturers||[]);
    const refs=(r.references||[]);
    const manufacturerSearch=encodeURIComponent([displayName(r),...brands,...models].join(" "));
    const imageSearch=encodeURIComponent([displayName(r),...brands,...models,"industrial equipment product photo"].join(" "));
    const imagesUrl="https://www.google.com/search?tbm=isch&q="+imageSearch;
    const webUrl="https://www.google.com/search?q="+manufacturerSearch+" datasheet manual wiring diagram";
    const category=categoryNames[r.category]?.[lang()]||r.category;
    const technicalValue=key=>lang()==="ar"?(r.arabicTechnical?.[key]||r[key]):r[key];
    const technicalHeading=key=>tr(key)+(lang()==="ar"&&r[key]&&!r.arabicTechnical?.[key]?" — النص الأصلي بالإنجليزية":"");
    const hasArabicGaps=lang()==="ar"&&["principle","components","inspection","faults","safety"].some(key=>r[key]&&!r.arabicTechnical?.[key]);
    let html='<div class="pro-detail-heading"><div><small>'+esc(category)+' · '+esc(tr("tag"))+': '+esc(r.tag||"—")+'</small><h3>'+esc(displayName(r))+'</h3></div><button type="button" class="ghost" id="proBack">'+esc(tr("back"))+'</button></div>';
    if(brands.length)html+='<div class="pro-detail-models"><b>'+esc(tr("brands"))+'</b><p>'+esc(brands.join(" · "))+'</p></div>';
    html+='<div class="pro-detail-models"><b>'+esc(tr("models"))+'</b><p>'+esc(models.join(" · ")||"—")+'</p></div>';
    html+=window.InstrumentationTechnicalDossiers?.renderCoverage(r,lang())||"";
    html+=window.InstrumentationTechnicalDossiers?.render(r,lang())||"";
    if(hasArabicGaps)html+='<p class="pro-language-note">بعض الحقول التفصيلية لهذا الجهاز ما زالت معروضة بالنص الإنجليزي الأصلي، ويُشار إليها بوضوح في عنوان الحقل.</p>';
    html+='<div class="pro-detail-grid">';
    if(r.principle)html+='<article><h4>'+esc(technicalHeading("principle"))+'</h4><p>'+esc(technicalValue("principle"))+'</p></article>';
    if(r.components)html+='<article><h4>'+esc(technicalHeading("components"))+'</h4><p>'+esc(technicalValue("components"))+'</p></article>';
    if(r.inspection)html+='<article><h4>'+esc(technicalHeading("inspection"))+'</h4><p>'+esc(technicalValue("inspection"))+'</p></article>';
    if(r.faults)html+='<article><h4>'+esc(technicalHeading("faults"))+'</h4><p>'+esc(technicalValue("faults"))+'</p></article>';
    if(r.safety)html+='<article class="pro-safety"><h4>'+esc(technicalHeading("safety"))+'</h4><p>'+esc(technicalValue("safety"))+'</p></article>';
    html+='</div>';
    html+=linkedDiagnosticsHtml(r);
    const parts=r.detailedParts||[];
    html+='<section class="pro-visual-identification"><div class="pro-visual-heading"><div><h4>'+esc(etr("drawing"))+'</h4><p>'+esc(etr("drawingNote"))+'</p></div><span class="pro-visual-tag">'+esc(r.tag||"")+'</span></div>';
    html+='<div class="pro-visual-grid"><article class="pro-blueprint">'+(r.drawingSvg||"")+'</article><article class="pro-symbol-card"><h4>'+esc(etr("symbol"))+'</h4>'+(r.symbolSvg||"")+'<p>'+esc(r.symbolIsIsaBubble?etr("tagNote"):etr("equipNote"))+'</p></article></div>';
    if(r.drawingConcept){
      html+='<div class="pro-drawing-concept"><b>'+(lang()==="ar"?"مسار العمل / مبدأ الرسم":"Operating path / drawing concept")+'</b><p>'+esc(r.drawingConcept[lang()]||r.drawingConcept.en||"")+'</p></div>';
    }
    html+='</section>';
    if(parts.length){
      html+='<section class="pro-parts-section"><div class="pro-subheading"><h4>'+esc(etr("parts"))+'</h4><span>'+parts.length+' '+(lang()==="ar"?"جزء":"parts")+'</span></div><div class="pro-parts-grid">';
      html+=parts.map(part=>'<article class="pro-part-card"><span class="pro-part-number">'+esc(part.number)+'</span><div class="pro-part-name"><b>'+esc(part.ar||etr("notTranslated"))+'</b><small>'+esc(part.en)+'</small></div><div class="pro-part-function"><p>'+esc(lang()==="ar"?(part.functionAr||part.functionEn||""):part.functionEn||part.functionAr||"")+'</p></div></article>').join("");
      html+='</div></section>';
    }
    if(r.comparisonNote){
      html+='<section class="pro-comparison-note"><h4>'+esc(etr("comparison"))+'</h4><p>'+esc(r.comparisonNote[lang()]||r.comparisonNote.en||r.comparisonNote.ar)+'</p></section>';
    }
    if(r.relatedIds?.length){
      const related=r.relatedIds.map(id=>state.records.find(x=>x.id===id)).filter(Boolean);
      html+='<section class="pro-related-section"><h4>'+esc(etr("related"))+'</h4><div class="pro-related-grid">'+related.map(item=>'<button type="button" class="pro-related-card" data-related-record="'+esc(item.id)+'"><b>'+esc(item.tag||"")+'</b><strong>'+esc(displayName(item))+'</strong><small>'+esc(categoryNames[item.category]?.[lang()]||item.category||"")+'</small></button>').join("")+'</div></section>';
    }
    html+='<div class="pro-photo-block"><div><h4>'+esc(tr("photos"))+'</h4><p>'+esc(tr("photosNote"))+'</p></div><a class="pro-action-link" href="'+imagesUrl+'" target="_blank" rel="noopener noreferrer">'+esc(tr("searchImages"))+'</a></div>';
    if(r.photos?.length){
      html+='<div class="pro-photo-gallery">'+r.photos.map((photo,index)=>{
        const kind=photo.kind==="specific-model"?etr("imageExact"):photo.kind==="product-family"?etr("imageFamily"):photo.kind==="application"?etr("imageApplication"):photo.kind==="diagram"?etr("imageDiagram"):etr("imageOther");
        return '<figure class="pro-photo-card"><a href="'+esc(photo.url)+'" target="_blank" rel="noopener noreferrer"><img data-catalogue-photo="'+index+'" src="'+esc(photo.url)+'" alt="'+esc(photo.alt)+'" loading="lazy"></a><figcaption><span class="pro-photo-kind">'+esc(kind)+'</span><b>'+esc(photo.caption)+'</b><small>'+esc(photo.source)+' · '+esc(photo.license)+'</small><a href="'+esc(photo.sourceUrl)+'" target="_blank" rel="noopener noreferrer">'+(lang()==="ar"?"صفحة المصدر والترخيص":"Source and licence page")+' ↗</a></figcaption></figure>';
      }).join("")+'</div><p class="pro-photo-caution">'+esc(etr("photoCaution"))+'</p>';
    }
    html+='<div class="pro-order-note"><b>'+esc(tr("orderCode"))+'</b><p>'+esc(tr("orderNote"))+'</p></div>';
    html+='<div class="pro-reference-list"><h4>'+esc(tr("refs"))+'</h4>';
    const manufacturerPages=r.manufacturerPages||[];
    html+=refs.length?refs.map(ref=>'<a href="'+esc(ref.url)+'" target="_blank" rel="noopener noreferrer">'+esc(ref.label||ref.url)+' ↗</a>').join(""):'<p>'+esc(tr("searchWeb"))+'</p>';
    html+=manufacturerPages.map(ref=>'<a href="'+esc(ref[1])+'" target="_blank" rel="noopener noreferrer">'+esc(ref[0])+' ↗</a>').join("");
    html+='<a href="'+webUrl+'" target="_blank" rel="noopener noreferrer">'+esc(tr("searchWeb"))+' ↗</a></div>';

    html+='<p class="pro-disclaimer">'+esc(tr("disclaimer"))+'</p>';
    panel.innerHTML=html;
    mountDossierTabs(panel,r);
    panel.dataset.contentType="catalogue";delete panel.dataset.tag;
    const dialogTitle=$("recordDialogTitle");if(dialogTitle)dialogTitle.textContent=displayName(r);
    const dialog=$("recordDialog");if(dialog&&!dialog.open)dialog.showModal();
    panel.querySelectorAll("[data-catalogue-photo]").forEach(img=>{
      img.addEventListener("error",()=>{
        img.closest("figure")?.classList.add("image-unavailable");
        img.alt=lang()==="ar"?"تعذر تحميل الصورة الخارجية":"External image could not be loaded";
      });
    });
    panel.querySelectorAll("[data-related-record]").forEach(button=>{
      button.addEventListener("click",()=>openRecord(button.dataset.relatedRecord,false));
    });
    $("proBack")?.addEventListener("click",()=>{
      const dialog=$("recordDialog");if(dialog?.open)dialog.close();
      if(returnToSearch)$("professionalResults")?.scrollIntoView({behavior:"smooth",block:"start"});
    });
    
  }

  window.InstrumentationProfessionalCatalogueUI = {openRecord};

  function bindResultClicks(host) {
    host?.addEventListener("click",event=>{
      const button=event.target.closest("[data-pro-record]");
      if(button)openRecord(button.dataset.proRecord);
    });
  }

  function runCatalogueSearch() {
    state.query=$("professionalSearch")?.value||"";
    state.category=$("professionalCategory")?.value||"all";
    renderResults(state.query,state.category,$("professionalResults"),$("professionalCount"));
    
  }

  function bindPhotoLookup() {
    const file=$("devicePhoto");
    const preview=$("devicePhotoPreview");
    let objectUrl=null;
    file?.addEventListener("change",()=>{
      const image=file.files?.[0];
      if(objectUrl){URL.revokeObjectURL(objectUrl);objectUrl=null;}
      if(!image){preview?.classList.add("hidden");return;}
      if(!image.type.startsWith("image/")){file.value="";return;}
      objectUrl=URL.createObjectURL(image);
      preview.src=objectUrl;
      preview.classList.remove("hidden");
      $("photoStatus").textContent=image.name;
    });
    $("openLens")?.addEventListener("click",()=>{
      window.open("https://lens.google.com/","_blank","noopener,noreferrer");
    });
    $("photoTextSearch")?.addEventListener("click",()=>{
      const q=$("photoText")?.value.trim();
      if(!q)return;
      $("professionalSearch").value=q;
      if($("professionalCategory"))$("professionalCategory").value="all";
      runCatalogueSearch();
      document.querySelector('#nav [data-tab="catalogue"]')?.click();
      $("professionalSearch")?.focus();
    });
    $("clearPhoto")?.addEventListener("click",()=>{
      if(file)file.value="";
      if(objectUrl)URL.revokeObjectURL(objectUrl);
      objectUrl=null;
      preview?.classList.add("hidden");
      $("photoStatus").textContent=tr("noPhoto");
      if($("photoText"))$("photoText").value="";
    });
  }

  function setLanguage() {
    document.querySelectorAll("[data-pro-i18n]").forEach(el=>{
      el.textContent=tr(el.dataset.proI18n);
    });
    const q=$("professionalSearch");
    if(q)q.placeholder=tr("placeholder");
    if($("photoText"))$("photoText").placeholder=tr("textPlaceholder");
    const imageLabel=$("devicePhotoLabel");
    if(imageLabel)imageLabel.textContent=tr("choosePhoto");
    const select=$("professionalCategory");
    const selected=select?.value||"all";
    if(select)select.innerHTML=Object.entries(categoryNames).map(([key,label])=>'<option value="'+key+'">'+esc(label[lang()])+'</option>').join("");
    if(select)select.value=selected;
    runCatalogueSearch();
    if(state.selected)openRecord(state.selected,false);
  }

  function init() {
    state.records=buildIndex();
    const categorySelect=$("professionalCategory");
    if(categorySelect){
      categorySelect.innerHTML=Object.entries(categoryNames).map(([key,label])=>
        '<option value="'+key+'">'+esc(label[lang()])+'</option>').join("");
    }
    bindResultClicks($("professionalResults"));
    $("professionalSearch")?.addEventListener("input",runCatalogueSearch);
    $("professionalCategory")?.addEventListener("change",runCatalogueSearch);
    $("professionalClear")?.addEventListener("click",()=>{
      $("professionalSearch").value="";
      $("professionalCategory").value="all";
      runCatalogueSearch();
    });
    const mainSearch=$("search");
    mainSearch?.addEventListener("input",()=>{
      const query=mainSearch.value.trim();
      renderResults(query,"all",$("unifiedSearchResults"),$("unifiedSearchCount"));
      $("unifiedSearchResults")?.classList.toggle("hidden",query.length<2);
    });
    $("unifiedSearchResults")?.addEventListener("click",event=>{
      const button=event.target.closest("[data-pro-record]");
      if(!button)return;
      document.querySelector('#nav [data-tab="catalogue"]')?.click();
      $("professionalSearch").value=mainSearch?.value||"";
      runCatalogueSearch();
      openRecord(button.dataset.proRecord);
    });
    $("clearSearch")?.addEventListener("click",()=>{
      $("unifiedSearchResults")?.classList.add("hidden");
      if($("unifiedSearchCount"))$("unifiedSearchCount").textContent="";
    });
    bindPhotoLookup();
    document.querySelectorAll('#nav button,[data-go]').forEach(button=>{
      button.addEventListener("click",()=>{
        const target=button.dataset.tab||button.dataset.go;
        if(target==="catalogue")runCatalogueSearch();
      });
    });
    $("langToggle")?.addEventListener("click",()=>setTimeout(setLanguage,0));
    const searchCount=$("professionalCatalogueSize");
    if(searchCount)searchCount.textContent=String(state.records.length);
    runCatalogueSearch();
  }
  if(document.readyState==="loading")document.addEventListener("DOMContentLoaded",init);
  else init();
})();
