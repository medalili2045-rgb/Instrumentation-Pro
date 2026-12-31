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


test("converts Celsius, Fahrenheit and Kelvin with absolute-zero validation", () => {
  assert.equal(core.temperatureConvert(100, "C", "F"), 212);
  assert.equal(core.temperatureConvert(0, "C", "K"), 273.15);
  assert.equal(core.temperatureConvert(32, "F", "C"), 0);
  assert.throws(() => core.temperatureConvert(-274, "C", "K"), /absolute zero/i);
});
test("calculates Pt100 and Pt1000 resistance using Callendar-Van Dusen", () => {
  assert.equal(core.ptResistance(0, 100), 100);
  assert.ok(Math.abs(core.ptResistance(100, 100) - 138.5055) < 1e-9);
  assert.ok(Math.abs(core.ptResistance(-100, 100) - 60.25584) < 1e-9);
  assert.ok(Math.abs(core.ptResistance(100, 1000) - 1385.055) < 1e-9);
  assert.throws(() => core.ptResistance(700, 100), /-200 to 600/i);
});
test("converts RTD resistance back to temperature by numerical inversion", () => {
  for (const temp of [-150, -100, 0, 25, 100, 500]) {
    const resistance = core.ptResistance(temp, 100);
    assert.ok(Math.abs(core.ptTemperature(resistance, 100) - temp) < 1e-8);
  }
  assert.throws(() => core.ptTemperature(500, 100), /outside/i);
});
test("maps generic analogue signals including 0-10 V and 4-20 mA", () => {
  assert.equal(core.analogSignalToValue(5, 0, 100, 0, 10).pv, 50);
  assert.equal(core.analogSignalToValue(12, 0, 100, 4, 20).pv, 50);
  assert.equal(core.analogSignalToValue(0, 100, 0, 0, 10).pv, 100);
});
test("reports range span and signed error as percent of span and reading", () => {
  assert.deepEqual(core.instrumentRange(-1, 4), {lrv:-1,urv:4,span:5,absoluteSpan:5});
  const error = core.measurementError(50, 51, 100);
  assert.equal(error.error, 1);
  assert.equal(error.errorPercentSpan, 1);
  assert.equal(error.errorPercentReading, 2);
  assert.equal(core.measurementError(0, 1, 100).errorPercentReading, null);
  assert.throws(() => core.instrumentRange(10, 10), /span/i);
});
test("calculates simplified liquid valve Kv and US Cv values", () => {
  const result = core.valveLiquidCoefficient(10, 1, 1);
  assert.equal(result.kv, 10);
  assert.ok(Math.abs(result.cvUS - 11.56099) < 1e-10);
  assert.throws(() => core.valveLiquidCoefficient(10, 0, 1), /positive/i);
});

global.window = global.window || {};
const catalogue = require("../extended-instruments.js");

test("specialist catalogue contains twenty-eight bilingual, structured entries", () => {
  assert.equal(catalogue.length, 28);
  for (const item of catalogue) {
    for (const key of ["tag","en","ar","principleEn","principleAr","useEn","useAr","checkEn","checkAr","limitEn","limitAr"]) {
      assert.equal(typeof item[key], "string");
      assert.ok(item[key].length > 0);
    }
  }
});
