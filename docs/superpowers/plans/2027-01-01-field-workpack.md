# Field Workpack Implementation Plan

> **For agentic workers:** REQUIRED SUB-SKILL: Use superpowers:executing-plans to implement this plan task-by-task. Steps use checkbox (`- [ ]`) syntax for tracking.

**Goal:** Add a bilingual local-first project dossier for instrument assets, loop checks, calibration verification and punch items, with JSON/CSV export and print support.

**Architecture:** A pure JavaScript core owns schema normalization, five-point calculation and CSV encoding. A separate DOM layer owns forms, localStorage, bilingual rendering and user actions. Existing classic-script architecture is preserved.

**Tech Stack:** Vanilla JavaScript, HTML, CSS, browser localStorage, Node built-in test runner.

**Spec:** `docs/superpowers/specs/2027-01-01-field-workpack-design.md`

## Global Constraints

- Preserve the current main branch and existing modules.
- No dependencies, subscriptions, network writes or cloud storage.
- All new local JavaScript files must be in the Android bundle and Service Worker precache.
- No live process, PLC/DCS, HART write, SIS/ESD bypass or operational control.
- Calibration tolerance is user-supplied engineering units, never a guessed manufacturer/site limit.
- Keep all user-entered text safe from HTML injection.
- Do not deploy or merge this work from the feature branch.

## Review Focus

- Corrupted, absent or old localStorage data must not crash the view.
- Descending instrument ranges must calculate correctly.
- Equal endpoints, negative tolerance and missing points must never be marked Pass.
- Quotes, commas, newlines and Arabic text must remain intact in CSV exports.
- User-entered HTML-like text must render as text, not executable markup.

---

### Task 1: Field Workpack core and integrated UI

**Files:**
- Create: `field-workpack-core.js`
- Create: `field-workpack.js`
- Create: `tests/field-workpack-core.test.cjs`
- Modify: `index.html`
- Modify: `styles.css`
- Modify: `sw.js`
- Modify: `scripts/prepare-android-web.mjs`
- Modify: `.github/workflows/validate.yml`
- Modify: `README.md`

**Interfaces:**
- Core exports `createEmptyWorkpack()`, `normalizeWorkpack(raw)`, `evaluateCalibration(input)`, and `toCSV(rows, fields)`.
- `normalizeWorkpack` returns `{schemaVersion: 1, meta: {project, area, preparedBy}, assets: [], loopChecks: [], calibrations: [], punchItems: []}`.
- `evaluateCalibration` accepts `{lrv, urv, tolerance, asFound}`; returns `{valid, errors, results, maxAbsError, status}`. Five readings correspond to 0, 25, 50, 75 and 100 percent. A valid result is Pass only when every absolute error is within tolerance.
- Browser UI uses `window.InstrumentationWorkpackCore`, persists to `ip_field_workpack_v1`, and never transmits data.
- Data collections are `assets`, `loopChecks`, `calibrations`, `punchItems`.

- [ ] **Step 1: Write the failing core tests first** for empty schema, malformed storage recovery, five-point calculation, tolerance failure, descending ranges, invalid inputs and CSV quoting.
- [ ] **Step 2: Verify RED** with `node --test tests/field-workpack-core.test.cjs`; expected: module-not-found because the core is not implemented yet.
- [ ] **Step 3: Implement the pure core** with the exact interfaces above and no dependencies.
- [ ] **Step 4: Verify GREEN** with `node --test tests/field-workpack-core.test.cjs`.
- [ ] **Step 5: Implement the bilingual browser view** with asset, loop, calibration and punch forms; escaped rendering; local save/delete; JSON and CSV export; print; mobile and print styles.
- [ ] **Step 6: Wire the view into navigation, PWA and Android assets** and add validation checks for the new scripts and DOM IDs.
- [ ] **Step 7: Run the full suite** with `node --test tests/*.test.cjs`, syntax checks and Android web-bundle preparation.
- [ ] **Step 8: Document scope and limitations** in README, including local-only storage and the non-certificate/non-live-control safety boundary.

## Completion contract

All core tests and the complete existing suite pass; both new scripts pass `node --check`; PWA precache, Android bundle and validation assertions include the feature; the branch remains separate from `main`.
