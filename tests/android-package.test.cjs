const test = require("node:test");
const assert = require("node:assert/strict");
const fs = require("node:fs");
const path = require("node:path");

test("Capacitor project is pinned and targets the Android wrapper app", () => {
  const pkg = JSON.parse(fs.readFileSync(path.join(__dirname, "../package.json"), "utf8"));
  const cap = JSON.parse(fs.readFileSync(path.join(__dirname, "../capacitor.config.json"), "utf8"));
  assert.equal(pkg.private, true);
  assert.equal(pkg.dependencies["@capacitor/core"], "9.2.1");
  assert.equal(pkg.dependencies["@capacitor/android"], "9.2.1");
  assert.equal(pkg.devDependencies["@capacitor/cli"], "9.2.1");
  assert.equal(cap.appId, "com.alili.instrumentationpro");
  assert.equal(cap.webDir, "www");
});

test("Android web bundle copies the complete existing technical application", () => {
  const script = fs.readFileSync(path.join(__dirname, "../scripts/prepare-android-web.mjs"), "utf8");
  for (const file of ["index.html", "styles.css", "app.js", "field-guides.js", "visual-library.js", "engineering-visuals.js", "transmitter-center.js", "transmitter-center.css", "icon-192.png", "icon-512.png"]) {
    assert.ok(script.includes(file), "missing packaged asset " + file);
  }
});

test("Android workflow builds a debug APK without repository secrets or billing setup", () => {
  const workflow = fs.readFileSync(path.join(__dirname, "../.github/workflows/android-apk.yml"), "utf8");
  assert.match(workflow, /node-version:\s*24/);
  assert.match(workflow, /setup-java@v5/);
  assert.match(workflow, /assembleDebug/);
  assert.match(workflow, /app-debug\.apk/);
  assert.match(workflow, /upload-artifact@v4/);
  assert.match(workflow, /retention-days:\s*7/);
  assert.doesNotMatch(workflow, /secrets\./);
});
