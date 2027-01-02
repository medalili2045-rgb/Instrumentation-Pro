"use strict";
(function () {
  const $ = id => document.getElementById(id);
  const Core = window.InstrumentationGlobalSearchCore;
  if (!Core) return;

  const typeLabels = {
    device: { ar: "الأجهزة والموديلات", en: "Devices & models" },
    guide: { ar: "الأدلة الميدانية", en: "Field guides" },
    fault: { ar: "الأعطال والتشخيص", en: "Faults & troubleshooting" },
    pid: { ar: "رموز P&ID", en: "P&ID tags" },
    calculator: { ar: "الحاسبات الهندسية", en: "Engineering calculators" },
    reference: { ar: "المعايير والمراجع", en: "Standards & references" },
    visual: { ar: "الصور والرسومات الهندسية", en: "Photos & engineering visuals" },
    training: { ar: "التدريب", en: "Training" },
    workpack: { ar: "سجلات المشروع المحلية", en: "Local project records" },
    checklist: { ar: "قوائم الفحص", en: "Checklists" }
  };
  const typeOrder = ["device","guide","fault","pid","calculator","reference","visual","training","workpack","checklist"];
  const isEnglish = () => document.documentElement.lang === "en";
  const label = key => typeLabels[key]?.[isEnglish() ? "en" : "ar"] || key;
  const esc = value => String(value ?? "").replace(/[&<>"']/g, ch => ({
    "&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"
  })[ch]);
  const localized = value => {
    if (typeof value === "string") return value;
    if (value && typeof value === "object") return value[isEnglish() ? "en" : "ar"] || value.en || value.ar || "";
    return "";
  };
  const flatten = value => {
    if (value === null || value === undefined) return "";
    if (typeof value === "string" || typeof value === "number") return String(value);
    if (Array.isArray(value)) return value.map(flatten).join(" ");
    if (typeof value === "object") return Object.values(value).map(flatten).join(" ");
    return "";
  };

  const calculators = [
    { id:"ma-scale", title:{ar:"تحويل 4–20 mA إلى قيمة هندسية",en:"4–20 mA to engineering value"}, meta:"4-20 mA LRV URV span scaling", body:"current signal percent range transmitter", target:"lrv" },
    { id:"ma-reverse", title:{ar:"تحويل القيمة الهندسية إلى 4–20 mA",en:"Process value to 4–20 mA"}, meta:"reverse scaling output", body:"PV current span signal", target:"pv" },
    { id:"loop-drop", title:{ar:"مقاومة الحلقة وهبوط الجهد",en:"Loop resistance and voltage drop"}, meta:"ohm resistance voltage drop", body:"supply load current 24V", target:"resistance" },
    { id:"level-head", title:{ar:"حساب المستوى الهيدروستاتيكي",en:"Hydrostatic level calculation"}, meta:"DP density level head", body:"differential pressure liquid tank height", target:"levelDp" },
    { id:"dp-flow", title:{ar:"تحويل DP إلى نسبة تدفق",en:"DP to flow percentage"}, meta:"square root flow", body:"orifice differential pressure flow transmitter", target:"dpPercent" },
    { id:"pressure-unit", title:{ar:"تحويل وحدات الضغط",en:"Pressure unit conversion"}, meta:"bar kPa psi MPa", body:"pressure unit converter", target:"pressureValue" },
    { id:"temperature", title:{ar:"تحويل درجات الحرارة",en:"Temperature conversion"}, meta:"C F K", body:"temperature converter", target:"advTempValue" },
    { id:"rtd", title:{ar:"حاسبة RTD Pt100 / Pt1000",en:"Pt100 / Pt1000 RTD calculator"}, meta:"resistance Callendar Van Dusen", body:"RTD sensor temperature calculation", target:"advRtdOhms" },
    { id:"signal", title:{ar:"حاسبة الإشارة والمجال",en:"Signal and range calculator"}, meta:"4-20mA 0-10V", body:"LRV URV engineering signal scaling", target:"advSignalValue" },
    { id:"error", title:{ar:"حساب خطأ القياس",en:"Measurement error calculator"}, meta:"%FS % reading tolerance", body:"reference indicated accuracy error", target:"advIndicated" },
    { id:"valve", title:{ar:"حاسبة معامل صمام التحكم Kv / Cv",en:"Control valve Kv / Cv calculator"}, meta:"valve coefficient", body:"liquid flow differential pressure specific gravity", target:"advValveFlow" }
  ];

  function add(items, type, id, title, meta, body, data, keywords) {
    items.push({ id:type + ":" + id, type, title:String(title || ""), meta:String(meta || ""),
      body:String(body || ""), keywords:String(keywords || ""), data });
  }

  function buildItems() {
    const items = [];
    let catalogue = [];
    try {
      catalogue = window.InstrumentationCatalogueSearch?.buildIndex?.() || [];
    } catch (_) {}
    catalogue.forEach(record => {
      const name = localized(record.name) || record.tag || "Instrument";
      const parts = (record.detailedParts || []).map(part =>
        [part.ar,part.en,part.functionAr,part.functionEn].join(" ")
      ).join(" ");
      const models = [
        ...(record.models || []), ...(record.modelCodes || []),
        ...(record.manufacturers || []), ...(record.partNumbers || []),
        ...(record.orderCodes || [])
      ].join(" ");
      const body = [record.aliases,models,record.principle,record.components,
        record.inspection,record.faults,record.safety,record.drawingConcept,record.photos,record.references,record.manufacturerPages,parts].map(flatten).join(" ");
      add(items,"device",record.id,name,record.tag || record.category,body,record,models);
    });

    let guides = [];
    try { if (typeof FIELD_GUIDES !== "undefined") guides = FIELD_GUIDES; } catch (_) {}
    guides.forEach(guide => {
      const title = localized(guide.title) || guide.id;
      const body = [guide.summary,guide.warning,guide.sections,guide.sources].map(flatten).join(" ");
      add(items,"guide",guide.id,title,"Field guide",body,guide,guide.id);
    });

    let faultRows = [];
    try { if (typeof faults !== "undefined") faultRows = faults; } catch (_) {}
    faultRows.forEach((fault,index) => {
      const title = localized(fault.sym);
      add(items,"fault",String(index),title,"Troubleshooting",flatten([fault.cause,fault.steps,fault.caution]),fault);
    });

    let pidRows = [];
    try { if (typeof tags !== "undefined") pidRows = tags; } catch (_) {}
    pidRows.forEach((tag,index) => {
      add(items,"pid",String(index),tag[1],tag[0],tag[2],tag);
    });

    calculators.forEach(calc => add(items,"calculator",calc.id,localized(calc.title),calc.meta,calc.body,calc));
    
    let referenceRows = [];
    try { if (typeof refs !== "undefined") referenceRows = refs; } catch (_) {}
    referenceRows.forEach((ref,index) => {
      const description = localized(ref[3]);
      add(items,"reference",String(index),ref[1],ref[0],description,ref,ref[2]);
    });

    const visualIndex = window.InstrumentationVisualSearchIndex || {};
    (visualIndex.diagrams || []).forEach(diagram => {
      add(items,"visual","diagram:" + diagram.id,localized(diagram.title),"Training diagram",
        flatten(diagram.desc),{kind:"diagram",record:diagram});
    });
    (visualIndex.photos || []).forEach(photo => {
      add(items,"visual","photo:" + photo.id,localized(photo.title),photo.credit,
        flatten([photo.alt,photo.credit]),{kind:"photo",record:photo});
    });
    (visualIndex.sources || []).forEach((source,index) => {
      add(items,"reference","visual-source:" + index,source[0],source[1],source[3],
        [source[0],source[1],source[2],source[3]]);
    });
    (window.InstrumentationEngineeringModels || []).forEach(model => {
      add(items,"visual","engineering:" + model.id,localized(model.title),"Engineering cutaway",
        flatten(model.concept),{kind:"engineering",record:model});
    });

    let trainingRows = [];
    try { if (typeof questions !== "undefined") trainingRows = questions; } catch (_) {}
    trainingRows.forEach((question,index) => {
      const body = flatten([question.a,question.why]);
      add(items,"training",String(index),localized(question.q),"Training question",body,question);
    });

    let checklistRows = [];
    try { if (typeof checklist !== "undefined") checklistRows = checklist; } catch (_) {}
    checklistRows.forEach((entry,index) => {
      add(items,"checklist",String(index),localized(entry),"Field checklist","inspection verification commissioning",entry);
    });

    try {
      const saved = JSON.parse(localStorage.getItem("ip_field_workpack_v1") || "null");
      if (saved && typeof saved === "object") {
        const collectionNames = ["assets","loopChecks","calibrations","punchItems"];
        const titles = {assets:"Instrument / Asset",loopChecks:"Loop Check",calibrations:"Calibration verification",punchItems:"Punch item"};
        collectionNames.forEach(collection => {
          (Array.isArray(saved[collection]) ? saved[collection] : []).forEach(record => {
            const title = [record.tag,record.loopId,record.description,record.finding].filter(Boolean).join(" · ") || titles[collection];
            add(items,"workpack",collection + ":" + record.id,title,titles[collection],
              flatten(record),{collection,record,meta:saved.meta || {}});
          });
        });
      }
    } catch (_) {}

    return items;
  }

  function render(query) {
    const host = $("unifiedSearchResults");
    const count = $("unifiedSearchCount");
    if (!host || !count) return;
    const q = String(query || "").trim();
    if (Core.normalize(q).length < 2) {
      host.classList.add("hidden");
      host.innerHTML = "";
      host.classList.remove("global-search-open");
      count.textContent = "";
      return;
    }
    const results = Core.search(buildItems(),q,36);
    if (!results.length) {
      count.textContent = isEnglish() ? "No matches in the indexed reference." : "لا توجد نتائج مطابقة في المرجع المفهرس.";
      host.innerHTML = "";
      host.classList.add("global-search-open");
      host.classList.remove("hidden");
      return;
    }
    const buckets = new Map();
    results.forEach(item => {
      if (!buckets.has(item.type)) buckets.set(item.type,[]);
      if (buckets.get(item.type).length < 4) buckets.get(item.type).push(item);
    });
    const groups = typeOrder.filter(type => buckets.has(type));
    host.innerHTML = groups.map(type => {
      const rows = buckets.get(type);
      return '<section class="global-search-group"><h3>' + esc(label(type)) +
        '<span>' + rows.length + '</span></h3><div class="global-search-items">' +
        rows.map(item => '<button type="button" class="pro-result-card global-search-hit" data-global-result="' +
          esc(item.id) + '"><span class="pro-result-top"><b>' + esc(item.meta || label(item.type)) +
          '</b><small>' + esc(label(item.type)) + '</small></span><strong>' + esc(item.title) +
          '</strong><span class="pro-result-model">' + esc(item.body.slice(0,140)) +
          '</span></button>').join("") + '</div></section>';
    }).join("");
    count.textContent = isEnglish()
      ? results.length + " matches across " + groups.length + " knowledge areas"
      : results.length + " نتيجة عبر " + groups.length + " مجالات معرفية";
    host.classList.add("global-search-open");
    host.classList.remove("hidden");
  }

  function hide() {
    $("unifiedSearchResults")?.classList.add("hidden");
    if ($("unifiedSearchCount")) $("unifiedSearchCount").textContent = "";
  }

  function showView(id) {
    document.querySelector('#nav [data-tab="' + id + '"]')?.click();
  }

  function showDialog(title, html) {
    const dialog = $("recordDialog");
    const heading = $("recordDialogTitle");
    const content = $("recordDialogContent");
    if (!dialog || !heading || !content) return;
    heading.textContent = title;
    content.innerHTML = html;
    content.dataset.contentType = "global-search";
    delete content.dataset.tag;
    if (!dialog.open) dialog.showModal();
  }

  function openDevice(item) {
    hide();
    showView("catalogue");
    const input = $("professionalSearch");
    if (!input) return;
    input.value = item.data.tag || item.title;
    $("professionalCategory").value = "all";
    input.dispatchEvent(new Event("input",{bubbles:true}));
    const button = Array.from($("professionalResults")?.querySelectorAll("[data-pro-record]") || [])
      .find(node => node.dataset.proRecord === item.data.id);
    if (button) button.click();
    else showDialog(item.title,'<p>' + esc(item.body || item.title) + '</p><p class="muted">' +
      (isEnglish() ? "The complete catalogue record was not returned by this query." : "لم يظهر السجل الكامل ضمن نتائج البحث الحالية.") + '</p>');
  }

  function openGuide(guide) {
    const sections = (guide.sections || []).map(section => {
      const points = section.points?.[isEnglish() ? "en" : "ar"] || section.points?.en || section.points?.ar || [];
      return '<section class="global-detail-section"><h4>' + esc(localized(section.heading)) +
        '</h4><ul>' + points.map(point => '<li>' + esc(point) + '</li>').join("") + '</ul></section>';
    }).join("");
    const sources = (guide.sources || []).map(source => '<a href="' + esc(source.url) +
      '" target="_blank" rel="noopener noreferrer">' + esc(source.title) + ' ↗</a>').join("");
    showDialog(localized(guide.title),'<p>' + esc(localized(guide.summary)) +
      '</p><div class="global-detail-warning"><b>' + (isEnglish() ? "Safety boundary" : "حدود السلامة") +
      '</b><p>' + esc(localized(guide.warning)) + '</p></div>' + sections +
      (sources ? '<section class="global-detail-section"><h4>' + (isEnglish() ? "References" : "المراجع") +
      '</h4><div class="global-detail-links">' + sources + '</div></section>' : ""));
  }

  function openFault(fault) {
    showDialog(localized(fault.sym),'<section class="global-detail-section"><h4>' +
      (isEnglish() ? "Possible causes" : "الأسباب المحتملة") + '</h4><p>' + esc(localized(fault.cause)) +
      '</p></section><section class="global-detail-section"><h4>' +
      (isEnglish() ? "Safe verification" : "التحقق الآمن") + '</h4><p>' +
      esc(localized(fault.steps)) + '</p></section><div class="global-detail-warning"><b>' +
      (isEnglish() ? "Caution" : "تنبيه") + '</b><p>' + esc(localized(fault.caution)) + '</p></div>');
  }

  function openPid(tag) {
    showDialog(tag[0] + " — " + (isEnglish() ? tag[1] : tag[2]),'<section class="global-detail-section"><h4>' +
      (isEnglish() ? "Tag meaning" : "معنى الرمز") + '</h4><p>' + esc(isEnglish() ? tag[1] : tag[2]) +
      '</p><p class="muted">' + (isEnglish()
        ? "Illustrative identification only. Confirm the project legend and applicable ISA-5.1 edition."
        : "تعريف تعليمي فقط. راجع Legend المشروع ونسخة ISA-5.1 المعتمدة.") + '</p></section>');
  }

  function openCalculator(calc) {
    hide();
    showView("calculators");
    const input = $(calc.target);
    const panel = input?.closest(".panel");
    if (panel) {
      panel.classList.add("global-search-focus");
      panel.scrollIntoView({behavior:"smooth",block:"center"});
      input.focus({preventScroll:true});
      window.setTimeout(() => panel.classList.remove("global-search-focus"),2200);
    }
  }

  function openVisual(visual) {
    const record = visual.record || {};
    if (visual.kind === "diagram" || visual.kind === "engineering") {
      const title = localized(record.title);
      const concept = localized(record.desc || record.concept);
      const svg = record.svg || "";
      showDialog(title,'<article class="visual-dialog-record"><div class="visual-dialog-stage">' +
        svg + '</div><p>' + esc(concept) + '</p><p class="model-disclaimer">' +
        (isEnglish()
          ? "Conceptual training visual only. Not a model-specific wiring, installation or manufacturing drawing."
          : "رسم تعليمي مفاهيمي فقط. ليس مخطط توصيل أو تركيب أو تصنيع خاصاً بموديل محدد.") +
        '</p></article>');
      return;
    }
    if (visual.kind === "photo") {
      const title = localized(record.title);
      showDialog(title,'<article class="visual-dialog-record"><img class="visual-dialog-photo" src="' +
        esc(record.src) + '" alt="' + esc(record.alt) + '"><p>' + esc(record.credit) +
        '</p><div class="global-detail-links"><a href="' + esc(record.page) +
        '" target="_blank" rel="noopener noreferrer">' +
        (isEnglish() ? "Image source and licence" : "مصدر الصورة والترخيص") +
        ' ↗</a></div></article>');
    }
  }

  function openReference(ref) {
    showDialog(ref[1],'<section class="global-detail-section"><h4>' + esc(ref[0]) +
      '</h4><p>' + esc(localized(ref[3])) + '</p><div class="global-detail-links"><a href="' +
      esc(ref[2]) + '" target="_blank" rel="noopener noreferrer">' +
      (isEnglish() ? "Open official reference" : "فتح المرجع") + ' ↗</a></div></section>');
  }

  function openTraining(question) {
    const correct = Number.isInteger(question.correct) ? question.a?.[question.correct] : "";
    showDialog(localized(question.q),'<section class="global-detail-section"><h4>' +
      (isEnglish() ? "Answer" : "الإجابة") + '</h4><p>' + esc(correct) +
      '</p><p>' + esc(localized(question.why)) + '</p></section>');
  }

  function openWorkpack(item) {
    const record = item.record || {};
    const meta = item.meta || {};
    const fields = Object.entries(record).filter(([key]) => key !== "id").map(([key,value]) =>
      '<div class="global-detail-field"><b>' + esc(key) + '</b><span>' + esc(flatten(value)) + '</span></div>'
    ).join("");
    showDialog(item.title,'<p class="muted">' + esc([meta.project,meta.area].filter(Boolean).join(" · ")) +
      '</p><div class="global-detail-fields">' + fields +
      '</div><p class="muted">' + (isEnglish()
        ? "This record is read locally from this device; the search does not upload it."
        : "هذا السجل مقروء محلياً من هذا الجهاز؛ البحث لا يرفعه إلى أي خادم.") + '</p>');
  }

  function openResult(id) {
    const found = buildItems().find(item => item.id === id);
    if (!found) return;
    if (found.type === "device") return openDevice(found);
    hide();
    if (found.type === "guide") return openGuide(found.data);
    if (found.type === "fault") return openFault(found.data);
    if (found.type === "pid") return openPid(found.data);
    if (found.type === "calculator") return openCalculator(found.data);
    if (found.type === "reference") return openReference(found.data);
    if (found.type === "visual") return openVisual(found.data);
    if (found.type === "training") return openTraining(found.data);
    if (found.type === "workpack") return openWorkpack(found.data);
    if (found.type === "checklist") {
      showDialog(found.title,'<p>' + esc(localized(found.data)) + '</p>');
    }
  }

  function init() {
    const input = $("search");
    const results = $("unifiedSearchResults");
    if (!input || !results) return;

    input.placeholder = isEnglish()
      ? "Search devices, models, components, faults, guides, tags and tools..."
      : "ابحث عن جهاز أو موديل أو مكوّن أو عطل أو دليل أو رمز أو حاسبة...";
    input.addEventListener("input",event => {
      event.stopImmediatePropagation();
      render(input.value);
    },true);
    input.addEventListener("keydown",event => {
      if (event.key === "Escape") {
        hide();
        return;
      }
      if (event.key === "Enter") {
        const first = results.querySelector("[data-global-result]");
        if (first) {
          event.preventDefault();
          first.click();
        }
      }
    },true);
    $("clearSearch")?.addEventListener("click",event => {
      event.stopImmediatePropagation();
      input.value = "";
      hide();
      input.focus();
    },true);
    results.addEventListener("click",event => {
      const button = event.target.closest("[data-global-result]");
      if (button) openResult(button.dataset.globalResult);
    });
    $("langToggle")?.addEventListener("click",() => window.setTimeout(() => {
      input.placeholder = isEnglish()
        ? "Search devices, models, components, faults, guides, tags and tools..."
        : "ابحث عن جهاز أو موديل أو مكوّن أو عطل أو دليل أو رمز أو حاسبة...";
      if (input.value.trim().length >= 2) render(input.value);
    },0));
    window.addEventListener("storage",event => {
      if (event.key === "ip_field_workpack_v1" && input.value.trim().length >= 2) render(input.value);
    });
  }

  if (document.readyState === "loading") document.addEventListener("DOMContentLoaded",init);
  else init();
})();
