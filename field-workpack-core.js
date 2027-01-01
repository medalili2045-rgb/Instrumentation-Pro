"use strict";
(function (root, factory) {
  const api = factory();
  if (typeof module === "object" && module.exports) module.exports = api;
  if (root) root.InstrumentationWorkpackCore = api;
})(typeof window !== "undefined" ? window : null, function () {
  const COLLECTIONS = ["assets", "loopChecks", "calibrations", "punchItems"];
  const TEXT_FIELDS = ["project", "area", "preparedBy"];

  function createEmptyWorkpack() {
    return {
      schemaVersion: 1,
      meta: { project: "", area: "", preparedBy: "" },
      assets: [],
      loopChecks: [],
      calibrations: [],
      punchItems: []
    };
  }

  function asText(value) {
    return typeof value === "string" ? value : "";
  }

  function normalizeRows(value) {
    if (!Array.isArray(value)) return [];
    return value.filter(item =>
      item && typeof item === "object" && !Array.isArray(item) &&
      typeof item.id === "string" && item.id.trim().length > 0
    ).map(item => ({ ...item, id: item.id.trim() }));
  }

  function normalizeWorkpack(raw) {
    let input = raw;
    if (typeof input === "string") {
      try { input = JSON.parse(input); } catch (_) { input = null; }
    }
    if (!input || typeof input !== "object" || Array.isArray(input)) return createEmptyWorkpack();
    const result = createEmptyWorkpack();
    const meta = input.meta && typeof input.meta === "object" && !Array.isArray(input.meta) ? input.meta : {};
    for (const field of TEXT_FIELDS) result.meta[field] = asText(meta[field]);
    for (const collection of COLLECTIONS) result[collection] = normalizeRows(input[collection]);
    return result;
  }

  function finiteNumber(value) {
    if (value === "" || value === null || value === undefined) return null;
    const number = Number(value);
    return Number.isFinite(number) ? number : null;
  }

  function round(value) {
    return Math.round((value + Number.EPSILON) * 1e6) / 1e6;
  }

  function evaluateCalibration(input) {
    const source = input && typeof input === "object" ? input : {};
    const lrv = finiteNumber(source.lrv);
    const urv = finiteNumber(source.urv);
    const tolerance = finiteNumber(source.tolerance);
    const readings = Array.isArray(source.asFound) ? source.asFound : [];
    const errors = [];

    if (lrv === null) errors.push("LRV must be a finite number.");
    if (urv === null) errors.push("URV must be a finite number.");
    if (lrv !== null && urv !== null && lrv === urv) errors.push("LRV and URV must be different.");
    if (tolerance === null || tolerance < 0) errors.push("Tolerance must be a non-negative finite number.");
    if (readings.length !== 5) errors.push("Exactly five as-found readings are required.");

    const values = readings.slice(0, 5).map(finiteNumber);
    if (values.length === 5 && values.some(value => value === null)) {
      errors.push("Every as-found reading must be a finite number.");
    }
    if (errors.length) return { valid: false, errors, results: [], maxAbsError: null, status: "invalid" };

    const results = [0, 25, 50, 75, 100].map((percent, index) => {
      const expected = round(lrv + ((urv - lrv) * percent / 100));
      const asFound = round(values[index]);
      const error = round(asFound - expected);
      return { percent, expected, asFound, error, absError: round(Math.abs(error)) };
    });
    const maxAbsError = round(Math.max(...results.map(point => point.absError)));
    const pass = results.every(point => point.absError <= tolerance);
    return {
      valid: true,
      errors: [],
      results,
      maxAbsError,
      status: pass ? "pass" : "fail"
    };
  }

  function csvCell(value) {
    if (value === null || value === undefined) return "";
    let text = typeof value === "object" ? JSON.stringify(value) : String(value);
    if (/[",\r\n]/.test(text)) text = '"' + text.replace(/"/g, '""') + '"';
    return text;
  }

  function toCSV(rows, fields) {
    const columns = Array.isArray(fields) ? fields : [];
    const data = Array.isArray(rows) ? rows : [];
    const header = columns.map(field => csvCell(typeof field === "string" ? field : field.label || field.key || "")).join(",");
    const lines = data.map(row => columns.map(field => {
      const key = typeof field === "string" ? field : field.key;
      return csvCell(key ? row?.[key] : "");
    }).join(","));
    return "\uFEFF" + [header, ...lines].join("\r\n");
  }

  return { COLLECTIONS, createEmptyWorkpack, normalizeWorkpack, evaluateCalibration, toCSV };
});
