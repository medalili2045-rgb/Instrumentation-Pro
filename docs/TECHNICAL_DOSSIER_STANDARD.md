# Technical dossier standard

## Evidence levels
1. **General principle:** technology explanation, not a model instruction.
2. **Product-family reference:** linked to a manufacturer family; variants may differ.
3. **Exact-model instruction:** allowed only when exact model/order code and matching manufacturer documentation or approved project drawing are identified.

## Required contents
Where applicable, document measurement principle and signal path; internal/external components with bilingual names and functions; process connection and mounting constraints; electrical interface and terminal diagram; configuration variables; commissioning/verification; calibration method, reference equipment and as-found/as-left records; symptoms and safe diagnostics; comparable technologies; manuals, datasheets and attributed images.

## Evidence rules
- Never invent terminal numbers, wire colours, supply voltage, ratings, Ex approvals, order codes, part numbers, tolerances, torque values, stroke times or calibration intervals.
- Label generic drawings as conceptual. A product-family photo must not imply a match to site-installed equipment.
- Every external image needs a source page, caption, attribution/licence note and scope label.
- Empty order-code and part-number fields mean “not yet verified”, not “not applicable”.
- Coverage indicators count content present in the app; they are not accuracy scores, certificates or field-readiness approvals.
- Exact procedures defer to the matching manual, approved P&ID/loop drawings, project datasheets, permits, isolation/LOTO and qualified site supervision.

## Expansion sequence
Prioritise pressure/DP, temperature, level, flow, control valves/positioners, switches, gas/flame detection, analysers, manifolds/impulse lines, instrument air, junction boxes and signal interfaces.

## Equipment-centred fault and repair linkage
- The equipment/model profile is the primary entry point. Faults, symptoms, causes, verification, tools, corrective actions and post-repair checks must be rendered in that same equipment detail view; do not force users into a disconnected fault library.
- Maintain bidirectional links: equipment profile → relevant fault cases, and fault/symptom/cause/test/remedy search → applicable equipment profiles.
- A diagnostic case should carry structured symptom, likely causes, verification steps and corrective action fields, with bilingual values where available.
- Search indexing must include diagnostic symptom, cause, verification and corrective-action text, not only equipment names and model numbers.
- Search indexing must also include bilingual specialist dossier content so fault and verification guidance for temperature, level, flow, valves, gas detection and other families resolves to its owning equipment profile.
- Every structured fault case must carry bilingual symptom, likely causes, verification, corrective action, safety boundary and evidence scope; render these cases inside the owning equipment dossier and index every field for reverse search.
- The diagnostic case schema is not a substitute for model-specific evidence: manufacturer, model, firmware, electronic insert and protocol scope must remain explicit where a manual or code applies only to a variant.
- Common Arabic and French field terms may map to canonical English equipment terms for discovery, without fabricating translated technical instructions or changing the dossier evidence scope.
- Reuse one shared renderer for the equipment detail view so transmitter and non-transmitter records do not display duplicated or conflicting fault panels.
- Preserve evidence scope: a family-level case is not an exact-model procedure. Exact terminal checks, configuration changes, trims, pressure-boundary work and hazardous-area actions require the matching manual and approved site documents.
- Each corrective action must follow from the diagnostic result and include post-repair verification; avoid presenting an unverified first response as a confirmed repair.


## Structured fault coverage expansion — 2027-01-02
- Add bilingual, equipment-owned diagnostic cases for RTD, thermocouple, electromagnetic flow, DP flow, control valves, digital positioners, fixed gas detection, pH analyzers and inductive proximity sensors.
- Each case contains symptom, likely causes, verification, corrective action, safety boundary and evidence scope; all fields are rendered in the same equipment dossier and indexed for reverse search.
- Attach manufacturer documentation at record level. Examples: Rosemount 644 sensor alarms; Promag 10 EPD; SITRANS P DS III DP commissioning; Fisher DVC6200 travel deviation and I/P/relay troubleshooting; MSA ULTIMA X5000 fault messages; Liquiline CM44P electrode diagnostics; Pepperl+Fuchs NJ10 model datasheet.
- Never generalize model-specific voltage, fault codes, sensor wiring, valve travel, calibration menus or Ex behavior to adjacent variants. Confirm exact order code, electronics, protocol and revision.

