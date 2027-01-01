"use strict";
(function (root, factory) {
  const api = factory();
  if (typeof module === "object" && module.exports) module.exports = api;
  if (root) root.InstrumentationGlobalSearchCore = api;
})(typeof window !== "undefined" ? window : null, function () {
  function normalize(value) {
    return String(value ?? "")
      .normalize("NFKD")
      .toLocaleLowerCase()
      .replace(/[\u064B-\u065F\u0670\u0640]/g, "")
      .replace(/[ًٌٍَُِّْٰـ]/g, "")
      .replace(/[^\p{L}\p{N}]+/gu, " ")
      .trim()
      .replace(/\s+/g, " ");
  }

  function score(item, query) {
    const q = normalize(query);
    if (!q) return 0;
    const title = normalize(item?.title);
    const meta = normalize(item?.meta);
    const keywords = normalize(item?.keywords);
    const body = normalize(item?.body);
    const fields = [title, meta, keywords, body].filter(Boolean);
    if (fields.some(field => field === q)) return 120;
    if (title === q || title.startsWith(q + " ")) return 100;
    if (fields.some(field => field.includes(q))) return 75;

    const tokens = q.split(" ").filter(Boolean);
    let total = 0;
    for (const token of tokens) {
      let best = 0;
      if (title.split(" ").includes(token)) best = 22;
      else if (title.includes(token)) best = 16;
      else if (meta.split(" ").includes(token)) best = 13;
      else if (keywords.includes(token)) best = 10;
      else if (body.includes(token)) best = 4;
      if (!best) return 0;
      total += best;
    }
    if (title.startsWith(q)) total += 12;
    return total;
  }

  function search(items, query, limit = 24) {
    const q = normalize(query);
    if (q.length < 2) return [];
    return (Array.isArray(items) ? items : [])
      .map((item, index) => ({ item, index, score: score(item, q) }))
      .filter(row => row.score > 0)
      .sort((a, b) => b.score - a.score ||
        String(a.item?.title || "").localeCompare(String(b.item?.title || "")) ||
        a.index - b.index)
      .slice(0, Math.max(1, Number(limit) || 24))
      .map(row => ({ ...row.item, score: row.score }));
  }

  return Object.freeze({ normalize, score, search });
});
