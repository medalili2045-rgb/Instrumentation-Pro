"use strict";
(function(root, factory) {
  const api = factory();
  if (typeof module === "object" && module.exports) module.exports = api;
  if (root) root.VayronObserver = api;
  if (root && root.document) api.mount(root.document);
})(typeof globalThis !== "undefined" ? globalThis : this, function() {
  const FORMAT = "alili-vayron.instrumentation-pro-observations";
  const STORAGE_KEY = "instrumentationpro.vayron-observer.v1";
  const ALLOWED = Object.freeze({
    section_open: Object.freeze({ navigation: Object.freeze(["home","devices","calculators","fieldlab","pid","faults","training","checklist","visuals","fieldguides","references","vayron"]) }),
    online_search: Object.freeze({ web: Object.freeze(["search"]) })
  });
  function safeRead(storage) {
    try {
      const raw = storage && storage.getItem(STORAGE_KEY);
      if (!raw) return { enabled:false, counts:{} };
      const parsed = JSON.parse(raw);
      if (!parsed || parsed.schema_version !== 1 || typeof parsed.enabled !== "boolean" || !parsed.counts || typeof parsed.counts !== "object") return { enabled:false, counts:{} };
      const counts = {};
      for (const [key,value] of Object.entries(parsed.counts)) {
        if (/^[a-z_]+:[a-z_]+:[a-z0-9_-]+$/.test(key) && Number.isSafeInteger(value) && value > 0) counts[key] = value;
      }
      return { enabled:parsed.enabled, counts };
    } catch (_) { return { enabled:false, counts:{} }; }
  }
  function createObserver(storage, clock) {
    const store = storage || null;
    const now = typeof clock === "function" ? clock : () => new Date();
    let state = safeRead(store);
    function persist() {
      if (!store) return;
      try { store.setItem(STORAGE_KEY, JSON.stringify({ schema_version:1, enabled:state.enabled, counts:state.counts })); }
      catch (_) { /* Storage may be unavailable or full; observation must fail closed. */ }
    }
    function isEnabled() { return state.enabled === true; }
    function setEnabled(enabled) {
      state.enabled = enabled === true;
      if (!state.enabled) state.counts = {};
      persist();
      return state.enabled;
    }
    function record(eventType, category, itemId) {
      if (!isEnabled()) return false;
      const valid = ALLOWED[eventType] && ALLOWED[eventType][category];
      if (!valid || !valid.includes(itemId)) return false;
      const key = eventType + ":" + category + ":" + itemId;
      state.counts[key] = Math.min(1000000, (state.counts[key] || 0) + 1);
      persist();
      return true;
    }
    function getEvents() {
      return Object.keys(state.counts).sort().map(key => {
        const [event_type, category, item_id] = key.split(":");
        return { event_type, category, item_id, count:state.counts[key] };
      });
    }
    function exportBundle() {
      if (!isEnabled()) throw new Error("Explicit consent is required before exporting observations.");
      const current = now();
      const exportedAt = current instanceof Date ? current.toISOString() : new Date(current).toISOString();
      return {
        format:FORMAT,
        schema_version:1,
        source:{ app:"Instrumentation Pro", release:"1.6.0" },
        exported_at:exportedAt,
        consent:true,
        mode:"aggregate_only",
        training_eligible:false,
        automatic_upload:false,
        events:getEvents()
      };
    }
    function clear() {
      state = { enabled:false, counts:{} };
      if (store) { try { store.removeItem(STORAGE_KEY); } catch (_) {} }
    }
    return { storageKey:STORAGE_KEY, isEnabled, setEnabled, record, getEvents, exportBundle, clear };
  }
  function mount(doc) {
    if (!doc || doc.__vayronObserverMounted) return;
    doc.__vayronObserverMounted = true;
    const storage = (() => { try { return doc.defaultView && doc.defaultView.localStorage; } catch (_) { return null; } })();
    const observer = createObserver(storage);
    const byId = id => doc.getElementById(id);
    const applyTranslations = () => {
      const language = doc.documentElement.lang === "en" ? "en" : "ar";
      doc.querySelectorAll("[data-observer-ar][data-observer-en]").forEach(element => {
        element.textContent = element.getAttribute("data-observer-" + language);
      });
    };
    const refresh = () => {
      const toggle = byId("vayronObserverConsent");
      const status = byId("vayronObserverStatus");
      const count = byId("vayronObserverCount");
      if (toggle) toggle.checked = observer.isEnabled();
      if (status) status.textContent = observer.isEnabled()
        ? (doc.documentElement.lang === "en" ? "Observation enabled on this device only." : "الملاحظة مفعّلة على هذا الجهاز فقط.")
        : (doc.documentElement.lang === "en" ? "Observation is off. No events are being stored." : "الملاحظة متوقفة. لا يتم تسجيل أي أحداث.");
      if (count) count.textContent = String(observer.getEvents().reduce((sum,item) => sum + item.count, 0));
    };
    doc.addEventListener("click", event => {
      const target = event.target && event.target.closest ? event.target.closest("[data-tab],[data-go]") : null;
      if (!target) return;
      const id = target.getAttribute("data-tab") || target.getAttribute("data-go");
      observer.record("section_open", "navigation", id);
      refresh();
    }, true);
    doc.addEventListener("click", event => {
      const target = event.target && event.target.closest ? event.target.closest("#onlineSearchBtn") : null;
      if (target) { observer.record("online_search", "web", "search"); refresh(); }
    }, true);
    doc.addEventListener("keydown", event => {
      if (event.key === "Enter" && event.target && event.target.id === "onlineSearch") {
        observer.record("online_search", "web", "search");
        refresh();
      }
    }, true);
    doc.addEventListener("change", event => {
      if (event.target && event.target.id === "vayronObserverConsent") {
        observer.setEnabled(event.target.checked === true);
        refresh();
      }
    });
    doc.addEventListener("click", event => {
      const button = event.target && event.target.closest ? event.target.closest("[data-observer-action]") : null;
      if (!button) return;
      const action = button.getAttribute("data-observer-action");
      if (action === "export") {
        try {
          const json = JSON.stringify(observer.exportBundle(), null, 2);
          const blob = new Blob([json], {type:"application/json"});
          const url = URL.createObjectURL(blob);
          const link = doc.createElement("a");
          link.href = url; link.download = "instrumentation-pro-observations.json";
          doc.body.appendChild(link); link.click(); link.remove(); URL.revokeObjectURL(url);
          const status = byId("vayronObserverStatus");
          if (status) status.textContent = doc.documentElement.lang === "en" ? "Observation file exported. No network upload occurred." : "تم تصدير ملف الملاحظات. لم يحدث أي إرسال عبر الشبكة.";
        } catch (error) {
          const status = byId("vayronObserverStatus");
          if (status) status.textContent = error.message;
        }
      } else if (action === "clear") { observer.clear(); refresh(); }
    });
    if (doc.defaultView) doc.defaultView.addEventListener("storage", refresh);
    const languageObserver = new MutationObserver(() => { applyTranslations(); refresh(); });
    languageObserver.observe(doc.documentElement, { attributes:true, attributeFilter:["lang"] });
    applyTranslations();
    refresh();
  }
  return { FORMAT, STORAGE_KEY, createObserver, mount };
});
