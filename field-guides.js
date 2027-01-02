"use strict";

const FIELD_GUIDES = [
  {
    id: "loop-check",
    title: { ar: "فحص الحلقة من الحقل إلى غرفة التحكم", en: "End-to-end instrument loop check" },
    summary: {
      ar: "كيف تتحقق من مسار القياس كاملاً: الجهاز، الكابل، JB، marshalling، بطاقة I/O، قيمة DCS/PLC، الإنذار والعرض — مع التمييز بين continuity check وloop check والاختبار الوظيفي.",
      en: "Verify the complete measurement path: field device, cable, junction box, marshalling, I/O channel, PLC/DCS value, alarm and operator display. Distinguish continuity checks, loop checks and functional tests."
    },
    warning: {
      ar: "لا تفصل الأسلاك أو تحقن إشارة أو تفرض I/O على حلقة حية دون تصريح وعزل/تنسيق مع غرفة التحكم. حلقات SIS وESD وFire & Gas لها إجراءات وحدود اختبار مستقلة ومصرح بها.",
      en: "Never disconnect wiring, inject a signal or force I/O on a live loop without a permit and control-room coordination. SIS, ESD and Fire & Gas loops have separate authorised test boundaries and procedures."
    },
    sections: [
      {
        heading: { ar: "الوثائق التي تراجعها قبل لمس الحلقة", en: "Documents to review before touching the loop" },
        points: {
          ar: [
            "P&ID لفهم وظيفة الجهاز وموقعه في العملية، وليس لاستخراج تفاصيل التوصيل الطرفي.",
            "Loop Diagram أو Process Loop Sheet لتتبع كل طرف: الجهاز، رقم الكابل، JB، أطراف اللوحة، قناة I/O والقطبية.",
            "Instrument Datasheet وI/O List لمعرفة Tag والمدى والوحدة ونوع الإشارة وحالة الفشل والـ alarm limits.",
            "Cause & Effect وControl Narrative عند وجود interlock أو sequence أو trip، مع مراجعة النسخة المعتمدة فقط.",
            "Cable Schedule وHook-up Drawing وTerminal Plan للتحقق من أرقام الكابلات والأطراف والتأريض والحواجز."
          ],
          en: [
            "Use the P&ID to understand the instrument's process function and location; it is not the terminal-level wiring drawing.",
            "Use the loop diagram or process loop sheet to trace every connection: device, cable, junction box, panel terminals, I/O channel and polarity.",
            "Check the instrument datasheet and I/O list for tag, range, units, signal type, fail behaviour and alarm limits.",
            "For interlocks, sequences or trips, review the approved Cause & Effect and Control Narrative revision.",
            "Use cable schedules, hook-up drawings and terminal plans to verify cable IDs, terminal numbers, grounding and barriers."
          ]
        }
      },
      {
        heading: { ar: "التسلسل المنطقي للفحص", en: "A logical verification sequence" },
        points: {
          ar: [
            "طابق Tag ورقم الموديل والـ range والوحدة والـ LRV/URV مع الوثائق المعتمدة؛ لا تعتمد على ملصق قديم وحده.",
            "تحقق بصرياً من التركيب والـ gland والـ enclosure والـ earth والشيلد ومداخل الكابل، وفق تصنيف المنطقة الخطرة.",
            "افحص التوصيلات والقطبية والاستمرارية فقط بعد تأكيد العزل المناسب وفصل الأجهزة الحساسة حسب الإجراء؛ اختبار العزل العالي قد يتلف الإلكترونيات.",
            "عند السماح بالاختبار، تحقق من التغذية والجهد المتاح عند الجهاز ومن الحمل الكلي ومقاومة الحلقة وحدود HART أو الحاجز.",
            "اختبر نقاط الإشارة المعتمدة على مستوى الحقل ثم تحقق من قراءة القناة في PLC/DCS، والـ scaling والـ engineering units والـ status quality.",
            "تحقق من العرض والـ trend والإنذارات والمنطق الوظيفي ضمن نطاق اختبار معتمد؛ لا تفترض أن صحة 4–20 mA تعني صحة كل منطق التحكم."
          ],
          en: [
            "Match the tag, model, range, units and LRV/URV to approved documents; do not rely on an old label alone.",
            "Visually inspect mounting, glands, enclosure, earth, shield and cable entries for the area's hazardous-area classification.",
            "Check terminations, polarity and continuity only after the correct isolation is confirmed and sensitive electronics are disconnected as required. High-voltage insulation testing can damage electronics.",
            "When testing is authorised, verify supply, voltage available at the device, total load, loop resistance and HART/barrier limits.",
            "Apply approved signal points at the field end, then verify the PLC/DCS channel value, scaling, engineering units and status quality.",
            "Check the display, trend, alarms and functional logic within an approved test boundary. A correct 4–20 mA signal does not prove every control function."
          ]
        }
      },
      {
        heading: { ar: "ما الذي تسجله في ورقة Loop Check؟", en: "What to record on the loop-check sheet" },
        points: {
          ar: [
            "Tag، رقم الرسم ومراجعته، الجهاز والموديل والرقم التسلسلي، القناة والـ terminal numbers.",
            "القيم المرجعية والمطبقة والمقاسة عند كل نقطة، التيار المتوقع والمقاس، قراءة DCS/PLC، والوحدة.",
            "حالة الإنذار والـ status والـ trip logic عندما يكون ضمن نطاق الاختبار المصرح.",
            "الأخطاء المكتشفة والإصلاح وإعادة الاختبار، As-found وAs-left، التاريخ واسم المنفذ والمراجع.",
            "سجل أي jumper أو bypass أو force تمت إجازته، ووقت إزالته والتحقق من عودة الحالة الطبيعية وفق نظام الموقع."
          ],
          en: [
            "Record the tag, drawing number and revision, instrument model/serial number, channel and terminal numbers.",
            "Record reference, applied and measured values at each point, expected/measured current, PLC/DCS indication and units.",
            "Record alarm, status and trip-logic results only when included in the authorised test scope.",
            "Document defects, repairs and retests, as-found/as-left values, date, performer and checker.",
            "Log every authorised jumper, bypass or force, including removal time and confirmation of normal restoration under site procedure."
          ]
        }
      },
      {
        heading: { ar: "تمييز الاختبارات", en: "Know which test you are performing" },
        points: {
          ar: [
            "Continuity / point-to-point: يثبت مسار الأسلاك والأطراف؛ لا يثبت صحة القياس أو منطق التحكم.",
            "Loop check: يتحقق من انتقال الإشارة عبر الحلقة إلى قناة التحكم والعرض، وفق نطاق الاختبار.",
            "Functional test: يتحقق من الاستجابة المطلوبة للمنظومة أو الوظيفة؛ وقد يشمل alarm أو interlock أو final element.",
            "Calibration verification: يقارن الجهاز بمرجع قابل للتتبع؛ أما loop test فيمكنه فحص خرج الإشارة دون أن يثبت دقة عنصر الاستشعار."
          ],
          en: [
            "Continuity / point-to-point testing proves wiring paths and terminations; it does not prove measurement accuracy or control logic.",
            "A loop check verifies signal transmission through the loop to the control-system channel and display within the defined scope.",
            "A functional test verifies the required system/function response and may include alarms, interlocks or final elements.",
            "Calibration verification compares the instrument with a traceable reference; a loop test can verify output without proving sensor accuracy."
          ]
        }
      }
    ],
    sources: [
      { title: "ISA — Understanding Loop Diagrams and Process Loop Sheets (2023)", url: "https://www.isa.org/web/acom/article/understanding-loop-diagrams-process-loop-sheets" },
      { title: "FieldComm Group — HART Use Cases / Loop Integrity Check", url: "https://www.fieldcommgroup.org/technologies/hart/hart-use-cases" }
    ]
  },
  {
    id: "dp-impulse-lines",
    title: { ar: "مرسل DP وخطوط النبض والـ Manifold", en: "DP transmitter, impulse lines and manifold" },
    summary: {
      ar: "فهم HP/LP، خطوط impulse، تأثير الجيوب الهوائية أو السائلة والترسبات ودرجة الحرارة، ووظائف 3-valve و5-valve manifold دون افتراض تسلسل تشغيل موحد.",
      en: "Understand HP/LP connections, impulse-line effects, trapped gas/liquid, plugging and temperature effects, plus three- and five-valve manifold functions without assuming a universal operating sequence."
    },
    warning: {
      ar: "لا تفتح vent أو drain ولا تغيّر وضع manifold على خط عملية مضغوط اعتماداً على شرح عام. ترتيب الصمامات يعتمد على تصميم المانيفولد والخدمة والضغط وإجراء الموقع؛ التفريغ الخاطئ قد يسبب إصابة أو تلف الحساس.",
      en: "Do not open a vent/drain or change manifold valve positions on a pressurised process using a generic guide. Valve sequence depends on manifold design, service, pressure and site procedure; incorrect venting can injure personnel or damage the sensor."
    },
    sections: [
      {
        heading: { ar: "افهم أطراف القياس", en: "Understand the measurement ports" },
        points: {
          ar: [
            "HP هو منفذ الضغط العالي وLP هو المنخفض؛ المرسل يقيس الفرق ΔP = HP − LP حسب توصيل الجهاز.",
            "عكس HP وLP قد يعطي قراءة سالبة أو غير منطقية، لكنه ليس التشخيص الوحيد؛ راجع اتجاهات التوصيل على جسم الجهاز والرسم.",
            "Static Pressure Rating هو حد الضغط المشترك على الحساس، وهو مختلف عن مدى فرق الضغط DP؛ تحقق من الاثنين.",
            "في قياس التدفق عبر orifice، موضع نقاط الضغط والـ primary element والـ impulse lines جزء من تصميم القياس وليس مجرد أنبوبين."
          ],
          en: [
            "HP is the high-pressure port and LP is the low-pressure port; the transmitter measures ΔP = HP − LP according to its connection.",
            "Reversed HP/LP may produce a negative or implausible reading, but it is not the only possible cause. Check the device markings and drawing.",
            "Static-pressure rating is the allowable common pressure on the sensor and is different from the DP measuring range; verify both.",
            "For orifice flow, tap locations, the primary element and impulse lines are part of the measurement design, not just two small pipes."
          ]
        }
      },
      {
        heading: { ar: "خطوط النبض: ما الذي يفسد القراءة؟", en: "Impulse lines: what distorts the measurement?" },
        points: {
          ar: [
            "الانسداد أو الترسب أو التجمد يقلل الاستجابة أو يثبت القراءة؛ افحص فرق الضغط ومؤشرات العملية قبل اتهام المرسل.",
            "تسرب أحد الخطين أو اختلاف درجة حرارتهما أو وجود جيب غير مرغوب قد يسبب انحرافاً أو بطئاً أو صفراً غير مستقر.",
            "اتجاه الميل ونقاط التنفيس والتصريف يختلف بحسب غاز أو سائل أو بخار؛ استخدم رسم Hook-up المعتمد ولا تطبق قاعدة واحدة على كل خدمة.",
            "اجعل الخطوط مدعومة ومحمية من الاهتزاز والصدمات والتلامس الحراري غير المقصود، وراجع التتبع الحراري والعزل عند الحاجة.",
            "راجع توافق مادة الأنبوب والوصلات مع الضغط والحرارة والتآكل والاهتزاز ومتطلبات الكود المعتمد."
          ],
          en: [
            "Plugging, deposits or freezing can slow or hold the reading; check process differential and process indications before blaming the transmitter.",
            "A leak in one leg, unequal line temperature or an unintended trapped pocket can cause bias, lag or unstable zero.",
            "Slope, vent and drain locations differ for gas, liquid and steam services. Follow the approved hook-up drawing rather than applying one rule to every service.",
            "Support and protect lines from vibration, impact and unintended heat transfer; review heat tracing and insulation where required.",
            "Check tubing and fitting materials against pressure, temperature, corrosion, vibration and the applicable code."
          ]
        }
      },
      {
        heading: { ar: "وظائف المانيفولد", en: "What the manifold valves do" },
        points: {
          ar: [
            "Block / isolation valves تفصل العملية عن حجرتي المرسل وفق تصميم المجموعة.",
            "Equalizing valve يربط جانبي HP وLP لتقريب الضغط بينهما في تطبيقات محددة؛ لا يعني أنه صمام تنفيس إلى الجو.",
            "Vent / drain valves تتيح نقاطاً للتنفيس أو التصريف أو توصيل مصدر اختبار وفق التصميم؛ التعامل معها يحمل خطراً مباشراً.",
            "5-valve manifold قد يضيف صمامي vent منفصلين، بينما 3-valve يضم صمامي عزل وصمام equalize؛ تحقق من الرسم الفعلي لا من عدد المقابض فقط.",
            "لا تعتبر zero trim علاجاً لخط impulse مسدود أو تسرب أو كثافة غير صحيحة؛ أصلح سبب العملية أولاً ثم تحقق من الصفر وفق الإجراء."
          ],
          en: [
            "Block/isolation valves separate the process from the transmitter chambers according to the assembly design.",
            "An equalizing valve connects the HP and LP sides to balance pressure for specific tasks; it is not simply an atmospheric vent.",
            "Vent/drain valves provide points for venting, draining or connecting a test source as designed; operating them creates direct process hazards.",
            "A five-valve manifold may add separate vent valves, while a three-valve version commonly has two isolation valves and one equalizer. Verify the actual drawing, not handle count alone.",
            "Zero trim is not a remedy for a plugged impulse line, leak or incorrect density. Correct the process-side cause first, then verify zero under the approved procedure."
          ]
        }
      },
      {
        heading: { ar: "تشخيص أولي قبل التعديل", en: "Initial checks before adjustment" },
        points: {
          ar: [
            "قارن قراءة المرسل مع مؤشر/مرجع مستقل ومع حالة العملية، وتأكد أن القراءة ليست قيمة قديمة أو bad-quality في DCS.",
            "راجع Tag والـ range والـ units واتجاه HP/LP وإعداد transfer function ومكان تطبيق square root.",
            "افحص بصرياً وجود تسرب أو تلف أو تجمد أو تآكل دون فك أو لمس خطوط مضغوطة.",
            "اختبار leak أو pressure test للخطوط يجب أن يتبع مواصفة التصميم، ضغط الاختبار المعتمد، وطريقة المصنع؛ لا تستنتج ضغط الاختبار من ضغط التشغيل."
          ],
          en: [
            "Compare the transmitter with an independent indication/reference and current process condition; verify the DCS value is not stale or bad-quality.",
            "Check tag, range, units, HP/LP orientation, transfer function and where square-root extraction is performed.",
            "Visually look for leakage, damage, freezing or corrosion without loosening or touching pressurised tubing.",
            "Impulse-line leak or pressure testing must follow the design specification, approved test pressure and manufacturer method; never infer test pressure from operating pressure."
          ]
        }
      }
    ],
    sources: [
      { title: "Emerson — Rosemount 585 Annubar Quick Start Guide (manifold / impulse piping)", url: "https://www.emerson.com/is/content/emerson/en/measurement-instrumentation/technical/products/dp-flow/documents/doc-rosemount-585-00825-0100-4585.pdf" },
      { title: "Emerson — Instrument Manifolds: valve functions and selection", url: "https://www.emerson.com/en/measurement-instrumentation/catalog/pressure-measurement/instrument-manifolds/" },
      { title: "Siemens — SITRANS P DS III Operating Instructions (impulse piping)", url: "https://cache.industry.siemens.com/dl/files/290/24858290/att_29599/v1/UMSITRPDS3-1r10.pdf" }
    ]
  },
  {
    id: "control-valve",
    title: { ar: "صمام التحكم والـ Actuator والـ Positioner", en: "Control valve, actuator and positioner" },
    summary: {
      ar: "اقرأ مجموعة الصمام كوحدة واحدة: valve body وtrim وactuator وpositioner وI/P وair set وfeedback. افهم command مقابل travel وفرق fail action عن وضع الصمام أثناء التشغيل.",
      en: "Understand the complete valve assembly: body, trim, actuator, positioner, I/P, air set and feedback. Distinguish the command from actual travel and fail action from normal operating position."
    },
    warning: {
      ar: "اختبار Stroke أو Auto-calibration قد يحرك الصمام ويغير العملية. لا تنفذه على خط حي أو صمام ESD/SIS دون تصريح، تنسيق غرفة التحكم، عزل/تجاوز معتمد وإجراء اختبار خاص بالموديل.",
      en: "A stroke test or auto-calibration can move the valve and disturb the process. Never perform it on a live line or ESD/SIS valve without authorisation, control-room coordination, an approved isolation/bypass and the exact model procedure."
    },
    sections: [
      {
        heading: { ar: "المكونات ووظيفة كل جزء", en: "Main components and their roles" },
        points: {
          ar: [
            "Valve body وtrim يحددان مسار المائع وعلاقة التدفق بفتحة الصمام؛ يتضمن trim عادة plug/ball/disc وseat حسب النوع.",
            "Actuator يحول ضغط الهواء أو الطاقة الكهربائية/الهيدروليكية إلى حركة stem أو shaft.",
            "Positioner يقارن command مع feedback من موضع الصمام، ثم يعدل ضغط الخرج إلى المشغل لتقليل خطأ الموضع.",
            "I/P converter يحول إشارة تيار إلى إشارة هوائية في بعض الأنظمة؛ قد يكون مدمجاً داخل positioner رقمي.",
            "Air filter regulator يهيئ ضغط هواء التغذية؛ افحص مواصفة الضغط وجودة الهواء من لوحة الجهاز ودليل المشغل."
          ],
          en: [
            "The valve body and trim define the fluid path and flow-versus-opening characteristic; trim commonly includes a plug/ball/disc and seat depending on valve type.",
            "The actuator converts pneumatic, electric or hydraulic energy into stem or shaft movement.",
            "The positioner compares the command with position feedback, then adjusts actuator output pressure to reduce position error.",
            "An I/P converter changes current input to a pneumatic signal in some systems; it may be integrated in a digital positioner.",
            "The air filter regulator conditions actuator supply. Verify required pressure and air quality from the device nameplate and actuator manual."
          ]
        }
      },
      {
        heading: { ar: "قراءة الإشارة والحركة", en: "Understand command and movement" },
        points: {
          ar: [
            "في loop شائع، يرسل DCS/PLC إشارة 4–20 mA إلى positioner؛ لكن نوع الإشارة وخيارات الاتصال والـ feedback تعتمد على التصميم.",
            "4 mA لا تعني دائماً أن الصمام مغلق، و20 mA لا تعني دائماً أنه مفتوح؛ راجع direct/reverse action وcharacterization وsplit range.",
            "Fail Open أو Fail Closed أو Fail in Place ينتج عن تصميم actuator والـ spring والطاقة المتاحة وآلية الصمام؛ لا تستنتجه من إشارة التحكم فقط.",
            "Valve travel هو الحركة الفعلية؛ يختلف عن command إذا وُجد stiction أو deadband أو friction أو فقد هواء أو مشكلة feedback.",
            "خاصية equal percentage أو linear أو quick opening تربط تغير travel بالتدفق؛ لذلك travel بنسبة 50% لا يعني بالضرورة 50% flow."
          ],
          en: [
            "A common loop sends 4–20 mA from the DCS/PLC to the positioner, but signal type, communications and feedback depend on the design.",
            "4 mA does not always mean closed, and 20 mA does not always mean open. Check direct/reverse action, characterization and split range.",
            "Fail-open, fail-closed or fail-in-place behaviour comes from actuator design, spring, available energy and valve mechanism; do not infer it from the control signal alone.",
            "Valve travel is actual movement. It can differ from command because of stiction, deadband, friction, air loss or feedback faults.",
            "Equal-percentage, linear and quick-opening characteristics relate travel to flow; 50% travel therefore does not necessarily mean 50% flow."
          ]
        }
      },
      {
        heading: { ar: "تشخيص منظم", en: "A structured diagnostic approach" },
        points: {
          ar: [
            "قارن DCS output مع mA المقاس عند نقطة الاختبار المصرح بها، ثم قارن command الذي يراه positioner مع travel feedback.",
            "تحقق من instrument air supply والـ regulator والفلتر والتسربات والأنابيب والضغط الديناميكي وفق حدود الموديل.",
            "راجع alarm/status والـ travel deviation وdrive signal وdiagnostics المتاحة؛ هذه القراءات تساعد على فصل مشكلة الهواء عن الاحتكاك أو الـ feedback.",
            "تحقق من linkage أو magnet array أو sensor alignment بحسب نوع positioner؛ أخطاء التركيب قد تظهر كـ travel غير صحيح.",
            "إذا تطابق command ولم يتبع travel، لا تعدّل calibration مباشرة؛ استبعد مشكلة actuator أو packing أو valve friction أو process differential أولاً."
          ],
          en: [
            "Compare DCS output with measured mA at an authorised test point, then compare the command seen by the positioner with travel feedback.",
            "Check instrument-air supply, regulator, filter, leaks, tubing and dynamic pressure against the exact model limits.",
            "Review alarms/status, travel deviation, drive signal and available diagnostics; they help separate air-supply issues from friction or feedback faults.",
            "Check linkage, magnet array or sensor alignment as applicable to the positioner. Mounting errors can appear as incorrect travel.",
            "If command is correct but travel does not follow, do not immediately recalibrate. First rule out actuator, packing, valve friction and process differential issues."
          ]
        }
      },
      {
        heading: { ar: "قبل أي Stroke أو Calibration", en: "Before any stroke test or calibration" },
        points: {
          ar: [
            "تحقق من نوع الصمام والمشغل والـ positioner والـ action والـ fail position ورقم الدليل وإصدار firmware.",
            "راجع Cause & Effect وSIS proof-test procedure وbypass register عندما يكون الصمام جزءاً من وظيفة حماية.",
            "تأكد من سماح العملية بالحركة، ومن وجود bypass/isolations معتمدة وخطة للتعامل مع تغير التدفق أو الضغط.",
            "سجل as-found diagnostics وtravel وsupply pressure قبل أي تعديل، ثم نفذ as-left test والتوثيق وفق إجراء المصنع."
          ],
          en: [
            "Identify valve, actuator, positioner, action, fail position, manual number and firmware revision.",
            "Review the Cause & Effect, SIS proof-test procedure and bypass register when the valve is part of a protective function.",
            "Confirm that process conditions permit movement and that approved bypasses/isolations and a response plan exist for flow or pressure changes.",
            "Record as-found diagnostics, travel and supply pressure before changes; then perform the prescribed as-left test and documentation."
          ]
        }
      }
    ],
    sources: [
      { title: "Emerson — What is a valve positioner?", url: "https://www.emerson.com/en/final-control/catalog/products-and-software/valve-actuator-regulator-instrumentation/valve-positioners" },
      { title: "Emerson — FIELDVUE DVC6200 SIS Instruction Manual (Dec 2024)", url: "https://www.emerson.com/is/content/emerson/en/final-control/flow-controls/documents/instruction-manual-fisher-fieldvue-dvc6200-sis-digital-valve-controller-en.pdf" },
      { title: "IEC — IEC 60534-1:2023 Control valve terminology", url: "https://webstore.iec.ch/en/publication/32585" }
    ]
  },
  {
    id: "temperature-sensors",
    title: { ar: "RTD وThermocouple والتوصيلات", en: "RTD, thermocouple and wiring" },
    summary: {
      ar: "الفروق العملية بين Pt100/Pt1000 وThermocouple، توصيل 2/3/4 أسلاك، تعويض مقاومة الأسلاك، القطبية وكابل التعويض، ومصادر الأخطاء الشائعة.",
      en: "Practical differences between Pt100/Pt1000 and thermocouples, two/three/four-wire connections, lead resistance compensation, polarity, extension cable and common error sources."
    },
    warning: {
      ar: "لا تستخدم Megger على RTD أو Thermocouple وهما متصلان بمرسل أو PLC أو barrier. افصل الدائرة وفق الإجراء، ولا تفترض pinout أو ألوان الأسلاك دون معيار نوع الحساس وكتيب الشركة.",
      en: "Do not use a megohmmeter on an RTD or thermocouple while connected to a transmitter, PLC or barrier. Isolate as required and never assume pinout or wire colours without the sensor type and manufacturer documentation."
    },
    sections: [
      {
        heading: { ar: "RTD: لماذا 3 أو 4 أسلاك؟", en: "RTD: why use three or four wires?" },
        points: {
          ar: [
            "RTD يقيس تغير مقاومة عنصر معدني مع الحرارة؛ Pt100 قيمته الاسمية 100 Ω عند 0°C وPt1000 قيمته 1000 Ω عند 0°C.",
            "توصيل 2-wire يضيف مقاومة السلكين إلى القياس؛ قد يكون مقبولاً في توصيلات قصيرة أو تطبيقات محددة فقط.",
            "3-wire يعوض مقاومة الأسلاك بافتراض تقارب مقاومة الأسلاك، لذلك عدم تطابقها يترك خطأ متبقياً.",
            "4-wire يقيس المقاومة بطريقة تقلل تأثير مقاومة أسلاك التوصيل، وهو مناسب لقياس أعلى دقة عندما يدعم المرسل ذلك.",
            "تأكد أن transmitter مضبوط لنوع Pt100/Pt1000 وطريقة التوصيل الصحيحة؛ اختلاف إعداد 3-wire عن 4-wire قد يعطي قراءة منحرفة."
          ],
          en: [
            "An RTD measures the resistance change of a metal element with temperature. Pt100 is nominally 100 Ω at 0°C; Pt1000 is 1000 Ω at 0°C.",
            "A two-wire connection adds both lead resistances to the measurement; it is generally suitable only for short leads or specified applications.",
            "Three-wire compensation assumes similar lead resistances, so mismatched leads leave a residual error.",
            "Four-wire measurement reduces lead-resistance influence and is preferred for higher accuracy when supported by the transmitter.",
            "Confirm the transmitter is configured for Pt100/Pt1000 and the correct wiring method; selecting the wrong three-/four-wire mode can create an offset."
          ]
        }
      },
      {
        heading: { ar: "Thermocouple: القطبية وكابل التعويض", en: "Thermocouple: polarity and extension cable" },
        points: {
          ar: [
            "Thermocouple يولد جهداً صغيراً مرتبطاً بفرق الحرارة بين نقطة القياس والـ reference junction.",
            "استخدم كابل extension/compensating من النوع الموافق للحساس، مع قطبية صحيحة؛ النحاس العادي أو النوع الخطأ قد يضيف خطأ حرارياً.",
            "المرسل يعالج Cold Junction Compensation؛ تحقق من نوع TC المختار في الإعدادات (K/J/T وغيرها) وموقع الـ reference junction.",
            "التبديل بين سلكي الطرف الموجب والسالب قد يسبب قراءة خاطئة أو استجابة بعكس المتوقع؛ لا تعتمد على اللون وحده لأن ترميز الألوان يختلف حسب المعيار والمنطقة.",
            "افصل كابلات الإشارة عن مصادر التشويش وفق تصميم المسارات، واستخدم shield/ground حسب فلسفة التأريض المعتمدة."
          ],
          en: [
            "A thermocouple generates a small voltage related to the temperature difference between the measuring junction and the reference junction.",
            "Use extension/compensating cable matching the thermocouple type, with correct polarity. Ordinary copper or the wrong cable type can introduce thermal error.",
            "The transmitter handles cold-junction compensation. Verify the selected TC type (K/J/T, etc.) and reference-junction arrangement.",
            "Reversing positive and negative conductors can produce an incorrect or inverse response. Do not rely on colour alone because colour codes vary by standard and region.",
            "Route signal cables away from interference sources as designed, and apply shield/ground practice from the approved grounding philosophy."
          ]
        }
      },
      {
        heading: { ar: "فحوصات ميدانية آمنة", en: "Practical checks" },
        points: {
          ar: [
            "طابق نوع العنصر والـ thermowell وطول الإدخال ووصلة العملية مع الـ datasheet والـ hook-up.",
            "افحص terminal head والرطوبة والتآكل وتلف العزل والـ gland والـ shield، دون فتح enclosure في منطقة غير مصرح بها.",
            "عند فصل العنصر حسب الإجراء، قس المقاومة أو الاستمرارية بملتيميتر مناسب وقارنها بدرجة الحرارة المتوقعة وجدول المصنع.",
            "RTD المقطوع أو shorted قد يظهر open/under-range أو قيمة شديدة الانخفاض؛ لكن احكم من تشخيص المرسل ومخطط التوصيل.",
            "Thermowell قد يضيف lag حرارياً؛ لا تخلط بين بطء الاستجابة وعطل العنصر قبل مراجعة طول الإدخال وسمك الجدار وظروف التدفق."
          ],
          en: [
            "Match element type, thermowell, insertion length and process connection to the datasheet and hook-up.",
            "Inspect terminal head for moisture, corrosion, insulation damage, gland condition and shield termination without opening an enclosure in an unauthorised area.",
            "When the element is isolated as required, measure resistance/continuity with a suitable meter and compare it with expected temperature and manufacturer tables.",
            "An open or shorted RTD may appear as open/under-range or very low resistance; confirm through transmitter diagnostics and the wiring drawing.",
            "A thermowell adds thermal lag. Do not confuse slow response with sensor failure before checking insertion length, wall thickness and flow conditions."
          ]
        }
      }
    ],
    sources: [
      { title: "ABB — Temperature Measurement Products: Thermometers and Thermocouples", url: "https://library.e.abb.com/public/70fe4765b64f242cc125756d004f6d73/IM_TEMP_1.pdf" }
    ]
  },
  {
    id: "hart-commissioning",
    title: { ar: "تهيئة الأجهزة الذكية واتصال HART", en: "Smart instrument setup and HART" },
    summary: {
      ar: "التمييز بين configuration وranging وsensor trim وanalog output trim وloop test، وفهم ما الذي يمر عبر HART وما الذي يجب أن يبقى صحيحاً في حلقة 4–20 mA.",
      en: "Distinguish configuration, ranging, sensor trim, analog-output trim and loop test. Understand what HART communicates and what must remain correct in the 4–20 mA loop."
    },
    warning: {
      ar: "أي تغيير في range أو transfer function أو output trim قد يغيّر قراءة DCS أو سلوك العملية. سجّل الإعدادات الأصلية، اتبع change control، ولا تنفذ تعديلاً دون موافقة مسؤول العملية.",
      en: "Changing range, transfer function or output trim can alter the DCS reading or process behaviour. Record original settings, follow change control and do not modify configuration without process-owner approval."
    },
    sections: [
      {
        heading: { ar: "ما هو HART؟", en: "What is HART?" },
        points: {
          ar: [
            "HART يضيف اتصالاً رقمياً ثنائي الاتجاه فوق حلقة 4–20 mA في تطبيقات متوافقة؛ يمكن قراءة PV وحالة الجهاز والتشخيص ومتغيرات إضافية.",
            "الإشارة الرقمية تستخدم FSK؛ بقاء التيار التناظري لا يعني أن الاتصال الرقمي يعمل بالضرورة.",
            "قد يتصل communicator عند أطراف الجهاز أو نقطة loop معتمدة أخرى، لكن يجب احترام متطلبات الحاجز والمنطقة الخطرة وإجراء الموقع.",
            "توافق DD/DTM ونسخة الجهاز والبروتوكول مهم؛ عدم ظهور بعض القوائم قد يكون عدم توافق ملف الجهاز وليس عطلاً في الحساس."
          ],
          en: [
            "HART adds bidirectional digital communication over a compatible 4–20 mA loop, allowing access to PV, device status, diagnostics and additional variables.",
            "The digital channel uses FSK. A working analogue current does not necessarily prove digital communication is available.",
            "A communicator may connect at the device terminals or another approved loop point, subject to barrier, hazardous-area and site requirements.",
            "DD/DTM, device revision and protocol compatibility matter. Missing menus may indicate an incompatible device description rather than a failed sensor."
          ]
        }
      },
      {
        heading: { ar: "لا تخلط بين الوظائف", en: "Do not confuse these functions" },
        points: {
          ar: [
            "Configuration: تعريف Tag والوحدة ونوع الحساس وdamping والاتجاه والخيارات الخاصة بالجهاز.",
            "Ranging: تحديد LRV وURV اللذين يربطان القيمة الهندسية بحدي الخرج؛ تغيير المجال ليس بالضرورة معايرة للحساس.",
            "Sensor trim: تعديل علاقة حساس القياس بالمدخل المرجعي وفق إجراء الموديل، وليس وسيلة لتغيير المدى فقط.",
            "Analog output trim: يضبط تحويل DAC بين القيمة الرقمية والتيار الفعلي، ويحتاج قياس mA مرجعياً مناسباً.",
            "Loop test: يفرض خرجاً محدداً لاختبار مسار الإشارة والأجهزة المستقبلة؛ لا يثبت دقة sensor element."
          ],
          en: [
            "Configuration defines tag, units, sensor type, damping, direction and device-specific options.",
            "Ranging sets LRV and URV to map engineering values to output limits; changing range is not necessarily sensor calibration.",
            "Sensor trim adjusts the sensor measurement relationship against a reference under the model-specific procedure; it is not merely a range change.",
            "Analog-output trim adjusts DAC conversion between the digital value and actual current and requires a suitable reference mA measurement.",
            "A loop test forces a selected output to test the signal path and receiving devices; it does not prove sensor-element accuracy."
          ]
        }
      },
      {
        heading: { ar: "فحص الاتصال والحلقة", en: "Communication and loop checks" },
        points: {
          ar: [
            "تحقق من وجود تغذية وحمل الحلقة ضمن حدود الجهاز، ومن أن مقاومة loop ومتطلبات الاتصال مطابقة لدليل الموديل.",
            "تأكد أن communicator أو modem متوافق وأن نقطة التوصيل مسموح بها؛ لا تضف مقاومة أو تفصل حاجزاً عشوائياً.",
            "قارن PV الرقمية مع التيار التناظري وقراءة DCS بعد التحقق من scaling والـ units؛ الاختلاف قد يكون output trim أو scaling أو wiring أو جودة قيمة.",
            "احفظ configuration report قبل التعديل، وسجل أي تغيير ثم تحقق من As-left والإنذارات والـ range والـ status."
          ],
          en: [
            "Verify loop supply and load are within device limits, and that loop resistance and communication requirements match the exact manual.",
            "Confirm communicator/modem compatibility and an approved connection point; do not add a resistor or remove a barrier casually.",
            "Compare digital PV, analogue current and DCS indication after checking scaling and units. Differences may come from output trim, scaling, wiring or value quality.",
            "Save a configuration report before changes, document each change and verify as-left range, alarms and device status."
          ]
        }
      }
    ],
    sources: [
      { title: "FieldComm Group — HART Use Cases", url: "https://www.fieldcommgroup.org/technologies/hart/hart-use-cases" },
      { title: "FieldComm Group — HART Protocol Specifications", url: "https://www.fieldcommgroup.org/hart-specifications" },
      { title: "Emerson — Rosemount 3051 Reference Manual (calibration concepts)", url: "https://www.emerson.com/is/content/emerson/en/measurement-instrumentation/technical/products/pressure/documents/manual-rosemount-3051-revision-5.pdf" }
    ]
  },
  {
    id: "gas-detection",
    title: { ar: "كواشف الغاز واللهب وأنظمة Fire & Gas", en: "Gas and flame detection / Fire & Gas" },
    summary: {
      ar: "أنواع الحساسات، الفرق بين bump test وcalibration، اختيار مكان الكاشف وفق دراسة المخاطر، ومسار الإنذار إلى F&G controller دون تعطيل الحماية.",
      en: "Sensor technologies, bump-test versus calibration, detector placement based on hazard studies, and the alarm path to the F&G controller without disabling protection."
    },
    warning: {
      ar: "اختبار الغاز قد يطلق إنذارات أو يفعّل استجابة الموقع. لا تحجب الكاشف أو تعطل channel أو تعمل inhibit دون تصريح رسمي وتنسيق غرفة التحكم وخطة استعادة موثقة.",
      en: "Applying test gas may generate alarms or initiate site responses. Never obstruct a detector, disable a channel or apply an inhibit without formal authorisation, control-room coordination and a documented restoration plan."
    },
    sections: [
      {
        heading: { ar: "تقنيات الكشف التي يجب تمييزها", en: "Detection technologies to recognise" },
        points: {
          ar: [
            "Catalytic bead يقيس غازات قابلة للاشتعال عبر تفاعل أكسدة على عنصر حساس؛ يحتاج أكسجيناً وقد يتأثر بالسموم أو التلوث حسب الموديل.",
            "Infrared point/open-path يعتمد امتصاص الأشعة؛ له غازات مستهدفة وحدود path وبيئة تشغيل محددة.",
            "Electrochemical يستخدم خلية كيميائية لغازات سامة أو أكسجين؛ عمر الخلية والتداخلات والحرارة والرطوبة تؤثر حسب النوع.",
            "Flame detector قد يستخدم UV أو IR أو توليفة؛ مجال الرؤية والعوائق وانعكاسات الضوء عوامل أساسية.",
            "لا تخلط بين LEL و%vol وppm؛ كل وحدة لها معنى ومدى حساس مختلف."
          ],
          en: [
            "Catalytic-bead detectors sense combustible gases through oxidation at a sensing element; they require oxygen and may be affected by poisons or contamination depending on model.",
            "Point/open-path infrared detection relies on optical absorption and has gas-specific, path-length and environmental limits.",
            "Electrochemical cells are used for toxic gases or oxygen; cell life, cross-sensitivity, temperature and humidity matter.",
            "Flame detectors may use UV, IR or combined sensing; field of view, obstructions and reflected light are important.",
            "Do not confuse LEL, %vol and ppm; they represent different concentration scales and sensor ranges."
          ]
        }
      },
      {
        heading: { ar: "Bump test أم Calibration؟", en: "Bump test or calibration?" },
        points: {
          ar: [
            "Bump / functional response test يثبت أن الغاز يصل للحساس وأنه يستجيب وأن المؤشرات/الإنذارات المحددة تعمل؛ لا يثبت بالضرورة دقة القراءة.",
            "Calibration تستخدم غازاً مرجعياً معروف التركيز وإجراء الموديل لضبط أو تأكيد الاستجابة ضمن السماحية.",
            "إذا فشل bump test أو خرجت القراءة عن السماحية، اتبع قرار المصنع وإجراء الموقع؛ لا تغيّر Zero أو Span عشوائياً.",
            "تحقق من نوع الغاز وتركيزه وتاريخ صلاحيته والمنظم والتدفق والأنبوب والـ calibration cap المناسب للحساس.",
            "الفاصل الزمني للاختبار يعتمد على دراسة المخاطر ومتطلبات الاعتماد واللوائح المحلية والشركة المصنعة، وليس رقماً عاماً يصلح لكل موقع."
          ],
          en: [
            "A bump/functional-response test confirms gas reaches the sensor and that it responds and the defined indicators/alarms operate; it does not necessarily prove reading accuracy.",
            "Calibration uses a known reference-gas concentration and the model-specific procedure to adjust or confirm response within tolerance.",
            "If a bump test fails or the reading is outside tolerance, follow manufacturer and site procedures; do not arbitrarily change zero or span.",
            "Verify gas type/concentration, expiry, regulator, flow, tubing and the correct calibration cap for the detector.",
            "Test intervals depend on risk assessment, certification requirements, local regulations and manufacturer guidance; no single interval suits every site."
          ]
        }
      },
      {
        heading: { ar: "الموقع والإنذار", en: "Placement and alarm path" },
        points: {
          ar: [
            "مكان الكاشف وعدده واتجاهه يعتمد على gas mapping وdispersion study ومصادر التسرب والتهوية والعوائق والطقس؛ كثافة الغاز وحدها لا تكفي لتحديد الموقع.",
            "تحقق من أن الكاشف غير محجوب بالطلاء أو الغبار أو الغطاء أو معدات أضيفت لاحقاً، وأن مجال رؤية flame detector غير معاق.",
            "تتبع المسار: detector → junction/field wiring → F&G I/O → controller logic → annunciation/ESD output حسب Cause & Effect.",
            "عند اختبار alarm output أو shutdown، حدد بالضبط ما الذي سيُختبر وما الذي سيبقى فعالاً، ومن يصرح بالـ inhibit وكيف يعاد إلى الخدمة.",
            "بعد الاختبار، وثّق النتائج وتأكد من إزالة معدات الاختبار وإلغاء أي bypass/inhibit وإرجاع القناة إلى حالتها الطبيعية من خلال خطوة مستقلة."
          ],
          en: [
            "Detector number, location and orientation come from gas mapping, dispersion studies, leak sources, ventilation, obstructions and weather; gas density alone is not enough.",
            "Check that dust, paint, covers or later-added equipment do not obstruct the detector, and that a flame detector's field of view remains clear.",
            "Trace the path: detector → junction/field wiring → F&G I/O → controller logic → annunciation/ESD output as defined by Cause & Effect.",
            "For alarm or shutdown testing, define exactly what is tested and what remains active, who authorises an inhibit and how it is restored.",
            "After testing, document results, remove test equipment and independently verify every bypass/inhibit is cleared and the channel is back in its normal state."
          ]
        }
      }
    ],
    sources: [
      { title: "Honeywell — Midas Gas Detector Technical Manual (bump test and calibration)", url: "https://www.honeywellanalytics.com/~/media/honeywell-analytics/products/midas/documents/midasa001-technical-manual-eng-rev22.pdf" },
      { title: "Honeywell — Series 3000 MkII Technical Manual (functional gas test)", url: "https://www.honeywellanalytics.com/~/media/honeywell-analytics/products/series-3000-mkll/documents/12642_series-3000-mkii_man0878_v8_1115_emea.pdf" }
    ]
  },
  {
    id: "analyzer-sampling",
    title: { ar: "أجهزة التحليل وخطوط أخذ العينات", en: "Process analyzers and sample systems" },
    summary: {
      ar: "فهم Sample Probe وsample line وfilter وregulator وflow indicator وconditioning system، ولماذا قد تكون قراءة analyzer خاطئة رغم أن الجهاز نفسه سليم.",
      en: "Understand the sample probe, sample line, filter, regulator, flow indicator and conditioning system—and why an analyser can read incorrectly even when its sensor is healthy."
    },
    warning: {
      ar: "قد تحتوي العينة على غاز سام أو قابل للاشتعال أو تحت ضغط أو حرارة. لا تفتح fittings أو drains ولا توجه sample vent إلى الجو دون تصميم وموافقة HSE وإجراء الموقع؛ استخدم طريقة إعادة/تصريف العينة المعتمدة.",
      en: "The sample may be toxic, flammable, pressurised or hot. Do not open fittings/drains or route sample vents to atmosphere without approved design, HSE review and site procedure; use the engineered sample return/disposal arrangement."
    },
    sections: [
      {
        heading: { ar: "أجزاء نظام العينة", en: "Sample-system building blocks" },
        points: {
          ar: [
            "Sample probe يأخذ عينة ممثلة من نقطة العملية؛ موقعه واتجاهه ونوعه يؤثرون في تمثيل العينة.",
            "Sample line تنقل العينة؛ طولها وقطرها ومادتها ودرجة حرارتها تؤثر في التأخير والامتصاص والتكاثف.",
            "Filter/conditioning يزيل جسيمات أو يضبط حرارة/رطوبة/ضغط العينة بما يتوافق مع analyzer؛ لا يتجاوز عنصراً بسبب انسداد قبل معرفة وظيفته.",
            "Pressure regulator وflow controller وflow meter يضبطون ظروف دخول العينة ضمن حدود الشركة المصنعة.",
            "Calibration gas inlet وsample return/vent يجب أن يتبعوا الرسم المعتمد ومواصفة المواد؛ ليست كل نقاط vent آمنة للتصريف المباشر."
          ],
          en: [
            "The sample probe draws a representative sample from the process; location, orientation and design affect representativeness.",
            "The sample line transports the sample. Length, bore, material and temperature influence delay, adsorption and condensation.",
            "Filters/conditioning remove particles or adjust sample temperature, moisture and pressure to suit the analyser; never bypass an element before understanding its function.",
            "Pressure regulators, flow controllers and flow meters maintain inlet conditions within manufacturer limits.",
            "Calibration-gas inlets and sample returns/vents must follow approved drawings and material specifications; not every vent is safe for direct atmospheric discharge."
          ]
        }
      },
      {
        heading: { ar: "أسباب شائعة لقراءة غير صحيحة", en: "Common causes of incorrect readings" },
        points: {
          ar: [
            "تسرب يدخل هواءً أو يطلق العينة، أو joint غير محكم يسبب قراءة منخفضة أو غير مستقرة.",
            "انسداد filter أو probe أو sample line يغير التدفق وزمن الاستجابة وقد يجعل العينة غير ممثلة.",
            "تكاثف أو تغير درجة الحرارة قد يغير تركيب العينة أو يسبب تلفاً أو تأخيراً؛ راجع dew point ومتطلبات trace heating.",
            "ضغط أو flow غير صحيح عند analyzer قد يسبب reading غير مستقرة أو alarms؛ لا تضبط flow خارج range الخاص بالموديل.",
            "عدم توافق مادة tubing أو seal مع الغاز قد يسبب امتصاصاً أو تفاعلاً أو تسرباً، خاصةً في تراكيز ppm."
          ],
          en: [
            "A leak can admit air or release sample gas; a poor joint may create low or unstable readings.",
            "A blocked filter, probe or sample line changes flow and response time and may make the sample non-representative.",
            "Condensation or temperature change can alter sample composition, cause damage or add delay; check dew point and heat-tracing requirements.",
            "Incorrect pressure or flow at the analyser may create unstable readings or alarms; never set flow outside model limits.",
            "Incompatible tubing or seal materials can cause adsorption, reaction or leakage, especially at ppm concentrations."
          ]
        }
      },
      {
        heading: { ar: "اختبار غاز المعايرة", en: "Calibration-gas checks" },
        points: {
          ar: [
            "استخدم غازاً معتمداً ومعلوماً ومناسباً للمجال والـ sensor technology، مع شهادة وتركيز وتاريخ صلاحية واضح.",
            "ظروف test gas من حيث flow والضغط ودرجة الحرارة قد يلزم أن تقارب ظروف sample gas حسب دليل analyzer.",
            "إذا كان النظام يملك filter أو cooler أو conditioning path، يحدد دليل الموديل هل يمر gas من خلالها أم يصل مباشرة إلى analyzer.",
            "لا ترفع ضغط test gas عشوائياً؛ قد يتضرر sample pump أو الحساس أو regulator.",
            "سجل as-found قبل أي adjustment ثم as-left بعده، مع نوع الغاز والتركيز والضغط والتدفق وظروف الاختبار."
          ],
          en: [
            "Use certified, known test gas suitable for the range and sensor technology, with traceable concentration and valid expiry.",
            "Test-gas flow, pressure and temperature may need to approximate sample-gas conditions as specified by the analyser manual.",
            "Where filters, coolers or conditioning paths exist, the model manual defines whether test gas should pass through them or enter the analyser directly.",
            "Never increase test-gas pressure arbitrarily; the sample pump, sensor or regulator may be damaged.",
            "Record as-found before adjustment and as-left afterwards, including gas type/concentration, pressure, flow and test conditions."
          ]
        }
      }
    ],
    sources: [
      { title: "Endress+Hauser — OXY5500 Gas Analyzer Sample Conditioning System Manual", url: "https://bdih-download.endress.com/files/DLA/005056A500261EDE8DA2EA17AE285DD1/BA02196CEN_0223.pdf" },
      { title: "Endress+Hauser / SICK — GMS800 Operating Instructions (test-gas conditions)", url: "https://bdih-download.endress.com/files/DLA/005056A500261FD08096AA14A9331AFF/8029920_YL20_OI_GMS800_en_V2-1_2016-02_EHS.pdf" }
    ]
  },
  {
    id: "analog-io-modules",
    title: { ar: "بطاقات PLC/DCS وقياس Analog I/O", en: "PLC/DCS analog I/O modules" },
    summary: {
      ar: "تمييز 2-wire و4-wire transmitters، active/passive inputs، اختيار current/voltage mode، wire-break diagnostics، channel status وتحويل raw counts إلى engineering value.",
      en: "Distinguish two- and four-wire transmitters, active/passive inputs, current/voltage modes, wire-break diagnostics, channel status and raw-count scaling to engineering values."
    },
    warning: {
      ar: "لا تنقل الأسلاك أو تغيّر channel configuration أو تجسّر أطرافاً على بطاقة I/O وهي موصولة بالطاقة دون إجراء الموقع. رقم الطرف ونوع التغذية والعزل والتوصيل تختلف بين الموديلات والوحدات.",
      en: "Do not move wiring, change channel configuration or jumper terminals on an energised I/O module without the site procedure. Terminal numbers, supply, isolation and wiring differ by module and model."
    },
    sections: [
      {
        heading: { ar: "افهم نوع القناة قبل التوصيل", en: "Identify the channel before wiring" },
        points: {
          ar: [
            "2-wire loop-powered transmitter يأخذ الطاقة من نفس حلقة التيار، لذلك يجب فهم مصدر loop supply ومسار الرجوع عبر مدخل التيار.",
            "4-wire transmitter غالباً يملك تغذية منفصلة عن خرج الإشارة؛ لا توصل التغذية إلى طرف AI قبل مراجعة مخطط الموديل.",
            "Active input قد يوفّر تغذية للحلقة، وPassive input يحتاج مصدراً خارجياً؛ المصطلحات والتوصيلات تختلف بين المصنعين.",
            "بطاقة AI قد تقبل current أو voltage أو RTD/TC، لكن اختيار mode الخاطئ يسبب قيمة غير صحيحة أو عدم قراءة الإشارة.",
            "تحقق من channel isolation وcommon reference وmaximum common-mode voltage؛ لا تفترض أن كل قناة معزولة عن الأخرى."
          ],
          en: [
            "A two-wire loop-powered transmitter receives power through the same current loop, so identify the loop supply and current return path through the input.",
            "A four-wire transmitter commonly has a separate power supply and signal output; do not land its supply on an AI terminal without the module wiring diagram.",
            "An active input may provide loop power, while a passive input requires an external source. Terminology and circuits vary by vendor.",
            "An AI module may support current, voltage, RTD or thermocouple modes; the wrong mode can produce incorrect values or no signal.",
            "Check channel isolation, common reference and maximum common-mode voltage. Do not assume every channel is isolated."
          ]
        }
      },
      {
        heading: { ar: "التشخيص من البطاقة إلى الـ DCS", en: "Diagnose from the card to the DCS" },
        points: {
          ar: [
            "اقرأ channel diagnostics وmodule status وLEDs وdiagnostic buffer قبل فك الأسلاك؛ قد يظهر wire break أو short circuit أو over/under-range.",
            "Wire-break detection في بعض وحدات Siemens متاح فقط على مجال 4–20 mA بسبب live-zero؛ لكن thresholds وإمكانية التفعيل تختلف حسب نوع البطاقة.",
            "راجع channel type/range وfilter/integration time وHART configuration وchannel address في المشروع المعتمد.",
            "قارن التيار المقاس عند نقطة اختبار مسموحة مع raw input value ثم scaled PV في PLC/DCS؛ افحص كل تحويل على حدة.",
            "تأكد من LRV/URV والوحدة واتجاه التحويل والـ overflow/underflow limits؛ لا تصلح اختلاف scaling بتغيير مرسل الحقل دون إثبات السبب."
          ],
          en: [
            "Read channel diagnostics, module status, LEDs and diagnostic buffer before disconnecting wires; faults may include wire break, short circuit and over/under-range.",
            "On some Siemens modules, wire-break detection is available only for 4–20 mA because of live-zero; thresholds and enablement vary by module.",
            "Verify channel type/range, filter or integration time, HART configuration and channel address in the approved project.",
            "Compare measured current at an approved test point with the raw input value and then the scaled PLC/DCS PV; inspect each conversion separately.",
            "Confirm LRV/URV, units, conversion direction and overflow/underflow limits. Do not correct a scaling mismatch by changing the field transmitter without proving the cause."
          ]
        }
      },
      {
        heading: { ar: "خطوات تحقق وتوثيق", en: "Verification and records" },
        points: {
          ar: [
            "استخدم I/O list وloop diagram وmodule manual الخاص برقم الكتالوج والـ firmware الفعلي.",
            "قارن نوع transmitter wiring مع الرسم: 2-wire/4-wire، مصدر التغذية، القطبية، barrier/isolator ونقاط shield/earth.",
            "اختبر قناة I/O فقط ضمن تصريح الاختبار ونطاقه؛ لا تستخدم force أو simulation على قناة مرتبطة بحماية دون موافقة رسمية.",
            "سجل raw value وengineering PV والـ quality/status والـ alarm state والـ channel diagnostics قبل وبعد الإصلاح.",
            "بعد الاختبار أزل مصدر المحاكاة وjumper والـ force وتأكد مستقلاً من عودة القناة للوضع الطبيعي."
          ],
          en: [
            "Use the approved I/O list, loop diagram and module manual for the exact catalog number and firmware.",
            "Compare transmitter wiring with the drawing: two-/four-wire, supply source, polarity, barrier/isolator and shield/earth terminations.",
            "Test an I/O channel only within the permit and approved scope. Never force or simulate a protection-related channel without formal authorisation.",
            "Record raw value, engineering PV, quality/status, alarm state and channel diagnostics before and after repair.",
            "After testing, remove simulation sources, jumpers and forces, then independently confirm the channel is restored to normal."
          ]
        }
      }
    ],
    sources: [
      { title: "Siemens — S7-1200 System Manual, analog signal modules and wiring", url: "https://cache.industry.siemens.com/dl/files/940/109772940/att_1002391/v1/s71200_system_manual_en-US_en-US.pdf" },
      { title: "Siemens — Analog Value Processing Function Manual (wire-break diagnostics)", url: "https://cache.industry.siemens.com/dl/files/094/67989094/att_57770/v1/s71500_analog_value_processing_manual_en-US_en-US.pdf" },
      { title: "Siemens — Analog input modules and diagnostics", url: "https://sieportal.siemens.com/en-ww/products-services/10147551" }
    ]
  },
  {
    id: "hazardous-area-is",
    title: { ar: "المناطق الخطرة وEx وIntrinsic Safety", en: "Hazardous areas, Ex and intrinsic safety" },
    summary: {
      ar: "قراءة تصنيف المنطقة وشهادة الجهاز وطرق الحماية، وفهم علاقة field device بالـ barrier أو galvanic isolator، ومتطلبات مطابقة الدائرة ذات السلامة الذاتية.",
      en: "Read area classification and equipment certificates, understand protection concepts and the relationship between a field device and its barrier or galvanic isolator, and verify intrinsic-safety circuit compatibility."
    },
    warning: {
      ar: "هذا الموضوع لا يسمح بتركيب أو فتح أو اختبار معدة Ex اعتماداً على شرح مختصر. يجب أن ينفذ العمل أشخاص مؤهلون وفق شهادة الجهاز وcontrol drawing وIEC 60079-14 وإجراءات الموقع وتصريح العمل.",
      en: "This overview does not authorise installation, opening or testing Ex equipment from a short guide. Work must be done by competent personnel using the equipment certificate, control drawing, IEC 60079-14 and site permit."
    },
    sections: [
      {
        heading: { ar: "ما الذي تعنيه Zone وEx marking؟", en: "Understand zones and Ex marking" },
        points: {
          ar: [
            "تصنيف Zone يصف احتمال وجود جو قابل للانفجار ومدته؛ الغاز والغبار لهما تصنيفات مختلفة. راجع hazardous-area dossier المعتمد.",
            "Ex marking يحدد نوع الحماية ومجموعة الغاز/الغبار ودرجة الحرارة ومستوى الحماية EPL ونطاقات البيئة؛ يجب أن تتوافق مع منطقة التركيب.",
            "طرق الحماية مثل Ex d وEx e وEx i ليست بدائل متساوية؛ لكل طريقة شروط تصميم وفحص وصيانة مختلفة.",
            "تحقق من ambient temperature range وIP rating ومادة enclosure وgland type وأي special conditions تحمل اللاحقة X في الشهادة.",
            "لا تستنتج Zone من اسم الموقع أو من وجود أجهزة Ex مجاورة؛ ارجع إلى classification drawing المعتمد."
          ],
          en: [
            "A Zone classification describes the likelihood and duration of an explosive atmosphere; gas and dust use different classifications. Refer to the approved hazardous-area dossier.",
            "Ex marking identifies protection concept, gas/dust group, temperature class, Equipment Protection Level and environmental limits; all must suit the installation area.",
            "Protection concepts such as Ex d, Ex e and Ex i are not interchangeable; each has different design, inspection and maintenance requirements.",
            "Check ambient-temperature range, IP rating, enclosure material, gland type and any certificate special conditions marked with an X suffix.",
            "Never infer the Zone from the site name or nearby Ex equipment; use the approved area-classification drawing."
          ]
        }
      },
      {
        heading: { ar: "Barrier وIntrinsic Safety", en: "Barriers and intrinsic safety" },
        points: {
          ar: [
            "Intrinsic Safety يحد طاقة الدائرة بحيث لا تشعل الجو الخطر ضمن شروط الشهادة والحساب؛ لا يعني أن كل جهاز منخفض الجهد آمن ذاتياً.",
            "Zener barrier يعتمد عناصر تحديد الجهد/التيار ومسار تأريض مصمم؛ أما galvanic isolator فيوفر عزلاً وفق تصميمه. لا تستبدل أحدهما بالآخر دون مراجعة هندسية.",
            "طابق بيانات associated apparatus مع field device: Uo ≤ Ui وIo ≤ Ii وPo ≤ Pi، مع التحقق من شروط C وL المسموح بها بعد احتساب الكابل.",
            "تحقق من gas group وEx ia/ib/ic وEPL وzone applicability وشروط التركيب في شهادة كل طرف والـ control drawing.",
            "افصل دوائر IS عن non-IS حسب متطلبات الفصل والمسافات والمسارات والتعريف اللوني المعتمد؛ لا تخلط الأسلاك في terminal block غير مخصص."
          ],
          en: [
            "Intrinsic safety limits circuit energy so it cannot ignite the hazardous atmosphere under certificate and calculation conditions; low voltage alone does not make a circuit intrinsically safe.",
            "A Zener barrier uses voltage/current-limiting components and a designed earth path; a galvanic isolator provides isolation according to its design. Do not substitute one for the other without engineering review.",
            "Match associated apparatus to the field device: Uo ≤ Ui, Io ≤ Ii and Po ≤ Pi, then verify allowable capacitance and inductance including cable contributions.",
            "Check gas group, Ex ia/ib/ic, EPL, Zone applicability and installation conditions in each device certificate and control drawing.",
            "Segregate IS from non-IS circuits according to separation, routing, identification and approved colour-code requirements; do not mix them in an unsuitable terminal block."
          ]
        }
      },
      {
        heading: { ar: "فحص وصيانة دون افتراضات", en: "Inspection and maintenance without assumptions" },
        points: {
          ar: [
            "طابق Tag وmodel وserial number وcertificate number وprotection marking مع قائمة المعدات المعتمدة.",
            "تحقق من cable gland والـ stopping plug والـ enclosure cover وthread engagement وgasket وأي sealing requirements طبقاً للـ certificate.",
            "لا تفتح enclosure أو تفصل connector في منطقة خطرة وهو energized إلا إذا أجازت الشهادة والإجراء ذلك صراحةً.",
            "بعد أي تعديل، يجب تحديث documentation وEx inspection records وcontrol drawing وإدارة التغيير وفق نظام الموقع.",
            "IEC 60079-14:2024 يتناول تصميم واختيار وتركيب المعدات والفحص الأولي؛ IEC 60079-11:2023 يحدد متطلبات أجهزة ودوائر intrinsic safety، مع مراعاة التصحيحات/التفسيرات الحالية."
          ],
          en: [
            "Match tag, model, serial number, certificate number and protection marking to the approved equipment schedule.",
            "Inspect cable glands, stopping plugs, enclosure covers, thread engagement, gaskets and sealing requirements according to the certificate.",
            "Do not open an enclosure or disconnect a connector in a hazardous area while energised unless the certificate and procedure explicitly permit it.",
            "After any change, update documentation, Ex inspection records, control drawings and management-of-change records under site rules.",
            "IEC 60079-14:2024 covers design, selection, installation and initial inspection; IEC 60079-11:2023 specifies intrinsic-safety apparatus/circuits, subject to current corrigenda and interpretation sheets."
          ]
        }
      }
    ],
    sources: [
      { title: "IEC — IEC 60079-14:2024, electrical installation design, selection and inspection", url: "https://webstore.iec.ch/en/publication/66049" },
      { title: "IEC — IEC 60079-11:2023, intrinsic safety (corrected 2026)", url: "https://webstore.iec.ch/en/publication/60654" },
      { title: "Rockwell Automation — Zener Barrier Technical Data (IS circuit segregation and control drawings)", url: "https://literature.rockwellautomation.com/idc/groups/literature/documents/td/937-td003_-en-p.pdf" }
    ]
  },
  {
    id: "instrument-air",
    title: { ar: "منظومة Instrument Air وجودة الهواء", en: "Instrument air system and air quality" },
    summary: {
      ar: "تتبع مصدر الهواء من compressor إلى receiver وdryer وfilters وheader وFRL ثم positioner/actuator، وفهم تأثير الماء والزيت والجسيمات والضغط على أداء الأجهزة الهوائية.",
      en: "Trace air from compressor through receiver, dryer, filters, header and FRL to the positioner/actuator, and understand how water, oil, particles and pressure affect pneumatic instruments."
    },
    warning: {
      ar: "لا تفك fittings أو filter bowls أو tubing وهي مضغوطة، ولا تستخدم الأكسجين أو غازاً غير معتمد بدل instrument air. قبل الصيانة اعزل الضغط وفرغه وفق إجراء الموقع؛ وضع الفشل للصمام يجب أن يكون معروفاً قبل عزل الهواء.",
      en: "Do not loosen fittings, filter bowls or tubing under pressure, and never substitute oxygen or an unapproved gas for instrument air. Isolate and depressurise under site procedure; know the valve fail action before isolating air."
    },
    sections: [
      {
        heading: { ar: "مكونات الشبكة ووظيفتها", en: "System components and functions" },
        points: {
          ar: [
            "Compressor يرفع ضغط الهواء؛ aftercooler وmoisture separator يزيلان جزءاً من الحرارة والماء قبل المعالجة اللاحقة.",
            "Air receiver يقلل تذبذب الضغط ويوفر حجماً احتياطياً؛ حالة drain وcorrosion وpressure protection مهمة.",
            "Dryer يخفض water content/dew point؛ نوعه وقدرته يجب أن يناسبان أقل درجة حرارة يمكن أن تتعرض لها الشبكة.",
            "Prefilter/coalescing/particulate filters تزيل جسيمات أو قطرات الزيت/الماء بحسب تصميم المرحلة؛ فرق الضغط مؤشر على الانسداد.",
            "Regulator أو filter-regulator قرب الجهاز يضبط ضغط التغذية المحلي؛ لا ترفع الضغط فوق الحد المسموح للمشغل أو الـ positioner."
          ],
          en: [
            "The compressor raises air pressure; the aftercooler and moisture separator remove heat and part of the water before downstream treatment.",
            "The air receiver reduces pressure fluctuations and provides stored volume; drains, corrosion and pressure protection matter.",
            "The dryer lowers water content/dew point; its type and capacity must suit the lowest temperature the network may experience.",
            "Prefilters, coalescing and particulate filters remove particles or oil/water aerosols according to the stage design; differential pressure helps indicate blockage.",
            "A local regulator or filter-regulator sets device supply pressure. Never raise it above the actuator or positioner rating."
          ]
        }
      },
      {
        heading: { ar: "ما الذي تقيسه جودة الهواء؟", en: "What defines air quality?" },
        points: {
          ar: [
            "ISO 8573-1 يصنف نقاوة الهواء المضغوط بالنسبة إلى particle وwater وoil؛ لذلك تكتب فئة الجودة بثلاثة أرقام بترتيب هذه الملوثات.",
            "Pressure dew point يجب أن يكون مناسباً لأقل حرارة يتعرض لها الخط لتجنب التكاثف أو التجمد؛ القيمة المطلوبة حسب مواصفة المشروع ودليل الأجهزة.",
            "الزيت قد يفسد seals أو positioner ويؤثر في حساسات أو عمليات تحتاج هواءً خالياً من الزيت؛ راجع مواصفات كل مكون.",
            "الأتربة والجسيمات قد تسد nozzle/relay أو orifice دقيقاً؛ لا تعتمد على وجود فلتر عام واحد لإثبات نظافة الهواء عند الجهاز.",
            "لا تنقل قيمة particle size أو dew point من manual لموديل معين كأنها معيار لجميع المحطات؛ المواصفة تتحدد حسب التصميم."
          ],
          en: [
            "ISO 8573-1 classifies compressed-air purity for particles, water and oil; the three class numbers are written in that order.",
            "Pressure dew point must suit the lowest temperature seen by the line to prevent condensation or freezing; the required value comes from the project specification and device manuals.",
            "Oil can damage seals or positioners and affect equipment/processes requiring oil-free air; check each component's specification.",
            "Dust and particles can block fine nozzles, relays or orifices. One general filter does not prove clean air at the device.",
            "Do not copy particle-size or dew-point values from one model manual as universal plant requirements; the design sets the specification."
          ]
        }
      },
      {
        heading: { ar: "تشخيص مشاكل الهواء عند الصمام", en: "Diagnosing air problems at a valve" },
        points: {
          ar: [
            "قارن header pressure مع pressure عند regulator ومع pressure عند positioner أثناء الحركة؛ static pressure وحده قد يخفي restriction.",
            "ارتفاع filter differential pressure أو وجود ماء في bowl قد يشير إلى تحميل الفلتر أو فشل التصريف/التجفيف.",
            "تسرب الهواء قد يظهر كاستهلاك مرتفع أو عدم ثبات actuator؛ استخدم طريقة كشف التسرب المعتمدة دون تقريب اليد من منافذ الضغط.",
            "إذا كان الصمام بطيئاً أو لا يصل إلى setpoint، قارن supply pressure وpositioner output وtravel feedback والـ diagnostics قبل تعديل calibration.",
            "قبل عزل الهواء، اعرف هل actuator spring-return أو double-acting وما وضع الفشل؛ قد تتحرك المعدة فجأة عند فقد التغذية."
          ],
          en: [
            "Compare header pressure with regulator pressure and positioner pressure during movement; static pressure alone may hide a restriction.",
            "High filter differential pressure or water in a bowl may indicate filter loading or failed drainage/drying.",
            "Air leakage may appear as high consumption or unstable actuator behaviour. Use the approved leak-detection method and keep hands away from pressurised outlets.",
            "For a slow valve or failure to reach setpoint, compare supply pressure, positioner output, travel feedback and diagnostics before changing calibration.",
            "Before isolating air, identify whether the actuator is spring-return or double-acting and know its fail position; the equipment may move suddenly on supply loss."
          ]
        }
      }
    ],
    sources: [
      { title: "ISO — ISO 8573-1:2010, compressed-air contaminants and purity classes", url: "https://www.iso.org/standard/46418.html" },
      { title: "Emerson/Biffi — Actuator Installation, Operation and Maintenance Manual (air quality)", url: "https://www.emerson.com/is/content/emerson/it/final-control/shared-assets/biffi/installation-and-maintenance-instructions/documents/biffi-algas-version-base-qa-manual-operator-actuators-en-us-11452550.pdf" },
      { title: "Bürkert — Safety Manual, installation and instrument-air requirements", url: "https://www.burkert.com/en/content/download/333604/file/MA6013-SafetyManua-EU-EN.pdf?id=MAN0000000000000001000469533EN-" }
    ]
  },
  {
    id: "sis-proof-testing",
    title: { ar: "SIS / ESD وProof Test", en: "SIS / ESD and proof testing" },
    summary: {
      ar: "فهم Sensor → Logic Solver → Final Element، وSIF وSRS وCause & Effect وProof Test وbypass management، ولماذا لا يجوز اختبار وظيفة حماية كأنها حلقة قياس عادية.",
      en: "Understand sensor → logic solver → final element, SIF, SRS, Cause & Effect, proof testing and bypass management—and why a safety function must not be treated like an ordinary measurement loop."
    },
    warning: {
      ar: "لا تفرض I/O أو تتجاوز interlock أو تعطل trip أو تحرك صمام حماية دون تصريح وإدارة bypass ومراجعة مخاطر وموافقة مسؤول السلامة/العملية. هذا الدليل تعليمي ولا يعطي إجراء Proof Test تشغيلياً.",
      en: "Never force I/O, bypass an interlock, inhibit a trip or move a safety valve without authorisation, bypass management, risk review and safety/process-owner approval. This guide is educational and is not an operational proof-test procedure."
    },
    sections: [
      {
        heading: { ar: "مكونات وظيفة السلامة", en: "Safety-function architecture" },
        points: {
          ar: [
            "SIF وظيفة محددة لتقليل خطر معروف؛ قد تتكون من sensor أو مجموعة sensors وlogic solver وعنصر نهائي مثل صمام أو contactor.",
            "SIS هو النظام الذي ينفذ وظيفة أو أكثر من SIF؛ لا تساوِ بين SIS وDCS أو نظام الإنذار العادي.",
            "SRS يحدد متطلبات كل وظيفة: ظروف الطلب، safe state، الاستجابة المطلوبة، setpoints، زمن الاستجابة والاختبارات.",
            "SIL يرتبط بمتطلبات خفض المخاطر وPFDavg/PFH على مستوى SIF ضمن دورة الحياة، وليس ملصقاً عاماً يجعل أي جهاز آمناً تلقائياً.",
            "IEC 61511 يربط المواصفات والتصميم والتركيب والتشغيل والصيانة والاختبار وإدارة التغيير ضمن Safety Lifecycle."
          ],
          en: [
            "A SIF is a defined risk-reduction function. It may include one or more sensors, a logic solver and a final element such as a valve or contactor.",
            "An SIS implements one or more SIFs; do not equate an SIS with a DCS or an ordinary alarm system.",
            "The SRS defines each function's requirements: demand conditions, safe state, required response, setpoints, response time and tests.",
            "SIL relates to risk-reduction requirements and PFDavg/PFH at SIF level through the lifecycle; it is not a generic label that automatically makes any device safe.",
            "IEC 61511 links specification, design, installation, operation, maintenance, testing and change management through the safety lifecycle."
          ]
        }
      },
      {
        heading: { ar: "ما الذي يثبته Proof Test؟", en: "What does a proof test demonstrate?" },
        points: {
          ar: [
            "Proof test مصمم لكشف أعطال خطرة غير مكتشفة بواسطة diagnostics العادية، وفق تغطية الاختبار المحددة في الحساب والإجراء.",
            "قد يشمل المسار من حساس field عبر logic solver إلى final element؛ اختبار الحساس وحده لا يثبت اكتمال وظيفة SIF.",
            "نوع الاختبار والفاصل الزمني والـ coverage والـ acceptance criteria تحددها SRS وتصميم SIL وإجراء المصنع والموقع.",
            "لا تستخدم نسبة تغطية أو interval من دليل جهاز آخر؛ القيم تتغير حسب الموديل والتهيئة والاختبار والـ bypass architecture.",
            "سجل نتيجة كل جزء، الأعطال المستخرجة، الإصلاح، إعادة الاختبار، مدة bypass وأي انحراف عن الاختبار المخطط."
          ],
          en: [
            "A proof test is designed to reveal dangerous undetected failures not found by normal diagnostics, according to the test coverage in the design calculation and procedure.",
            "It may cover the path from field sensor through logic solver to final element; testing only the sensor does not prove the complete SIF.",
            "Test type, interval, coverage and acceptance criteria are defined by the SRS, SIL design, manufacturer and site procedure.",
            "Never copy a coverage percentage or interval from another device manual; values depend on model, configuration, test and bypass architecture.",
            "Record each part's result, revealed failures, repair, retest, bypass duration and any deviation from the planned test."
          ]
        }
      },
      {
        heading: { ar: "إدارة الاختبار والـ Bypass", en: "Test governance and bypass control" },
        points: {
          ar: [
            "راجع SRS وCause & Effect وproof-test procedure وloop diagrams وbypass register قبل تحديد test boundary.",
            "يجب أن يكون لكل bypass أو inhibit مبرر وموافقة ومدة ومسؤول ووسيلة تعويضية/mitigation حسب تقييم المخاطر.",
            "نسّق مع غرفة التحكم والعمليات وحدد تأثير الاختبار على المعدة وعلى وظائف الحماية الأخرى قبل البدء.",
            "بعد الاختبار تحقق مستقلاً من إزالة test leads والـ jumpers والـ forces وإلغاء inhibits وعودة final element إلى وضعه المعتمد.",
            "أي تعديل في logic أو setpoint أو device configuration يخضع لإدارة التغيير والتحقق/الاعتماد، وليس إصلاحاً ميدانياً سريعاً."
          ],
          en: [
            "Review the SRS, Cause & Effect, proof-test procedure, loop diagrams and bypass register before defining the test boundary.",
            "Every bypass/inhibit needs a reason, approval, time limit, owner and compensating mitigation as required by the risk assessment.",
            "Coordinate with operations and the control room; define the impact on the asset and other protective functions before starting.",
            "After testing, independently verify test leads, jumpers and forces are removed, inhibits are cleared and the final element is returned to its approved state.",
            "Changes to logic, setpoints or device configuration require management of change and verification/approval, not a quick field adjustment."
          ]
        }
      }
    ],
    sources: [
      { title: "IEC — Functional safety in process industry, IEC TR 61511-0:2018", url: "https://preview.sist.si/sist-preview/100851/fa313b70755d4e27ba5ba1c2cdc4e1a9/IEC-TR-61511-0-2018.pdf" },
      { title: "ISA — ANSI/ISA-61511-2:2018 application guidance", url: "https://www.isa.org/standard/isa-61511-2" },
      { title: "ISA — ISA-TR84.00.04-2020 implementation guidance", url: "https://www.isa.org/standard/isa-tr84-00-04-1" }
    ]
  }
  ,
  {
    id: "pid-reading",
    title: { ar: "قراءة مخططات P&ID وفهم رموز الأجهزة", en: "Reading P&IDs and instrument symbols" },
    summary: {
      ar: "منهج عملي لقراءة علاقة العملية والأنابيب والأجهزة والصمامات وأنظمة التحكم، مع التمييز بين PFD وP&ID وLoop Diagram وعدم استخراج توصيلات طرفية من مخطط لا يوضحها.",
      en: "A practical method for reading process, piping, instruments, valves and control relationships while distinguishing PFDs, P&IDs and loop diagrams. Do not infer terminal wiring from a drawing that does not contain it."
    },
    warning: {
      ar: "استخدم أحدث نسخة معتمدة من الرسم ورقم المراجعة. رموز وأرقام Tag قد تتبع معيار الموقع أو مشروعه؛ لا تفترض أن كل شركة تستخدم نفس الترميز. لا تنفذ عزلاً أو تغييراً اعتماداً على P&ID وحده.",
      en: "Use the latest approved drawing and revision. Tagging may follow site or project conventions; never assume every plant uses identical conventions. Do not isolate or modify equipment from a P&ID alone."
    },
    sections: [
      {
        heading: { ar: "ابدأ بعنوان الرسم ومعلوماته", en: "Start with the drawing title block" },
        points: {
          ar: [
            "تحقق من اسم الوحدة والمنطقة ورقم الرسم ورقم الصفحة والمراجعة والتاريخ وحالة الاعتماد قبل تفسير أي رمز.",
            "راجع Legend وSymbol Key وملاحظات المشروع؛ فهي تحدد الرموز والاختصارات والاستثناءات المستخدمة في هذه الحزمة.",
            "تأكد أن الرسم خاص بالوحدة والمعدة الصحيحتين، وأنه ليس نسخة قديمة أو رسماً تعليمياً غير معتمد."
          ],
          en: [
            "Confirm unit, area, drawing number, sheet number, revision, date and approval status before interpreting symbols.",
            "Read the legend, symbol key and project notes; they define symbols, abbreviations and project-specific exceptions.",
            "Verify the drawing belongs to the correct unit and equipment and is not obsolete or an unapproved teaching sketch."
          ]
        }
      },
      {
        heading: { ar: "تتبع العملية والأنابيب", en: "Trace the process and piping" },
        points: {
          ar: [
            "ابدأ من المعدة أو خط العملية، ثم اتبع اتجاه الجريان والأسهم وأرقام الخطوط ومقاسات الأنابيب ومواصفات الخدمة.",
            "ميّز بين خط العملية وخط الإشارة الهوائي أو الكهربائي أو الرقمي؛ نوع الخط ورمزه يحددان معنى الاتصال.",
            "راجع صمامات العزل والتحكم وBypass وDrain وVent ونقاط السحب، لكن لا تستنتج وضع الصمام الطبيعي إلا من الرمز والملاحظات المعتمدة."
          ],
          en: [
            "Start at the process equipment or line and follow flow arrows, line numbers, pipe sizes and service specifications.",
            "Distinguish process piping from pneumatic, electrical and digital signal lines; line styles carry different meanings.",
            "Identify isolation, control, bypass, drain, vent and tapping points, but infer normal valve position only from approved symbols and notes."
          ]
        }
      },
      {
        heading: { ar: "اقرأ Tag ووظيفة الجهاز", en: "Read the tag and instrument function" },
        points: {
          ar: [
            "اقرأ حروف تعريف الوظيفة ورقم الحلقة وفق Legend المعتمد؛ لا تعتمد على حفظ الحروف وحده دون مراجعة معيار المشروع.",
            "ميّز بين المتغير المقاس ووظيفة الجهاز: قد يستخدم DP Transmitter لقياس التدفق أو المستوى أو فرق ضغط مرشح حسب توصيله وخدمة العملية.",
            "تتبع علاقة Sensor وTransmitter وIndicator وController وAlarm وFinal Control Element دون افتراض أن كل الوظائف جهاز مادي مستقل."
          ],
          en: [
            "Read function letters and loop number using the approved legend; do not rely on memorized letters without checking project rules.",
            "Separate the measured variable from the instrument function: a DP transmitter may serve flow, level or filter differential pressure depending on its process connections and service.",
            "Trace sensor, transmitter, indicator, controller, alarm and final control element without assuming every function is a separate physical device."
          ]
        }
      },
      {
        heading: { ar: "متى تحتاج رسماً آخر؟", en: "Know when another drawing is required" },
        points: {
          ar: [
            "استخدم Loop Diagram لتفاصيل مكونات الحلقة والربط الكهربائي والهوائي ومصادر الطاقة وأطراف التوصيل التي يعرضها الرسم.",
            "استخدم Hook-up وInstallation Drawings لتفاصيل التركيب الميكانيكي والأنابيب والدعامات والملحقات.",
            "استخدم Wiring Diagram وTerminal Plan وCable Schedule لتأكيد أرقام الأطراف والكابلات والقطبية والتأريض؛ لا تخمّنها من P&ID."
          ],
          en: [
            "Use the loop diagram for loop components, electrical/pneumatic interconnections, energy sources and terminals actually shown there.",
            "Use hook-up and installation drawings for mechanical mounting, tubing, supports and accessories.",
            "Use wiring diagrams, terminal plans and cable schedules to confirm terminal numbers, cables, polarity and grounding; never guess these from a P&ID."
          ]
        }
      },
      {
        heading: { ar: "تمرين قراءة آمن", en: "A safe reading exercise" },
        points: {
          ar: [
            "اختر حلقة قياس واحدة من رسم تدريبي أو نسخة مصرح بها، واكتب Tag والخدمة والمتغير والوحدة والمدى إن كانت البيانات موجودة.",
            "ارسم مساراً مفاهيمياً من نقطة القياس إلى عنصر التحكم، ثم علّم كل معلومة تحتاج إلى Loop Diagram أو Datasheet لتأكيدها.",
            "قارن تفسيرك مع Legend وLoop Diagram وInstrument Index، وسجّل الاختلافات كسؤال هندسي لا كتصحيح ميداني ذاتي."
          ],
          en: [
            "Choose one measurement loop from a training drawing or an authorised copy; record tag, service, variable, unit and range where stated.",
            "Sketch a conceptual path from measurement point to control element and mark every item requiring a loop diagram or datasheet for confirmation.",
            "Cross-check the interpretation against the legend, loop diagram and instrument index; record discrepancies for engineering clarification, not unilateral field correction."
          ]
        }
      }
    ],
    sources: [
      { title: "ISA — ANSI/ISA-5.1-2024, Instrumentation and Control: Symbols and Identification", url: "https://www.isa.org/standard/isa-5-1" },
      { title: "ISA — ISA-5.4, Instrument Loop Diagrams", url: "https://www.isa.org/standard/isa-5-4" },
      { title: "ISA — Understanding Loop Diagrams and Process Loop Sheets", url: "https://www.isa.org/web/acom/article/understanding-loop-diagrams-process-loop-sheets" }
    ]
  },
  {
    id: "instrument-commissioning",
    title: { ar: "تجهيز وتشغيل أجهزة القياس Commissioning", en: "Instrumentation commissioning workflow" },
    summary: {
      ar: "سير عمل من مراجعة الوثائق واستلام الجهاز إلى الفحص والتركيب والتحقق من الحلقة والتوثيق والتسليم، مع فصل مسؤوليات الأجهزة والعمليات والكهرباء والتحكم.",
      en: "A workflow from document review and receipt through inspection, installation, loop verification, records and handover, with clear boundaries between instrumentation, operations, electrical and control teams."
    },
    warning: {
      ar: "هذا دليل تخطيطي وتعليمي وليس تصريح عمل أو إجراء تشغيل للموقع. يلزم اتباع إجراءات الشركة والموقع والتصاريح والعزل LOTO وتقييم المخاطر وموافقة غرفة التحكم، خصوصاً في SIS وESD وFire & Gas والمناطق الخطرة.",
      en: "This is an educational planning guide, not a permit or site operating procedure. Follow company/site procedures, permits, LOTO, risk assessment and control-room approval, especially for SIS, ESD, Fire & Gas and hazardous areas."
    },
    sections: [
      {
        heading: { ar: "مراجعة ما قبل العمل", en: "Pre-commissioning document review" },
        points: {
          ar: [
            "اجمع أحدث P&ID وLoop Diagram وInstrument Index وDatasheet وHook-up وWiring Diagram وI/O List وCause & Effect عند انطباقه.",
            "تحقق من Tag وManufacturer وModel وSerial/Order Code والـ firmware والاتصالات والمواد ومدى القياس مقابل مستندات المشروع.",
            "تأكد من اكتمال التصاريح وتقييم المخاطر وحدود العزل والتنسيق مع العمليات وغرفة التحكم وتحديد الشخص المخول بإعادة الخدمة."
          ],
          en: [
            "Collect current P&IDs, loop diagrams, instrument index, datasheets, hook-ups, wiring diagrams, I/O lists and Cause & Effect where applicable.",
            "Verify tag, manufacturer, model, serial/order code, firmware, communications, materials and measurement range against project documents.",
            "Confirm permits, risk assessment, isolation boundaries, operations/control-room coordination and the person authorised to return the loop to service."
          ]
        }
      },
      {
        heading: { ar: "الاستلام والفحص", en: "Receipt and inspection" },
        points: {
          ar: [
            "افحص التغليف والتلف والصدأ والرطوبة والملصق والـ nameplate والملحقات وشهادات المعايرة والمواد المطلوبة للمشروع.",
            "طابق الموديل والـ options والـ process connection والـ electrical entry والـ hazardous-area marking مع Datasheet وPurchase Specification.",
            "سجّل النواقص أو الضرر أو اختلاف الموديل كـ punch item؛ لا تستبدل جزءاً أو تغير إعداداً دون اعتماد."
          ],
          en: [
            "Inspect packaging, damage, corrosion, moisture, labels, nameplate, accessories, calibration certificates and project-required materials.",
            "Match model, options, process connection, electrical entry and hazardous-area marking to the datasheet and purchase specification.",
            "Record shortages, damage or model mismatches as punch items; do not substitute parts or change settings without approval."
          ]
        }
      },
      {
        heading: { ar: "التركيب والفحص الميكانيكي", en: "Installation and mechanical checks" },
        points: {
          ar: [
            "تحقق من الموقع والاتجاه والدعم وسهولة الوصول والاهتزاز والحرارة والتصريف والحماية البيئية وفق تعليمات الموديل والرسم المعتمد.",
            "راجع العملية والوصلات والـ manifold والـ impulse tubing والـ root valves وفق Hook-up وP&ID؛ لا تفتح وصلة عملية أو خط نبض مضغوط.",
            "تحقق من التأريض والـ bonding وCable Gland وIP/Ex requirements وفق شهادة الجهاز ومخطط الموقع، ولا تفترض أن شكل الغلاف يثبت صلاحية Ex."
          ],
          en: [
            "Check location, orientation, support, accessibility, vibration, temperature, drainage and environmental protection against the model instructions and approved drawing.",
            "Review process connections, manifold, impulse tubing and root valves against the hook-up and P&ID; never open a pressurised process or impulse connection.",
            "Verify grounding, bonding, cable glands and IP/Ex requirements against device certification and site drawings; enclosure appearance does not prove Ex suitability."
          ]
        }
      },
      {
        heading: { ar: "التحقق الكهربائي والوظيفي", en: "Electrical and functional verification" },
        points: {
          ar: [
            "تحقق من نوع الإشارة والتغذية والقطبية والـ loop load والـ barrier/isolator وI/O channel حسب Loop Diagram وDatasheet.",
            "افحص الاستمرارية والعزل فقط عندما يسمح الإجراء وبعد فصل الأجهزة الإلكترونية الحساسة حسب تعليمات المصنع؛ لا تطبق Megger على جهاز موصول دون تصريح واضح.",
            "نفّذ Loop Check مع فريق التحكم والعمليات باستخدام وسيلة اختبار معتمدة، وسجّل As-found وAs-left وقراءات كل نقطة ونتيجة الإنذارات حسب الإجراء."
          ],
          en: [
            "Verify signal type, supply, polarity, loop load, barrier/isolator and I/O channel against the loop diagram and datasheet.",
            "Perform continuity or insulation tests only when authorised and with sensitive electronics disconnected as instructed by the manufacturer; never megger a connected instrument without explicit approval.",
            "Complete the loop check with controls and operations using approved test equipment; record as-found/as-left values, each point and alarm results per procedure."
          ]
        }
      },
      {
        heading: { ar: "الإعداد والمعايرة", en: "Configuration and calibration" },
        points: {
          ar: [
            "اقرأ إعدادات الجهاز الحالية أولاً وسجّل Tag وRange وUnits وLRV/URV وDamping وOutput وProtocol قبل أي تغيير.",
            "قارن الإعدادات مع Datasheet وI/O List وControl Narrative؛ لا تستخدم قيم جهاز مشابه كبديل عن بيانات هذا الموديل.",
            "نفّذ Verification أو Calibration فقط بإجراء معتمد ومراجع قياس صالحة وحدود قبول محددة؛ افصل بين التحقق وSensor Trim وAnalog Output Trim."
          ],
          en: [
            "Read and record existing tag, range, units, LRV/URV, damping, output and protocol before making any change.",
            "Compare configuration with the datasheet, I/O list and control narrative; never substitute values from a similar device.",
            "Perform verification or calibration only with an approved procedure, valid reference standards and defined acceptance limits; distinguish verification from sensor trim and analog-output trim."
          ]
        }
      },
      {
        heading: { ar: "التسليم وإغلاق الملاحظات", en: "Handover and punch closure" },
        points: {
          ar: [
            "تأكد من إزالة أدوات الاختبار والـ temporary jumpers والـ test leads وإلغاء forces/inhibits المصرح بها وإعادة الأغطية والأختام حسب الإجراء.",
            "اطلب تحققاً مستقلاً من حالة الحلقة والإنذارات والـ interlocks ووضع Final Element قبل إعلان الجاهزية، مع عدم اختبار وظائف الحماية خارج خطة الاختبار المعتمدة.",
            "سلّم Calibration Certificates وLoop Check Sheets وConfiguration Records وPunch List وAs-built redlines وسجلات الانحرافات والتوقيعات المطلوبة."
          ],
          en: [
            "Confirm test equipment, temporary jumpers and test leads are removed, authorised forces/inhibits are cleared and covers/seals are restored per procedure.",
            "Obtain independent verification of loop status, alarms, interlocks and final-element state before declaring readiness; do not test protection functions outside the approved test plan.",
            "Hand over calibration certificates, loop-check sheets, configuration records, punch list, as-built redlines, deviations and required sign-offs."
          ]
        }
      }
    ],
    sources: [
      { title: "ISA — Understanding Loop Diagrams and Process Loop Sheets", url: "https://www.isa.org/web/acom/article/understanding-loop-diagrams-process-loop-sheets" },
      { title: "OSHA — The Control of Hazardous Energy (Lockout/Tagout)", url: "https://www.osha.gov/laws-regs/regulations/standardnumber/1910/1910.147" },
      { title: "IEC — IEC 61511 Functional safety for the process industry sector", url: "https://webstore.iec.ch/en/publication/60766" }
    ]
  }

];