## Additional equipment families — 2027-01-02
- Add structured bilingual cases for pressure manifolds, conductivity analyzers, multi-spectrum flame detectors and magnetic speed pickups.
- For manifolds, require exact valve count, Coplanar/Inline type and approved port drawing; never infer a universal valve operating sequence.
- For conductivity, preserve cell-constant, sensor-type and temperature-compensation scope. For FL5000 flame detectors, preserve model-specific current/LED indications and external-alarm inhibit precautions. For passive magnetic pickups, distinguish them from powered sensors and retain exact model/speed sensitivity scope (including Dynalco M155).
- Attach manufacturer references and source-labelled visual records where a suitable image is available; leave the image visibly pending rather than substituting a generic or unlicensed product photo.

## Liquid and gas analysis expansion — 2027-01-02
- Add equipment-owned bilingual diagnostics for dissolved oxygen (Oxymax COS61D), ORP (Memosens CPS12E), paramagnetic gas oxygen (SIPROCESS GA700 OXYMAT 7) and IR gas analysis (ULTRAMAT 23).
- Preserve technology boundaries: optical vs amperometric DO; Pt/Au ORP elements and reference junction; paramagnetic OXYMAT sample/reference gas paths; ULTRAMAT 23 channel fault log and sample conditioning.
- Attach official manufacturer operating instructions/product-support references. Do not generalize warm-up, gas pressure, fault messages, sensor calibration or hazardous-area details across analyzer families.
- Add Arabic/French synonyms and reverse-search tests for analyzer fault terms.

## Pressure, conductive level, rotameter and PSV expansion — 2027-01-02
- Add bilingual dossiers and structured cases for Danfoss KP high/low pressure switches, Endress+Hauser Liquipoint FTW31/FTW33 conductive level switches, Temposonics Level Plus Model MG magnetostrictive transmitters, KROHNE DK32/34/37 variable-area flowmeters and Emerson Crosby BP pressure relief valves.
- Preserve exact variant boundaries: HP/LP reset and cut-in/out; FTW33 F270/LED/load diagnostics; MG Missing Magnet/VCF/protocol; DK32/34/37 installation orientation; Crosby PSV set-pressure and certification.
- Attach official manufacturer references and photos where verified; no unsupported generic image or field set-pressure adjustment is used.
- Add Arabic/French search aliases and regression tests.

## Instrument support devices — 2027-01-02
- Add model-scoped cases for WIKA Bourdon differential pressure gauges, Endress+Hauser Flowphant T DTT31/DTT35 flow switches, Michell Easidew Online dew-point transmitters, Honeywell MICRO SWITCH HDLS limit switches and Pepperl+Fuchs KFD2-SR2-Ex isolated barriers.
- Preserve gauge range/static-pressure limits, flow switch insertion/threshold variants, Easidew fault codes, limit-switch actuator/contact variants, and intrinsic-safety entity parameters / line-fault configuration.
- Attach official manufacturer documents and detailed component breakdowns; no unverified images are inserted where a stable manufacturer asset was not found.
- Add Arabic/French aliases and reverse-search regression tests.

## Flow primary elements — 2027-01-02
- Add turbine flowmeter, orifice plate, Venturi tube and averaging Pitot/Annubar dossiers with model-aware component breakdowns and fault cases.
- Preserve turbine K-factor/linear range and pickup; orifice bore/bevel/beta ratio and tap arrangement; Venturi throat/pressure recovery/ISO 5167-4 scope; Annubar port geometry, pipe ID/wall thickness and Flo-Tap insertion limits.
- Attach Hoffer, Daniel, KROHNE and Emerson manufacturer documentation; include official Hoffer turbine image and leave other imagery pending where no stable source image was available.
- Add Arabic search aliases and reverse-search regression tests.
