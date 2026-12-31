const test = require("node:test");
const assert = require("node:assert/strict");
const core = require("../field-lab-core.js");

test("maps 4, 12 and 20 mA to 0, 50 and 100 percent of span", () => {
  assert.equal(core.fromMilliamp(4, 0, 100).pv, 0);
  assert.equal(core.fromMilliamp(12, 0, 100).pv, 50);
  assert.equal(core.fromMilliamp(20, 0, 100).pv, 100);
  assert.equal(core.fromMilliamp(12, 0, 100).percent, 50);
});

test("rejects a zero span instead of returning a misleading value", () => {
  assert.throws(() => core.fromMilliamp(12, 10, 10), /span/i);
});

test("creates five calibration points with expected mA and engineering values", () => {
  const points = core.calibrationPoints(-1, 4);
  assert.deepEqual(points.map(p => p.percent), [0, 25, 50, 75, 100]);
  assert.deepEqual(points.map(p => p.expectedMa), [4, 8, 12, 16, 20]);
  assert.deepEqual(points.map(p => p.expectedValue), [-1, 0.25, 1.5, 2.75, 4]);
});

test("evaluates as-found readings against user-entered span tolerance", () => {
  const result = core.evaluateCalibration(0, 100, [0, 25.2, 50, 74.8, 100], 0.5);
  assert.equal(result.pass, true);
  assert.equal(result.rows.length, 5);
  assert.equal(result.rows[1].errorPercentSpan, 0.2);
});

test("flags out-of-tolerance readings without changing the readings", () => {
  const result = core.evaluateCalibration(0, 100, [0, 25, 52, 75, 100], 1);
  assert.equal(result.pass, false);
  assert.equal(result.rows[2].pass, false);
  assert.equal(result.rows[2].observedValue, 52);
});

test("converts DP head to hydrostatic level using density", () => {
  assert.equal(core.dpLevelMeters(9.80665, 1000), 1);
});

test("converts DP percentage to square-root flow percentage", () => {
  assert.equal(core.flowPercentFromDp(25), 50);
  assert.equal(core.flowPercentFromDp(100), 100);
  assert.throws(() => core.flowPercentFromDp(120), /0.*100/);
});

test("calculates loop voltage budget including cable and device minimum", () => {
  const r = core.loopVoltageBudget({ supplyV: 24, currentMa: 20, totalLoadOhms: 500, minDeviceV: 12 });
  assert.equal(r.loadDropV, 10);
  assert.equal(r.availableDeviceV, 14);
  assert.equal(r.sufficient, true);
});


test("rejects blank numeric input rather than treating it as zero", () => {
  assert.throws(() => core.fromMilliamp("", 0, 100), /current/i);
  assert.throws(() => core.loopVoltageBudget({supplyV:"",currentMa:20,totalLoadOhms:500,minDeviceV:12}), /finite/i);
});

test("searches bilingual instrument catalogue by tag, Arabic or English name", () => {
  const items = [
    {tag:"GWR", en:"Guided Wave Radar", ar:"رادار الموجة الموجهة"},
    {tag:"PH", en:"pH Analyzer", ar:"محلل الأس الهيدروجيني"}
  ];
  assert.equal(core.filterCatalogue(items, "guided").length, 1);
  assert.equal(core.filterCatalogue(items, "رادار").length, 1);
  assert.equal(core.filterCatalogue(items, "ph").length, 1);
  assert.equal(core.filterCatalogue(items, "").length, 2);
});

global.window = global.window || {};
const catalogue = require("../extended-instruments.js");

test("specialist catalogue contains twenty bilingual, structured entries", () => {
  assert.equal(catalogue.length, 20);
  for (const item of catalogue) {
    for (const key of ["tag","en","ar","principleEn","principleAr","useEn","useAr","checkEn","checkAr","limitEn","limitAr"]) {
      assert.equal(typeof item[key], "string");
      assert.ok(item[key].length > 0);
    }
  }
});
