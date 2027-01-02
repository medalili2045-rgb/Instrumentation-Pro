# Instrumentation Pro

## Latest development update — comprehensive industrial equipment families (2027-01-02)

This update is merged into `main` and deployed to GitHub Pages; it extends the existing application in place and does not change the separate ALILI VAYRON project.

- Added 23 bilingual family-level dossiers covering screw and reciprocating compressors, shell-and-tube and plate heat exchangers, boilers/steam generators, steam turbines, cooling towers, separators, pressure vessels, reactors, mixers, filters, industrial motors, generators, transformers, VFDs, MCC/switchgear, UPS/batteries, instrument-air systems, steam/condensate systems, fire-and-gas, firefighting and lifting equipment.
- Each new record includes English and Arabic operating principles, component/function labels, inspection points, fault patterns, safety boundaries, manufacturer/family discovery examples and official or authoritative reference links.
- Added bidirectional related-equipment navigation so process machines connect to drives, utilities, instrumentation and safety systems.
- The new content is loaded by the web app, added to the PWA offline cache and included in the Android web bundle. Automated tests check record uniqueness, bilingual dossier fields, component coverage, source URLs, search indexing and cross-links.
- These records are explicitly family-level references. Manufacturer names and product-family examples do not prove the installed model. Exact ratings, materials, limits, wiring, procedures, inspection intervals and spare parts still require the equipment nameplate, exact OEM documentation, approved drawings and site procedures.
- This branch does not claim all industrial equipment families are covered, does not claim physical Android acceptance or a signed release APK, and does not claim that the AIX welcome video has been exported.
- Post-merge verification on commit `146d48ea8d4a7fad4d927772eb734a6b17509243`: 148/148 automated tests pass, mobile browser smoke passes, and GitHub Pages deployment succeeds. Android Debug APK build is still running after a previous Maven Central HTTP 429 rate-limit response; no APK is claimed until its artifact upload succeeds.

**Current release: v1.8.0 — 2027-01-01**

## Development update — multi-family encyclopedia expansion (2027-01-02)

