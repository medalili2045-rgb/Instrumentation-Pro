# Instrumentation Pro

**Current release: v1.6.0 (candidate) — 2027-01-01**


A free, bilingual Arabic-English Progressive Web App (PWA) for industrial instrumentation, measurement and process control.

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
