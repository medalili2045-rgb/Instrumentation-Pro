const test = require("node:test");
const assert = require("node:assert/strict");
const fs = require("node:fs");
const path = require("node:path");

test("engineering visual atlas ships four original 3D-style technical models", () => {
  const js = fs.readFileSync(path.join(__dirname, "../engineering-visuals.js"), "utf8");
  for (const id of ["pressure-cutaway", "control-valve-cutaway", "mag-flowmeter", "radar-level-tank"]) {
    assert.ok(js.includes(id), "missing model " + id);
  }
  assert.match(js, /engineeringModels/);
  assert.match(js, /data-model-toggle/);
  assert.match(js, /prefers-reduced-motion|reduced-motion/);
});

test("engineering visual atlas is wired into the existing visual section and Android cache", () => {
  const html = fs.readFileSync(path.join(__dirname, "../index.html"), "utf8");
  const sw = fs.readFileSync(path.join(__dirname, "../sw.js"), "utf8");
  const css = fs.readFileSync(path.join(__dirname, "../styles.css"), "utf8");
  assert.match(html, /src="engineering-visuals\.js"/);
  assert.match(sw, /\.\/engineering-visuals\.js/);
  assert.match(css, /\.engineering-model/);
});


test("engineering cutaway models expose a dedicated modal detail action", () => {
  const fs = require("node:fs");
  const source = fs.readFileSync(require.resolve("../engineering-visuals.js"), "utf8");
  assert.match(source, /data-open-model/);
  assert.match(source, /recordDialogContent/);
  assert.match(source, /showModal\(\)/);
});
