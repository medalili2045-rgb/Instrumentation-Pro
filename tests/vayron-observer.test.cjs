const test = require("node:test");
const assert = require("node:assert/strict");
const { createObserver, FORMAT } = require("../vayron-observer.js");

function memoryStorage() {
  const data = new Map();
  return {
    getItem: key => data.has(key) ? data.get(key) : null,
    setItem: (key, value) => data.set(key, String(value)),
    removeItem: key => data.delete(key)
  };
}

test("observer is off by default and stores nothing until explicit consent", () => {
  const storage = memoryStorage();
  const observer = createObserver(storage, () => new Date("2027-01-01T12:00:00.000Z"));
  assert.equal(observer.isEnabled(), false);
  assert.equal(observer.record("section_open", "navigation", "devices"), false);
  assert.equal(storage.getItem(observer.storageKey), null);
});

test("explicitly enabled observer aggregates only allowlisted technical navigation events", () => {
  const observer = createObserver(memoryStorage(), () => new Date("2027-01-01T12:00:00.000Z"));
  observer.setEnabled(true);
  assert.equal(observer.record("section_open", "navigation", "devices"), true);
  assert.equal(observer.record("section_open", "navigation", "devices"), true);
  assert.equal(observer.record("online_search", "web", "search"), true);
  const bundle = observer.exportBundle();
  assert.equal(bundle.format, FORMAT);
  assert.equal(bundle.schema_version, 1);
  assert.equal(bundle.source.app, "Instrumentation Pro");
  assert.equal(bundle.consent, true);
  assert.equal(bundle.mode, "aggregate_only");
  assert.equal(bundle.training_eligible, false);
  assert.equal(bundle.automatic_upload, false);
  assert.deepEqual(bundle.events, [
    { event_type: "online_search", category: "web", item_id: "search", count: 1 },
    { event_type: "section_open", category: "navigation", item_id: "devices", count: 2 }
  ]);
});

test("observer rejects raw search text, numeric process values and unknown event types", () => {
  const observer = createObserver(memoryStorage());
  observer.setEnabled(true);
  assert.equal(observer.record("online_search", "web", "pressure transmitter 60 bar PT-101"), false);
  assert.equal(observer.record("section_open", "navigation", "PT-101=60bar"), false);
  assert.equal(observer.record("free_text", "web", "query"), false);
  assert.deepEqual(observer.exportBundle().events, []);
});

test("disable stops collection, clear removes prior observations, and export requires consent", () => {
  const storage = memoryStorage();
  const observer = createObserver(storage);
  assert.throws(() => observer.exportBundle(), /consent/i);
  observer.setEnabled(true);
  observer.record("section_open", "navigation", "fieldguides");
  observer.setEnabled(false);
  assert.equal(observer.record("section_open", "navigation", "devices"), false);
  observer.clear();
  assert.deepEqual(observer.getEvents(), []);
  assert.equal(observer.isEnabled(), false);
});