- Current development branch contains 134 catalogue records and 53 unique specialist dossier profiles. Counts describe indexed records/profiles, not complete coverage of every manufacturer model or every site-specific drawing.
- Added bilingual dossiers and three structured diagnostic cases per dossier for Fluke 754, Beamex MC6, Druck DPI 611, Fisher 657/667 diaphragm actuators, Siemens MAXUM edition II process GC, and Rockwell GuardLogix 5580 1756-L84ES (with 1756-L8SP safety-partner scope).
- Fluke 754 pressure-module compatibility is tied to two official documents: the 753/754 user manual lists 700Pxx modules, and Fluke's 750P/750R instruction sheet lists 753 and 754 among compatible calibrators. Do not assume module series are interchangeable; verify exact part number, connector, range, media limits and calibration certificate. [Fluke 750P/750R instruction sheet](https://assets.fluke.com/manuals/750P____iseng0000.pdf).
- Fisher 657/667 references now include size-specific manuals D100306X012, D100310X012, D100307X012 and D100311X012, plus safety manual D104327X012. Direct/reverse action is separated from the complete valve assembly's fail position.
- MAXUM II documentation includes the Siemens 2000596-001 manual and current Valmet lifecycle support; Valmet acquired Siemens' process gas chromatography business in April 2024.
- GuardLogix 5580 documentation includes official product pages, 1756-UM543 and 1756-TD001. SIL statements are scoped to the complete verified safety function and required controller/partner configuration, not the controller alone.
- Added manufacturer-linked product/family images for the six new profiles. Fluke 754 and Druck DPI 611 photos are reseller-hosted with reuse rights not independently verified; Beamex, Emerson, Valmet and Rockwell images are manufacturer-hosted.
- GitHub Actions validation run [53227726354](https://github.com/medalili2045-rgb/Instrumentation-Pro/actions/runs/53227726354) passed: 117 tests, 0 failures, JavaScript syntax checks and PWA/offline asset checks all succeeded.
- Android APK build run [53227726344](https://github.com/medalili2045-rgb/Instrumentation-Pro/actions/runs/53227726344) is queued; no APK success or physical-device test is claimed yet. PR [#22](https://github.com/medalili2045-rgb/Instrumentation-Pro/pull/22) remains open and unmerged.
- Remaining work includes additional model families, verified wiring/loop/installation drawings, deeper model-specific commissioning and maintenance procedures, and real Android device testing.

## Development update — Dynalco M155 model record

- Added a bilingual catalogue record for the Dynalco M155 passive variable-reluctance magnetic pickup, including its use as a low-drag flowmeter pickup, two-pin variant identification, component descriptions, signal behaviour, safe checks and linked fault cases.
- Added a reseller-hosted product photograph with an explicit third-party source/rights caveat; it is illustrative and must be checked against the installed nameplate.
- Added the official Barksdale Dynalco magnetic-pickup selection guide and the M155 product listing as references. The official guide classifies M155 as a high-sensitivity pickup in the >300 RPM minimum-speed category; this is not a universal guaranteed operating threshold.
- Integrated the specialist dossier renderer into catalogue detail pages so model-linked technical sections are actually displayed, not only counted in the coverage indicator.
- Service Worker cache advanced to `instr-pro-v3.22.0` so returning PWA users can receive the updated scripts.
- Validation remains pending until the branch's GitHub Actions run is observed; no successful run is claimed here.

## Release v1.8.0 — visual technical records and comparison layer

- Added an enrichment layer to the 127-record catalogue: generated identification diagrams, simplified instrument/function marks, named component cards, component functions, related-device navigation, and focused comparison notes for key instrument families.
- Added curated photo/source records for selected pressure transmitters/gauges, Pt100 RTD and thermocouple sensors, control valves, inductive proximity sensors, electromagnetic and Coriolis flowmeters, orifice plates, flange joints and centrifugal pumps. Captions distinguish exact-model photos from general application or comparison images.
- Added more direct manufacturer/standards reference links for selected models and material families.
- Component diagrams are original educational schematics, not manufacturer-specific CAD, wiring or installation drawings. Simplified instrument bubbles are not a substitute for the project-adopted ISA-5.1 symbol set.
- Five priority instrument records reuse deeper cutaway models already in the application (pressure transmitter, control valve, positioner, magnetic flowmeter and radar level) and show their operating path in both languages.
- Detailed bilingual part labels are curated for selected high-priority device families; other records use mapped general component labels where available. Unreviewed Arabic component names remain marked for exact-manual verification.
- This is a major improvement to the record presentation, not yet an exhaustive equipment encyclopedia: many model families still need exact manufacturer photographs, exploded views, complete part naming, datasheets and model-specific comparison material.


A free, bilingual Arabic-English Progressive Web App (PWA) for industrial instrumentation, measurement and process control.

## Release v1.7.0 — expanded industrial catalogue (2027-01-01)

- Added a 127-record technical catalogue across 11 categories: pressure, temperature, level, flow, analysis/gas detection, switches and sensors, valves and actuators, piping and flanges, mechanical equipment, bolting/fasteners, and automation/electrical equipment.
- Added a unified searchable index for English/Arabic names, abbreviations, ISA/function tags, aliases, manufacturer names and known model families. Search examples include Rosemount 3051, Dynalco M155, Fisher DVC6200, Siemens SIPART PS2, ASTM B7/B7M and A194 2H.
- Added dedicated technical record views with operating principle, principal components, inspection checks, common fault signatures and safety boundaries.
- Added sourced photos for selected record families: manufacturer image for Rosemount 3051 and attributed Wikimedia Commons application photos for pressure, DP flow, control-valve/positioner and vessel-level examples. Generic installation images are explicitly not represented as exact model photographs.
- Added local nameplate-photo preview and manual Google Lens handoff. The app does not upload the picture or run automatic OCR/visual recognition.
- Full part/order codes remain blank unless verified from a specific nameplate, manufacturer configurator or exact datasheet. Model-family examples are not complete ordering codes.
- External manuals, image links and online image search require internet; the app shell and local content are cached after the first successful HTTPS visit. External photographs are not guaranteed offline.
- Technical detailed notes in the newly expanded catalogue are currently primarily English; Arabic names, UI and the pre-existing bilingual library/guides remain available.
- This remains an educational reference, not an approved work instruction. Always verify model-specific wiring, configuration, calibration, materials, pressure/temperature ratings, hazardous-area certification and bolting requirements against exact manufacturer documents, approved drawings and site procedures.


## Included in v1.2
- Calibration verification worksheet with five test points, user-entered tolerance and as-found error calculation; no automatic trim or adjustment.
- 4–20 mA loop voltage budget including total load and minimum transmitter terminal voltage.
- Conceptual two-wire loop diagram, bilingual model-family field notes and four guided troubleshooting scenarios.
- Searchable bilingual specialist catalogue with 20 additional instrument types covering switches, level technologies, primary flow elements, flowmeters, analyzers, fire & gas, vibration, speed probes and solenoids.
- Added automated Node.js tests for calibration calculations, range validation, hydrostatic level, DP square-root flow and loop voltage budget.

## Included in v1.1
- Arabic / English language toggle with RTL/LTR layout.
- 25+ instrument reference entries across pressure, temperature, level, flow, final elements and analyzers.
- Device principle, typical applications, inspection points and model-specific safety notes.
- 4–20 mA forward and reverse calculators, loop resistor voltage-drop calculator, pressure unit conversion.
- Common ISA/P&ID tag glossary with project-convention caveats.
- Field troubleshooting guide with possible causes, safe verification sequence and cautions.
- Technical quiz, field checklist, local favorites and checklist progress.
- Official reference links (ISA, Emerson, Siemens, Yokogawa, ABB, FieldComm Group, Endress+Hauser, IEC and OSHA).
- Hydrostatic level and square-root DP-flow teaching calculators.
- Calibration verification vs sensor/analog trim guidance, plus a generic documented verification sequence.
- PWA offline cache with versioned cache invalidation.

## Open
https://medalili2045-rgb.github.io/Instrumentation-Pro/

On Android Chrome, open the URL and choose **Install app** or **Add to Home screen** from the browser menu.

## Offline behaviour
The app shell and its bundled reference content are cached after the first successful HTTPS visit. The official external manuals and source links still require an internet connection. Browser storage can be cleared by the operating system, so do not use local favourites/checklists as official maintenance records.

## Technical and safety limitations
This is an educational reference, not a certified calibration system, engineering design tool, permit system, or replacement for approved site procedures. Exact menus, ranges, alarm currents, wiring, hazardous-area requirements and calibration sequences vary by manufacturer, model, firmware and application. Always use the exact manufacturer manual, approved datasheet, project drawings and site procedures. Do not bypass trips/interlocks or work on live process equipment without authorization, isolation/LOTO and qualified supervision.

## Sources
- ISA, ANSI/ISA-5.1-2024: https://www.isa.org/standard/isa-5-1
- Emerson, Rosemount 4051S manual: https://www.emerson.com/en/measurement-instrumentation/catalog/pressure-measurement/4051s-manual
- Emerson, Rosemount 3051P manual: https://www.emerson.com/is/content/emerson/en/measurement-instrumentation/technical/products/pressure/documents/doc-rosemount-3051-00809-0700-4001.pdf
- FieldComm Group, HART Technology Explained: https://www.fieldcommgroup.org/technologies/hart/hart-technology-explained
- Endress+Hauser, Flow Measurement Overview: https://www.endress.com/en/field-instruments-overview/flow-measurement-product-overview
- Endress+Hauser, Level Measurement Technologies: https://www.endress.com/en/field-instruments-overview/level-measurement
- Endress+Hauser, Guided Radar Measurement Principle: https://www.endress.com/en/field-instruments-overview/level-measurement/Guided-radar-level-measurement
- Endress+Hauser, Ultrasonic Measurement Principle: https://www.mesc.endress.com/en/field-instruments-overview/level-measurement/Ultrasonic-level-measurement
- IEC TR 61511-0: https://webstore.iec.ch/en/publication/60766
- OSHA 1910.147, Control of Hazardous Energy: https://www.osha.gov/laws-regs/regulations/standardnumber/1910/1910.147

## License and standards
No proprietary standard text or commercial manual content is reproduced. Follow the licensing terms of external standards and manuals.


## Advanced engineering calculators (v1.3)

The existing application has been extended in-place with:
- Celsius / Fahrenheit / Kelvin conversion.
- Pt100 / Pt1000 resistance-temperature calculations using the Callendar–Van Dusen form and stated -200 to +600 °C calculator bounds.
- Generic linear analogue scaling (including 4–20 mA and 0–10 V), range/span reporting, and measurement error as % of span / % of reading.
- A simplified single-phase liquid valve coefficient estimate (Kv and US Cv), explicitly not a substitute for full ISA/IEC valve sizing.
- Additional bilingual specialist reference entries for PLC, DCS, SCADA, HART, Modbus, FOUNDATION Fieldbus, instrument air and SIS/ESD.

The PWA service-worker cache is versioned to v3.1.0 and includes the new calculator script. Automated tests cover the engineering calculation functions and catalogue structure. Safety: calculator outputs are educational estimates; verify exact model data, process conditions, approved drawings, site permits and qualified engineering review before field decisions.


## Field-reference release update (2026-12-31)

This update extends the existing application in place; it does not replace its original structure.

- Existing baseline catalogue: 26 instrument records. Specialist catalogue: 28 bilingual structured records, including PLC, DCS, SCADA, HART, Modbus, FOUNDATION Fieldbus, instrument air and SIS/ESD.
- Interactive engineering calculations: 4–20 mA/PV scaling, pressure units, DP hydrostatic level, DP square-root flow, loop voltage budget, °C/°F/K, Pt100/Pt1000 Callendar–Van Dusen resistance/temperature, generic analogue scaling, span/error and simplified liquid Kv/Cv.
- Field lab: five-point as-found calibration verification, loop voltage budget, conceptual wiring diagrams and eight bilingual troubleshooting scenarios.
- PWA: SVG plus 192×192 and 512×512 PNG icons; the service-worker cache is versioned as v3.2.0 and precaches the app's core assets.
- CI checks JavaScript syntax, engineering calculation tests, PWA manifest declarations, PNG signatures/dimensions, and the presence of every declared offline asset.

The current automated suite contains 17 Node.js tests. It does not yet constitute full browser/device acceptance testing, live offline-mode verification on Android, exhaustive external-link monitoring, or a complete manufacturer-specific work procedure library. The app is an educational engineering reference; actual configuration, calibration, proof testing, valve sizing and commissioning must follow the exact device manual, approved project documents, site permits, isolation requirements and qualified supervision.

### Calculation assumptions

- Pt100/Pt1000 resistance uses the Callendar–Van Dusen coefficients published in WIKA technical information over the calculator's stated -200 to +600 °C range; sensor operating limits depend on the actual element and assembly.
- The valve coefficient tool is a simplified single-phase, non-flashing, non-cavitating liquid estimate using Q in m³/h, ΔP in bar and specific gravity. It is not a full IEC 60534 / ISA-75 sizing calculation and must not be used for gas, steam or final valve selection.


## Field playbooks update — v1.4

Added a separate, searchable bilingual field-guide library with eleven researched topics:
- End-to-end loop checks: drawings, point-to-point verification, I/O scaling, alarm checks and records.
- DP transmitters, impulse lines and three-/five-valve manifolds.
- Control valves, actuators, positioners, air supply, command-versus-travel diagnostics and stroke-test boundaries.
- RTD and thermocouple wiring, lead compensation, polarity and safe measurement checks.
- HART commissioning: configuration, ranging, sensor trim, analogue-output trim and loop testing.
- Fixed gas/flame detection: bump testing versus calibration, detector placement principles and alarm-path checks.
- Process analyzers and sample-conditioning systems.
- SIS/ESD lifecycle concepts, SIF/SRS, proof testing and bypass management.
- PLC/DCS analog I/O wiring, channel modes, raw/scaled values and module diagnostics.
- Hazardous-area Ex markings, intrinsic safety barriers/isolators, certificate and control-drawing checks.
- Instrument-air generation, drying/filtration, ISO 8573-1 quality classes and actuator-side troubleshooting.

Each guide is bilingual and links to manufacturer, ISA, IEC or FieldComm Group references. The new guide library is included in the PWA offline asset list (cache v3.2.2). Automated tests check topic coverage, bilingual completeness, source URLs and safety-boundary wording.

These are general educational playbooks, not model-specific work instructions. No universal manifold valve sequence, gas-detector test interval, SIS proof-test interval, valve fail action or hazardous-area wiring rule is prescribed. Use the exact model manual, approved drawings, SRS/Cause & Effect, site permits and qualified supervision.


## Release follow-up — v1.8.1 modal field guides

- Field-guide results are now compact searchable cards; selecting a guide opens the complete bilingual guide in the shared full-screen-capable technical dialog instead of expanding a long article beneath the results.
- The dialog includes all guide sections, safety boundaries and source links; the native dialog retains Escape dismissal and focus-return behavior.
- Updated the Service Worker cache key to instr-pro-v3.9.0 so installed clients can fetch the changed field-guide renderer and styles.
- Automated coverage now checks that the field-guide renderer routes selected guides into the shared dialog. Browser/device visual acceptance is still required; this change does not claim an Android manual test.


## Release follow-up — v1.8.2 visual reference dialogs

- Technical diagrams, curated equipment photographs, source-reference cards and the five educational cutaway models now have dedicated full-view actions.
- Full-view records reuse the shared responsive modal, preserve bilingual descriptions, and retain traceable source/licence links for photographs and references.
- Bumped the Service Worker cache to instr-pro-v3.10.0; added automated source-level checks for visual and cutaway modal actions.
- Diagrams remain educational illustrations, not manufacturer CAD or field wiring instructions. External images and source pages still require internet access.


### Modal behavior refinement

- Field-guide detail stays in the selected language when the app language changes while its dialog is open.
- Core-device and specialist-catalogue dialogs now label the shared window with the selected record name instead of a generic title.


## Release follow-up — v1.9.0 reviewed Arabic technical layer

- Added an Arabic technical-enrichment layer for 20 priority records across pressure, temperature, level, flow, gas detection, proximity sensors, control valves/positioners, bolting, flanged joints and PLC/DCS/HART.
- Arabic fields cover operating principle, main components, practical inspection, common fault patterns and safety boundaries while preserving the existing English source fields and model-family references.
- In Arabic mode, records not yet translated are explicitly marked as showing the original English text instead of silently presenting English as Arabic.
- Added the layer to the PWA cache, offline asset validation and Android web bundle; cache key is now instr-pro-v3.11.0.
- This is a first priority bilingual batch, not a claim that all 127 records are fully translated or manufacturer-specific. Model ratings, terminal assignments and exact procedures remain subject to exact datasheets and approved project documents.


## Release follow-up — v1.9.1 expanded Arabic technical layer

- Extended the reviewed Arabic technical layer from 20 to 48 records across pressure switches and DP gauges, vacuum instruments, temperature transmitters/thermowells/switches/IR pyrometers, guided-wave and ultrasonic level, float/fork switches, vortex/turbine/ultrasonic/DP flow, pH/conductivity/oxygen analysis, speed pickups, pneumatic actuators, weld-neck flanges, centrifugal pumps, bolting grades/nuts and PLC I/O.
- Each newly translated record includes the operating principle, principal components, inspection points, common fault patterns and safety boundaries.
- Preserved model-specific values, order codes and wiring details as unfilled unless supported by exact documentation. Added no universal voltage, pressure, torque or test interval.
- Service Worker cache key updated to instr-pro-v3.12.0. The new batch is covered by the existing Arabic enrichment tests.
- The 48 translated records are a growing subset of the 127-record catalogue; remaining records still need the same review and bilingual treatment.


## Release follow-up — v1.9.2 Arabic valves, piping, machinery and bolting

- Expanded Arabic technical detail to 76 of the 127 catalogue records, adding eight valve/actuator types, six piping joint/accessory types, six rotating/static equipment types and eight bolting/anchor/washer references.
- Each new record includes Arabic explanations of operating principle, components, inspection, fault patterns and safety boundaries.
- Distinguished pressure-process fasteners from structural bolting, pressure regulators from safety relief devices, and check valves from positive isolation devices.
- Added no universal torque, voltage or pressure ratings. Selection remains dependent on the current standard edition, project material class and exact manufacturer documents.
- Updated Service Worker cache to instr-pro-v3.13.0 and expanded automated regression tests to cover 76 Arabic records.


## Release follow-up — v2.0.0 Arabic coverage across all catalogue records

- Completed the foundational Arabic technical layer for all 127 records across the app's 11 instrument/equipment categories.
- Added the final 51 entries: pressure manifolds, diaphragm seals and pressure calibrators; dial thermometers; capacitive/conductivity/magnetostrictive level; Venturi/Pitot/rotameter/thermal/positive-displacement flow; ORP/DO/gas/dew-point analysis and flame detectors; general and specialist switches; butterfly/on-off valves and pneumatic accessories; socket/threaded/lap-joint flanges; vessels, tanks, filter separators, air dryers/receivers and blowers; A307 fasteners; and SCADA/RTU/analog outputs/IS barriers/isolators/PSU/JB/cable/air distribution.
- Every catalogue record now includes Arabic operating principle, principal components, inspection points, common fault patterns and safety boundaries, while preserving the English technical fields and identifiers.
- Automated tests assert all 127 records and all 635 Arabic technical fields. Service Worker cache key updated to instr-pro-v3.14.0.
- This completes the baseline bilingual explanation layer, not every manufacturer-specific detail. Exact model photographs, exploded views, terminal schedules, ratings, order codes, calibration procedures and project/site-approved methods still require exact source documentation.


## Field Engineering Workpack — local project dossier

- A dedicated bilingual work area now records instrument/asset index entries, loop-check observations, five-point calibration verification and punch/defect items.
- Project metadata and records stay in this browser/device under localStorage key `ip_field_workpack_v1`; nothing is uploaded or synchronized.
- Export a JSON backup, export consolidated CSV (UTF-8 with BOM), or print the dossier for review and handover preparation.
- Five-point expected readings are calculated from entered LRV/URV at 0/25/50/75/100%. The tolerance must be entered from the correct model/project document in the same engineering unit; the app does not guess acceptance limits.
- This is a local record and training aid, not an approved calibration certificate, client acceptance record, permit or operating authorization. Follow current site permits, isolation/LOTO, manufacturer documents and qualified supervision.
- The feature contains no live process, PLC/DCS, HART write, SIS/ESD or remote-control functionality.


## Technical dossier expansion — 2027-01-01

- Added 18 bilingual specialist profiles for pressure/DP, mechanical pressure gauges, RTD, thermocouples, temperature transmitters, radar/GWR/ultrasonic/DP level, electromagnetic/Coriolis/DP flow, control valves, positioners, solenoid valves, gas detectors and magnetic speed pickups.
- Reused the reviewed component and manufacturer-reference expansion for 20 additional catalogue families, including traceable manufacturer image metadata where available.
- Device details now show recorded content coverage for named parts, photos, references and specialist dossier presence. This counts stored content only; it is not an accuracy score or field-readiness approval.
- The dossier separates general technology/product-family explanations from exact-model instructions. Terminal schedules, ratings, order codes, tolerances, calibration intervals and fail directions remain unfilled unless exact documentation supports them.
- Added dossier assets to the Service Worker cache, Android web bundle and CI checks. See \`docs/TECHNICAL_DOSSIER_STANDARD.md\`.
- No live PLC/DCS/HART/SIS writes, remote control or automatic device trim were added.


## Transmitter centre and in-app technical learning tools — 2027-01-02

- Added a bilingual transmitter centre covering pressure, differential pressure, temperature, radar/GWR/ultrasonic/DP level, magnetic/Coriolis/vortex/DP/turbine/ultrasonic/thermal flow, and analytical transmitter families.
- The gallery uses traceable catalogue photos where available and locally rendered technical illustrations as fallbacks. Selecting a card opens its technical record in the shared detail dialog.
- Each transmitter record adds a conceptual 3D assembly view, exploded-parts animation, animated measurement path, 4–20 mA simulator, family-specific troubleshooting and test-tool selection.
- Added AMS Trex guidance: verify exact HART/FOUNDATION Fieldbus variant and supported DD/device revision. Trex does not replace calibrated pressure, temperature or loop reference equipment.
- Added settings for device voice narration, subtle UI tones, 3D motion, text scale, available voice and units. Speech uses browser/device speech synthesis; no paid API or external AI model is used.
- 3D scenes are original educational illustrations, not model-specific CAD, certified wiring diagrams or externally AI-generated video. Exact procedures remain tied to the matching model manual, approved drawings and site permits.

## Latest verified review — 2027-01-02

- Reviewed branch: `field-diagnostic-expansion-20270102`; PR [#22](https://github.com/medalili2045-rgb/Instrumentation-Pro/pull/22) remains open and unmerged.
- Catalogue coverage remains 134 equipment records and 53 unique bilingual specialist dossiers. These are content counts, not a claim that every model, drawing, terminal schedule or procedure is complete.
- Corrected Fluke 754 pressure-module evidence in the catalogue, component list, Arabic enrichment and technical dossier: the 753/754 manual lists 700Pxx modules; Fluke's official 750P/750R instruction sheet also lists the 753 and 754 as compatible calibrators. Verify exact module part number, connector, range, media limits and calibration certificate; do not assume interchangeability.
- Removed a duplicate technical-dossier render from the catalogue detail modal and added a regression test for single rendering.
- GitHub Actions validation run [53229034176](https://github.com/medalili2045-rgb/Instrumentation-Pro/actions/runs/53229034176): 119 tests passed, 0 failed; JavaScript syntax and PWA/offline asset checks passed.
- Android debug APK run [53229034284](https://github.com/medalili2045-rgb/Instrumentation-Pro/actions/runs/53229034284): Gradle build succeeded and the debug APK artifact uploaded. Artifact [Instrumentation-Pro-debug-APK](https://github.com/medalili2045-rgb/Instrumentation-Pro/actions/runs/53229034284/artifacts/18437970850), 4,867,650 bytes (ZIP), SHA-256 `2f0a31a217633ddbabaaed1c95583bbbd57f539890f36fd313fce3cacbd111b0`.
- This is a debug build; no physical Android handset test, release signing, PR merge or GitHub Pages deployment is claimed. External reseller image reuse rights also remain to be verified.


## Model-scoped wiring reference — Rosemount 3051P (2027-01-02)

- Added a clearly bounded Rosemount 3051P In-Line model-specific supplement to the pressure-transmitter dossier, using Emerson Reference Manual 00809-0700-4001 (Rev AD, April 2024).
- Added a labelled functional terminal-identification SVG for `PWR/COMM+`, `PWR/COMM−` and `TEST`; it explicitly is not the physical terminal-position drawing.
- Added exact HART Option A terminal-voltage limits (10.5–42.4 Vdc; 16.6 V minimum with 250 Ω), total loop-load considerations, shield/drain grounding and moisture-protection notes, and separate sensor-trim versus analogue-output-trim decision logic.
- The wiring note records the exact terminal labels, the `RL ≥ 250 Ω` HART-only condition, TEST-terminal damage warning, unused conduit sealing, and live-cover explosive-atmosphere warning.
- Source: Emerson Reference Manual 00809-0700-4001, April 2024, Figure 4-6 and electrical-installation instructions: https://www.emerson.com/is/content/emerson/en/measurement-instrumentation/technical/products/pressure/documents/doc-rosemount-3051-00809-0700-4001.pdf
- This is not generalized to other Rosemount 3051/3051S variants, output options or protocols. Exact order code and manual revision must be matched. An exact-model product photo and additional terminal variants remain pending.


## Multi-category technical dossier and primary-source expansion — 2027-01-02

- Audited the catalogue and dossier coverage: 134 unique catalogue records across 13 categories; 55 have specialist dossiers and 79 previously had no specialist profile.
- Added a bilingual family-level field-guide fallback for every catalogue record without a specialist dossier. Each guide surfaces the existing record's operating principle, components, installation/inspection, fault patterns and safety boundary. These are explicitly labelled `FAMILY / FIELD GUIDE`, not exact-model instructions.
- Family-level guides inherit only the existing catalogue record content; they do not invent model terminal layouts, calibration values, Ex/IP ratings, torque tables or manufacturer procedures.
- Added a searchable dossier-index fallback for those family records so their technical descriptions can be found in the app's technical search.
- Added a cross-category primary-source register with 31 manufacturer and standards-publisher references covering pressure, temperature, level, flow, analysis, switches, valves/positioners, automation, calibration, mechanical equipment, piping and bolting.
- Newly indexed sources include Emerson Rosemount 2051/3051S/5408 and 5081 documents; Endress+Hauser product overview; Siemens process instrumentation and SIPART PS2 documents; Fisher 657 actuator and FIELDVUE DVC2000 manuals; ABB TZIDC; Fluke 744; Beamex MC6; API 610 and API publications; ASME B16.5/B16.20; ASTM A193/A194/A320/F3125 publisher pages.
- Standards-publisher catalogue pages are source metadata, not free copies of controlled standards. No paid standard or service was purchased.
- Firecrawl credit balance was checked; no credit-consuming Firecrawl search/scrape or Exa Agent run was started. Exa web search was used for source discovery. Notion records the current scope and checkpoint.
- Updated PWA cache version to `instr-pro-v3.30.0`.

### Verification checkpoint

- Latest development head: `0e74f4f24abe6d5cb47af144a875d9042d52a759`.
- Latest pull-request validation run [53235069816](https://github.com/medalili2045-rgb/Instrumentation-Pro/actions/runs/53235069816): 125 tests passed, 0 failed; JavaScript syntax, PWA manifest, offline assets and Android web-bundle inputs passed.
- Android Debug APK run [53235069841](https://github.com/medalili2045-rgb/Instrumentation-Pro/actions/runs/53235069841) is still in progress at this checkpoint.
- PR [#22](https://github.com/medalili2045-rgb/Instrumentation-Pro/pull/22) remains open and unmerged into `main`.
- Physical handset testing, release signing and production deployment remain outstanding.
