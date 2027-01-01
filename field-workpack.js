"use strict";
(function () {
  const Core = window.InstrumentationWorkpackCore;
  if (!Core) return;

  const COLLECTIONS = Core.COLLECTIONS;
  const STORAGE_KEY = "ip_field_workpack_v1";
  const root = document.getElementById("workpack");
  if (!root) return;

  const $ = id => document.getElementById(id);
  const state = { data: load(), language: "ar", lastEvaluation: null };

  function load() {
    try { return Core.normalizeWorkpack(localStorage.getItem(STORAGE_KEY)); }
    catch (_) { return Core.createEmptyWorkpack(); }
  }

  function persist() {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(state.data));
      setStatus(t("تم الحفظ على هذا الجهاز فقط.","Saved on this device only."), "success");
      return true;
    } catch (_) {
      setStatus(t("تعذر الحفظ. مساحة التخزين المحلية قد تكون ممتلئة.","Could not save. Local storage may be full."), "error");
      return false;
    }
  }

  function t(ar, en) { return state.language === "en" ? en : ar; }
  function text(value) { return value === null || value === undefined ? "" : String(value); }
  function esc(value) {
    return text(value).replace(/[&<>"']/g, character => ({
      "&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"
    })[character]);
  }
  function id() {
    return (window.crypto && typeof window.crypto.randomUUID === "function")
      ? window.crypto.randomUUID()
      : "wp-" + Date.now().toString(36) + "-" + Math.random().toString(36).slice(2, 10);
  }
  function value(form, name) {
    const field = form.elements.namedItem(name);
    return field ? String(field.value || "").trim() : "";
  }
  function setStatus(message, type) {
    const node = $("wpStatus");
    if (!node) return;
    node.textContent = message;
    node.className = "workpack-status " + (type || "");
  }
  function stamp() { return new Date().toISOString(); }
  function record(collection, item) {
    state.data[collection].unshift({ id: id(), createdAt: stamp(), ...item });
    persist();
    renderRecords();
  }

  function syncLanguage() {
    state.language = localStorage.getItem("ip_lang") === "en" || document.documentElement.dir === "ltr" ? "en" : "ar";
    root.querySelectorAll("[data-wp-ar][data-wp-en]").forEach(node => {
      node.textContent = state.language === "en" ? node.dataset.wpEn : node.dataset.wpAr;
    });
    root.querySelectorAll("[data-wp-placeholder-ar][data-wp-placeholder-en]").forEach(node => {
      node.placeholder = state.language === "en" ? node.dataset.wpPlaceholderEn : node.dataset.wpPlaceholderAr;
    });
    root.querySelectorAll("[data-wp-option-ar][data-wp-option-en]").forEach(node => {
      node.textContent = state.language === "en" ? node.dataset.wpOptionEn : node.dataset.wpOptionAr;
    });
    document.documentElement.lang = state.language;
    document.documentElement.dir = state.language === "en" ? "ltr" : "rtl";
    renderRecords();
    renderCalibrationPreview();
  }

  function syncMeta() {
    const form = $("wpMetaForm");
    if (!form) return;
    for (const field of ["project", "area", "preparedBy"]) {
      const input = form.elements.namedItem(field);
      if (input) input.value = state.data.meta[field] || "";
    }
    renderPrintMeta();
  }

  function renderPrintMeta() {
    const node = $("wpPrintMeta");
    if (!node) return;
    const labels = [
      ["project", t("المشروع: ", "Project: ")],
      ["area", t("المنطقة: ", "Area: ")],
      ["preparedBy", t("أعدّه: ", "Prepared by: ")]
    ];
    node.textContent = labels
      .filter(([field]) => state.data.meta[field])
      .map(([field, label]) => label + state.data.meta[field])
      .join("  |  ");
  }

  function addMetaListeners() {
    const form = $("wpMetaForm");
    if (!form) return;
    form.addEventListener("input", () => {
      for (const field of ["project", "area", "preparedBy"]) {
        state.data.meta[field] = value(form, field);
      }
      renderPrintMeta();
      persist();
    });
  }

  function fieldsFor(collection) {
    return {
      assets: ["tag","description","area","signal","range","manufacturer","model","serial"],
      loopChecks: ["tag","loopId","signalType","source","destination","expected","observed","result","notes"],
      calibrations: ["tag","unit","lrv","urv","tolerance","reference","maxAbsError","status","asFound"],
      punchItems: ["tag","finding","severity","action","itemStatus"]
    }[collection];
  }

  function titleFor(collection) {
    const names = {
      assets: t("سجل الأجهزة","Instrument register"),
      loopChecks: t("فحوص الحلقات","Loop checks"),
      calibrations: t("التحقق من المعايرة","Calibration verification"),
      punchItems: t("الملاحظات والعوائق","Punch list")
    };
    return names[collection];
  }

  function recordSummary(collection, item) {
    if (collection === "assets") {
      return [item.tag, item.description, item.model, item.manufacturer, item.area].filter(Boolean).join(" · ");
    }
    if (collection === "loopChecks") {
      return [item.tag, item.loopId, item.signalType, item.result, item.source, item.destination].filter(Boolean).join(" · ");
    }
    if (collection === "calibrations") {
      return [item.tag, item.unit, "LRV " + item.lrv, "URV " + item.urv,
        t("أقصى خطأ ","Max error ") + item.maxAbsError,
        item.status === "pass" ? t("مطابق","Pass") : t("خارج السماحية","Fail")].join(" · ");
    }
    return [item.tag, item.severity, item.finding, item.itemStatus].filter(Boolean).join(" · ");
  }

  function fieldLabel(field) {
    const labels = {
      tag: ["Tag", "Tag"], description: ["الوصف / الخدمة", "Description / Service"],
      area: ["المنطقة", "Area"], signal: ["الإشارة", "Signal"], range: ["المدى", "Range"],
      manufacturer: ["الشركة المصنعة", "Manufacturer"], model: ["الموديل", "Model"],
      serial: ["الرقم التسلسلي", "Serial number"], loopId: ["رقم الحلقة", "Loop ID"],
      signalType: ["نوع الإشارة", "Signal type"], source: ["المصدر", "Source"],
      destination: ["الوجهة", "Destination"], expected: ["المتوقع", "Expected"],
      observed: ["الملاحظ", "Observed"], result: ["النتيجة", "Result"],
      notes: ["ملاحظات", "Notes"], unit: ["الوحدة", "Unit"], lrv: ["الحد الأدنى LRV", "LRV"],
      urv: ["الحد الأعلى URV", "URV"], tolerance: ["السماحية المدخلة", "Entered tolerance"],
      reference: ["المرجع المستخدم", "Reference standard"], maxAbsError: ["أقصى خطأ مطلق", "Maximum absolute error"],
      status: ["حالة التحقق", "Verification status"], asFound: ["قراءات As-found", "As-found readings"],
      finding: ["الملاحظة", "Finding"], severity: ["الأولوية", "Severity"],
      action: ["الإجراء المقترح", "Proposed action"], itemStatus: ["حالة البند", "Item status"],
      asLeft: ["ملاحظة As-left", "As-left note"]
    };
    const pair = labels[field] || [field, field];
    return t(pair[0], pair[1]);
  }

  function renderRecordDetails(collection, item) {
    const values = fieldsFor(collection).map(field => {
      let raw = item[field];
      if (raw === null || raw === undefined || raw === "") return "";
      if (Array.isArray(raw)) raw = raw.join(" / ");
      if (field === "status") raw = raw === "pass" ? t("مطابق ضمن السماحية المدخلة", "Within entered tolerance") : t("خارج السماحية المدخلة", "Outside entered tolerance");
      if (field === "result") raw = ({pass:t("مطابق","Pass"),fail:t("غير مطابق","Fail"),hold:t("لم يختبر","Hold")})[raw] || raw;
      if (field === "itemStatus") raw = ({"open":t("مفتوح","Open"),"in-progress":t("قيد المعالجة","In progress"),"closed":t("مغلق","Closed")})[raw] || raw;
      return { field, raw };
    }).filter(row => row.raw !== "");
    if (!values.length) return "";
    return `<details open class="workpack-record-details"><summary>${esc(t("عرض جميع الحقول","View all fields"))}</summary><dl>${values.map(row => `<div><dt>${esc(fieldLabel(row.field))}</dt><dd>${esc(row.raw)}</dd></div>`).join("")}</dl></details>`;
  }

  function renderRecords() {
    for (const collection of COLLECTIONS) {
      const list = $("wpList-" + collection);
      const count = $("wpCount-" + collection);
      const rows = state.data[collection];
      if (count) count.textContent = String(rows.length);
      if (!list) continue;
      list.innerHTML = rows.length ? rows.map(item => `
        <article class="workpack-record">
          <div class="workpack-record-copy"><strong>${esc(item.tag || item.loopId || titleFor(collection))}</strong><p>${esc(recordSummary(collection, item))}</p><small>${esc(item.createdAt ? new Date(item.createdAt).toLocaleString(state.language === "en" ? "en-GB" : "ar-DZ") : "")}</small>${renderRecordDetails(collection, item)}</div>
          <button type="button" class="workpack-delete" data-wp-delete data-collection="${collection}" data-id="${esc(item.id)}" aria-label="${esc(t("حذف السجل","Delete record"))}">×</button>
        </article>`).join("") : `<p class="workpack-empty">${esc(t("لا توجد سجلات بعد.","No records yet."))}</p>`;
    }
  }

  function addFormHandler(idName, handler) {
    const form = $(idName);
    if (!form) return;
    form.addEventListener("submit", event => {
      event.preventDefault();
      handler(form);
    });
  }

  addFormHandler("wpAssetForm", form => {
    const item = {};
    for (const field of fieldsFor("assets")) item[field] = value(form, field);
    if (!item.tag || !item.description) return setStatus(t("أدخل Tag ووصف الجهاز.","Enter a tag and instrument description."), "error");
    record("assets", item);
    form.reset();
  });

  addFormHandler("wpLoopForm", form => {
    const item = {};
    for (const field of fieldsFor("loopChecks")) item[field] = value(form, field);
    if (!item.tag || !item.loopId || !item.signalType) return setStatus(t("أكمل Tag وLoop ID ونوع الإشارة.","Complete tag, loop ID and signal type."), "error");
    record("loopChecks", item);
    form.reset();
  });

  function getCalibrationInput(form) {
    return {
      lrv: value(form, "lrv"),
      urv: value(form, "urv"),
      tolerance: value(form, "tolerance"),
      asFound: [0,1,2,3,4].map(index => value(form, "point" + index))
    };
  }

  function renderCalibrationPreview() {
    const form = $("wpCalibrationForm");
    const out = $("wpCalibrationPreview");
    if (!form || !out) return;
    const input = getCalibrationInput(form);
    if (!input.lrv || !input.urv || !input.tolerance || input.asFound.some(v => v === "")) {
      out.innerHTML = `<p class="workpack-empty">${esc(t("أدخل المجال والسماحية والقراءات الخمس لعرض النتيجة.","Enter the range, tolerance and all five readings to calculate."))}</p>`;
      state.lastEvaluation = null;
      return;
    }
    const result = Core.evaluateCalibration(input);
    state.lastEvaluation = result;
    if (!result.valid) {
      out.innerHTML = `<p class="workpack-error">${esc(result.errors.join(" "))}</p>`;
      return;
    }
    const label = result.status === "pass" ? t("ضمن السماحية المدخلة","Within entered tolerance") : t("خارج السماحية المدخلة","Outside entered tolerance");
    out.innerHTML = `
      <div class="workpack-cal-result ${result.status}">
        <strong>${esc(label)}</strong>
        <span>${esc(t("أقصى خطأ مطلق: ","Maximum absolute error: "))}${result.maxAbsError} ${esc(value(form,"unit"))}</span>
      </div>
      <div class="workpack-table-wrap"><table class="workpack-table">
        <thead><tr><th>%</th><th>${esc(t("المتوقع","Expected"))}</th><th>${esc(t("As-found","As-found"))}</th><th>${esc(t("الخطأ","Error"))}</th></tr></thead>
        <tbody>${result.results.map(point => `<tr><td>${point.percent}%</td><td>${point.expected}</td><td>${point.asFound}</td><td>${point.error}</td></tr>`).join("")}</tbody>
      </table></div>`;
  }

  const calibrationForm = $("wpCalibrationForm");
  calibrationForm?.addEventListener("input", renderCalibrationPreview);
  addFormHandler("wpCalibrationForm", form => {
    const tag = value(form, "tag");
    const unit = value(form, "unit");
    const reference = value(form, "reference");
    const input = getCalibrationInput(form);
    if (!tag || !unit || !reference) return setStatus(t("أدخل Tag والوحدة والمرجع المستخدم.","Enter tag, unit and reference standard."), "error");
    const result = Core.evaluateCalibration(input);
    if (!result.valid) {
      renderCalibrationPreview();
      return setStatus(t("لا يمكن حفظ الاختبار: راجع المجال والقراءات الخمس.","Cannot save: check range and all five readings."), "error");
    }
    record("calibrations", {
      tag, unit,
      lrv: Number(input.lrv), urv: Number(input.urv), tolerance: Number(input.tolerance),
      reference, asFound: input.asFound.map(Number),
      results: result.results,
      maxAbsError: result.maxAbsError,
      status: result.status,
      asLeft: value(form, "asLeft")
    });
    form.reset();
    renderCalibrationPreview();
  });

  addFormHandler("wpPunchForm", form => {
    const item = {};
    for (const field of fieldsFor("punchItems")) item[field] = value(form, field);
    if (!item.finding) return setStatus(t("أدخل وصف الملاحظة أو العائق.","Enter the finding or punch item."), "error");
    record("punchItems", item);
    form.reset();
  });

  root.addEventListener("click", event => {
    const button = event.target.closest("[data-wp-delete]");
    if (!button) return;
    const collection = button.dataset.collection;
    const recordId = button.dataset.id;
    if (!COLLECTIONS.includes(collection) || !recordId) return;
    if (!window.confirm(t("هل تريد حذف هذا السجل؟","Delete this record?"))) return;
    state.data[collection] = state.data[collection].filter(item => item.id !== recordId);
    persist();
    renderRecords();
  });

  function download(filename, content, mime) {
    const blob = new Blob([content], { type: mime });
    const url = URL.createObjectURL(blob);
    const anchor = document.createElement("a");
    anchor.href = url;
    anchor.download = filename;
    document.body.appendChild(anchor);
    anchor.click();
    anchor.remove();
    setTimeout(() => URL.revokeObjectURL(url), 1000);
  }

  $("wpExportJSON")?.addEventListener("click", () => {
    const payload = { ...state.data, exportedAt: stamp(), product: "Instrumentation Pro Field Workpack" };
    download("instrumentation-field-workpack-" + new Date().toISOString().slice(0,10) + ".json", JSON.stringify(payload, null, 2), "application/json;charset=utf-8");
  });

  $("wpExportCSV")?.addEventListener("click", () => {
    const rows = [];
    for (const collection of COLLECTIONS) {
      for (const item of state.data[collection]) {
        rows.push({
          recordType: titleFor(collection), ...item,
          project: state.data.meta.project,
          area: state.data.meta.area,
          preparedBy: state.data.meta.preparedBy,
          assetArea: collection === "assets" ? item.area : "",
          asFound: item.asFound ? item.asFound.join(" | ") : "",
          results: item.results ? item.results.map(point => point.error).join(" | ") : ""
        });
      }
    }
    const fields = [
      { key: "recordType", label: t("نوع السجل","Record type") },
      { key: "project", label: t("المشروع","Project") },
      { key: "area", label: t("منطقة المشروع","Project area") },
      { key: "preparedBy", label: t("أعدّه","Prepared by") },
      { key: "tag", label: "Tag" }, { key: "loopId", label: "Loop ID" },
      { key: "description", label: t("الوصف","Description") }, { key: "assetArea", label: t("منطقة الجهاز","Asset area") },
      { key: "signal", label: t("الإشارة","Signal") }, { key: "signalType", label: t("نوع الإشارة","Signal type") },
      { key: "range", label: t("المدى","Range") }, { key: "manufacturer", label: t("الشركة","Manufacturer") },
      { key: "model", label: "Model" }, { key: "serial", label: "Serial" },
      { key: "source", label: t("المصدر","From") }, { key: "destination", label: t("الوجهة","To") },
      { key: "expected", label: t("المتوقع","Expected") }, { key: "observed", label: t("الملاحظ","Observed") },
      { key: "result", label: t("النتيجة","Result") }, { key: "notes", label: t("ملاحظات","Notes") },
      { key: "unit", label: t("الوحدة","Unit") }, { key: "lrv", label: "LRV" }, { key: "urv", label: "URV" },
      { key: "tolerance", label: t("السماحية","Tolerance") }, { key: "reference", label: t("المرجع","Reference") },
      { key: "asFound", label: "As-found (0/25/50/75/100%)" }, { key: "results", label: t("الأخطاء","Errors") },
      { key: "maxAbsError", label: t("أقصى خطأ مطلق","Max absolute error") }, { key: "status", label: t("حالة التحقق","Verification status") },
      { key: "finding", label: t("الملاحظة","Finding") }, { key: "severity", label: t("الأولوية","Severity") },
      { key: "action", label: t("الإجراء المقترح","Action") }, { key: "itemStatus", label: t("حالة البند","Item status") },
      { key: "createdAt", label: t("تاريخ الإنشاء","Created at") }
    ];
    download("instrumentation-field-workpack-" + new Date().toISOString().slice(0,10) + ".csv", Core.toCSV(rows, fields), "text/csv;charset=utf-8");
  });

  $("wpPrint")?.addEventListener("click", () => {
    persist();
    window.print();
  });

  $("langToggle")?.addEventListener("click", () => window.setTimeout(syncLanguage, 0));
  syncMeta();
  addMetaListeners();
  syncLanguage();
  renderRecords();
})();