if (typeof window !== "undefined") window.InstrumentationFieldGuides = FIELD_GUIDES;
if (typeof module !== "undefined" && module.exports) module.exports = FIELD_GUIDES;

(function initFieldGuides() {
  if (typeof document === "undefined") return;
  const host = document.getElementById("fieldGuideList");
  const search = document.getElementById("guideSearch");
  if (!host || !search) return;

  const escapeHtml = value => String(value).replace(/[&<>"']/g, char => ({
    "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;"
  })[char]);
  const currentLang = () => document.documentElement.lang === "en" ? "en" : "ar";
  let activeGuideId = null;
  document.getElementById("recordDialog")?.addEventListener("close", () => { activeGuideId = null; });
  const openGuide = id => {
    const guide = FIELD_GUIDES.find(item => item.id === id);
    const dialog = document.getElementById("recordDialog");
    const content = document.getElementById("recordDialogContent");
    const title = document.getElementById("recordDialogTitle");
    if (!guide || !dialog || !content || typeof dialog.showModal !== "function") return;
    const lang = currentLang();
    activeGuideId = id;
    const sources = (guide.sources || []).map(source =>
      '<a href="' + escapeHtml(source.url) + '" target="_blank" rel="noopener noreferrer">' +
      escapeHtml(source.title) + ' ↗</a>'
    ).join("");
    const sections = guide.sections.map((section, index) =>
      '<section class="guide-detail-section"><h3><span>' + String(index + 1).padStart(2,"0") +
      '</span>' + escapeHtml(section.heading[lang]) + '</h3><ul>' +
      section.points[lang].map(point => '<li>' + escapeHtml(point) + '</li>').join("") +
      '</ul></section>'
    ).join("");
    content.dataset.contentType = "field-guide";
    delete content.dataset.tag;
    content.innerHTML =
      '<article class="guide-dialog-record">' +
      '<header class="guide-dialog-heading"><small>' + escapeHtml(guide.id.toUpperCase()) +
      '</small><h2>' + escapeHtml(guide.title[lang]) + '</h2><p>' +
      escapeHtml(guide.summary[lang]) + '</p></header>' +
      '<div class="guide-dialog-sections">' + sections + '</div>' +
      '<aside class="guide-warning"><b>' + (lang === "ar" ? "حدود السلامة" : "Safety boundary") +
      '</b><p>' + escapeHtml(guide.warning[lang]) + '</p></aside>' +
      '<section class="guide-dialog-sources"><h3>' +
      (lang === "ar" ? "المراجع الفنية" : "Technical references") +
      '</h3>' + sources + '</section></article>';
    if (title) title.textContent = guide.title[lang];
    if (!dialog.open) dialog.showModal();
  };

  const render = () => {
    const lang = currentLang();
    document.querySelectorAll("[data-guide-ar][data-guide-en]").forEach(el => {
      el.textContent = el.getAttribute("data-guide-" + lang);
    });
    const placeholder = search.getAttribute("data-guide-placeholder-" + lang);
    if (placeholder) search.placeholder = placeholder;
    const query = search.value.trim().toLocaleLowerCase();
    const rows = FIELD_GUIDES.filter(guide => {
      const haystack = [
        guide.title.ar, guide.title.en, guide.summary.ar, guide.summary.en,
        ...guide.sections.flatMap(section => [
          section.heading.ar, section.heading.en,
          ...section.points.ar, ...section.points.en
        ])
      ].join(" ").toLocaleLowerCase();
      return !query || haystack.includes(query);
    });

    host.innerHTML = rows.map(guide =>
      '<article class="field-guide-card" id="guide-' + escapeHtml(guide.id) + '">' +
      '<div class="guide-card-head"><small>' + escapeHtml(guide.id.toUpperCase()) + '</small>' +
      '<h3>' + escapeHtml(guide.title[lang]) + '</h3><p>' +
      escapeHtml(guide.summary[lang]) + '</p></div>' +
      '<div class="guide-card-meta">' + guide.sections.length + ' ' +
      (lang === "ar" ? "محاور تفصيلية" : "technical sections") + ' · ' +
      (guide.sources || []).length + ' ' + (lang === "ar" ? "مراجع" : "references") +
      '</div><button type="button" class="guide-open-button" data-open-guide="' +
      escapeHtml(guide.id) + '">' +
      (lang === "ar" ? "فتح الدليل الكامل" : "Open full guide") + ' <span aria-hidden="true">↗</span>' +
      '</button></article>'
    ).join("") || '<p class="empty">' +
      (lang === "ar" ? "لا توجد نتائج مطابقة." : "No matching guides.") + "</p>";

    host.querySelectorAll("[data-open-guide]").forEach(button => {
      button.addEventListener("click", () => openGuide(button.dataset.openGuide));
    });
  };

  search.addEventListener("input", render);
  if (typeof MutationObserver !== "undefined") {
    new MutationObserver(() => {
      render();
      const content = document.getElementById("recordDialogContent");
      if (activeGuideId && content?.dataset.contentType === "field-guide") openGuide(activeGuideId);
    }).observe(document.documentElement, { attributes: true, attributeFilter: ["lang"] });
  }
  render();
})();
