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
