"use strict";
(() => {
  const root = window;
  const groups = {
    pressure:{ar:"مرسلات الضغط",en:"Pressure transmitters"},
    temperature:{ar:"مرسلات الحرارة",en:"Temperature transmitters"},
    level:{ar:"مرسلات المستوى",en:"Level transmitters"},
    flow:{ar:"مرسلات وعدادات التدفق",en:"Flow transmitters & meters"},
    analysis:{ar:"مرسلات التحليل",en:"Analytical transmitters"}
  };
  const defs = [
    {id:"pressure-pt",group:"pressure",visual:"pressure",smart:true},
    {id:"pressure-pdt",group:"pressure",visual:"dp",smart:true},
    {id:"temperature-tt",group:"temperature",visual:"temperature",smart:true},
    {id:"level-lt-radar",group:"level",visual:"radar",smart:true},
    {id:"level-lt-gwr",group:"level",visual:"gwr",smart:true},
    {id:"level-lt-ult",group:"level",visual:"ultrasonic",smart:true},
    {id:"level-lt-dp",group:"level",visual:"dp-level",smart:true},
    {id:"flow-ft-mag",group:"flow",visual:"mag",smart:true},
    {id:"flow-ft-coriolis",group:"flow",visual:"coriolis",smart:true},
    {id:"flow-ft-vortex",group:"flow",visual:"vortex",smart:true},
    {id:"flow-ft-dp",group:"flow",visual:"dp-flow",smart:true},
    {id:"flow-ft-turb",group:"flow",visual:"turbine",smart:false},
    {id:"flow-ft-ult",group:"flow",visual:"ultrasonic-flow",smart:true},
    {id:"flow-ft-thermal",group:"flow",visual:"thermal",smart:true},
    {id:"analysis-ait-ph",group:"analysis",visual:"analytical",smart:true},
    {id:"analysis-ait-cond",group:"analysis",visual:"analytical",smart:true},
    {id:"analysis-ait-o2",group:"analysis",visual:"analytical",smart:true}
  ];
  const tr = (ar,en) => ({ar,en});
  const diagnostics = {
    "pressure-pt":[
      [tr("لا توجد إشارة أو 0 mA","No signal or 0 mA"),tr("فقد تغذية الحلقة، قطبية معكوسة، سلك مفتوح، حمل زائد أو عطل خرج.","Lost loop supply, reversed polarity, open wiring, excessive load or output fault."),tr("افحص الرسم، التغذية والقطبية والجهد على أطراف المرسل والحمل من نقاط اختبار آمنة. قارن خرج المرسل ومدخل AI.","Check drawing, supply, polarity, terminal voltage and load from safe test points. Compare transmitter output with AI input."),tr("أصلح سبب الحلقة أو التغذية وفق مخطط الموديل؛ لا تستبدل المرسل قبل إثبات أن المشكلة منه.","Correct the loop/supply fault to the model diagram; do not replace the transmitter until the fault is isolated to it.")],
      [tr("قراءة ثابتة أو لا تتغير","Fixed or unchanging reading"),tr("مدخل AI عالق، impulse line مسدود، إعداد damping كبير، أو العملية نفسها ثابتة.","AI input frozen, blocked impulse line, excessive damping, or a genuinely steady process."),tr("قارن local PV مع DCS، وافحص status/diagnostic ووجود تغير حقيقي عند العملية دون فتح خط حي.","Compare local PV with DCS; check status/diagnostics and whether the process actually changes without opening a live line."),tr("حدد موضع التوقف بين العملية والمرسل والحلقة والـ AI؛ لا تجرِ trim لمعالجة انسداد أو مشكلة عملية.","Locate where the value stops changing—process, transmitter, loop or AI. Never trim to hide a blockage or process issue.")],
      [tr("الخرج مشبع أو خارج 4–20 mA","Output saturated or outside 4–20 mA"),tr("PV خارج المجال، LRV/URV غير صحيحين، alarm/fail output أو قياس ضغط غير مناسب.","PV outside range, incorrect LRV/URV, alarm/fail output, or unsuitable pressure measurement."),tr("اقرأ status وrange وunits وLRV/URV وalarm configuration من شاشة الجهاز أو HART إن كان مدعوماً.","Read status, range, units, LRV/URV and alarm configuration locally or through HART if supported."),tr("قارن بالإجراء والـ datasheet المعتمدين؛ صحح الإعداد فقط بعد موافقة وإثبات رقم الموديل.","Compare with approved procedure and datasheet; change configuration only after authorization and exact-model verification.")],
      [tr("القراءة تهتز أو تنحرف","Noisy or drifting measurement"),tr("نبض ضغط، اهتزاز ميكانيكي، تسرب، تكاثف/انسداد، grounding أو تغير حرارة.","Pressure pulsation, mechanical vibration, leakage, condensation/blockage, grounding or temperature change."),tr("راجع ظروف العملية والتثبيت والأنابيب والكابل والتأريض والـ diagnostics قبل تعديل damping.","Review process conditions, mounting, impulse lines, cable, grounding and diagnostics before changing damping."),tr("عالج السبب الفيزيائي أولاً؛ لا ترفع damping لإخفاء تذبذب قد يكون حقيقياً.","Correct the physical cause first; do not increase damping to conceal a potentially real process fluctuation.")]
    ],
    "pressure-pdt":[
      [tr("DP يساوي صفراً رغم وجود فرق ضغط","DP reads zero despite a real differential"),tr("Equalizing path مفتوح، خطا HP/LP متصلان خطأ، خطوط مسدودة أو نقطة السحب غير مناسبة.","Equalizing path open, HP/LP crossed, blocked impulse lines or incorrect tapping arrangement."),tr("تحقق من تعريف HP/LP من العلامات والرسم، وحالة الخطوط والمانيفولد وفق الإجراء المعتمد فقط.","Verify HP/LP markings and approved drawing, then line/manifold condition strictly under the approved procedure."),tr("لا تتبع ترتيب صمامات عام؛ اطلب إجراء الموقع الخاص بالمانيفولد والخدمة.","Do not follow a generic valve sequence; use the site procedure for that manifold and service.")],
      [tr("تدفق محسوب غير صحيح","Incorrect calculated flow"),tr("Square root محسوب مرتين أو غير مطبق، مدى DP خاطئ، أو بيانات العنصر الأولي غير صحيحة.","Square root applied twice or omitted, incorrect DP range, or wrong primary-element data."),tr("تتبع مكان الحساب في المرسل أو PLC/DCS وقارن configuration مع datasheet وحساب الـ orifice.","Trace where square-root extraction occurs in transmitter or PLC/DCS and compare configuration with the datasheet/orifice calculation."),tr("صحح جهة واحدة فقط ضمن إدارة التغيير؛ لا تغير scaling أثناء تشغيل حي دون تصريح.","Correct only the intended calculation point under change control; do not alter live scaling without authorization.")],
      [tr("انحراف صفر أو فرق بعد الصيانة","Zero shift or post-maintenance bias"),tr("رأس سائل مختلف في impulse lines، تسرب، هواء/غاز محبوس أو اختلاف ارتفاع.","Unequal liquid head, leakage, trapped gas/air or elevation difference."),tr("قارن تركيب الخطين والارتفاع والسائل وحرارة الخدمة وسجل As-found قبل أي تعديل.","Compare both line routings, elevation, fill fluid and service temperature; record as-found before any adjustment."),tr("عالج سبب التركيب وفق الرسم؛ zero trim فقط إذا أثبت الاختبار وبإجراء الموديل الحاجة إليه.","Correct installation cause to the drawing; zero trim only when testing and the exact-model procedure justify it.")],
      [tr("قيمة DP غير مستقرة","Unstable DP value"),tr("نبضات، انسداد جزئي، تسرب، اهتزاز أنابيب أو تغير كثافة/حالة المائع.","Pulsation, partial blockage, leakage, tubing vibration or changing fluid density/phase."),tr("افحص ظروف العملية ومسارات الضغط والدعم والتسرب من دون فك أو فتح أي خط مضغوط.","Check process conditions, impulse paths, supports and leakage without loosening or opening a pressurized line."),tr("صعّد للمشرف إذا تطلب الفحص عزل العملية أو فتح المانيفولد.","Escalate when inspection requires process isolation or manifold opening.")]
    ],
    "temperature-tt":[
      [tr("Sensor open / burnout","Sensor open / burnout"),tr("RTD أو thermocouple مقطوع، طرف مرتخٍ، كابل تالف أو اختيار نوع دخل خاطئ.","Open RTD/thermocouple, loose terminal, damaged cable or wrong input type."),tr("اقرأ status، طابق نوع الحساس وعدد الأسلاك/نوع TC والقطبية، وافحص الاستمرارية بعد العزل.","Read status, match sensor type and wire count/TC polarity, and check continuity after isolation."),tr("أصلح التوصيل أو استبدل الحساس المطابق؛ لا تغير burnout direction عشوائياً.","Repair wiring or replace with a matching sensor; do not change burnout direction arbitrarily.")],
      [tr("قراءة الحرارة منحرفة","Temperature reading biased"),tr("Pt100 بدل Pt1000، 2/3/4-wire غير مطابق، نوع TC خاطئ أو CJC غير صحيح.","Pt100/Pt1000 mismatch, wrong 2/3/4-wire setup, wrong TC type or incorrect CJC."),tr("تحقق من لوحة المجس ومخطط الرأس ونوع الدخل والوحدة والمدى وتعويض الوصلة الباردة.","Check probe nameplate, head diagram, input type, units, range and cold-junction compensation."),tr("طابق إعداد المرسل مع الحساس الفعلي؛ تحقق بمصدر RTD/TC معاير قبل trim.","Match transmitter setup to the actual sensor; verify with a calibrated RTD/TC source before any trim.")],
      [tr("الإشارة تتذبذب","Signal fluctuates"),tr("تلامس ضعيف، رطوبة، EMI، تأريض غير مناسب أو حساس في مكان لا يمثل العملية.","Loose contact, moisture, EMI, poor grounding or sensor placement not representative of the process."),tr("قارن قراءة الحساس عند الأطراف مع قيمة المرسل، افحص shield routing والـ grounding حسب الرسم.","Compare sensor measurement at terminals with transmitter PV; inspect shield routing and grounding per drawing."),tr("عالج الكابل/التركيب أو ظروف القياس قبل تغيير filtering.","Correct cable, installation or measurement conditions before changing filtering.")],
      [tr("الخرج لا يطابق مجال الحرارة","Output does not match temperature span"),tr("LRV/URV أو الوحدات أو linearization غير صحيحين.","Incorrect LRV/URV, units or linearization."),tr("قارن مدى الحرارة المعتمد مع إعدادات المرسل ومدخل DCS واختبر نقاطاً معتمدة بمصدر معاير.","Compare approved temperature range with transmitter and DCS settings; test approved points using a calibrated source."),tr("صحح scaling وفق ورقة البيانات المعتمدة وسجل As-found/As-left.","Correct scaling against the approved datasheet and record as-found/as-left.")]
    ],
    "level-lt-radar":[
      [tr("Echo lost / no level","Echo lost / no level"),tr("هوائي متسخ، تكاثف، عائق في مسار الشعاع، تركيب غير صحيح أو خصائص وسط ضعيفة للصدى.","Dirty antenna, condensation, obstruction, poor mounting or weak echo conditions."),tr("افحص diagnostics/echo curve إن توفرت، nozzle والعوائق والتراكم من منطقة آمنة، وقارن مع قياس مستقل معتمد.","Check diagnostics/echo curve where available, nozzle, obstructions and buildup from a safe location; compare with an approved independent measurement."),tr("نظف أو غيّر موقع التركيب فقط وفق تصريح وإجراء المصنع؛ لا تنشئ false-echo map عشوائياً.","Clean or alter mounting only under permit and manufacturer procedure; do not create a false-echo map arbitrarily.")],
      [tr("Level jumps or follows wrong surface","Level jumps or follows wrong surface"),tr("False echo من internals، رغوة/اضطراب، مرجع هندسي خاطئ أو إعدادات tank geometry غير مطابقة.","False echo from internals, foam/turbulence, incorrect reference or tank geometry setup."),tr("قارن Echo profile وblocking distance وreference point مع رسم الخزان وبيانات التركيب.","Compare echo profile, blocking distance and reference point with tank drawings and installation data."),tr("اعتمد إعداداً خاصاً بالموديل والخزان؛ لا تنسخ Empty/Full من جهاز آخر.","Use model- and tank-specific settings; never copy Empty/Full from another instrument.")],
      [tr("Distance correct but Level wrong","Distance appears correct but level is wrong"),tr("Tank height/reference datum أو اتجاه الحساب أو offset غير صحيح.","Incorrect tank height/reference datum, calculation direction or offset."),tr("تحقق من نقطة القياس المرجعية وارتفاع الخزان وقيمة offset والوحدات في الرسم المعتمد.","Verify reference point, tank height, offset and units against approved drawings."),tr("صحح الهندسة بعد مراجعة الرسم، ثم وثق القراءة قبل وبعد التعديل.","Correct geometry only after drawing review, then record readings before and after.")]
    ],
    "level-lt-gwr":[
      [tr("Probe echo unstable","Probe echo unstable"),tr("تراكم على المسبار، تلامس الجدار، مسبار غير مناسب أو اضطراب واجهة المنتج.","Probe buildup, wall contact, unsuitable probe or disturbed product interface."),tr("تحقق من طول ونوع المسبار وتثبيته وخصائص الوسط وقراءة echo diagnostics للموديل.","Check probe type/length, support, product properties and model-specific echo diagnostics."),tr("لا تقص أو تبدل المسبار قبل مطابقة كود الطلب والحدود الميكانيكية.","Do not cut or replace the probe without matching order code and mechanical limits.")],
      [tr("Reading always high/low","Reading consistently high/low"),tr("Probe length أو reference point أو interface/dielectric configuration غير مطابق.","Probe length, reference point or interface/dielectric configuration mismatch."),tr("طابق بيانات المسبار وكود الموديل وارتفاع الخزان ونقطة الصفر مع الرسم.","Match probe data, model code, tank height and zero reference to drawings."),tr("استخدم إعدادات المصنع الدقيقة؛ لا تعتمد على مظهر المسبار وحده.","Use exact manufacturer configuration; do not rely on probe appearance alone.")]
    ],
    "level-lt-ult":[
      [tr("Echo weak or fluctuating","Echo weak or fluctuating"),tr("رغوة، بخار، تكاثف، اضطراب، سطح مائل أو زاوية تركيب خاطئة.","Foam, vapour, condensation, turbulence, sloped surface or wrong mounting angle."),tr("تحقق من اتجاه الحساس ومسافة الحجب وحالة الوجه والجو فوق السطح وecho status.","Check sensor orientation, blocking distance, face condition, vapour space and echo status."),tr("حسّن موقع التركيب وفق دليل الموديل؛ لا ترفع المدى خارج مواصفاته.","Improve mounting per model manual; do not extend range beyond its specification.")],
      [tr("Near-zero or full-scale output","Near-zero or full-scale output"),tr("السطح داخل blocking distance أو مستوى خارج المدى أو فقد صدى.","Surface inside blocking distance, level out of range or lost echo."),tr("قارن المسافة الفعلية مع dead zone وfull range وقيم fail/hold configuration.","Compare actual distance with dead zone, full range and fail/hold configuration."),tr("راجع اختيار الجهاز وموقعه والـ range قبل تغيير fail behaviour.","Review device selection, mounting and range before changing fail behaviour.")]
    ],
    "level-lt-dp":[
      [tr("Level offset after filling","Level offset after filling"),tr("Density mismatch، wet/dry leg غير صحيح، capillary head أو خطأ في LRV/URV.","Density mismatch, incorrect wet/dry leg, capillary head or wrong LRV/URV."),tr("راجع P&ID وdatasheet وارتفاع نقاط السحب وكثافة التصميم ونوع الرجل المرجعية.","Review P&ID, datasheet, tapping elevations, design density and reference-leg type."),tr("أعد حساب range على أساس التصميم المعتمد؛ لا تستخدم ارتفاع الخزان وحده.","Recalculate range from approved design; tank height alone is insufficient.")],
      [tr("DP reading slowly changes with temperature","DP reading drifts with temperature"),tr("تغير كثافة السائل أو حرارة fill fluid أو capillary temperature effects.","Liquid density changes, fill-fluid temperature or capillary temperature effects."),tr("قارن ظروف الحرارة والارتفاع وحالة remote seals مع وثائق المصنع.","Compare temperature/elevation conditions and remote-seal configuration against manufacturer documents."),tr("اطلب مراجعة seal system إذا كان التأثير غير مقبول؛ لا تفصل capillary.","Request seal-system review if the effect is unacceptable; never separate the capillary.")]
    ],
    "flow-ft-mag":[
      [tr("Empty pipe / no flow indication","Empty pipe / no flow indication"),tr("الأنبوب غير ممتلئ، الموصلية أقل من الحد، اتجاه/تأريض أو توصيل الأقطاب غير صحيح.","Pipe not full, conductivity below limit, incorrect direction/grounding or electrode connection."),tr("تحقق من حالة امتلاء الأنبوب ومادة البطانة والموصلية والتأريض وقراءة diagnostics.","Verify full-pipe condition, liner, conductivity, grounding and diagnostics."),tr("عالج التركيب أو توافق الوسط وفق دليل Promag/الموديل؛ لا ترفع Empty Pipe threshold عشوائياً.","Correct installation or process compatibility per exact manual; do not change empty-pipe threshold arbitrarily.")],
      [tr("Output noisy or low","Output noisy or low"),tr("فقاعات، تأريض ضعيف، تلوث الأقطاب، بطانة غير مناسبة أو straight run غير كافٍ.","Bubbles, poor grounding, coated electrodes, incompatible liner or inadequate straight run."),tr("افحص grounding rings/bonding وحالة الأقطاب وشروط التركيب مع عزل مناسب.","Check grounding rings/bonding, electrode condition and installation requirements under safe isolation."),tr("عالج السبب الميكانيكي/الكهربائي وراجع خصائص السائل قبل المعايرة.","Correct mechanical/electrical cause and fluid properties before calibration.")]
    ],
    "flow-ft-coriolis":[
      [tr("Zero instability","Zero instability"),tr("الجريان لم يتوقف تماماً، اهتزاز خارجي، إجهاد مواسير أو أنبوب غير مثبت كما يطلب الموديل.","Flow not fully stopped, external vibration, piping stress or incorrect support."),tr("تحقق من ظروف no-flow الحقيقية وsupport وvibration وzero diagnostics قبل طلب zero verification.","Verify true no-flow conditions, supports, vibration and zero diagnostics before a zero verification."),tr("نفذ Zero Verification فقط ضمن إيقاف معتمد وإجراء الشركة؛ لا تغير zero أثناء الجريان.","Perform zero verification only during approved no-flow conditions and manufacturer procedure; never zero while flowing.")],
      [tr("Density/flow reading abnormal","Density/flow reading abnormal"),tr("غاز محبوس، جريان ثنائي الطور، ترسب داخل الأنبوب أو اختيار اتجاه/حجم غير صحيح.","Entrained gas, two-phase flow, tube buildup or wrong orientation/size selection."),tr("قارن density وdrive gain وtube diagnostics وظروف العملية مع مواصفات الموديل.","Compare density, drive gain, tube diagnostics and process conditions with model specifications."),tr("اعالج جودة الجريان/التركيب أو نظافة الأنبوب بإجراء معتمد؛ لا تخمّن حدود drive gain.","Correct flow/installation or tube cleanliness under an approved procedure; do not guess drive-gain limits.")]
    ],
    "flow-ft-dp":[
      [tr("Flow off-scale","Flow off-scale"),tr("DP range أو orifice data أو line pressure غير صحيح أو overrange.","Incorrect DP range, orifice data, line pressure or overrange."),tr("طابق bore/beta ratio وrange والوحدات وتعويضات الضغط والكثافة مع شهادة الحساب.","Match bore/beta ratio, range, units and pressure/density compensation to the calculation certificate."),tr("أصلح البيانات المعتمدة من المصمم/المهندس؛ لا تختَر beta أو Cd بالتخمين.","Correct design-approved data with the responsible engineer; never guess beta or Cd.")],
      [tr("Flow reads 0 or unstable","Flow reads zero or unstable"),tr("انسداد/تسرب impulse line أو غاز/سائل محبوس أو reversed HP/LP.","Blocked/leaking impulse line, trapped gas/liquid or reversed HP/LP."),tr("تحقق من التسلسل الميكانيكي والخطوط والمانيفولد من الرسومات وإجراء الموقع.","Check physical arrangement, impulse lines and manifold against drawings and site procedure."),tr("لا تفتح manifold أو تعيد ترتيب الصمامات أثناء ضغط العملية دون تصريح وعزل.","Do not open the manifold or change valve positions under process pressure without permit and isolation.")]
    ],
    "flow-ft-vortex":[
      [tr("تدفق منخفض أو لا توجد قراءة","Low flow or no reading"),tr("التدفق أقل من حد القياس، Reynolds غير مناسب، أو الدوامات ضعيفة بسبب ظروف المائع.","Flow below meter limit, unsuitable Reynolds regime or weak vortex shedding for the fluid conditions."),tr("قارن الحد الأدنى للتدفق والموديل وظروف الكثافة/اللزوجة والـ diagnostics.","Compare minimum flow, model, density/viscosity conditions and diagnostics."),tr("تحقق من اختيار المدى وموقع التركيب وفق الدليل؛ لا ترفع الحساسية خارج مواصفات المصنع.","Verify sizing and installation against the manual; do not increase sensitivity beyond manufacturer limits.")],
      [tr("الخرج يتأثر بالاهتزاز","Output affected by vibration"),tr("اهتزاز الأنابيب أو دعم غير كافٍ أو pulse detection noise.","Pipe vibration, poor support or pulse-detection noise."),tr("قارن الاهتزاز عندما لا يوجد تدفق وافحص دعم الأنابيب والقراءة التشخيصية.","Compare vibration under no-flow conditions; inspect pipe supports and diagnostics."),tr("عالج مصدر الاهتزاز أو أعد تقييم التقنية مع المهندس؛ لا تضع damping لإخفاء الخلل.","Correct vibration or reassess the technology with engineering; do not mask the fault with damping.")]
    ],
    "flow-ft-turb":[
      [tr("نبضات مفقودة أو تدفق أقل من المتوقع","Missing pulses or low indicated flow"),tr("دوار/محامل متآكلة، شوائب، flow profile مضطرب، أو التقاط نبضات/توصيل خاطئ.","Worn rotor/bearings, debris, disturbed flow profile or pulse-pickup/wiring issue."),tr("تحقق من pulse output وfrequency، اتجاه السهم، حالة المرشح، ومدى التدفق المعتمد.","Check pulse output/frequency, flow arrow, filter condition and approved flow range."),tr("أي فحص ميكانيكي يتطلب عزل الخط وتفريغه؛ استخدم دليل الموديل ولا تفك تحت الضغط.","Mechanical inspection requires line isolation and depressurization; use the exact manual and never dismantle under pressure.")],
      [tr("قراءة تتذبذب مع اللزوجة أو السرعة","Reading varies with viscosity or speed"),tr("اللزوجة خارج مجال المعايرة، سرعة منخفضة، أو نظام التوربين غير مناسب للخدمة.","Viscosity outside calibration range, low velocity or unsuitable turbine design for the service."),tr("راجع fluid properties وminimum/maximum flow والـ K-factor المعتمد وشهادة القياس.","Review fluid properties, minimum/maximum flow, approved K-factor and meter certificate."),tr("لا تغير K-factor أو scaling بالتخمين؛ ارجع إلى شهادة المعايرة والوثيقة المعتمدة.","Never guess K-factor or scaling; use the calibration certificate and approved documentation.")]
    ],
    "flow-ft-ult":[
      [tr("لا توجد قراءة صوتية مستقرة","No stable ultrasonic reading"),tr("تلامس الحساس ضعيف، coupling gel جاف، مكان التركيب غير مناسب، أو فقاعات/مواد صلبة.","Poor transducer coupling, dried gel, unsuitable mounting location or bubbles/solids."),tr("تحقق من نوع clamp-on/inline، أبعاد الأنبوب وسماكته ومادته، ترتيب الحساسات وجودة الإشارة.","Verify clamp-on/inline type, pipe size/wall/material, sensor spacing and signal quality."),tr("أعد التركيب حسب دليل الجهاز ومعجون الاقتران المعتمد؛ لا تقدر المسافة بين الحساسات من النظر.","Reinstall using the exact manual and approved coupling compound; do not estimate sensor spacing by eye.")],
      [tr("اتجاه التدفق أو قيمته غير منطقية","Flow direction or value implausible"),tr("ترتيب upstream/downstream معكوس، بيانات pipe غير صحيحة، أو فقاعات/جريان ثنائي الطور.","Reversed upstream/downstream arrangement, incorrect pipe data or bubbles/two-phase flow."),tr("طابق اتجاه الأسهم وبيانات الأنبوب والوسط ودرجة الحرارة والـ diagnostics.","Match arrows, pipe data, medium, temperature and diagnostics."),tr("صحح بيانات الإعداد وفق القياسات الفعلية والرسم؛ إذا تعذر ثبات الإشارة راجع ملاءمة التقنية.","Correct setup from measured pipe data and drawings; reassess technology suitability if the signal remains unstable.")]
    ],
    "flow-ft-thermal":[
      [tr("القراءة تختلف بعد تغيير نوع الغاز","Reading changes after gas composition changes"),tr("خاصية الغاز الحرارية أو تركيبه لا تطابق gas calibration المستخدم.","Gas thermal properties or composition differ from the gas calibration."),tr("طابق نوع الغاز والتركيب والوحدات والضغط والحرارة مع شهادة الموديل.","Match gas type/composition, units, pressure and temperature to the model certificate."),tr("استخدم gas calibration الصحيح أو أعد اختيار الجهاز بواسطة مهندس العملية؛ لا تعمم الهواء على كل الغازات.","Use the correct gas calibration or have engineering reassess selection; air calibration cannot be assumed for all gases.")],
      [tr("انحراف بسبب الأوساخ أو الرطوبة","Drift due to contamination or moisture"),tr("طبقة على الحساس، رطوبة/زيت، أو تغير ظروف التركيب والسرعة.","Sensor coating, moisture/oil or changed installation and velocity conditions."),tr("راجع diagnostics وظروف الغاز والفلتر وموقع القياس وإجراء التنظيف المخصص للموديل.","Review diagnostics, gas conditions, filter, mounting and model-specific cleaning procedure."),tr("لا تلمس عنصر التسخين أو تنظفه بمواد غير موصى بها؛ اتبع إجراءات المصنع والعزل.","Do not touch the heated element or use unapproved cleaners; follow manufacturer and isolation procedures.")]
    ],
    "analysis-ait-ph":[
      [tr("pH drifts or responds slowly","pH drifts or responds slowly"),tr("Electrode aging, glass contamination, reference junction blockage or poor temperature compensation.","Electrode aging, glass contamination, blocked reference junction or poor temperature compensation."),tr("Check sensor condition, buffer expiry, temperature compensation and calibration records.","Check sensor condition, buffer expiry, temperature compensation and calibration records."),tr("Clean/replace electrode and calibrate only with approved buffers and exact analyzer procedure.","Clean/replace electrode and calibrate only with approved buffers and exact analyzer procedure.")]
    ],
    "analysis-ait-cond":[
      [tr("Conductivity low/high unexpectedly","Conductivity unexpectedly low/high"),tr("Wrong cell constant, deposits, bubbles, wrong temperature compensation or incorrect wiring.","Wrong cell constant, deposits, bubbles, temperature compensation or wiring."),tr("Check cell constant, sensor cleanliness, sample temperature, flow and wiring.","Check cell constant, sensor cleanliness, sample temperature, flow and wiring."),tr("Use certified standards and model-specific configuration; verify sample conditioning.","Use certified standards and model-specific configuration; verify sample conditioning.")]
    ],
    "analysis-ait-o2":[
      [tr("Dissolved oxygen value unstable","Dissolved oxygen value unstable"),tr("Probe membrane/electrolyte issue, optical cap contamination, air bubbles or sampling flow changes.","Membrane/electrolyte issue, optical cap contamination, bubbles or sample-flow changes."),tr("Identify optical vs electrochemical sensor, inspect sample flow and diagnostics, check calibration solution/air standard.","Identify optical vs electrochemical sensor, inspect sample flow and diagnostics, check calibration solution/air standard."),tr("Use the correct maintenance kit and calibration method from the exact sensor manual.","Use the correct maintenance kit and calibration method from the exact sensor manual.")]
    ]
  };
  const toolGuide = {
    trex:{
      ar:"استعمل AMS Trex عندما تكون نسخة المرسل تدعم HART أو FOUNDATION Fieldbus، ويكون إصدار الجهاز وملف DD/Device Description متوافقين. يفيد في قراءة المتغيرات والحالة والإنذارات، التهيئة والتشخيص، وفحص جهد/تيار الحلقة أو تغذيتها حسب وحدة الاتصال. لا يفترض دعمه لكل موديل لمجرد أن الجهاز 4–20 mA.",
      en:"Use AMS Trex only when the exact transmitter variant supports HART or FOUNDATION Fieldbus and its DD/device revision is supported. It can read variables/status/alerts, configure and diagnose, and perform loop voltage/current checks or loop power functions depending on the communication module. 4–20 mA alone does not guarantee Trex compatibility."
    },
    notTrex:{
      ar:"لا تستخدم Trex بديلاً عن مصدر ضغط أو محاكي RTD/TC أو معيار معايرة معتمد. للتحقق الفيزيائي استخدم Pressure Calibrator/Controller أو RTD/TC Simulator أو Loop Calibrator مناسباً؛ وللقياس الكهربائي استخدم DMM وفق حدود الجهاز وإجراءات الموقع.",
      en:"Do not use Trex as a pressure source, RTD/TC simulator or calibrated reference. For physical verification use a suitable pressure calibrator/controller, RTD/TC simulator or loop calibrator; use a DMM for electrical checks within its ratings and site procedures."
    }
  };
  const settingsKey = "instrumentationpro.transmitter-preferences.v1";
  const defaults = {sound:false,narration:true,autoRotate:true,motion:true,rate:1,voiceURI:"",fontScale:1,units:"metric"};
  let prefs = loadPrefs();
  let currentFilter = "all";
  let currentQuery = "";
  let audioContext = null;
  const $ = id => document.getElementById(id);
  const getLang = () => document.documentElement.lang === "en" ? "en" : "ar";
  const safe = value => String(value == null ? "" : value).replace(/[&<>"']/g, ch => ({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"}[ch]));
  const pick = item => item && (item[getLang()] || item.en || item.ar) || "";
  const recordMap = () => new Map((root.InstrumentationProfessionalCatalogue || []).map(record => [record.id,record]));
  function loadPrefs() {
    try {
      const raw = JSON.parse(localStorage.getItem(settingsKey) || "{}");
      return Object.assign({}, defaults, raw && typeof raw === "object" ? raw : {});
    } catch (_) { return Object.assign({}, defaults); }
  }
  function savePrefs() {
    try { localStorage.setItem(settingsKey, JSON.stringify(prefs)); } catch (_) {}
    applyPrefs();
  }
  function applyPrefs() {
    document.documentElement.style.setProperty("--tx-font-scale", String(Math.max(.88,Math.min(1.2,Number(prefs.fontScale)||1))));
    document.documentElement.classList.toggle("tx-reduced-motion", prefs.motion !== true);
    const scene = document.querySelector("#recordDialogContent .tx-3d-scene");
    if (scene) scene.classList.toggle("tx-auto-rotate", prefs.autoRotate === true);
    document.querySelectorAll("#recordDialogContent .tx-3d-scene .tx-beam").forEach(el => el.classList.toggle("tx-motion-on",prefs.motion===true));
  }
  function loadVoices() {
    if (!("speechSynthesis" in window)) return [];
    try { return window.speechSynthesis.getVoices() || []; } catch (_) { return []; }
  }
  function fillVoiceSelect() {
    const select = $("txVoice");
    if (!select) return;
    const voices = loadVoices();
    const lang = getLang();
    select.innerHTML = '<option value="">'+(lang==="ar"?"الصوت الافتراضي للجهاز":"Device default voice")+'</option>' +
      voices.map(v=>'<option value="'+safe(v.voiceURI)+'">'+safe(v.name)+' ('+safe(v.lang)+')</option>').join("");
    select.value = prefs.voiceURI || "";
  }
  function speak(text) {
    if (!prefs.narration) return notify(getLang()==="ar"?"فعّل الشرح الصوتي من الإعدادات أولاً.":"Enable voice narration in Settings first.");
    if (!("speechSynthesis" in window) || typeof SpeechSynthesisUtterance === "undefined") return notify(getLang()==="ar"?"المتصفح لا يوفر صوتاً؛ يمكنك قراءة الشرح النصي.":"Speech is not available in this browser; read the text instead.");
    try {
      window.speechSynthesis.cancel();
      const utterance = new SpeechSynthesisUtterance(text);
      utterance.lang = getLang()==="ar" ? "ar" : "en-US";
      utterance.rate = Math.max(.7,Math.min(1.3,Number(prefs.rate)||1));
      const voice = loadVoices().find(v=>v.voiceURI===prefs.voiceURI);
      if (voice) utterance.voice = voice;
      utterance.onend = () => {};
      window.speechSynthesis.speak(utterance);
    } catch (_) { notify(getLang()==="ar"?"تعذر تشغيل الصوت على هذا الجهاز.":"Could not start voice on this device."); }
  }
  function stopSpeak() {
    if ("speechSynthesis" in window) window.speechSynthesis.cancel();
  }
  function playTone() {
    if (!prefs.sound) return;
    const Audio = window.AudioContext || window.webkitAudioContext;
    if (!Audio) return;
    try {
      audioContext = audioContext || new Audio();
      if (audioContext.state === "suspended") audioContext.resume();
      const osc = audioContext.createOscillator();
      const gain = audioContext.createGain();
      osc.type = "sine"; osc.frequency.value = 780;
      gain.gain.setValueAtTime(.025,audioContext.currentTime);
      gain.gain.exponentialRampToValueAtTime(.001,audioContext.currentTime+.07);
      osc.connect(gain);gain.connect(audioContext.destination);
      osc.start();osc.stop(audioContext.currentTime+.08);
    } catch (_) {}
  }
  function notify(message) {
    const box = $("txPreferenceNotice");
    if (box) { box.textContent = message; box.classList.add("is-visible"); }
  }
  function iconModel(kind) {
    const shapes = {
      pressure:'<g class="tx-body"><path d="M116 55 171 34 257 59 202 82Z" fill="url(#txTop)"/><path d="M116 55 202 82 202 132 116 105Z" fill="url(#txSide)"/><path d="M202 82 257 59 257 110 202 132Z" fill="url(#txFront)"/></g><g class="tx-head"><rect x="144" y="27" width="72" height="74" rx="15" fill="url(#txShell)" stroke="#a8d1df" stroke-width="2"/><path d="M156 27V18Q180 2 204 18V27" fill="#274f69" stroke="#9cc5d2" stroke-width="2"/><rect x="161" y="42" width="38" height="22" rx="4" fill="#07131d" stroke="#66dce5"/><text x="180" y="57" text-anchor="middle" font-size="9" fill="#aef8ff">4-20</text></g><g class="tx-sensor"><path d="M151 104H209V133H151Z" fill="#849eaa" stroke="#c2d6df" stroke-width="2"/><path d="M158 132H202L212 153H148Z" fill="#4f6b7c" stroke="#b6d1dc" stroke-width="2"/><path d="M165 151H195V173H165Z" fill="#aab9bd" stroke="#dce8eb" stroke-width="2"/></g><g class="tx-terminals"><rect x="224" y="77" width="24" height="34" rx="5" fill="#344b5a" stroke="#bdd1d9"/><circle cx="236" cy="88" r="3" fill="#e2bd77"/><circle cx="236" cy="100" r="3" fill="#e2bd77"/></g>',
      dp:'<g class="tx-body"><path d="M95 106 180 75 276 105 190 137Z" fill="url(#txTop)"/><path d="M95 106 190 137 190 170 95 139Z" fill="url(#txSide)"/><path d="M190 137 276 105 276 137 190 170Z" fill="url(#txFront)"/></g><g class="tx-head"><rect x="149" y="31" width="69" height="67" rx="13" fill="url(#txShell)" stroke="#bad6df" stroke-width="2"/><rect x="165" y="46" width="38" height="19" rx="4" fill="#06131c"/><text x="184" y="59" font-size="8" text-anchor="middle" fill="#9ef1f6">DP</text></g><g class="tx-sensor"><rect x="114" y="153" width="54" height="17" rx="4" fill="#91a6af" stroke="#d2e1e5"/><rect x="205" y="153" width="54" height="17" rx="4" fill="#91a6af" stroke="#d2e1e5"/><path d="M141 153V132M232 153V132" stroke="#d5c18b" stroke-width="5"/></g><g class="tx-terminals"><path d="M90 116H45V181M281 116H326V181" stroke="#c9b782" stroke-width="5" fill="none"/><text x="38" y="198" fill="#9deef3" font-size="10">HP</text><text x="314" y="198" fill="#9deef3" font-size="10">LP</text></g>',
      temperature:'<g class="tx-head"><path d="M113 59 166 36 249 59 196 82Z" fill="url(#txTop)"/><path d="M113 59 196 82 196 135 113 112Z" fill="url(#txSide)"/><path d="M196 82 249 59 249 112 196 135Z" fill="url(#txFront)"/><rect x="151" y="51" width="46" height="32" rx="5" fill="#08131c" stroke="#9eeaf1"/><text x="174" y="70" font-size="9" fill="#aff5f8" text-anchor="middle">TT</text></g><g class="tx-sensor"><path d="M170 134H204L214 192H161Z" fill="url(#txProbe)" stroke="#d8e8ed" stroke-width="2"/><ellipse cx="187" cy="192" rx="26" ry="7" fill="#647f8e"/><path d="M188 192V205" stroke="#edf6f7" stroke-width="4"/></g><g class="tx-terminals"><rect x="225" y="90" width="28" height="30" rx="4" fill="#354c5d" stroke="#b4d0dc"/></g>',
      radar:'<g class="tx-head"><rect x="132" y="27" width="94" height="69" rx="14" fill="url(#txShell)" stroke="#b8d5df" stroke-width="2"/><rect x="152" y="43" width="54" height="24" rx="4" fill="#08121c"/><text x="179" y="59" font-size="10" fill="#9ef2f6" text-anchor="middle">RADAR</text></g><g class="tx-sensor"><path d="M145 94H213L203 116H155Z" fill="#8299a5" stroke="#d0e1e7"/><path d="M155 116 203 116 229 190 129 190Z" fill="url(#txProbe)" stroke="#d7e6ea" stroke-width="2"/><ellipse cx="179" cy="190" rx="52" ry="8" fill="#5f798a"/></g><g class="tx-terminals"><path d="M179 16V4M179 4 168 13M179 4 190 13" stroke="#81dce3" stroke-width="2" fill="none"/></g>',
      gwr:'<g class="tx-head"><rect x="141" y="23" width="78" height="65" rx="14" fill="url(#txShell)" stroke="#b8d5df" stroke-width="2"/><rect x="158" y="39" width="43" height="20" rx="4" fill="#07131d"/><text x="179" y="53" font-size="9" fill="#a4eff5" text-anchor="middle">GWR</text></g><g class="tx-sensor"><rect x="173" y="88" width="12" height="105" rx="5" fill="url(#txProbe)" stroke="#e2edef"/><ellipse cx="179" cy="193" rx="13" ry="5" fill="#b6c7cd"/></g><g class="tx-terminals"><path d="M149 88H209L218 105H140Z" fill="#91a8b2" stroke="#d3e3e7"/></g>',
      ultrasonic:'<g class="tx-head"><rect x="135" y="24" width="88" height="64" rx="16" fill="url(#txShell)" stroke="#b8d5df" stroke-width="2"/><rect x="155" y="39" width="48" height="20" rx="4" fill="#08131c"/><text x="179" y="53" font-size="9" fill="#a4eff5" text-anchor="middle">SONAR</text></g><g class="tx-sensor"><path d="M147 88H211L201 113H157Z" fill="#859da8" stroke="#d5e4e9"/><path d="M158 113Q179 143 200 113" fill="none" stroke="#d6e8ee" stroke-width="7"/><path d="M179 117V197M164 127 179 117 194 127M164 141 179 131 194 141" fill="none" stroke="#76e2e8" stroke-width="2" stroke-dasharray="4 5"/></g>',
      "dp-level":'<g class="tx-head"><rect x="142" y="26" width="74" height="67" rx="14" fill="url(#txShell)" stroke="#b8d5df" stroke-width="2"/><rect x="157" y="41" width="44" height="20" rx="4" fill="#08131c"/><text x="179" y="55" font-size="9" fill="#a4eff5" text-anchor="middle">DP</text></g><g class="tx-sensor"><path d="M120 94H238V148H120Z" fill="#748d9b" stroke="#d4e4ea" stroke-width="2"/><path d="M137 148V180M221 148V180" stroke="#dbbd7a" stroke-width="5"/><path d="M137 180H221" stroke="#c7dbe1" stroke-width="5"/></g><g class="tx-terminals"><path d="M137 180V196M221 180V196" stroke="#c5dce2" stroke-width="4"/></g>',
      mag:'<g class="tx-body"><path d="M60 106H294V158H60Z" fill="url(#txSide)" stroke="#c2d9e1" stroke-width="2"/><path d="M60 106 78 88H312V140L294 158H60Z" fill="url(#txTop)" stroke="#c2d9e1" stroke-width="2"/><ellipse cx="63" cy="132" rx="11" ry="31" fill="#a9bcc4"/><ellipse cx="294" cy="132" rx="11" ry="26" fill="#668391"/></g><g class="tx-head"><rect x="146" y="22" width="76" height="63" rx="13" fill="url(#txShell)" stroke="#b8d5df" stroke-width="2"/><rect x="164" y="38" width="41" height="19" rx="4" fill="#07131d"/><text x="185" y="52" font-size="9" fill="#a4eff5" text-anchor="middle">FLOW</text></g><g class="tx-sensor"><path d="M124 91V165M245 91V165" stroke="#d3bd7f" stroke-width="10" opacity=".85"/><path d="M124 91V165M245 91V165" stroke="#f6e3b8" stroke-width="2" stroke-dasharray="3 5"/></g>',
      coriolis:'<g class="tx-body"><path d="M76 127H282V158H76Z" fill="url(#txSide)" stroke="#c6dbe1"/><path d="M76 127 91 109H297V140L282 158H76Z" fill="url(#txTop)" stroke="#c6dbe1"/><path d="M105 120 C105 46 157 46 157 120 C157 189 105 189 105 120 M177 120 C177 46 229 46 229 120 C229 189 177 189 177 120" fill="none" stroke="#b5cbd4" stroke-width="13" stroke-linecap="round"/><path d="M105 120 C105 46 157 46 157 120 C157 189 105 189 105 120 M177 120 C177 46 229 46 229 120 C229 189 177 189 177 120" fill="none" stroke="#5b7585" stroke-width="5" stroke-linecap="round"/></g><g class="tx-head"><rect x="234" y="27" width="76" height="63" rx="13" fill="url(#txShell)" stroke="#b8d5df" stroke-width="2"/><rect x="252" y="41" width="40" height="20" rx="4" fill="#07131d"/><text x="272" y="55" font-size="9" fill="#a4eff5" text-anchor="middle">MASS</text></g><g class="tx-sensor"><path d="M157 72 176 72M157 162 176 162" stroke="#e2bc75" stroke-width="4"/><path d="M157 116H176" stroke="#82e2e9" stroke-width="2" stroke-dasharray="4 4"/></g>',
      vortex:'<g class="tx-body"><path d="M56 110H302V157H56Z" fill="url(#txSide)" stroke="#c4dae0"/><path d="M56 110 73 91H319V138L302 157H56Z" fill="url(#txTop)" stroke="#c4dae0"/><path d="M174 99V158L191 158V99Z" fill="#b6c8ce" stroke="#eef5f6"/></g><g class="tx-head"><rect x="145" y="27" width="75" height="60" rx="13" fill="url(#txShell)" stroke="#b8d5df" stroke-width="2"/><rect x="162" y="42" width="41" height="18" rx="4" fill="#08131c"/><text x="182" y="55" font-size="9" fill="#a4eff5" text-anchor="middle">VORTEX</text></g><g class="tx-sensor"><path d="M183 87V112" stroke="#e4d09f" stroke-width="4"/><path class="tx-beam" d="M182 112Q200 121 182 130Q164 139 182 148" fill="none" stroke="#70e2e8" stroke-width="2" stroke-dasharray="4 3"/></g>',
      turbine:'<g class="tx-body"><path d="M57 107H302V160H57Z" fill="url(#txSide)" stroke="#c4dae0"/><path d="M57 107 74 88H319V141L302 160H57Z" fill="url(#txTop)" stroke="#c4dae0"/><circle cx="179" cy="134" r="25" fill="#5d7e8d" stroke="#c3d8df" stroke-width="2"/><path d="M179 111V157M157 134H201M163 118 195 150M195 118 163 150" stroke="#d8e9ed" stroke-width="4"/></g><g class="tx-head"><rect x="145" y="27" width="75" height="58" rx="13" fill="url(#txShell)" stroke="#b8d5df" stroke-width="2"/><rect x="161" y="42" width="43" height="17" rx="4" fill="#07131d"/><text x="182" y="54" font-size="9" fill="#a4eff5" text-anchor="middle">TURBINE</text></g>',
      "dp-flow":'<g class="tx-body"><path d="M44 130H316V164H44Z" fill="url(#txSide)" stroke="#c4dae0"/><path d="M44 130 61 110H333V144L316 164H44Z" fill="url(#txTop)" stroke="#c4dae0"/><path d="M176 107V166" stroke="#e2c17d" stroke-width="10"/><path d="M171 108V165" stroke="#fff0c6" stroke-width="2"/></g><g class="tx-head"><rect x="146" y="17" width="73" height="58" rx="13" fill="url(#txShell)" stroke="#b8d5df" stroke-width="2"/><rect x="163" y="33" width="39" height="18" rx="4" fill="#06131d"/><text x="182" y="46" font-size="9" fill="#a4eff5" text-anchor="middle">DP FLOW</text></g><g class="tx-sensor"><path d="M109 93V119Q109 132 129 132M255 93V119Q255 132 235 132" fill="none" stroke="#d2bd83" stroke-width="4"/><path d="M109 93V75M255 93V75" stroke="#d2bd83" stroke-width="4"/></g>',
      "ultrasonic-flow":'<g class="tx-body"><path d="M65 116H293V158H65Z" fill="url(#txSide)" stroke="#c4dae0"/><path d="M65 116 81 97H309V139L293 158H65Z" fill="url(#txTop)" stroke="#c4dae0"/><rect x="119" y="82" width="39" height="28" rx="6" fill="#748f9d" stroke="#c5d9df"/><rect x="214" y="82" width="39" height="28" rx="6" fill="#748f9d" stroke="#c5d9df"/><path class="tx-beam" d="M139 100Q180 64 233 100" fill="none" stroke="#79e4e9" stroke-width="3" stroke-dasharray="6 4"/></g><g class="tx-head"><rect x="144" y="18" width="76" height="48" rx="11" fill="url(#txShell)" stroke="#b8d5df"/><text x="182" y="47" text-anchor="middle" fill="#b6f4f7" font-size="9">ULTRASONIC</text></g>',
      thermal:'<g class="tx-body"><path d="M64 116H295V156H64Z" fill="url(#txSide)" stroke="#c4dae0"/><path d="M64 116 80 97H311V137L295 156H64Z" fill="url(#txTop)" stroke="#c4dae0"/></g><g class="tx-head"><rect x="146" y="17" width="72" height="51" rx="11" fill="url(#txShell)" stroke="#b8d5df"/><text x="182" y="47" text-anchor="middle" fill="#b6f4f7" font-size="9">THERMAL</text></g><g class="tx-sensor"><path d="M160 68 151 143M202 68 211 143" stroke="#dfc88f" stroke-width="5"/><circle cx="151" cy="143" r="6" fill="#77e4eb"/><circle cx="211" cy="143" r="6" fill="#d5a86d"/></g>',
      analytical:'<g class="tx-head"><path d="M94 51 168 20 270 52 196 83Z" fill="url(#txTop)"/><path d="M94 51 196 83 196 145 94 113Z" fill="url(#txSide)"/><path d="M196 83 270 52 270 115 196 145Z" fill="url(#txFront)"/><rect x="162" y="73" width="43" height="26" rx="4" fill="#07131d"/><text x="183" y="90" text-anchor="middle" fill="#aff5f8" font-size="9">ANALYZER</text></g><g class="tx-sensor"><path d="M151 146V191M180 146V201M209 146V191" stroke="#d9e8ed" stroke-width="5"/><circle cx="151" cy="190" r="6" fill="#77e4eb"/><circle cx="180" cy="200" r="6" fill="#d6b579"/><circle cx="209" cy="190" r="6" fill="#77e4eb"/></g>'
    };
    const content = shapes[kind] || shapes.pressure;
    return '<svg class="tx-device-svg" viewBox="0 0 360 220" role="img" aria-label="3D illustrative model"><defs><linearGradient id="txShell" x1="0" x2="1" y1="0" y2="1"><stop stop-color="#91b5c6"/><stop offset=".45" stop-color="#547e94"/><stop offset="1" stop-color="#243d52"/></linearGradient><linearGradient id="txTop" x1="0" y1="0" x2="1" y2="1"><stop stop-color="#b4d0dc"/><stop offset="1" stop-color="#517387"/></linearGradient><linearGradient id="txSide" x1="0" y1="0" x2="1" y2="0"><stop stop-color="#344d60"/><stop offset="1" stop-color="#7996a5"/></linearGradient><linearGradient id="txFront" x1="0" y1="0" x2="1" y2="1"><stop stop-color="#7896a7"/><stop offset="1" stop-color="#22384a"/></linearGradient><linearGradient id="txProbe" x1="0" y1="0" x2="1" y2="1"><stop stop-color="#e4eef0"/><stop offset=".4" stop-color="#819eac"/><stop offset="1" stop-color="#dce8e9"/></linearGradient></defs><ellipse cx="180" cy="204" rx="116" ry="9" fill="#050d14" opacity=".55"/>' + content + '<path class="tx-beam" d="M41 183H318" stroke="#67e5ea" stroke-width="2" stroke-dasharray="4 10" fill="none" opacity=".7"/></svg>';
  }
  function cardImage(record,def){
    const photos=record.photos||[];
    const photo=photos.find(p=>p.kind==="specific-model")||photos.find(p=>p.kind==="product-family")||photos.find(p=>p.kind==="application");
    if(photo)return '<div class="tx-card-image"><img data-tx-image="'+safe(def.id)+'" src="'+safe(photo.url)+'" alt="'+safe(photo.alt||pick(record.name))+'" loading="lazy"></div>';
    return '<div class="tx-card-image"><div class="tx-generated-card-image">'+iconModel(def.visual)+'</div></div>';
  }
  function renderFilters(){
    const host=$("txGroupFilters");
    if(!host)return;
    const labels={all:tr("كل المرسلات","All transmitters"),pressure:groups.pressure,temperature:groups.temperature,level:groups.level,flow:groups.flow,analysis:groups.analysis};
    host.innerHTML=Object.keys(labels).map(key=>'<button type="button" class="tx-filter '+(currentFilter===key?"is-active":"")+'" data-tx-filter="'+key+'">'+safe(key==="all"?(getLang()==="ar"?labels.all.ar:labels.all.en):pick(labels[key]))+'</button>').join("");
  }
  function renderCards(){
    const host=$("txTransmitterGrid");
    const count=$("txTransmitterCount");
    if(!host)return;
    const records=recordMap();
    const rows=defs.map(def=>({def,record:records.get(def.id)})).filter(x=>x.record)
      .filter(x=>(currentFilter==="all"||x.def.group===currentFilter))
      .filter(x=>!currentQuery||[x.record.name.ar,x.record.name.en,x.record.tag,...(x.record.aliases||[]),...(x.record.models||[])].join(" ").toLowerCase().includes(currentQuery.toLowerCase()));
    host.innerHTML=rows.map(({def,record})=>'<button type="button" class="tx-device-card" data-tx-open="'+safe(def.id)+'">'+cardImage(record,def)+'<strong>'+safe(pick(record.name))+'</strong></button>').join("");
    if(count)count.textContent=String(rows.length)+" "+(getLang()==="ar"?"جهاز":"devices");
    host.querySelectorAll("[data-tx-image]").forEach(img=>img.addEventListener("error",()=>{
      const id=img.dataset.txImage,def=defs.find(x=>x.id===id);
      const parent=img.parentElement;
      if(parent&&def){parent.innerHTML='<div class="tx-generated-card-image">'+iconModel(def.visual)+'</div>';}
    },{once:true}));
  }
  function cardText(record,def){
    const lang=getLang(),p=record.arabicTechnical||{};
    const principle=lang==="ar"?(p.principle||record.principle):record.principle;
    return [pick(record.name),principle,record.components,record.inspection,record.faults].filter(Boolean).join(". ");
  }
  function diagnosticHtml(def){
    const lang=getLang(),rows=diagnostics[def.id]||[];
    if(!rows.length)return "";
    return '<section class="tx-detail-section"><h4>'+(lang==="ar"?"الأعطال الشائعة والتشخيص العملي":"Common faults and field diagnosis")+'</h4><div class="tx-diagnostic-list">'+rows.map(row=>'<article class="tx-diagnostic"><h5>'+safe(pick(row[0]))+'</h5><div><b>'+(lang==="ar"?"الأسباب المحتملة":"Likely causes")+'</b><p>'+safe(pick(row[1]))+'</p></div><div><b>'+(lang==="ar"?"كيف تتحقق؟":"How to verify")+'</b><p>'+safe(pick(row[2]))+'</p></div><div class="tx-remedy"><b>'+(lang==="ar"?"المعالجة المبدئية":"First response")+'</b><p>'+safe(pick(row[3]))+'</p></div></article>').join("")+'</div></section>';
  }
  function trexHtml(def){
    const lang=getLang(),g=toolGuide;
    return '<section class="tx-trex-card"><div class="tx-trex-heading"><div><small>FIELD COMMUNICATOR</small><h4>AMS Trex / HART / FOUNDATION Fieldbus</h4></div><span class="tx-tool-tag">'+(lang==="ar"?(def.smart?"مشروط بتوافق الموديل":"ليس دائماً مطلوباً"):(def.smart?"Model compatibility required":"Not normally required"))+'</span></div><p>'+safe(pick(def.smart?g.trex:g.notTrex))+'</p><div class="tx-tool-caveat">'+safe(pick(g.notTrex))+'</div><div class="tx-tool-links"><a href="https://www.emerson.com/en/automation-systems/asset-performance-management/field-device-management/ams-trex-device-communicator" target="_blank" rel="noopener noreferrer">Emerson AMS Trex product page ↗</a><a href="https://www.emerson.com/is/content/emerson/en/systems-and-software/ams/manuals-and-guides/documents/ams-trex-device-communicator-user-guide.pdf" target="_blank" rel="noopener noreferrer">AMS Trex User Guide (Aug 2024) ↗</a></div></section>';
  }
  function toolMatrix(def){
    const lang=getLang();
    const items=[
      [tr("AMS Trex","AMS Trex"),tr("عند وجود HART/FOUNDATION Fieldbus متوافق وDD مدعوم.","When compatible HART/FOUNDATION Fieldbus and supported DD are available.")],
      [tr("Loop calibrator / mA source","Loop calibrator / mA source"),tr("لفحص أو محاكاة إشارة الحلقة وفق إجراء الاختبار.","To verify or simulate loop current under the test procedure.")],
      [tr("Pressure calibrator / controller","Pressure calibrator / controller"),tr("لتطبيق ضغط مرجعي معلوم على مرسل الضغط/DP.","To apply a known reference pressure to PT/DP devices.")],
      [tr("RTD / TC simulator","RTD / TC simulator"),tr("لفحص دخل مرسل الحرارة دون تغيير الحساس الحقيقي.","To test temperature-transmitter input without changing the actual sensor.")],
      [tr("DMM / oscilloscope","DMM / oscilloscope"),tr("للتحقق الكهربائي أو شكل النبضات حسب نوع الإشارة وتصنيف الأداة.","For electrical checks or pulse waveform analysis, within tool ratings.")]
    ];
    return '<section class="tx-detail-section"><h4>'+(lang==="ar"?"اختيار أداة الاختبار المناسبة":"Choose the right test tool")+'</h4><div class="tx-tool-grid">'+items.map(x=>'<article><b>'+safe(pick(x[0]))+'</b><p>'+safe(pick(x[1]))+'</p></article>').join("")+'</div></section>';
  }
  function simulatorHtml(){
    const lang=getLang();
    return '<section class="tx-simulator"><div><small>LEARNING SIMULATOR</small><h4>'+(lang==="ar"?"محاكاة الإشارة 4–20 mA":"4–20 mA signal simulator")+'</h4><p>'+(lang==="ar"?"حرّك القيمة لملاحظة علاقة PV مع خرج التيار. هذه محاكاة تعليمية وليست قراءة من جهاز حقيقي.":"Move the process value to see PV and current output. This is an educational simulation, not a real instrument reading.")+'</p></div><label><span>'+(lang==="ar"?"قيمة العملية":"Process value")+'</span><input data-tx-sim-range type="range" min="0" max="100" value="50" step="1"></label><div class="tx-sim-readout"><b data-tx-sim-pv>50.0%</b><strong data-tx-sim-ma>12.00 mA</strong></div><div class="tx-sim-track"><i data-tx-sim-fill></i></div></section>';
  }
  function renderExtras(id){
    const def=defs.find(x=>x.id===id),record=recordMap().get(id),panel=$("recordDialogContent");
    if(!def||!record||!panel)return;
    const lang=getLang(),name=pick(record.name),principle=cardText(record,def);
    const title=lang==="ar"?"مشهد ثلاثي الأبعاد توضيحي":"Interactive 3D technical illustration";
    const markup='<section class="tx-field-lab" data-tx-detail-id="'+safe(id)+'"><div class="tx-3d-heading"><div><small>INSTRUMENT EXPLORER • 3D</small><h4>'+title+'</h4><p>'+(lang==="ar"?"نموذج تعليمي مرسوم داخل التطبيق؛ ليس CAD معتمداً أو نسخة مطابقة لكل خيارات الموديل.":"An in-app educational illustration; not certified CAD or an exact rendering of every model option.")+'</p></div><button type="button" class="tx-speak" data-tx-action="speak">'+(lang==="ar"?"استمع للشرح":"Listen to explanation")+'</button></div><div class="tx-3d-scene '+(prefs.autoRotate?"tx-auto-rotate":"")+'"><div class="tx-scene-grid"></div>'+iconModel(def.visual)+'<div class="tx-scene-caption">'+safe(name)+'</div></div><div class="tx-3d-controls"><button type="button" data-tx-action="rotate">'+(lang==="ar"?"تدوير 3D":"Rotate 3D")+'</button><button type="button" data-tx-action="explode">'+(lang==="ar"?"تفكيك الأجزاء":"Explode parts")+'</button><button type="button" data-tx-action="animate">'+(lang==="ar"?"تشغيل المشهد المتحرك":"Play animated scene")+'</button><button type="button" data-tx-action="stop">'+(lang==="ar"?"إيقاف الصوت":"Stop voice")+'</button></div><p class="tx-illustration-note">'+(lang==="ar"?"اضغط تفكيك الأجزاء لرؤية التجميع المفاهيمي، أو تشغيل المشهد لمتابعة مسار القياس. راجع صور الموديل الحقيقي والمخطط الرسمي قبل أي عمل.":"Explode to inspect the conceptual assembly or play the scene to follow the measurement path. Use exact product photos and official drawings before field work.")+'</p></section><section class="tx-detail-section"><h4>'+(lang==="ar"?"كيف يعمل هذا النوع؟":"How this instrument works")+'</h4><p>'+safe(pick(record.arabicTechnical?.principle?{ar:record.arabicTechnical.principle,en:record.principle}:record.principle))+'</p><p><b>'+(lang==="ar"?"المكونات المسجلة":"Recorded components")+'</b>: '+safe(pick(record.arabicTechnical?.components?{ar:record.arabicTechnical.components,en:record.components}:record.components))+'</p></section>'+diagnosticHtml(def)+trexHtml(def)+toolMatrix(def)+simulatorHtml();
    const heading=panel.querySelector(".pro-detail-heading");
    if(heading){heading.insertAdjacentHTML("afterend",markup);panel.dataset.txId=id;}
    applyPrefs();
  }
  function openRecord(id){
    const api=root.InstrumentationProfessionalCatalogueUI;
    if(api&&typeof api.openRecord==="function"){
      api.openRecord(id,false);
      renderExtras(id);
      playTone();
    }
  }
  function speakCurrent(){
    const id=$("recordDialogContent")?.dataset.txId;
    const record=id&&recordMap().get(id),def=defs.find(x=>x.id===id);
    if(!record||!def)return;
    speak(cardText(record,def)+" "+pick(record.faults||""));
  }
  function bindDialogActions(){
    const panel=$("recordDialogContent");
    if(!panel)return;
    panel.addEventListener("click",event=>{
      const button=event.target.closest("[data-tx-action]");
      if(!button)return;
      const scene=panel.querySelector(".tx-3d-scene");
      const action=button.dataset.txAction;
      if(action==="speak")speakCurrent();
      if(action==="stop")stopSpeak();
      if(action==="rotate"&&scene)scene.classList.toggle("tx-auto-rotate");
      if(action==="explode"&&scene)scene.classList.toggle("tx-exploded");
      if(action==="animate"&&scene)scene.classList.toggle("tx-playing");
      playTone();
    });
    panel.addEventListener("input",event=>{
      if(!event.target.matches("[data-tx-sim-range]"))return;
      const value=Math.max(0,Math.min(100,Number(event.target.value)||0));
      const pv=panel.querySelector("[data-tx-sim-pv]");
      const ma=panel.querySelector("[data-tx-sim-ma]");
      const fill=panel.querySelector("[data-tx-sim-fill]");
      if(pv)pv.textContent=value.toFixed(1)+"%";
      if(ma)ma.textContent=(4+(value/100)*16).toFixed(2)+" mA";
      if(fill)fill.style.width=value+"%";
    });
  }
  function setGroup(group){
    currentFilter=group;
    renderFilters();renderCards();
  }
  function renderSettings(){
    const host=$("txSettingsRoot");
    if(!host)return;
    const lang=getLang();
    host.innerHTML='<div class="tx-settings-grid"><label class="tx-setting"><span><b>'+(lang==="ar"?"مؤثرات صوتية خفيفة":"Subtle interface sounds")+'</b><small>'+(lang==="ar"?"نغمة قصيرة عند فتح ملف أو اختيار أداة":"A short tone when opening a record or choosing a tool")+'</small></span><input type="checkbox" data-tx-setting="sound" '+(prefs.sound?"checked":"")+'></label><label class="tx-setting"><span><b>'+(lang==="ar"?"الشرح الصوتي":"Voice narration")+'</b><small>'+(lang==="ar"?"قراءة الملخصات بصوت الجهاز عند الطلب":"Read technical summaries using the device voice on request")+'</small></span><input type="checkbox" data-tx-setting="narration" '+(prefs.narration?"checked":"")+'></label><label class="tx-setting"><span><b>'+(lang==="ar"?"دوران 3D تلقائي":"Automatic 3D rotation")+'</b><small>'+(lang==="ar"?"حركة هادئة للنموذج التوضيحي":"Gentle motion for the illustrative model")+'</small></span><input type="checkbox" data-tx-setting="autoRotate" '+(prefs.autoRotate?"checked":"")+'></label><label class="tx-setting"><span><b>'+(lang==="ar"?"الحركة التعليمية":"Animated learning scenes")+'</b><small>'+(lang==="ar"?"إظهار نبضات الإشارة ومسار القياس":"Show signal pulses and measurement paths")+'</small></span><input type="checkbox" data-tx-setting="motion" '+(prefs.motion?"checked":"")+'></label></div><div class="tx-setting-controls"><label>'+(lang==="ar"?"سرعة القراءة":"Speech rate")+' <b data-tx-rate-label>'+Number(prefs.rate).toFixed(2)+'</b><input type="range" min=".7" max="1.3" step=".05" value="'+safe(prefs.rate)+'" data-tx-setting="rate"></label><label>'+(lang==="ar"?"حجم النص":"Text scale")+' <b data-tx-font-label>'+Number(prefs.fontScale).toFixed(2)+'</b><input type="range" min=".88" max="1.2" step=".04" value="'+safe(prefs.fontScale)+'" data-tx-setting="fontScale"></label><label>'+(lang==="ar"?"الصوت المتاح في الجهاز":"Available device voice")+'<select id="txVoice"><option value="">'+(lang==="ar"?"الصوت الافتراضي":"Device default")+'</option></select></label><label>'+(lang==="ar"?"نظام الوحدات (للعرض عند توفرها)":"Unit system (where displayed)")+'<select data-tx-setting="units"><option value="metric" '+(prefs.units==="metric"?"selected":"")+'>SI / Metric</option><option value="imperial" '+(prefs.units==="imperial"?"selected":"")+'>Imperial</option></select></label></div><div class="tx-settings-actions"><button type="button" data-tx-setting-reset>'+(lang==="ar"?"استعادة الإعدادات الافتراضية":"Restore defaults")+'</button><button type="button" data-tx-stop-voice>'+(lang==="ar"?"إيقاف الصوت الآن":"Stop voice now")+'</button></div><p class="tx-setting-note">'+(lang==="ar"?"الصوت يستخدم محرك النطق والأصوات المثبتة في الهاتف أو المتصفح، ويعمل عند الضغط على الاستماع فقط. المشاهد الثلاثية الأبعاد والحركة تُرسم محلياً دون اشتراك أو إرسال بيانات. هذه رسومات تعليمية وليست فيديو مولداً بنموذج ذكاء اصطناعي أو رسماً هندسياً معتمداً.":"Voice uses speech synthesis and voices installed on the device/browser and only starts when Listen is pressed. 3D scenes are rendered locally without subscriptions or data upload. These are educational illustrations, not AI-generated video or certified engineering drawings.")+'</p>';
    fillVoiceSelect();
    applyPrefs();
  }
  function settingsEvents(){
    const host=$("txSettingsRoot");
    if(!host)return;
    host.addEventListener("change",event=>{
      const key=event.target.dataset.txSetting;
      if(!key||key==="rate"||key==="fontScale")return;
      prefs[key]=event.target.type==="checkbox"?event.target.checked:event.target.value;
      savePrefs();
    });
    host.addEventListener("input",event=>{
      const key=event.target.dataset.txSetting;
      if(key!=="rate"&&key!=="fontScale")return;
      prefs[key]=Number(event.target.value);
      const label=host.querySelector(key==="rate"?"[data-tx-rate-label]":"[data-tx-font-label]");
      if(label)label.textContent=prefs[key].toFixed(2);
      savePrefs();
    });
    host.addEventListener("change",event=>{
      if(event.target.id==="txVoice"){prefs.voiceURI=event.target.value;savePrefs();}
    });
    host.addEventListener("click",event=>{
      if(event.target.closest("[data-tx-setting-reset]")){
        if(window.confirm(getLang()==="ar"?"استعادة إعدادات التطبيق الافتراضية؟":"Restore default app preferences?")){
          prefs=Object.assign({},defaults);savePrefs();renderSettings();
        }
      }
      if(event.target.closest("[data-tx-stop-voice]"))stopSpeak();
    });
  }
  function applyTextLabels(){
    document.querySelectorAll("[data-tx-ar][data-tx-en]").forEach(el=>{el.textContent=el.getAttribute("data-tx-"+getLang());});
    document.querySelectorAll("[data-tx-placeholder-ar][data-tx-placeholder-en]").forEach(el=>{el.placeholder=el.getAttribute("data-tx-placeholder-"+getLang());});
  }
  function init(){
    applyPrefs();applyTextLabels();renderFilters();renderCards();renderSettings();
    $("txTransmitterSearch")?.addEventListener("input",event=>{currentQuery=event.target.value.trim();renderCards();});
    $("txGroupFilters")?.addEventListener("click",event=>{
      const button=event.target.closest("[data-tx-filter]");
      if(button){setGroup(button.dataset.txFilter);playTone();}
    });
    $("txTransmitterGrid")?.addEventListener("click",event=>{
      const button=event.target.closest("[data-tx-open]");
      if(button)openRecord(button.dataset.txOpen);
    });
    bindDialogActions();settingsEvents();
    if("speechSynthesis" in window)window.speechSynthesis.onvoiceschanged=fillVoiceSelect;
    const observer=new MutationObserver(()=>{
      applyTextLabels();renderFilters();renderCards();renderSettings();
      const id=$("recordDialogContent")?.dataset.txId;
      if(id)openRecord(id);
    });
    observer.observe(document.documentElement,{attributes:true,attributeFilter:["lang"]});
    document.querySelectorAll('#nav button,[data-go]').forEach(button=>{
      button.addEventListener("click",()=>{
        if(button.dataset.tab==="settings")renderSettings();
        if(button.dataset.tab==="transmitters")renderCards();
      });
    });
  }
  const api = {
    version:"1.0.0",
    get definitions(){return defs.slice();},
    diagnostics,
    toolGuide,
    renderIllustration:id=>{const def=defs.find(x=>x.id===id);return def?iconModel(def.visual):"";},
    setGroup,
    openRecord,
    speak
  };
  root.InstrumentationTransmitterCenter=api;
  if(typeof document!=="undefined"){
    if(document.readyState==="loading")document.addEventListener("DOMContentLoaded",init,{once:true});
    else init();
  }
})();