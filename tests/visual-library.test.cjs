const test = require("node:test");
const assert = require("node:assert/strict");
const fs = require("node:fs");
const path = require("node:path");
test("visual and online library is wired and cached",()=>{
 const html=fs.readFileSync(path.join(__dirname,"../index.html"),"utf8");
 const sw=fs.readFileSync(path.join(__dirname,"../sw.js"),"utf8");
 assert.match(html,/data-tab="visuals"/);
 assert.match(html,/id="visuals"/);
 assert.match(html,/src="visual-library.js"/);
 assert.match(sw,/\.\/visual-library\.js/);
});
test("visual library contains licensed photos, diagrams and online search",()=>{
 const js=fs.readFileSync(path.join(__dirname,"../visual-library.js"),"utf8");
 for(const id of ["pressure-vessel","control-valve","dp-flow","loop-4-20","io-wiring"]) assert.ok(js.includes(id),id);
 assert.ok(js.includes("commons.wikimedia.org"));
 assert.ok(js.includes("creativecommons.org/licenses/by-sa/4.0"));
 assert.ok(js.includes("google.com/search"));
 assert.ok(js.includes("navigator.onLine"));
 for(const standard of ["ANSI/ISA-5.1-2024","IEC 60534-2-1:2011","IEC 61511 series","IEC 60079-14:2024","IEC 60079-11:2023","ISO 8573-1:2010"]) assert.ok(js.includes(standard),standard);
});


test("visual library records can open diagrams, photos and references in a modal", () => {
  const fs = require("node:fs");
  const source = fs.readFileSync(require.resolve("../visual-library.js"), "utf8");
  assert.match(source, /data-open-visual/);
  assert.match(source, /recordDialogContent/);
  assert.match(source, /showModal\(\)/);
  assert.match(source, /visual-dialog-stage/);
});
