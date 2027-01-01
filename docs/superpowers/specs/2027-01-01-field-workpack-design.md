# Field Workpack — Design

## Intent

Add a practical, bilingual field-documentation workspace to Instrumentation Pro for technicians and commissioning teams. It complements the existing instrument catalogue, calculators and field guides by letting a user assemble a small project dossier instead of leaving the app to build disconnected spreadsheets.

## Users and outcome

A field technician or commissioning engineer can record a tagged asset, document loop-check observations, preserve a five-point calibration verification record, track punch items, and export or print the dossier for review.

## Goals

- Provide four structured registers: instrument/asset index, loop checks, calibration verification records, and punch/defect items.
- Support Arabic and English, mobile layouts, keyboard-accessible forms, and readable printed reports.
- Persist data locally in the current browser/device only.
- Export a JSON backup and a consolidated UTF-8 CSV.
- Calculate expected values and errors for five calibration points (0, 25, 50, 75, 100%) using the entered LRV/URV and an explicitly entered tolerance in engineering units.
- Reject invalid numeric ranges and incomplete test points rather than presenting an invalid record as passed.
- Keep the module independent of live process systems, PLC/DCS connections, cloud storage and telemetry.

## Non-goals and anti-goals

- No remote sync, account system, telemetry, cloud database, or automatic upload.
- No live instrument control, HART writes, loop forcing, SIS/ESD bypass, or operational commands.
- No assertion that a locally recorded result is an approved calibration certificate or site acceptance record.
- No guessed model-specific terminals, voltages, pressure limits, tolerances or work instructions.
- No storing of confidential site documents, credentials, or sensitive process values by default.

## Approaches considered

1. Scatter additional forms through the current calculator, checklist and field-lab views. Rejected because project records would be fragmented and difficult to export consistently.
2. Add a dedicated Field Workpack view with a small pure calculation/storage core and a separate browser UI. Chosen because it keeps the existing catalogue and lab intact while providing one coherent dossier.
3. Add cloud storage and multi-user workflows. Rejected for this increment because it introduces privacy, cost, authentication and service-availability dependencies that are unnecessary for a local field notebook.

## Architecture

- `field-workpack-core.js`: pure, dependency-free data normalization, five-point calibration verification and CSV encoding; exposes a browser global and CommonJS export for Node tests.
- `field-workpack.js`: bilingual DOM UI, localStorage persistence, safe text rendering, record actions and export/print controls.
- `index.html`: one nav entry and one dedicated view.
- `styles.css`: responsive cards/forms, data tables and print rules.
- `sw.js` and `scripts/prepare-android-web.mjs`: include both local scripts for offline PWA and Android packaging.
- `tests/field-workpack-core.test.cjs`: pure-core behavior tests.

## Data and safety rules

- Storage key: `ip_field_workpack_v1`; schema version: 1.
- Collections: `assets`, `loopChecks`, `calibrations`, `punchItems`.
- Every record receives a local ID and creation timestamp. Corrupt or obsolete data must normalize safely to an empty schema.
- Calibration error is signed as-found minus expected; pass requires every one of the five points to remain within the entered non-negative engineering-unit tolerance. The result is an educational/documentation calculation, not a statement of compliance with a manufacturer or site procedure.
- All user-provided text is escaped before HTML insertion. Deletion requires an explicit confirmation.
- The view warns users to follow permits, isolation/LOTO, exact manufacturer documentation and approved site procedures.

## Acceptance

- Core tests cover defaults, malformed storage, valid five-point calculations, out-of-tolerance results, invalid inputs, descending ranges and CSV quoting.
- Existing validation suite passes.
- The service worker and Android bundle validation both recognize the new local scripts.
- The module is linked in the existing navigation and re-renders its interface when the application language changes.
- Existing production branch and deployment are not changed by this work; the feature is delivered on an isolated branch and draft review PR.
