"use strict";
(() => {
  const records = window.InstrumentationProfessionalCatalogue || [];
  const byId = new Map(records.map(r => [r.id, r]));
  const T = (en, ar, fnEn, fnAr) => ({en,ar,functionEn:fnEn,functionAr:fnAr});
  const detailed = {
    "pressure-pt":[
      {url:"https://www.emerson.com/is/image/emerson/rosemount-3051s-coplanar-pressure-transmitter-1-5-valve-4?fmt=webp-alpha&qlt=95",alt:"Emerson Rosemount 3051S coplanar pressure transmitter with five-valve manifold",caption:"Official Emerson product image for the Rosemount 3051S coplanar transmitter assembly; verify the exact model and manifold code against the device nameplate.",source:"Emerson",sourceUrl:"https://www.emerson.com/en/measurement-instrumentation/products/rosemount-3051-pressure-transmitter-family",license:"Manufacturer-hosted remote image; reuse subject to Emerson terms",kind:"specific-model"},      T("Transmitter head / housing","رأس المرسل / الهيكل","Contains electronics, display and terminals.","يحتوي على الإلكترونيات والشاشة وأطراف التوصيل."),
      T("LCD / local display","شاشة العرض المحلية","Shows PV, units, status and diagnostics.","تعرض القيمة والوحدة والحالة والتشخيص."),
      T("Terminal compartment","حجرة أطراف التوصيل","Houses loop power and signal terminals; exact terminals vary by model.","تضم أطراف التغذية والإشارة؛ تختلف حسب الموديل."),
      T("Sensor module / diaphragm","وحدة القياس / غشاء الاستشعار","Responds to process pressure and converts it to an electrical measurement.","تستجيب لضغط العملية وتحوله إلى قياس كهربائي."),
      T("Process connection / flange","وصلة العملية / الفلنجة","Connects the pressure boundary to the process tapping.","تربط حدود الضغط بنقطة أخذ الضغط."),
      T("Nameplate","لوحة البيانات","Identifies model, serial, range, approvals and electrical limits.","توضح الموديل والرقم التسلسلي والمدى والاعتمادات والحدود الكهربائية.")
    ],
    "pressure-pdt":[
      T("High-pressure port (HP)","منفذ الضغط العالي HP","Receives high-side pressure; confirm port marking and installation.","يستقبل ضغط الجهة العالية؛ تحقّق من علامة المنفذ والتركيب."),
      T("Low-pressure port (LP)","منفذ الضغط المنخفض LP","Receives low-side pressure; orientation is model-specific.","يستقبل ضغط الجهة المنخفضة؛ اتجاهه خاص بالموديل."),
      T("Differential sensor diaphragm","غشاء حساس فرق الضغط","Responds to the difference between HP and LP.","يستجيب لفرق الضغط بين HP وLP."),
      T("Manifold block","كتلة المانيفولد","Provides isolation/equalization/test paths; never infer a valve sequence from a generic drawing.","توفر مسارات العزل والموازنة والاختبار؛ لا تستنتج تسلسل الصمامات من رسم عام."),
      T("Impulse lines","خطوط نقل الضغط","Transmit process pressure from tapping points to the transmitter.","تنقل ضغط العملية من نقاط السحب إلى المرسل.")
    ],
    "pressure-pg":[
      T("Dial and scale","القرص والتدريج","Shows the calibrated range and engineering unit.","يعرض مدى القياس ووحدة الهندسة."),
      T("Pointer","المؤشر","Moves across the scale to indicate pressure.","يتحرك على التدريج لبيان الضغط."),
      T("Bourdon tube","أنبوب بوردون","Changes shape under pressure and drives the movement.","يتغير شكله مع الضغط ويحرك آلية المؤشر."),
      T("Movement / gear train","آلية الحركة والتروس","Transfers sensing-element movement to the pointer.","تنقل حركة عنصر الاستشعار إلى المؤشر."),
      T("Socket / process connection","قاعدة / وصلة العملية","Connects the gauge to the pressure point.","تربط المقياس بنقطة الضغط.")
    ],
    "temperature-te-rtd":[
      T("Platinum sensing element","عنصر الاستشعار البلاتيني","Its resistance changes with temperature, e.g. Pt100 or Pt1000.","تتغير مقاومته مع الحرارة مثل Pt100 أو Pt1000."),
      T("Lead wires","أسلاك القياس","2-, 3- or 4-wire arrangements affect lead-resistance compensation.","تؤثر توصيلات السلكين أو الثلاثة أو الأربعة في تعويض مقاومة الأسلاك."),
      T("Mineral insulation","العزل المعدني","Separates conductors and supports the sensing element in many probes.","يعزل الموصلات ويدعم عنصر القياس في كثير من المجسات."),
      T("Protective sheath","غلاف الحماية","Provides mechanical and corrosion protection selected for the service.","يوفر حماية ميكانيكية ومقاومة للتآكل حسب الخدمة."),
      T("Connection head / terminal block","رأس التوصيل / بلوك الأطراف","Provides terminals or a head-mounted transmitter interface.","يوفر أطراف التوصيل أو واجهة مرسل يركب في الرأس.")
    ],
    "temperature-te-tc":[
      T("Thermocouple junction","وصلة المزدوج الحراري","Two dissimilar alloys generate a temperature-related EMF.","تولد سبيكتان مختلفتان جهداً كهربائياً مرتبطاً بالحرارة."),
      T("Positive / negative thermoelements","ساقا المزدوج الموجبة والسالبة","Must match the designated thermocouple type and polarity.","يجب أن تطابقا نوع المزدوج وقطبيته."),
      T("Extension / compensating cable","كابل التمديد / التعويض","Must match thermocouple type and terminal conditions.","يجب أن يناسب نوع المزدوج وظروف الأطراف."),
      T("Sheath / protection tube","غلاف / أنبوب الحماية","Protects the junction from process and mechanical damage.","يحمي الوصلة من الوسط والضرر الميكانيكي.")
    ],
    "temperature-tt":[
      T("Sensor input terminals","أطراف دخل الحساس","Accept configured RTD or thermocouple wiring.","تستقبل توصيلات RTD أو Thermocouple حسب الإعداد."),
      T("Input conditioning / ADC","تهيئة الدخل / محول ADC","Measures resistance or thermocouple voltage.","يقيس المقاومة أو جهد المزدوج الحراري."),
      T("Microprocessor","المعالج","Applies linearization, cold-junction compensation and diagnostics as configured.","ينفذ الخطية وتعويض الوصلة الباردة والتشخيص حسب الإعداد."),
      T("4–20 mA / digital output","خرج 4–20 mA / خرج رقمي","Reports configured process value and status.","يرسل قيمة العملية والحالة حسب التهيئة."),
      T("Housing / display","الهيكل / الشاشة","Protects electronics and provides local indication where fitted.","يحمي الإلكترونيات ويوفر قراءة محلية عند وجود شاشة.")
    ],
    "level-lt-radar":[
      {url:"https://www.emerson.com/is/image/emerson/rosemount-5408-level-transmitter-non-contacting-radar-10?fmt=webp-alpha&qlt=95",alt:"Emerson Rosemount 5408 non-contacting radar level transmitter",caption:"Official Emerson Rosemount 5408 product image. The actual antenna, flange and process connection vary by ordered configuration.",source:"Emerson",sourceUrl:"https://www.emerson.com/en/measurement-instrumentation/products/rosemount-5408-non-contacting-radar-transmitter",license:"Manufacturer-hosted remote image; reuse subject to Emerson terms",kind:"specific-model"},      T("Transmitter electronics","إلكترونيات المرسل","Generate, receive and evaluate the radar signal.","تولد إشارة الرادار وتستقبلها وتعالجها."),
      T("Antenna / lens","الهوائي / العدسة","Radiates the microwave pulse toward the product surface.","توجه نبضة الميكروويف نحو سطح المنتج."),
      T("Process connection / nozzle","وصلة العملية / الفوهة","Defines the mounting reference; check nozzle effects.","تحدد مرجع التركيب؛ تحقق من تأثير الفوهة."),
      T("Product surface","سطح المنتج","Reflects part of the transmitted energy.","يعكس جزءاً من الطاقة المرسلة."),
      T("Reference distance","المسافة المرجعية","Used by the configured level calculation; confirm the exact reference point.","تستخدم في حساب المستوى؛ تحقق من نقطة المرجع الفعلية.")
    ],
    "level-lt-gwr":[
      T("Probe / waveguide","المسبار / موجّه الموجة","Guides the electromagnetic pulse along a rod, cable or coaxial probe.","يوجه النبضة الكهرومغناطيسية على قضيب أو كابل أو مسبار محوري."),
      T("Process seal","مانع تسرب العملية","Separates process conditions from the housing.","يعزل ظروف العملية عن الهيكل."),
      T("Electronics housing","هيكل الإلكترونيات","Processes reflected echoes and calculates level/interface.","يعالج الصدى المنعكس ويحسب المستوى أو الحد الفاصل."),
      T("Counterweight / anchor (cable type)","الثقل / مرساة المسبار (نوع الكابل)","Maintains probe position where the design requires it.","يثبت موضع المسبار عندما يتطلب التصميم ذلك.")
    ],
    "level-lt-ult":[
      T("Ultrasonic transducer","محول الموجات فوق الصوتية","Transmits an acoustic pulse and receives its echo.","يرسل نبضة صوتية ويستقبل صداها."),
      T("Transducer face","وجه المحول","Must remain clear within the specified mounting conditions.","يجب أن يبقى واضحاً ضمن شروط التركيب المحددة."),
      T("Dead zone / blocking distance","منطقة الحجب / المسافة العمياء","Minimum near-sensor distance where reliable measurement is unavailable.","أدنى مسافة قرب الحساس لا تتوفر فيها قراءة موثوقة."),
      T("Echo path / air gap","مسار الصدى / الفجوة الهوائية","Distance to the reflecting product surface.","المسافة إلى سطح المنتج العاكس.")
    ],
    "level-lt-dp":[
      T("HP connection","وصلة HP","Often connected to the lower tapping in a liquid-filled vessel arrangement; check the approved drawing.","تتصل غالباً بنقطة الضغط السفلية في ترتيب وعاء سائل؛ راجع الرسم المعتمد."),
      T("LP connection / reference leg","وصلة LP / الرجل المرجعية","Connected to the low side or reference leg as designed.","تتصل بالجهة المنخفضة أو الرجل المرجعية حسب التصميم."),
      T("DP cell","خلية فرق الضغط","Measures the net differential pressure after head effects.","تقيس فرق الضغط الصافي بعد تأثيرات ارتفاع السائل."),
      T("Manifold / impulse lines","المانيفولد / خطوط الضغط","Provide installation-specific pressure paths and isolation.","توفر مسارات الضغط والعزل الخاصة بالتركيب.")
    ],
    "flow-ft-mag":[
      {url:"https://www.us.endress.com/__image/a/1582801/k/ca9d82debba7235c585cce9ff6f22bd98d56bcad/ar/1-1/w/448/t/jpg/b/ffffff/n/true/fn/Proline%20Promag%20P%20300%20%285P3B%29%20with%20flange%20connections%20for%20process%20applications%20-%20PP01.jpg",alt:"Endress+Hauser Proline Promag P 300 electromagnetic flowmeter with flanged connections",caption:"Official Endress+Hauser Promag P 300 product-family image; liner, electrode and connection material depend on the ordered version.",source:"Endress+Hauser",sourceUrl:"https://www.us.endress.com/en/field-instruments-overview/flow-measurement-product-overview/electromagnetic-flowmeter-Promag-p300-5p3b",license:"Manufacturer-hosted remote image; reuse subject to Endress+Hauser terms",kind:"specific-model"},      T("Meter tube / liner","أنبوب القياس / البطانة","Provides the flow passage and electrical isolation from the pipe.","يوفر ممر الجريان والعزل الكهربائي عن الأنبوب."),
      T("Excitation coils","ملفات الإثارة","Create the magnetic field across the measuring tube.","تولد المجال المغناطيسي عبر أنبوب القياس."),
      T("Measuring electrodes","أقطاب القياس","Pick up voltage induced in the conductive fluid.","تلتقط الجهد المستحث في السائل الموصل."),
      T("Transmitter","المرسل","Converts electrode signal into flow and diagnostic outputs.","يحول إشارة الأقطاب إلى تدفق ومخرجات تشخيصية."),
      T("Grounding rings / electrodes","حلقات / أقطاب التأريض","Provide the required reference/grounding arrangement.","توفر مرجع التأريض المطلوب.")
    ],
    "flow-ft-coriolis":[
      T("Measuring tube(s)","أنبوب أو أنابيب القياس","Vibrate at a controlled frequency while fluid passes through.","تهتز بتردد مضبوط أثناء مرور المائع."),
      T("Drive coil","ملف القيادة","Excites the measuring-tube vibration.","يحفز اهتزاز أنبوب القياس."),
      T("Pickoff sensors","حساسات الالتقاط","Measure the phase/time response used for mass-flow calculation.","تقيس استجابة الطور/الزمن المستخدمة في حساب التدفق الكتلي."),
      T("Temperature sensor","حساس الحرارة","Provides temperature compensation where supported.","يوفر تعويض الحرارة عند دعم ذلك."),
      T("Transmitter electronics","إلكترونيات المرسل","Calculate mass flow, density and diagnostics according to model.","تحسب التدفق الكتلي والكثافة والتشخيص حسب الموديل.")
    ],
    "flow-ft-dp":[
      T("Primary element / orifice plate","العنصر الأولي / صفيحة الأوريفيس","Creates differential pressure related to flow under the applicable calculation standard.","تولد فرق ضغط مرتبطاً بالتدفق وفق معيار الحساب المعتمد."),
      T("High / low pressure taps","نقاط ضغط عالٍ ومنخفض","Transmit the pressure difference to the DP transmitter.","تنقل فرق الضغط إلى مرسل DP."),
      T("Impulse lines / manifold","خطوط الضغط / المانيفولد","Carry and isolate pressure signals; arrangement is project-specific.","تنقل وتعزل إشارات الضغط؛ ترتيبها خاص بالمشروع."),
      T("Square-root extraction","استخراج الجذر التربيعي","Converts DP to flow only at the configured point in the loop.","يحول فرق الضغط إلى تدفق فقط في نقطة الحساب المضبوطة.")
    ],
    "switches-px-ind":[
      T("Sensing face","وجه الاستشعار","Emits the electromagnetic field and defines the sensing zone.","يولد المجال الكهرومغناطيسي ويحدد منطقة الاستشعار."),
      T("Oscillator / coil","المذبذب / الملف","Creates an alternating electromagnetic field.","ينشئ مجالاً كهرومغناطيسياً متناوباً."),
      T("Trigger / evaluation circuit","دائرة الكشف والمعالجة","Detects target-induced field change and switches the output.","تكشف تغير المجال الناتج عن الهدف وتبدل الخرج."),
      T("Output stage (PNP/NPN)","مرحلة الخرج PNP/NPN","Provides the specified switching output.","توفر خرج التبديل المحدد."),
      T("LED indicator","مؤشر LED","Shows power or switching state according to sensor design.","يبين التغذية أو حالة التبديل حسب تصميم الحساس.")
    ],
    "switches-pickup":[
      T("Magnetic pole piece","قطب مغناطيسي","Concentrates the magnetic field toward the passing target.","يركز المجال المغناطيسي باتجاه الهدف المار."),
      T("Permanent magnet","مغناطيس دائم","Provides the static magnetic field.","يوفر المجال المغناطيسي الثابت."),
      T("Pickup coil","ملف الالتقاط","Generates a voltage pulse as a ferrous tooth changes magnetic flux.","يولد نبضة جهد عند تغير الفيض بسبب مرور سن حديدي."),
      T("Cable / connector","الكابل / الموصل","Carries the pickup signal; cable and input impedance affect the circuit.","ينقل إشارة الحساس؛ يؤثر الكابل وممانعة الدخل في الدائرة."),
      T("Target gear / tone wheel","ترس الهدف / عجلة النبضات","Provides repeatable ferrous targets for speed measurement.","توفر أهدافاً حديدية متكررة لقياس السرعة.")
    ],
    "valves-fcv":[
      T("Actuator diaphragm / piston","غشاء / مكبس المشغّل","Converts pneumatic energy into force or movement.","يحول الطاقة الهوائية إلى قوة أو حركة."),
      T("Spring / spring pack","النابض / مجموعة النوابض","Opposes actuator force; fail action is design-specific.","تعاكس قوة المشغّل؛ وضع الفشل خاص بالتصميم."),
      T("Stem","ساق الصمام","Transfers actuator travel to the closure element.","تنقل حركة المشغّل إلى عنصر الإغلاق."),
      T("Bonnet and packing","غطاء الصمام والحشوة","Guide the stem and seal around its moving surface.","يوجهان الساق ويمنعان التسرب حولها."),
      T("Plug / cage / seat","السدادة / القفص / المقعد","Control flow capacity and shutoff characteristics.","تتحكم في سعة التدفق وخصائص الإغلاق."),
      T("Body and process flanges","جسم الصمام وفلنجات العملية","Contain pressure and connect the valve to the line.","تحتوي الضغط وتربط الصمام بخط العملية.")
    ],
    "valves-pos":[
      {url:"https://www.emerson.com/is/image/emerson/a_prod-fish-fisher-dvc6200-controller-x0338-3?fmt=png-alpha",alt:"Emerson Fisher FIELDVUE DVC6200 digital valve controller",caption:"Official Emerson Fisher DVC6200 controller product image. Enclosure, air ports and gauges vary by option and configuration.",source:"Emerson",sourceUrl:"https://www.emerson.com/en/final-control/products/fisher-dvc6200",license:"Manufacturer-hosted remote image; reuse subject to Emerson terms",kind:"specific-model"},      T("Positioner electronics","إلكترونيات المموضع","Compare commanded position with measured travel.","تقارن أمر الموضع بحركة الصمام الفعلية."),
      T("Travel feedback sensor","حساس رجوع الحركة","Measures stem travel or rotary angle.","يقيس مشوار الساق أو زاوية الدوران."),
      T("I/P transducer","محول تيار إلى ضغط","Converts input current to pneumatic control pressure in electro-pneumatic designs.","يحول تيار الدخل إلى ضغط تحكم هوائي في التصميم الكهروهوائي."),
      T("Pneumatic relay","مرحل هوائي","Supplies or exhausts actuator air to correct valve travel.","يزود أو يفرغ هواء المشغّل لتصحيح الحركة."),
      T("Supply / output pressure ports","منافذ ضغط التغذية والخرج","Connect instrument air and actuator tubing as specified.","تربط هواء الأجهزة وأنابيب المشغّل وفق الدليل."),
      T("Local display / buttons","الشاشة والأزرار المحلية","Provide local status, setup and diagnostics where fitted.","توفر الحالة والإعداد والتشخيص محلياً عند وجودها.")
    ],
    "valves-cv-ball":[
      T("Body","جسم الصمام","Contains the ball and process pressure boundary.","يحتوي الكرة ويشكل حدود ضغط العملية."),
      T("Ball / bore","الكرة / المجرى","Rotates to align or block the flow passage.","تدور لمحاذاة مجرى التدفق أو حجبه."),
      T("Seats","مقاعد الإحكام","Seal against the ball and define shutoff performance.","تحكم الإغلاق على الكرة وتحدد أداء منع التسرب."),
      T("Stem","الساق","Transfers actuator or handle rotation to the ball.","تنقل دوران المشغّل أو المقبض إلى الكرة."),
      T("Packing / gland","الحشوة / ضاغط الحشوة","Seals the stem penetration.","يمنع التسرب حول اختراق الساق.")
    ],
    "valves-cv-globe":[
      T("Body","جسم الصمام","Forms pressure boundary and internal flow path.","يشكل حدود الضغط ومسار التدفق الداخلي."),
      T("Bonnet","غطاء الصمام","Supports the stem and closes the body opening.","يدعم الساق ويغلق فتحة الجسم."),
      T("Stem and plug","الساق والسدادة","Move the plug relative to the seat to throttle flow.","تحرك السدادة بالنسبة للمقعد للتحكم في التدفق."),
      T("Seat ring","حلقة المقعد","Provides the throttling and shutoff surface.","توفر سطح الخنق والإغلاق."),
      T("Packing","الحشوة","Seals around the moving stem.","تحكم الإحكام حول الساق المتحركة.")
    ],
    "valves-cv-psv":[
      T("Inlet nozzle","فوهة الدخول","Connects protected equipment to the valve inlet.","تربط المعدة المحمية بمدخل الصمام."),
      T("Disc","القرص","Lifts from the seat when the set-pressure condition is reached.","يرتفع عن المقعد عند تحقق شرط ضغط الضبط."),
      T("Spring","النابض","Provides closing force in spring-loaded designs.","يوفر قوة الإغلاق في التصاميم النابضية."),
      T("Bonnet / adjustment screw","الغطاء / مسمار الضبط","Encloses the spring and adjustment arrangement where fitted.","يحتوي النابض وآلية الضبط عند وجودها."),
      T("Outlet","المخرج","Discharges relieved fluid to the specified safe system.","يوجه المائع المصروف إلى نظام آمن محدد.")
    ],
    "piping-flange-joint":[
      T("Flange face","وجه الفلنجة","Provides gasket contact surface and facing geometry.","يوفر سطح تماس الحشية وشكل الإحكام."),
      T("Gasket","الحشية / الجوان","Seals between the mating flange faces.","تحكم الإغلاق بين وجهي الفلنجتين."),
      T("Stud bolts","مسامير الربط","Generate clamping load under the approved procedure.","تولد حمل الربط وفق الإجراء المعتمد."),
      T("Nuts","الصواميل","Engage stud threads and retain joint preload.","تتعشق مع قلاوظ المسمار وتحافظ على حمل الربط."),
      T("Washers (if specified)","الوردات (عند تحديدها)","Distribute bearing load when required by the joint design.","توزع حمل الارتكاز عند طلب تصميم الوصلة.")
    ],
    "bolting-stud-b7":[
      T("Stud body","جسم المسمار الملولب","Carries tensile load across the bolted joint.","يحمل قوة الشد عبر الوصلة المربوطة."),
      T("Threads","القلاوظ","Engage the specified nut and determine thread fit.","يتعشق مع الصامولة ويحدد ملاءمة القلاوظ."),
      T("Grade / heat identification","علامة الدرجة / رقم الصهرة","Must be traceable to the material certificate and applicable standard.","يجب ربطها بشهادة المادة والمعيار المطبق."),
      T("Matched nut","الصامولة المطابقة","Must match approved material and bolting specification.","يجب أن تطابق مواصفة المواد والربط المعتمدة.")
    ],
    "bolting-stud-b7m":[
      T("Stud body","جسم مسمار B7M","Carries tensile load; B7M has distinct material, strength and hardness requirements.","يحمل الشد؛ لـB7M متطلبات مادة ومقاومة وصلادة مميزة."),
      T("Threads","القلاوظ","Must match the mating nut and specified thread form.","يجب أن يطابق الصامولة وشكل القلاوظ المحدد."),
      T("Grade / heat mark","علامة الدرجة / الصهرة","Verify traceability and material certification; do not identify by appearance alone.","تحقق من التتبع وشهادة المادة؛ لا تعتمد على الشكل وحده."),
      T("Nut pairing","مطابقة الصامولة","Use the nut grade required by the approved piping/material specification.","استخدم درجة الصامولة التي تحددها مواصفة الأنابيب والمواد.")
    ],
    "bolting-nut-2h":[
      T("Heavy hex body","جسم سداسي ثقيل","Provides specified bearing area and wrenching faces.","يوفر مساحة ارتكاز وأسطحاً مناسبة للمفتاح."),
      T("Internal threads","القلاوظ الداخلي","Engage the compatible stud thread.","يتعشق مع قلاوظ المسمار المتوافق."),
      T("Grade / manufacturer mark","علامة الدرجة / الشركة","Must be traceable to batch and certificate where required.","يجب تتبعها إلى الدفعة والشهادة عند الاشتراط.")
    ],
    "automation-ai":[
      T("Field terminals","أطراف التوصيل الميدانية","Accept channel wiring from transmitters and field devices.","تستقبل توصيلات القناة من المرسلات وأجهزة الحقل."),
      T("Input protection","حماية الدخل","Protects the module within specified electrical limits.","تحمي الوحدة ضمن حدودها الكهربائية."),
      T("Signal conditioning / ADC","تهيئة الإشارة / ADC","Filters and digitizes the analogue signal.","ترشح الإشارة التماثلية وتحولها إلى قيمة رقمية."),
      T("Channel configuration","تهيئة القناة","Defines supported current/voltage range, mode and diagnostics.","تحدد مدى التيار أو الجهد ونمط القناة والتشخيص."),
      T("Backplane interface","واجهة اللوحة الخلفية","Transfers data and power between module and controller.","تنقل البيانات والطاقة بين الوحدة والمتحكم.")
    ],
    "automation-plc":[
      T("Power supply","مزود الطاقة","Supplies PLC and module electronics at specified voltage.","يغذي المتحكم ووحداته بالجهد المحدد."),
      T("CPU","وحدة المعالجة المركزية CPU","Executes program, logic and communications.","تنفذ البرنامج والمنطق والاتصالات."),
      T("Digital input module","وحدة الإدخال الرقمي DI","Reads discrete field states such as contacts and switches.","تقرأ الحالات الرقمية مثل نقاط التلامس والمفاتيح."),
      T("Digital output module","وحدة الإخراج الرقمي DO","Drives discrete loads through the specified interface.","تقود الأحمال الرقمية عبر الواجهة المحددة."),
      T("Analog I/O module","وحدة الإدخال / الإخراج التماثلي","Interfaces with process signals such as 4–20 mA or 0–10 V.","تتعامل مع إشارات العملية مثل 4–20 mA أو 0–10 V."),
      T("Communication port","منفذ الاتصال","Connects to engineering stations, networks or remote I/O.","يربط بمحطات الهندسة أو الشبكات أو وحدات الإدخال البعيدة.")
    ],"flow-fe-orifice":[
      T("Orifice plate body","جسم صفيحة الأوريفيس","A precision plate installed in the pipe to create a defined restriction.","صفيحة دقيقة تركب في الأنبوب لإنشاء اختناق محدد."),
      T("Bore / orifice","فتحة الأوريفيس","The machined opening; its diameter and geometry are essential to the calculation.","الفتحة المشغولة؛ قطرها وشكلها أساسيان للحساب."),
      T("Upstream face / sharp edge","الوجه العلوي / الحافة الحادة","The upstream edge condition affects the discharge coefficient.","تؤثر حالة الحافة العلوية في معامل التصريف."),
      T("Pressure tapping points","نقاط أخذ الضغط","Transmit upstream and downstream static pressures to the DP system.","تنقل الضغط الساكن قبل الصفيحة وبعدها إلى منظومة DP."),
      T("Carrier / orifice flange assembly","حامل / مجموعة فلنجات الأوريفيس","Holds and aligns the plate and provides tapping connections where designed.","تثبت الصفيحة وتحاذيها وتوفر نقاط أخذ الضغط حسب التصميم."),
      T("Flow direction marking","علامة اتجاه التدفق","Identifies the intended installation direction where marked.","تحدد اتجاه التركيب المقصود عند وجود علامة.")
    ],
    "flow-ft-coriolis":[
      T("Measuring tube(s)","أنبوب أو أنابيب القياس","Vibrate at a controlled frequency while process fluid passes through.","تهتز بتردد مضبوط أثناء مرور مائع العملية."),
      T("Drive coil / exciter","ملف القيادة / الإثارة","Maintains the specified tube oscillation.","يحافظ على اهتزاز الأنبوب المحدد."),
      T("Pickoff coils / sensors","ملفات / حساسات الالتقاط","Measure phase or time difference used to calculate mass flow.","تقيس فرق الطور أو الزمن المستخدم لحساب التدفق الكتلي."),
      T("Temperature sensor","حساس الحرارة","Supports temperature compensation and density functions according to model.","يدعم تعويض الحرارة ووظائف الكثافة حسب الموديل."),
      T("Transmitter / signal processor","المرسل / معالج الإشارة","Calculates mass flow, density and other supported variables.","يحسب التدفق الكتلي والكثافة والمتغيرات المدعومة.")
    ],
    "switches-px-cap":[
      T("Sensing electrode","قطب الاستشعار","Forms the sensing capacitance with the target and surrounding reference.","يشكل سعة الاستشعار مع الهدف والمرجع المحيط."),
      T("Oscillator / evaluation circuit","دائرة المذبذب والتقييم","Detects capacitance change and switches the output.","تكشف تغير السعة وتبدل الخرج."),
      T("Sensitivity adjustment","ضبط الحساسية","Sets the detection response within the manufacturer's permitted range.","يضبط استجابة الكشف ضمن مدى الشركة المصنعة."),
      T("Output stage","مرحلة الخرج","Provides the specified PNP/NPN, relay or other output.","توفر خرج PNP/NPN أو مرحل أو نوعاً آخر حسب الموديل.")
    ],
    "switches-px-photo":[
      T("Emitter / light source","الباعث / مصدر الضوء","Emits the optical beam used for detection.","يبعث الشعاع الضوئي المستخدم في الكشف."),
      T("Receiver / photodetector","المستقبل / الكاشف الضوئي","Detects received or interrupted light.","يكشف الضوء المستقبَل أو انقطاعه."),
      T("Lens / optical window","العدسة / النافذة البصرية","Shapes and protects the optical path.","تشكل المسار البصري وتحميه."),
      T("Sensitivity / mode control","ضبط الحساسية / نمط التشغيل","Configures the sensing mode for diffuse, retroreflective or through-beam designs.","يضبط نمط الكشف للأنواع الانعكاسية أو المباشرة أو العاكسة.")
    ],
    "level-ls-vib":[
      T("Vibrating fork tines","شوكتا الاهتزاز","Vibrate at a resonant frequency when uncovered; damping indicates product contact.","تهتزان عند تردد رنيني عند عدم الغمر؛ ويشير التخميد إلى ملامسة المنتج."),
      T("Piezoelectric drive","محرك كهرضغطي","Excites the fork vibration.","يحفز اهتزاز الشوكة."),
      T("Receiver / evaluation electronics","إلكترونيات الاستقبال والتقييم","Detects the change in vibration and switches the output.","تكشف تغير الاهتزاز وتبدل الخرج."),
      T("Process connection","وصلة العملية","Mounts the fork into the vessel or pipe.","تثبت الشوكة في الوعاء أو الأنبوب.")
    ],
    "valves-cv-bfly":[
      T("Valve body","جسم الصمام","Contains the disc and defines the pressure boundary.","يحتوي القرص ويشكل حدود الضغط."),
      T("Disc","قرص الصمام","Rotates across the flow path to throttle or isolate.","يدور عبر مسار التدفق للخنق أو العزل."),
      T("Stem / shaft","الساق / العمود","Transfers actuator torque to the disc.","ينقل عزم المشغّل إلى القرص."),
      T("Seat / liner","المقعد / البطانة","Provides sealing and may define pressure/temperature limits.","توفر الإحكام وقد تحدد حدود الضغط والحرارة."),
      T("Actuator / gearbox","المشغّل / علبة التروس","Provides the required operating torque and travel.","يوفر عزم التشغيل والمشوار المطلوب.")
    ],
    "valves-cv-gate":[
      T("Body","جسم الصمام","Contains the gate and pressure boundary.","يحتوي البوابة ويشكل حدود الضغط."),
      T("Gate / wedge","البوابة / الإسفين","Moves perpendicular to flow to open or shut the passage.","يتحرك عمودياً على التدفق لفتح المجرى أو إغلاقه."),
      T("Seat rings","حلقات المقاعد","Provide the sealing surfaces against the gate.","توفر أسطح الإحكام مقابل البوابة."),
      T("Stem","الساق","Moves the gate through the bonnet.","تحرك البوابة عبر الغطاء."),
      T("Bonnet and packing","الغطاء والحشوة","Close the body and seal around the stem.","يغلقان الجسم ويمنعان التسرب حول الساق.")
    ],
    "valves-cv-check":[
      T("Body","جسم الصمام","Contains the internal closure element and pressure boundary.","يحتوي عنصر الإغلاق الداخلي ويشكل حدود الضغط."),
      T("Disc / flap / ball","القرص / الرفرف / الكرة","Moves under flow or reverse-flow force to permit or block flow.","يتحرك بفعل التدفق أو رجوعه للسماح بالتدفق أو منعه."),
      T("Seat","المقعد","Provides the backflow sealing surface.","يوفر سطح إحكام منع الرجوع."),
      T("Hinge / spring (design dependent)","مفصل / نابض حسب التصميم","Guides or biases the moving closure element.","يوجه عنصر الإغلاق المتحرك أو يحدد اتجاهه.")
    ],
    "piping-flg-wn":[
      T("Weld neck","رقبة اللحام","Provides a butt-weld transition from flange to pipe.","توفر انتقال لحام تناكبي من الفلنجة إلى الأنبوب."),
      T("Flange hub","عنق / كتف الفلنجة","Transfers load toward the flange body.","ينقل الحمل باتجاه جسم الفلنجة."),
      T("Flange face","وجه الفلنجة","Provides the specified gasket contact finish.","يوفر تشطيب سطح التماس المحدد للحشية."),
      T("Bolt circle / holes","دائرة البراغي / الثقوب","Defines the mating bolting pattern.","تحدد نمط ثقوب الربط المتقابل."),
      T("Bore","التجويف الداخلي","Must match the pipe bore and piping class requirements.","يجب أن يطابق تجويف الأنبوب ومتطلبات فئة الأنابيب.")
    ],
    "piping-flg-bl":[
      T("Blind flange body","جسم الفلنجة العمياء","Closes the end of a flanged connection.","يغلق نهاية الوصلة ذات الفلنجة."),
      T("Flange face","وجه الفلنجة","Provides the gasket contact surface.","يوفر سطح تماس الحشية."),
      T("Bolt holes","ثقوب البراغي","Match the specified flange drilling pattern.","تطابق نمط ثقوب الفلنجة المحدد."),
      T("Pressure class / marking","فئة الضغط / العلامات","Identifies size, class, material and traceability markings where present.","تحدد المقاس والفئة والمادة وعلامات التتبع عند وجودها.")
    ],
    "piping-gsk-sw":[
      T("Metal winding","اللف المعدني","Provides the resilient spiral-wound sealing element.","يوفر عنصر الإحكام المعدني الحلزوني المرن."),
      T("Filler material","مادة الحشو","Fills the spiral winding and contributes to sealing.","تملأ اللف الحلزوني وتساهم في الإحكام."),
      T("Inner ring","الحلقة الداخلية","Supports the winding and controls the inner diameter where fitted.","تدعم اللف وتضبط القطر الداخلي عند وجودها."),
      T("Outer centering ring","حلقة التمركز الخارجية","Centers the gasket and can act as a compression stop where specified.","توسّط الحشية وقد تعمل محدداً للضغط حسب المواصفة."),
      T("Gasket dimensions / identification","أبعاد الحشية / تعريفها","Must match flange standard, size, class and service.","يجب أن تطابق معيار الفلنجة والمقاس والفئة والخدمة.")
    ],
    "analysis-gd":[
      T("Sensor element","عنصر الاستشعار","Detects the target gas using the specified technology.","يكشف الغاز المستهدف باستخدام التقنية المحددة."),
      T("Sensor head / housing","رأس الحساس / الهيكل","Protects the sensor and provides environmental ingress protection.","يحمي الحساس ويوفر درجة الحماية البيئية."),
      T("Diffusion opening / filter","فتحة الانتشار / المرشح","Allows gas to reach the sensor while limiting contaminants as designed.","تسمح بوصول الغاز إلى الحساس مع الحد من الملوثات حسب التصميم."),
      T("Transmitter electronics","إلكترونيات المرسل","Processes the sensor signal and drives analogue/digital outputs.","تعالج إشارة الحساس وتقود المخارج التماثلية والرقمية."),
      T("Local display / status LEDs","الشاشة المحلية / مؤشرات الحالة","Indicate gas level, fault and status according to device design.","تبين مستوى الغاز والعطل والحالة حسب تصميم الجهاز.")
    ],
    "analysis-ait-ph":[
      T("Glass measuring electrode","قطب القياس الزجاجي","Develops a pH-sensitive potential across the glass membrane.","يولد جهداً حساساً لـpH عبر الغشاء الزجاجي."),
      T("Reference electrode","القطب المرجعي","Provides a stable reference potential.","يوفر جهداً مرجعياً مستقراً."),
      T("Temperature element","عنصر قياس الحرارة","Provides temperature compensation for the pH measurement.","يوفر تعويض الحرارة لقياس pH."),
      T("Electrolyte / junction","الإلكتروليت / الوصلة","Maintains ionic contact with the process sample.","يحافظ على التلامس الأيوني مع عينة العملية."),
      T("Cable / preamplifier","الكابل / المضخم الأولي","Carries the high-impedance electrode signal with suitable conditioning.","ينقل إشارة القطب عالية الممانعة مع التهيئة المناسبة.")
    ],
    "automation-ao":[
      T("Output channel","قناة الخرج","Generates the configured current or voltage output.","تولد خرج التيار أو الجهد المضبوط."),
      T("DAC / output driver","محول رقمي-تماثلي / سائق الخرج","Converts controller data into an electrical output.","يحول بيانات المتحكم إلى خرج كهربائي."),
      T("Output protection","حماية الخرج","Protects the channel against specified faults and overloads.","تحمي القناة من الأعطال والحمل الزائد المحددين."),
      T("Field terminals","أطراف الحقل","Connect the output channel to the final element or loop.","تربط قناة الخرج بالعنصر النهائي أو الحلقة.")
    ],
    "automation-barrier":[
      T("Field-side terminals","أطراف جهة الحقل","Connect the intrinsically safe field circuit.","تربط دائرة الحقل ذات الأمان الجوهري."),
      T("Safe-side terminals","أطراف جهة المنطقة الآمنة","Connect the associated apparatus to the control system.","تربط الجهاز المرتبط بنظام التحكم."),
      T("Isolation / zener elements","عناصر العزل / زينر","Limit transferred energy according to the barrier type and certification.","تحد من الطاقة المنقولة حسب نوع الحاجز واعتماده."),
      T("Earth connection (zener type)","وصلة التأريض (نوع زينر)","Requires the certified low-impedance earth arrangement specified by the manufacturer.","تتطلب ترتيب تأريض منخفض الممانعة وفق شهادة المصنع.")
    ],
    "pressure-msv":[
      T("Manifold body","جسم المانيفولد","Contains the pressure passages and valve seats.","يحتوي على مسارات الضغط ومقاعد الصمامات."),
      T("HP / LP isolation valves","صمامات عزل HP وLP","Isolate the high- and low-pressure connections where provided.","تعزل وصلتي الضغط العالي والمنخفض عند وجودهما."),
      T("Equalizing valve","صمام الموازنة","Connects high and low sides for an equalizing function in applicable DP arrangements.","يربط الجهتين لوظيفة الموازنة في ترتيبات DP المناسبة."),
      T("Vent / drain ports","منافذ التنفيس والتصريف","Provide designated test or drain connections when the approved design includes them.","توفر وصلات اختبار أو تصريف عندما ينص التصميم المعتمد عليها."),
      T("Process adapters / gaskets","محولات العملية والحشيات","Provide the model- and service-specific process interface.","توفر وصلة العملية الخاصة بالموديل والخدمة.")
    ],
    "pressure-ds":[
      T("Isolation diaphragm","غشاء العزل","Separates process fluid from the fill system while transmitting pressure.","يفصل مائع العملية عن نظام التعبئة مع نقل الضغط."),
      T("Fill fluid","سائل التعبئة","Transfers pressure from the diaphragm to the remote sensor.","ينقل الضغط من الغشاء إلى الحساس البعيد."),
      T("Seal body / flange","جسم الختم / الفلنجة","Provides the process pressure boundary and mounting interface.","يشكل حد ضغط العملية وواجهة التثبيت."),
      T("Capillary tube","الأنبوب الشعري","Carries fill fluid to a remotely mounted transmitter; length and routing matter.","ينقل سائل التعبئة إلى المرسل البعيد؛ يؤثر الطول ومسار التمديد."),
      T("Remote transmitter connection","وصلة المرسل البعيد","Connects the fill system to the pressure measuring cell.","تربط نظام التعبئة بخلية قياس الضغط.")
    ],
    "pressure-pcal":[
      T("Pressure generation pump","مضخة توليد الضغط","Generates controlled test pressure within its specified medium and range.","تولد ضغط اختبار مضبوطاً ضمن وسيطها ومجالها المحددين."),
      T("Reference pressure module","وحدة الضغط المرجعية","Provides the reference measurement when fitted and calibrated for the test.","توفر القياس المرجعي عند تركيبها ومعايرتها للاختبار."),
      T("Reservoir / test medium","الخزان / وسيط الاختبار","Holds the compatible liquid or gas used by the calibrator.","يحتوي السائل أو الغاز المتوافق المستخدم في المعاير."),
      T("Fine adjustment / volume control","الضبط الدقيق / التحكم في الحجم","Allows controlled pressure adjustment on supported models.","يسمح بضبط الضغط تدريجياً في الموديلات التي تدعمه."),
      T("Isolate / vent valves","صمامات العزل والتنفيس","Connect, isolate and safely release test pressure as the manual specifies.","تصل وتعزل وتحرر ضغط الاختبار بأمان وفق دليل الجهاز."),
      T("Test hose and adapters","خرطوم الاختبار والمحولات","Connect the calibrator to the instrument using pressure-rated fittings.","تربط المعاير بالجهاز باستخدام وصلات مصنفة للضغط.")
    ],
    "temperature-tw":[
      T("Thermowell stem / shank","ساق / جسم البئر الحراري","Extends into the process and transfers heat toward the sensor.","يمتد داخل العملية وينقل الحرارة نحو الحساس."),
      T("Tip","رأس البئر الحراري","Defines the closed end exposed to the process temperature.","يحدد النهاية المغلقة المعرضة لحرارة العملية."),
      T("Bore","الثقب الداخلي","Accepts the temperature sensor or insert.","يستقبل حساس الحرارة أو الملحق الداخلي."),
      T("Process connection","وصلة العملية","May be threaded, flanged or welded according to the design.","قد تكون ملولبة أو فلنجية أو ملحومة حسب التصميم."),
      T("Instrument connection","وصلة الجهاز","Retains or seals the temperature insert at the top end.","تثبت أو تحكم إغلاق مجس الحرارة عند الطرف العلوي.")
    ],
    "temperature-ti":[
      T("Dial and scale","القرص والتدريج","Displays the specified temperature range and unit.","يعرض مدى درجة الحرارة ووحدتها المحددين."),
      T("Pointer and movement","المؤشر وآلية الحركة","Convert the sensing-element response into pointer movement.","تحول استجابة عنصر القياس إلى حركة للمؤشر."),
      T("Bimetal element / capillary system","عنصر ثنائي المعدن / نظام شعري","Provides the temperature response according to thermometer design.","يوفر الاستجابة الحرارية وفق تصميم الترمومتر."),
      T("Stem or bulb","الساق أو البصيلة","Transfers process heat to the measuring element.","تنقل حرارة العملية إلى عنصر القياس."),
      T("Case and window","الهيكل والنافذة","Protect the mechanism and allow local reading.","يحميان الآلية ويسمحان بالقراءة المحلية.")
    ],
    "level-ls-cap":[
      T("Capacitive probe","المسبار السعوي","Forms the sensing electrode and responds to changes in surrounding dielectric properties.","يشكل قطب الاستشعار ويستجيب لتغير خصائص العزل للمادة المحيطة."),
      T("Insulation coating","طبقة العزل","Separates the electrode from the process where the design requires insulated sensing.","تفصل القطب عن العملية عندما يتطلب التصميم استشعاراً معزولاً."),
      T("Oscillator / evaluation circuit","دائرة المذبذب والمعالجة","Detects capacitance changes and determines the switching state.","تكشف تغير السعة وتحدد حالة التبديل."),
      T("Sensitivity adjustment","ضبط الحساسية","Sets the detection threshold on models that provide adjustment.","يضبط حد الكشف في الموديلات التي توفر هذا الخيار."),
      T("Process fitting / housing","وصلة العملية / الهيكل","Provides mechanical mounting and environmental protection.","يوفر التثبيت الميكانيكي والحماية البيئية.")
    ],
    "level-lt-mag":[
      T("Magnetostrictive probe","المسبار المغناطوستريكي","Guides the measurement pulse along the sensing length.","يوجه نبضة القياس على طول منطقة الاستشعار."),
      T("Magnetic float","العوامة المغناطيسية","Moves with the liquid surface and carries the sensing magnet.","تتحرك مع سطح السائل وتحمل مغناطيس الاستشعار."),
      T("Waveguide / sensing wire","موجّه الموجة / سلك الاستشعار","Carries the magnetostrictive timing response used to locate the float.","ينقل استجابة التوقيت المغناطوستريكية المستخدمة لتحديد موضع العوامة."),
      T("Electronics head","رأس الإلكترونيات","Excites and evaluates the probe signal and calculates level.","يثير إشارة المسبار ويعالجها ويحسب المستوى."),
      T("Chamber / process connection","الحجرة / وصلة العملية","Mounts the probe in the tank or external chamber.","تثبت المسبار في الخزان أو الحجرة الخارجية.")
    ],
    "flow-ft-turb":[
      T("Rotor / turbine wheel","الدوار / عجلة التوربين","Rotates in proportion to flow under the meter's calibration conditions.","يدور بما يتناسب مع التدفق وفق شروط معايرة المقياس."),
      T("Bearings and shaft","المحامل والمحور","Support rotor rotation and influence friction and service life.","تدعم دوران الدوار وتؤثر في الاحتكاك والعمر التشغيلي."),
      T("Pickup sensor","حساس التقاط النبضات","Detects rotor movement and generates electrical pulses.","يكتشف حركة الدوار ويولد نبضات كهربائية."),
      T("Meter body and flow conditioner","جسم المقياس ومهيئ الجريان","Provide the flow passage and specified internal geometry.","يوفران ممر الجريان والهندسة الداخلية المحددة."),
      T("Pulse transmitter / preamplifier","مرسل النبضات / المضخم الأولي","Conditions the pickup signal for the receiving instrument.","يهيئ إشارة الالتقاط لجهاز الاستقبال.")
    ],
    "flow-fe-venturi":[
      T("Converging section","القسم المتقارب","Accelerates the fluid toward the throat.","يسرع المائع باتجاه الحلق."),
      T("Throat","الحلق","Provides the minimum flow area and pressure tapping region.","يوفر أصغر مساحة للجريان ومنطقة أخذ الضغط."),
      T("Diverging section","القسم المتباعد","Recovers part of the static pressure downstream.","يستعيد جزءاً من الضغط الساكن بعد الحلق."),
      T("Upstream pressure tap","نقطة الضغط قبل العنصر","Provides upstream static pressure for the differential measurement.","توفر الضغط الساكن قبل العنصر لقياس الفرق."),
      T("Differential pressure connections","وصلات فرق الضغط","Connect the taps to the DP measurement system.","تربط نقاط الضغط بمنظومة قياس DP.")
    ],
    "flow-ft-rotameter":[
      T("Tapered metering tube","أنبوب القياس المخروطي","Creates an increasing annular flow area with float rise.","يوفر مساحة جريان حلقية تتزايد مع ارتفاع العوامة."),
      T("Float","العوامة","Moves to the equilibrium position corresponding to flow.","تتحرك إلى موضع اتزان يتوافق مع التدفق."),
      T("Scale","التدريج","Displays flow for the specified fluid and reference conditions.","يعرض التدفق للمائع وظروف المرجع المحددة."),
      T("Guides / float stops","الموجهات / محددات العوامة","Keep the float within the intended travel path.","تحافظ على حركة العوامة ضمن المسار المحدد."),
      T("Process connections","وصلات العملية","Connect inlet and outlet to the pipework.","تربط المدخل والمخرج بشبكة الأنابيب.")
    ],
    "analysis-fd":[
      T("Optical window","النافذة البصرية","Admits the selected spectral radiation to the detector.","تسمح بمرور الإشعاع الطيفي المحدد إلى الكاشف."),
      T("UV / IR detector elements","عناصر كشف UV / IR","Sense the spectral bands used by the detector design.","تستشعر النطاقات الطيفية المستخدمة في تصميم الكاشف."),
      T("Optical filters","المرشحات البصرية","Restrict incoming radiation to the designed wavelength bands.","تحصر الإشعاع الداخل في نطاقات الأطوال الموجية المصممة."),
      T("Signal processing electronics","إلكترونيات معالجة الإشارة","Evaluate flame signatures and apply the configured alarm logic.","تقيّم خصائص اللهب وتطبق منطق الإنذار المضبوط."),
      T("Mounting bracket / aiming hardware","حامل التثبيت / معدات التوجيه","Sets and retains the detector's field of view.","تحدد وتحافظ على مجال رؤية الكاشف.")
    ],
    "switches-ls-limit":[
      T("Actuator lever / roller","ذراع التشغيل / البكرة","Receives mechanical movement from the monitored equipment.","يستقبل الحركة الميكانيكية من المعدة المراقبة."),
      T("Plunger / operating mechanism","المكبس / آلية التشغيل","Transfers actuator travel to the switch mechanism.","ينقل مشوار الذراع إلى آلية المفتاح."),
      T("NO / NC contact block","كتلة التلامس NO / NC","Changes electrical state at the specified operating point.","تغير الحالة الكهربائية عند نقطة التشغيل المحددة."),
      T("Return spring","نابض الإرجاع","Returns the actuator when the external force is removed.","يعيد المشغل عند زوال القوة الخارجية."),
      T("Enclosure and cable entry","الهيكل ومدخل الكابل","Protect the contacts and provide the specified cable interface.","يحميان التلامسات ويوفران واجهة الكابل المحددة.")
    ],
    "switches-esd-pb":[
      T("Mushroom actuator head","رأس التشغيل الفطري","Provides a large, readily identifiable emergency push surface.","يوفر سطح ضغط كبيراً يسهل تمييزه للطوارئ."),
      T("Mechanical latching mechanism","آلية التثبيت الميكانيكي","Retains the operated state until the specified reset action.","تحتفظ بحالة التشغيل إلى حين إجراء إعادة الضبط المحدد."),
      T("Contact blocks / channels","كتل التلامس / القنوات","Provide the designed electrical channels to the safety system.","توفر القنوات الكهربائية المصممة إلى نظام السلامة."),
      T("Mounting collar / enclosure","طوق التثبيت / الهيكل","Supports the device and protects its internal contacts.","يثبت الجهاز ويحمي نقاط التلامس الداخلية."),
      T("Identification plate","لوحة التعريف","Identifies the ESD function and equipment tag.","تحدد وظيفة ESD ورمز الجهاز.")
    ],
    "valves-cv-bfly":[
      T("Body","جسم الصمام","Contains the disc and forms the pressure boundary.","يحتوي القرص ويشكل حدود الضغط."),
      T("Disc","القرص","Rotates in the flow path to throttle or isolate according to design.","يدور داخل مسار الجريان للخنق أو العزل وفق التصميم."),
      T("Seat / liner","المقعد / البطانة","Provides sealing between disc and body.","توفر الإحكام بين القرص والجسم."),
      T("Stem / shaft","الساق / المحور","Transfers actuator torque to the disc.","ينقل عزم المشغل إلى القرص."),
      T("Bearings and packing","المحامل والحشوة","Support shaft rotation and seal the shaft penetration.","تدعم دوران المحور وتحكم الإغلاق حوله.")
    ],
    "valves-ip":[
      T("Input terminals","أطراف الدخل","Receive the configured analogue command signal.","تستقبل إشارة الأمر التماثلية المضبوطة."),
      T("I/P transducer element","عنصر التحويل I/P","Converts the electrical input into a pneumatic signal.","يحول الدخل الكهربائي إلى إشارة هوائية."),
      T("Nozzle / flapper or equivalent stage","الفوهة / الرفراف أو مرحلة مكافئة","Controls the pneumatic pilot stage in applicable designs.","تتحكم في المرحلة الهوائية الطيارة في التصاميم التي تستخدمها."),
      T("Pneumatic relay","المرحل الهوائي","Provides the output pressure required by the connected device.","يوفر ضغط الخرج المطلوب للجهاز المتصل."),
      T("Supply / output ports","منافذ التغذية والخرج","Connect instrument air and the pneumatic output line.","تربط هواء الأجهزة وخط الخرج الهوائي.")
    ],
    "valves-afr":[
      T("Filter element","عنصر الترشيح","Removes specified particulate contamination from instrument air.","يزيل الجسيمات الملوثة المحددة من هواء الأجهزة."),
      T("Filter bowl / drain","وعاء المرشح / التصريف","Collects separated liquid and allows draining where fitted.","يجمع السائل المفصول ويسمح بتصريفه عند وجوده."),
      T("Regulator diaphragm","غشاء المنظم","Senses downstream pressure and balances spring force.","يستشعر ضغط المصب ويوازن قوة النابض."),
      T("Adjustment spring / knob","نابض الضبط / المقبض","Sets the regulated output pressure within model limits.","يضبط ضغط الخرج ضمن حدود الموديل."),
      T("Pressure gauge","مقياس الضغط","Indicates regulated pressure where fitted.","يعرض ضغط التنظيم عند وجوده.")
    ],
    "piping-trap":[
      T("Trap body","جسم المصيدة","Contains the internal operating element and pressure boundary.","يحتوي عنصر التشغيل الداخلي ويشكل حدود الضغط."),
      T("Valve seat / orifice","مقعد الصمام / الفتحة","Controls discharge of condensate and air according to trap type.","يتحكم في تصريف المكثفات والهواء حسب نوع المصيدة."),
      T("Float / disc / thermostatic element","العوامة / القرص / العنصر الثرموستاتي","Responds to condensate level, pressure or temperature depending on design.","يستجيب لمستوى المكثفات أو الضغط أو الحرارة حسب التصميم."),
      T("Strainer","المصفاة","Protects internal moving parts from debris where fitted.","تحمي الأجزاء المتحركة الداخلية من الشوائب عند وجودها."),
      T("Inlet and outlet connections","وصلتا الدخول والخروج","Connect the trap to the condensate and steam piping.","تربطان المصيدة بخطوط البخار والمكثفات.")
    ],
    "mechanical-pump-pd":[
      T("Casing","الغلاف","Contains the working chambers and pressure boundary.","يحتوي حجرات العمل ويشكل حدود الضغط."),
      T("Rotors / gears / displacement element","الدوارات / التروس / عنصر الإزاحة","Capture and move a defined volume of fluid per cycle or revolution.","تحجز وتنقل حجماً محدداً من المائع في كل دورة."),
      T("Shaft and bearings","المحور والمحامل","Transmit drive and support the rotating assembly.","تنقل الحركة وتدعم المجموعة الدوارة."),
      T("Mechanical seal / packing","الختم الميكانيكي / الحشوة","Controls leakage along the shaft penetration.","تتحكم في التسرب حول اختراق المحور."),
      T("Relief / bypass protection","حماية التنفيس / التجاوز","Protects against trapped discharge pressure when designed and installed.","تحمي من ضغط الطرد المحبوس عندما تكون مصممة ومركبة.")
    ],
    "mechanical-air-dryer":[
      T("Pre-filter","المرشح الأولي","Removes liquid and particulate loading before the drying stage.","يزيل السوائل والجسيمات قبل مرحلة التجفيف."),
      T("Drying element / desiccant","عنصر التجفيف / مادة الامتزاز","Removes water vapour according to dryer technology.","يزيل بخار الماء وفق تقنية المجفف."),
      T("Switching valves","صمامات التبديل","Direct air between drying and regeneration paths in applicable designs.","توجه الهواء بين مساري التجفيف والتجديد في التصاميم المناسبة."),
      T("After-filter","المرشح اللاحق","Retains downstream carryover from the drying stage where specified.","يحتجز ما قد ينتقل من مرحلة التجفيف عند اشتراطه."),
      T("Dew point monitor","مراقب نقطة الندى","Measures outlet-air moisture performance where installed.","يقيس أداء رطوبة هواء الخرج عند تركيبه.")
    ],
    "automation-jb":[
      T("Enclosure","الهيكل","Protects terminals and internal connections from the specified environment.","يحمي الأطراف والتوصيلات الداخلية من البيئة المحددة."),
      T("Terminal blocks","كتل الأطراف","Join field cores to outgoing multicore or panel wiring.","تربط أسلاك الحقل بالكابل المتعدد أو توصيلات اللوحة."),
      T("Cable glands","جلاندات الكابلات","Provide cable retention and environmental sealing for the specified enclosure rating.","تثبت الكابل وتحقق الإحكام البيئي وفق تصنيف الصندوق."),
      T("Earth bar / terminals","شريط / أطراف التأريض","Provide protective or screen bonding as shown in approved drawings.","توفر تأريض الحماية أو ربط الشيلد وفق الرسومات المعتمدة."),
      T("Identification markers","علامات التعريف","Identify terminals, cores and cable destinations.","تعرف الأطراف والقلوب ووجهات الكابلات.")
    ],
    "speed-m155":[
      T("Threaded sensor body","جسم الحساس الملولب","Provides the mechanical mounting interface; match the thread and reach to the exact M155 variant.","يوفر واجهة التثبيت الميكانيكية؛ طابق السن وطول الوصول مع نسخة M155 الفعلية."),
      T("Magnetic pole piece","القطب المغناطيسي","Concentrates the magnetic field near the passing ferrous target.","يركز المجال المغناطيسي قرب الهدف الحديدي المار أمامه."),
      T("Internal pickup coil","ملف الالتقاط الداخلي","Generates an induced AC signal as target motion changes magnetic flux.","يولد إشارة AC مستحثة عندما تغير حركة الهدف الفيض المغناطيسي."),
      T("Two-pin connector","موصل ثنائي الطرفين","Carries the passive pickup signal to a compatible conditioner or speed input.","ينقل إشارة الحساس السلبي إلى مهيئ إشارة أو مدخل سرعة متوافق."),
      T("Locknut","صامولة القفل","Secures the sensor position after the approved gap is set.","تثبت موضع الحساس بعد ضبط الفجوة المعتمدة."),
      T("Target gear / ferrous target","ترس الهدف / الهدف الحديدي","Provides evenly spaced ferrous features that create repeatable pulses as it rotates.","يوفر أسناناً أو معالم حديدية متباعدة بانتظام لتوليد نبضات متكررة أثناء الدوران.")
    ],
    "calibration-f754":[
      T("Display and soft keys","الشاشة ومفاتيح الوظائف","Shows measured/source values, units, status and guided calibration tasks.","تعرض القيم المقاسة أو المولدة والوحدات والحالة ومهام المعايرة."),
      T("Measure input jacks","مقابس القياس","Accept signals for measurement using the exact jack/function shown in the 753/754 manual.","تستقبل الإشارات للقياس وفق المقبس والوظيفة المحددين في دليل 753/754."),
      T("Source output jacks","مقابس التوليد","Provide selected electrical signals; do not connect a source output to an energized loop without an approved test boundary.","توفر الإشارات الكهربائية المختارة؛ لا توصل خرج التوليد بحلقة حية دون حدود اختبار معتمدة."),
      T("Thermocouple connector","موصل الثرموكبل","Accepts the specified thermocouple mini-plug with correct polarity and type.","يستقبل قابس الثرموكبل المصغر المحدد مع مراعاة القطبية والنوع."),
      T("Pressure module interface","واجهة وحدة الضغط","Connects compatible Fluke pressure modules. The 753/754 manual lists 700Pxx models; Fluke's official 750P/750R instruction sheet also lists the 753 and 754 among compatible calibrators. Do not assume the series are interchangeable; verify exact module part number, connector, range, media limits and calibration certificate.","تربط وحدات Fluke 700Pxx، كما يدرج دليل 750P/750R الرسمي معايري 753 و754 ضمن الأجهزة المتوافقة. طابق رقم الوحدة والموصل والمدى وشهادة المعايرة؛ ولا تفترض أن سلسلتي 700P و750P/750R متبادلتان."),
      T("HART and USB interfaces","واجهتا HART وUSB","Support HART communication and PC data transfer as described in the model manual.","تدعمان اتصال HART ونقل البيانات إلى الحاسوب وفق دليل الموديل.")
    ],
    "calibration-mc6":[
      T("Colour touchscreen","شاشة لمس ملونة","Displays the selectable operating modes and guided measurement/calibration functions.","تعرض أوضاع التشغيل والوظائف الموجهة للقياس والمعايرة."),
      T("Universal TC connectors","موصلات الثرموكبل العامة","Provide thermocouple measurement/simulation using the selected type and polarity.","توفر قياس ومحاكاة الثرموكبل وفق النوع والقطبية المختارين."),
      T("RTD and resistance terminals","أطراف RTD والمقاومة","Support resistance measurement/simulation and RTD connections according to the port diagram.","تدعم قياس ومحاكاة المقاومة وتوصيلات RTD وفق مخطط المنافذ."),
      T("Current and voltage terminals","أطراف التيار والجهد","Provide separate input/output functions; check the selected mode and terminal limits.","توفر وظائف إدخال وإخراج منفصلة؛ تحقق من الوضع وحدود الأطراف."),
      T("Pressure module connections","توصيلات وحدات الضغط","Interface with the installed internal/external pressure modules; range is module-specific.","تتصل بوحدات الضغط الداخلية أو الخارجية المركبة؛ المدى خاص بالوحدة."),
      T("Communicator interface and options","واجهة وخيارات الاتصال","Provides HART/FOUNDATION Fieldbus/PROFIBUS PA only when the corresponding options are installed.","توفر HART وFOUNDATION Fieldbus وPROFIBUS PA فقط عند تثبيت الخيارات المقابلة.")
    ],
    "calibration-dpi611":[
      T("Touchscreen and task dashboard","شاشة اللمس ولوحة المهام","Selects pressure, electrical and documenting tasks shown by the installed software version.","تختار مهام الضغط والكهرباء والتوثيق المتاحة في إصدار البرنامج المركب."),
      T("Pressure test port","منفذ اختبار الضغط","Connects the pressure source and device under test using a correctly rated compatible adapter.","يربط مصدر الضغط والجهاز تحت الاختبار بمحول متوافق وذي تصنيف مناسب."),
      T("Pressure pump and selector","مضخة الضغط ومحدد التشغيل","Provide the internal pressure-generation path; operate only as described in K0571.","يوفران مسار توليد الضغط الداخلي؛ يستخدمان وفق تعليمات K0571 فقط."),
      T("Volume adjuster","ضابط حجم الضغط","Allows fine pressure adjustment within the selected pressure-generation mode.","يسمح بضبط الضغط بدقة ضمن وضع التوليد المختار."),
      T("Pressure release valve","صمام تحرير الضغط","Releases pressure through the specified path before disconnecting the test assembly.","يحرر الضغط عبر المسار المحدد قبل فصل مجموعة الاختبار."),
      T("Electrical input/output terminals","أطراف الإدخال والإخراج الكهربائية","Connect mA and other supported electrical tasks using the labelled ports and the on-screen connection diagram.","تربط مهام mA والإشارات الكهربائية المدعومة عبر المنافذ المسماة ومخطط التوصيل الظاهر.")
    ],
    "valves-act-657-667":[
      T("Diaphragm casing","غلاف الغشاء","Contains the diaphragm and pressure chamber; casing details vary by actuator size.","يحتوي على الغشاء وحجرة الضغط؛ تختلف تفاصيل الغلاف حسب حجم المشغل."),
      T("Molded diaphragm","الغشاء المصبوب","Converts loading pressure into force on the diaphragm plate.","يحول ضغط التحميل إلى قوة على لوحة الغشاء."),
      T("Actuator spring and seat","نابض المشغل ومقعده","Opposes diaphragm force and determines spring action/range with the selected size.","يعاكس قوة الغشاء ويحدد فعل النابض ومداه مع الحجم المختار."),
      T("Actuator stem and connector","ساق المشغل والوصلة","Transfers actuator motion to the valve stem; adjustment is size and valve-specific.","ينقل حركة المشغل إلى ساق الصمام؛ الضبط خاص بالحجم والصمام."),
      T("Yoke and mounting","اليوك والتثبيت","Supports the actuator and interfaces with the valve bonnet/positioner mounting.","يدعم المشغل ويربطه بغطاء الصمام وحامل Positioner."),
      T("Travel indicator and stops","مؤشر المشوار والمحددات","Indicates travel and limits stroke where the approved configuration includes stops.","يبين المشوار ويحد الحركة عند وجود محددات في التكوين المعتمد.")
    ],
    "analysis-gc-maxum-ii":[
      T("Analyzer cabinet and purge enclosure","خزانة المحلل وحجرة التطهير","Protects internal modules; purge/pressurization configuration is application and certification-specific.","تحمي الوحدات الداخلية؛ نظام التطهير والضغط خاص بالتطبيق والاعتماد."),
      T("Sample conditioning system","نظام تهيئة العينة","Controls sample delivery, filtration and conditioning before injection; exact layout is project-specific.","ينظم وصول العينة وترشيحها وتهيئتها قبل الحقن؛ التخطيط خاص بالمشروع."),
      T("Sample valve / injector","صمام العينة / الحاقن","Introduces a repeatable sample quantity into the chromatographic flow path.","يدخل كمية عينة متكررة إلى مسار الكروماتوغراف."),
      T("Column and oven assembly","مجموعة العمود والفرن","Separates components under the configured column and temperature program.","تفصل المكونات وفق العمود وبرنامج الحرارة المحددين."),
      T("Detector module","وحدة الكاشف","Measures separated components; TCD/FID/FPD/PDD availability depends on the analyzer application.","تقيس المكونات المفصولة؛ توفر TCD/FID/FPD/PDD يعتمد على تطبيق المحلل."),
      T("Electronics and maintenance panel","الإلكترونيات ولوحة الصيانة","Controls analysis functions and exposes diagnostics/chromatograms for maintenance.","تتحكم بوظائف التحليل وتعرض التشخيصات والكروماتوغرامات للصيانة.")
    ],
    "automation-sis-1756-l84es":[
      T("Primary GuardLogix controller","المتحكم الأساسي GuardLogix","Executes standard and safety application tasks according to the approved configuration.","ينفذ مهام التحكم القياسي والسلامة وفق التكوين المعتمد."),
      T("Safety partner controller","شريك السلامة","Required for the documented SIL 3 GuardLogix 5580 configuration; model compatibility must be verified.","مطلوب في تكوين GuardLogix 5580 الموثق لـSIL 3؛ يجب التحقق من توافق الموديل."),
      T("ControlLogix chassis and power supply","هيكل ControlLogix ومصدر التغذية","Provides the platform and power for compatible controller and I/O modules.","يوفر المنصة والتغذية لوحدات المتحكم وI/O المتوافقة."),
      T("Safety I/O modules","وحدات Safety I/O","Interface safety sensors and final elements through approved safety-rated connections.","تربط حساسات السلامة والعناصر النهائية عبر توصيلات معتمدة للسلامة."),
      T("EtherNet/IP ports and network","منافذ وشبكة EtherNet/IP","Carry controller and I/O communications; topology and safety connections are project-specific.","تنقل اتصالات المتحكم وI/O؛ الطوبولوجيا واتصالات السلامة خاصة بالمشروع."),
      T("Safety task and signature","مهمة السلامة والتوقيع","Provide the verified safety application context and change-detection record.","يوفران سياق تطبيق السلامة المتحقق منه وسجل كشف التغييرات.")
    ]
  };

  const partNames = {
    "sensing diaphragm or cell":["غشاء أو خلية الاستشعار","Senses applied pressure and transfers it to the measurement cell."],
    "isolating diaphragms":["أغشية العزل","Separate process fluid from the sensor fill system."],
    "fill fluid where applicable":["سائل التعبئة (إن وجد)","Transfers pressure from isolating diaphragm to the sensor."],
    "electronics":["الإلكترونيات","Processes the sensor signal and manages configuration/diagnostics."],
    "terminal compartment":["حجرة أطراف التوصيل","Contains electrical terminals and wiring connections."],
    "display":["الشاشة","Displays measured variable, units and status."],
    "process connection":["وصلة العملية","Mechanical interface to process tapping or flange."],
    "dual pressure ports":["منفذا الضغط العالي والمنخفض HP/LP","Apply high- and low-side pressure to the differential sensor."],
    "sensor diaphragm":["غشاء الحساس","Deflects in response to differential pressure."],
    "manifold":["المانيفولد / مجموعة صمامات العزل","Provides model-specific isolation, equalization and test connections."],
    "impulse tubing":["أنابيب نقل الضغط","Carry process pressure from tapping points."],
    "dial":["قرص التدريج","Carries the scale and engineering units."],
    "pointer":["المؤشر","Indicates measured pressure on the dial."],
    "movement":["آلية الحركة","Transfers sensing-element movement to the pointer."],
    "bourdon tube or diaphragm":["أنبوب بوردون أو غشاء","Converts pressure into mechanical displacement."],
    "socket":["قاعدة / وصلة الضغط","Connects the gauge to the process."],
    "window":["نافذة القراءة","Protects the dial while allowing visual reading."],
    "pressure element":["عنصر استشعار الضغط","Responds mechanically to applied pressure."],
    "spring":["النابض","Provides force opposing the measured pressure."],
    "setpoint adjustment":["آلية ضبط نقطة الفصل","Sets pressure threshold, subject to exact device design."],
    "microswitch":["المفتاح الدقيق","Changes contact state at the trip point."],
    "contacts":["نقاط التلامس الكهربائية","Provide NO/NC switching output."],
    "platinum element":["عنصر البلاتين","Changes resistance with temperature."],
    "lead wires":["أسلاك التوصيل","Carry RTD resistance signal to transmitter or input card."],
    "sheath":["غلاف الحماية","Provides mechanical and corrosion protection."],
    "connection head":["رأس التوصيل","Houses terminal block or head-mounted transmitter."],
    "thermoelement":["العنصر الحراري","Dissimilar conductors generate temperature-dependent EMF."],
    "extension/compensating cable":["كابل التمديد / التعويض","Carries thermocouple signal using compatible alloy."],
    "antenna/lens":["الهوائي / العدسة","Radiates microwave pulse toward product surface."],
    "probe/waveguide":["المسبار / موجّه الموجة","Guides radar pulse along probe."],
    "electrodes":["الأقطاب الكهربائية","Sense induced voltage in conductive liquid."],
    "liner":["البطانة الداخلية","Electrically isolates and protects the meter tube."],
    "excitation coils":["ملفات الإثارة","Generate magnetic field in electromagnetic flowmeter."],
    "one or more vibrating tubes":["أنبوب أو أنابيب اهتزازية","Vibrate; mass flow changes the phase response."],
    "pickup coil":["ملف الالتقاط","Detects changing magnetic field from passing target."],
    "oscillator coil":["ملف المذبذب","Creates the field used to detect a metallic target."],
    "actuator":["المشغّل","Converts pneumatic/electrical energy into movement."],
    "stem":["ساق الصمام","Transfers actuator movement to closure element."],
    "bonnet":["غطاء الصمام / Bonnet","Supports stem and closes body opening."],
    "valve body":["جسم الصمام","Contains pressure boundary and flow path."],
    "plug":["السدادة / Plug","Moves relative to seat to throttle or shut off flow."],
    "seat":["المقعد","Provides sealing or throttling surface."],
    "positioner":["مموضع الصمام","Compares command with travel and adjusts actuator pressure."],
    "flange ring":["حلقة الفلنجة","Provides bolted connection to mating flange."],
    "gasket":["الحشية / الجوان","Seals between mating flange faces."],
    "stud bolt":["مسمار ربط كامل القلاوظ","Clamps the flange joint with specified nut/procedure."],
    "heavy hex nut":["صامولة سداسية ثقيلة","Provides specified engagement and bearing area."],
    "hardened washer":["وردة مقساة","Distributes load where specified."],
    "motor":["المحرك الكهربائي","Supplies rotational power."],
    "coupling":["القارنة / الكوبلن","Transfers torque between shafts."],
    "bearings":["المحامل / الرولمان بلي","Support rotating shafts."],
    "impeller":["الدافع / المروحة الداخلية","Transfers energy to fluid in centrifugal pump."],
    "casing":["جسم المضخة / الغلاف","Contains fluid and converts velocity to pressure."],
    "cpu":["وحدة المعالجة المركزية CPU","Executes control program and communication tasks."],
    "input channel":["قناة الإدخال","Receives and conditions field input."],
    "output channel":["قناة الإخراج","Drives configured field output."],
    "power supply":["مزود الطاقة","Supplies DC power to control system."],
    "sample probe":["مسبار أخذ العينة","Extracts representative process sample."],
    "sample conditioning":["منظومة تهيئة العينة","Conditions sample before analysis."],
    "analyzer cell":["خلية التحليل","Measures required chemical/physical property."],
"body":["جسم الجهاز","Contains the internal parts and defines the pressure or structural boundary."],
    "body/chamber":["الجسم / الحجرة","Contains the process or sensing chamber."],
    "housing":["الهيكل / الغلاف","Protects internal components from the specified environment."],
    "enclosure":["الغلاف الواقي","Provides the specified environmental and mechanical protection."],
    "casing":["الغلاف / جسم المعدة","Contains the working parts or process fluid."],
    "stem":["الساق","Transfers linear movement to the closure or sensing element."],
    "stem/shaft":["الساق / العمود","Transfers operating movement or torque."],
    "shaft":["العمود","Transmits rotational torque."],
    "disc":["القرص","Moves to regulate or stop flow."],
    "ball":["الكرة","Rotates to open or close the flow passage."],
    "seat":["المقعد","Provides the sealing or contact surface."],
    "seats":["المقاعد","Provide the sealing surfaces."],
    "bonnet":["غطاء الصمام","Closes the body opening and supports the stem."],
    "packing":["حشوة منع التسرب","Seals around a moving stem or shaft."],
    "glands":["حشوات / موانع تسرب","Seal cable, shaft or stem entry points according to design."],
    "plug":["السدادة","Moves against the seat to control flow."],
    "piston":["المكبس","Converts pressure into mechanical movement."],
    "diaphragm":["الغشاء","Deflects under pressure and transfers force or measurement."],
    "pilot diaphragm":["غشاء الصمام الطيار","Controls the pilot stage of the regulator or valve."],
    "regulator diaphragm":["غشاء المنظم","Responds to downstream pressure and controls the regulator."],
    "spring":["النابض","Provides a restoring or closing force."],
    "spring pack":["مجموعة النوابض","Provides the specified actuator or mechanism force."],
    "coil":["الملف","Creates or senses a magnetic field."],
    "solenoid":["الملف اللولبي","Converts electrical energization into mechanical actuation."],
    "relay":["المرحل","Switches or transfers an electrical/pneumatic control signal."],
    "microswitch":["المفتاح الدقيق","Changes electrical contact state at a mechanical threshold."],
    "contacts":["نقاط التلامس","Provide the specified electrical switching path."],
    "switch contacts":["نقاط تلامس المفتاح","Provide NO/NC switching outputs."],
    "display":["الشاشة","Shows measured values, units and device status."],
    "local display":["الشاشة المحلية","Provides local process indication."],
    "indicator":["المؤشر","Shows a measured value or device state."],
    "scale":["التدريج","Defines the reading range and engineering unit."],
    "pointer":["المؤشر","Indicates the reading on a dial."],
    "movement":["آلية الحركة","Transfers mechanical sensing movement to the indicator."],
    "terminal box":["صندوق أطراف التوصيل","Contains electrical terminals for field wiring."],
    "terminal blocks":["بلوكات أطراف التوصيل","Connect field conductors to the internal circuit."],
    "terminal base":["قاعدة أطراف التوصيل","Supports and organizes electrical terminals."],
    "terminal head":["رأس التوصيل","Houses the terminal block or transmitter."],
    "cable entry":["مدخل الكابل","Provides the specified cable-gland or conduit interface."],
    "cable":["كابل","Carries the electrical or communication signal."],
    "cable gland":["جلاند الكابل","Seals and retains the cable at the enclosure entry."],
    "connectors":["الموصلات","Provide detachable electrical connections."],
    "connector":["الموصل","Provides an electrical or signal interface."],
    "earth bar":["قضيب التأريض","Provides the designated protective-earth termination."],
    "earth connection":["وصلة التأريض","Connects the equipment to the specified grounding system."],
    "grounding rings":["حلقات التأريض","Provide a reference/grounding path for the meter installation."],
    "shield":["درع / شاشة الكابل","Reduces electromagnetic interference when terminated as specified."],
    "screen/drain wire":["شاشة / سلك التصريف","Provides shielding or drain continuity where specified."],
    "power supply":["مزود الطاقة","Supplies the specified electrical power."],
    "fuse":["مصهر كهربائي","Protects the circuit against specified overcurrent conditions."],
    "controller":["المتحكم","Executes the assigned control or signal-processing function."],
    "cpu":["وحدة المعالجة المركزية CPU","Executes the control program and communications."],
    "backplane":["اللوحة الخلفية","Provides internal power and data interconnection."],
    "communication port":["منفذ الاتصال","Connects the device to a fieldbus, HART or engineering interface."],
    "networks":["الشبكات","Provide communication paths between control devices."],
    "network interface":["واجهة الشبكة","Connects the controller or instrument to the communication network."],
    "input channel":["قناة الإدخال","Receives and conditions a field input signal."],
    "output channel":["قناة الإخراج","Generates a configured field output."],
    "input stage":["مرحلة الدخل","Receives and conditions the incoming signal."],
    "output stage":["مرحلة الخرج","Drives the configured electrical output."],
    "input protection":["حماية الدخل","Protects the channel within its specified electrical limits."],
    "signal conditioner":["مهيئ الإشارة","Filters, isolates or scales the measured signal."],
    "signal conditioner.":["مهيئ الإشارة","Filters, isolates or scales the measured signal."],
    "sensor":["الحساس","Detects a physical or chemical process variable."],
    "sensor element":["عنصر الحساس","Responds to the measured physical or chemical variable."],
    "sensing element":["عنصر الاستشعار","Responds to the measured variable."],
    "sensor head":["رأس الحساس","Houses the sensing element or sensor electronics."],
    "sensor housing":["هيكل الحساس","Protects the sensor assembly."],
    "probe":["المجس","Extends the sensing element into the process or measurement zone."],
    "rod":["قضيب","Provides a rigid sensing or mechanical support element."],
    "threaded rod":["قضيب ملولب","Provides a threaded mechanical connection."],
    "pickup":["حساس التقاط","Detects a passing target or changing physical condition."],
    "pickoffs":["حساسات الالتقاط","Measure the moving element response."],
    "excitation coils":["ملفات الإثارة","Generate the magnetic field in the flowmeter."],
    "electrodes":["الأقطاب","Detect the induced electrical signal."],
    "electrode":["القطب","Senses an electrochemical or electrical potential."],
    "liner":["البطانة","Protects and electrically isolates the measuring tube."],
    "impeller":["الدافع","Transfers energy to fluid in a centrifugal pump."],
    "rotor":["الدوار","Rotates within the machine or sensor assembly."],
    "rotors/gears":["الدوارات / التروس","Transfer rotation or provide the measured displacement."],
    "stator":["العضو الثابت","Provides the stationary electromagnetic or mechanical assembly."],
    "bearings":["المحامل","Support rotating shafts and control radial/axial movement."],
    "bearing":["المحمل","Supports a rotating shaft."],
    "coupling":["القارنة / الكوبلن","Transfers torque between driver and driven shafts."],
    "shaft coupling":["قارنة العمود","Connects and transmits torque between shafts."],
    "gearbox":["علبة التروس","Reduces or changes rotational speed and torque."],
    "gear train":["مجموعة التروس","Transfers and changes mechanical motion."],
    "fan":["المروحة","Moves air or gas through the equipment."],
    "cooler":["المبرد","Removes heat from the process fluid or equipment."],
    "shell":["غلاف المبادل","Contains the shell-side fluid in a shell-and-tube exchanger."],
    "tube bundle":["حزمة الأنابيب","Provides the tube-side heat-transfer passage."],
    "tube sheets":["صفائح تثبيت الأنابيب","Support and seal heat-exchanger tubes."],
    "baffles":["الحواجز","Direct shell-side flow and support tubes."],
    "nozzle":["الفوهة","Provides a process inlet, outlet or instrument connection."],
    "inlet/outlet":["المدخل / المخرج","Provides the process flow connection."],
    "drain":["وصلة التصريف","Allows controlled drainage under the approved procedure."],
    "vent":["منفذ التنفيس","Allows venting when permitted by the approved procedure."],
    "vent/test port":["منفذ التنفيس / الاختبار","Provides a designated test or vent connection."],
    "flange":["الفلنجة","Provides a bolted piping or equipment connection."],
    "flange face":["وجه الفلنجة","Provides the gasket seating surface."],
    "bolt holes":["ثقوب البراغي","Define the bolting pattern."],
    "studs":["مسامير الربط الملولبة","Provide the flange-joint clamping load."],
    "nuts":["الصواميل","Engage the stud threads and retain joint preload."],
    "washers":["الوردات","Distribute bearing load when required."],
    "nut pair":["زوج صواميل","Forms the specified threaded fastening pair."],
    "grade mark":["علامة الدرجة","Identifies the fastener grade where specified."],
    "grade/heat marking":["علامة الدرجة / الصهرة","Supports material identification and traceability."],
    "thread":["القلاوظ","Defines the threaded engagement."],
    "threads":["القلاوظ","Provide the threaded engagement and load transfer."],
    "heavy hex":["رأس / شكل سداسي ثقيل","Provides the specified wrenching and bearing geometry."],
    "gasket":["الحشية / الجوان","Seals between mating flange faces."],
    "gaskets":["الحشيات / الجوانات","Seal the specified equipment or piping joints."],
    "filter":["المرشح","Removes particles or contaminants from the process stream."],
    "filter element":["عنصر الترشيح","Captures contaminants within the filter housing."],
    "coalescing filter":["مرشح تجميعي","Coalesces fine liquid droplets for removal from gas or air."],
    "dryer":["المجفف","Removes moisture from the gas or compressed air."],
    "desiccant":["المادة المجففة","Adsorbs moisture in a desiccant dryer."],
    "receiver":["خزان الاستقبال","Stores compressed air or process fluid within its rated design."],
    "regulator":["منظم الضغط","Controls downstream pressure within its design limits."],
    "pressure regulator":["منظم الضغط","Reduces or maintains downstream pressure."],
    "air ports":["منافذ الهواء","Connect the pneumatic supply and output."],
    "actuator":["المشغّل","Converts pneumatic or electrical energy into mechanical movement."],
    "pneumatic relay":["المرحل الهوائي","Controls actuator air supply or exhaust."],
    "positioner":["مموضع الصمام","Compares command with actual travel and adjusts actuator pressure."],
    "volume booster":["معزز حجم الهواء","Increases pneumatic flow capacity to the actuator."],
    "i/p stage":["مرحلة تحويل التيار إلى ضغط","Converts electrical current into a pneumatic signal."],
    "valves":["الصمامات","Control, isolate or direct the process flow."],
    "check valves":["صمامات عدم الرجوع","Permit flow in the intended direction and limit reverse flow."],
    "isolation valves":["صمامات العزل","Provide process isolation when operated under approved procedures."],
    "sample tubing":["أنابيب العينة","Carry the sample to the analyzer."],
    "sample probe":["مسبار أخذ العينة","Extracts a representative process sample."],
    "sample conditioning":["تهيئة العينة","Conditions pressure, temperature and cleanliness before analysis."],
    "analyzer cell":["خلية التحليل","Measures the required chemical or physical property."],
    "glass measuring electrode":["قطب القياس الزجاجي","Develops the pH-sensitive potential."],
    "reference electrode":["القطب المرجعي","Provides a stable reference potential."],
    "temperature sensor":["حساس الحرارة","Measures temperature for indication or compensation."],
    "thermoelement":["عنصر المزدوج الحراري","Generates a temperature-dependent thermoelectric voltage."],
    "extension/compensating cable":["كابل التمديد / التعويض","Carries the thermocouple signal using a compatible alloy."],
    "connection head":["رأس التوصيل","Houses the terminal block or head-mounted transmitter."],
    "protective sheath":["غلاف الحماية","Protects the sensing element from the process environment."],
    "thermowell":["البئر الحراري","Protects the temperature sensor and provides a process pressure boundary."],
    "capillary where fitted":["الأنبوب الشعري","Transmits pressure in remote-seal systems."],
    "fill fluid":["سائل التعبئة","Transfers pressure within a diaphragm-seal assembly."],
    "process diaphragm":["غشاء العملية","Separates the process medium from the measurement system."],
    "float magnet":["مغناطيس العوامة","Transfers float movement to an external indicator or switch."],
    "tuning fork":["الشوكة الاهتزازية","Vibrates and detects damping when covered by product."],
    "optical window":["النافذة البصرية","Protects the optical path while allowing light transmission."],
    "bluff body":["الجسم المعيق للتدفق","Sheds vortices whose frequency is related to flow velocity."],
    "orifice plate/nozzle/venturi":["صفيحة أوريفيس / فوهة / فنتوري","Primary flow element that creates a differential pressure."],
"transmitter":["المرسل","Converts the sensing or process signal into the configured output and diagnostics."],
    "terminals":["أطراف التوصيل","Provide electrical connections for field wiring and power."],
    "seals":["مانعات التسرب","Prevent process or lubricant leakage at the specified sealing interfaces."],
    "filters":["المرشحات","Remove contaminants or particles from the process stream or utility supply."],
    "isolation":["العزل","Separates electrical, process or mechanical sections as designed."],
    "facing":["سطح الإحكام","Provides the specified gasket contact surface and finish."],
    "bore":["التجويف الداخلي / القطر الداخلي","Defines the internal passage or machined opening."],
    "process seal":["مانع تسرب العملية","Separates the process medium from the instrument or equipment internals."],
    "dp transmitter":["مرسل فرق الضغط DP","Measures the pressure difference between the high- and low-pressure ports."],
    "converter":["المحوّل","Converts a measured signal or process variable into the required output."],
    "pressure taps":["نقاط أخذ الضغط","Transfer static pressure from defined locations to the measuring system."],
    "nut":["صامولة","Engages the mating thread and retains the specified fastening load."],
    "case":["الهيكل / جسم الجهاز","Protects the internal mechanism and provides the enclosure."],
    "sensor cell":["خلية الاستشعار","Responds to the measured pressure or physical variable."],
    "reference sensor":["الحساس المرجعي","Provides the reference measurement used by the instrument."],
    "optics":["المنظومة البصرية","Focuses or directs optical energy toward the detector or target."],
    "detector":["الكاشف","Senses the incoming radiation, light or target response."],
    "float":["العوامة","Moves with liquid level and actuates the sensing or switching mechanism."],
    "insulation":["العزل","Electrically or thermally separates components as specified."],
    "switch electronics":["إلكترونيات المفتاح","Evaluate the sensing signal and control the switching output."],
    "amplifier":["المضخّم","Amplifies or conditions the low-level sensor signal."],
    "yoke":["الحامل / جسر التثبيت","Supports and aligns the actuator or valve assembly."],
    "cover":["الغطاء","Encloses and protects the equipment opening or internal mechanism."],
    "diaphragm/piston":["الغشاء / المكبس","Converts pressure into mechanical force or movement."],
    "orifice":["فتحة الاختناق / الأوريفيس","Creates the defined restriction used for differential-pressure flow measurement."],
    "limit switches":["مفاتيح نهاية المشوار","Indicate or switch at defined actuator or mechanism travel limits."],
    "gauge":["مقياس / عداد","Provides local indication of the measured pressure or process variable."],
    "drive":["وحدة القيادة","Provides the mechanical or electrical energy needed for operation."],
    "nozzles":["الفوهات","Provide process inlet, outlet or instrument connection points."],
    "supports":["الدعامات","Carry mechanical loads and maintain equipment position."],
    "drains":["وصلات التصريف","Allow controlled removal of liquid or condensate under approved procedures."],
    "washer":["وردة / حلقة توزيع الحمل","Distributes bearing load between the nut/bolt and mating surface when specified."],
    "i/o":["مداخل / مخارج I/O","Interface field signals with the controller."],
    "optional fill fluid":["سائل التعبئة الاختياري","Transfers pressure through a remote seal or diaphragm system where fitted."],
    "process port":["منفذ العملية","Connects the device to the process pressure or flow point."],
    "setpoint spring":["نابض نقطة الضبط","Provides the force defining the setpoint in the specific switch or regulator."],
    "reset mechanism":["آلية إعادة الضبط","Returns the mechanism to its normal state after the trip condition clears."],
    "two pressure ports":["منفذا ضغط","Apply the high- and low-side pressures to a differential sensing element."],
    "diaphragm or capsule":["غشاء أو كبسولة","Deflects under pressure and transfers displacement to the measurement mechanism."],
    "optional alarm contacts":["نقاط إنذار اختيارية","Provide discrete alarm switching when included in the gauge design."],
    "block valves":["صمامات العزل","Isolate the pressure line or instrument connection."],
    "equalizing valve(s)":["صمام / صمامات الموازنة","Equalize pressure across a differential-pressure instrument when the approved procedure requires it."],
    "vent/test ports":["منافذ التنفيس والاختبار","Provide designated test or vent connections."],
    "stem packing":["حشوة ساق الصمام","Seals around the moving valve stem."],
    "process connections":["وصلات العملية","Connect equipment to the process piping or vessel."],
    "seal body":["جسم الختم الغشائي","Houses the diaphragm seal and fill system."],
    "transmitter interface":["واجهة المرسل","Provides the mechanical or electrical interface to the transmitter."],
    "vacuum port":["منفذ التفريغ","Connects the gauge or transmitter to the vacuum system."],
    "cable or display":["الكابل أو الشاشة","Provides signal transmission or local indication depending on the configuration."],
    "pressure source":["مصدر الضغط","Generates the reference pressure used for verification or calibration."],
    "hoses":["الخراطيم","Carry pressure or fluid between the test source, reference and device."],
    "adapters":["المهايئات / وصلات التحويل","Match test equipment connections to the device pressure port."],
    "ceramic or mineral-insulated support":["دعامة خزفية أو معزولة معدنيًا","Supports and electrically isolates temperature-sensor conductors."],
    "junction":["وصلة القياس","Forms the sensing junction between the thermocouple conductors."],
    "sensor input terminals":["أطراف دخل الحساس","Accept RTD, thermocouple or other configured sensor wiring."],
    "measurement electronics":["إلكترونيات القياس","Condition and convert the sensor response into a process value."],
    "housing/display":["الهيكل / الشاشة","Protects instrument electronics and provides local indication."],
    "tip":["طرف المجس","Defines the sensing end inserted into the process or measurement zone."],
    "shank":["ساق / عنق المجس","Provides the mechanical length between the connection and sensing tip."],
    "wake-frequency design":["تصميم تردد الدوامات / الاهتزاز","Checks mechanical excitation risk from flow-induced vortex shedding."],
    "bulb/probe or sensor":["بصيلة / مجس أو حساس","Senses temperature or pressure depending on the instrument design."],
    "capillary where applicable":["الأنبوب الشعري عند وجوده","Transfers pressure or temperature response through a remote sensing assembly."],
    "optional capillary":["أنبوب شعري اختياري","Connects a remote sensing element to the instrument body."],
    "signal processing":["معالجة الإشارة","Filters, linearizes and evaluates the sensor signal."],
    "aiming laser where fitted":["ليزر تحديد الهدف عند وجوده","Indicates the measurement spot for non-contact optical instruments."],
    "transmitter electronics":["إلكترونيات المرسل","Process the sensor signal and generate configured outputs."],
    "nozzle interface":["واجهة الفوهة","Defines the mounting interface between instrument and process nozzle."],
    "probe/rod/cable":["المسبار / القضيب / الكابل","Extends the sensing element into the process or measurement region."],
    "coaxial/rod interface":["واجهة المسبار المحوري / القضيب","Guides the sensing signal through the selected probe construction."],
    "transducer":["المحوّل الحساس","Converts an energy or physical variable into an electrical signal or vice versa."],
    "transceiver":["وحدة الإرسال والاستقبال","Transmits and receives communication or sensing signals."],
    "mounting thread/flange":["قلاوظ / فلنجة التثبيت","Provides the mechanical mounting connection."],
    "signal electronics":["إلكترونيات الإشارة","Condition and interpret the signal from the sensor."],
    "hp/lp impulse lines":["أنابيب نقل الضغط العالي والمنخفض","Transmit process pressure to the HP and LP ports."],
    "wet/dry leg":["الرجل المبللة / الجافة","Provides the reference head in differential-pressure level measurement."],
    "vessel taps":["نقاط أخذ الضغط من الوعاء","Connect the DP system to defined vessel pressure locations."],
    "guide stem or chamber":["قضيب توجيه أو حجرة العوامة","Guides float travel or contains the level-switch mechanism."],
    "reed/magnet":["مفتاح رييد / مغناطيس","Changes electrical contact state when the float magnet passes."],
    "switch contact":["نقطة تلامس المفتاح","Provides the discrete switching output."],
    "piezoelectric drive":["محرك كهرضغطي","Excites the tuning-fork or sensor vibration."],
    "guard/ground reference":["درع / مرجع تأريض","Provides the electrical reference or shielding arrangement."],
    "mounting":["التثبيت","Secures the sensor or instrument to the process or structure."],
    "glass or reflex plates":["ألواح زجاجية / عاكسة","Provide the visual level indication window."],
    "drain/vent":["منفذ التصريف / التنفيس","Provides controlled draining or venting when authorized."],
    "insulating holders":["حوامل عازلة","Support electrodes or conductors while maintaining electrical isolation."],
    "relay/controller":["مرحل / وحدة تحكم","Evaluates the input and operates the configured output."],
    "drive coil":["ملف القيادة","Excites the measuring tube, sensor or mechanical drive."],
    "optional temperature/pressure compensation":["تعويض اختياري للحرارة / الضغط","Corrects the measured variable for configured process conditions where supported."],
    "meter body":["جسم جهاز القياس","Contains the measuring element and provides process connections."],
    "conditioner":["مهيئ الإشارة / التدفق","Conditions a signal or process stream for reliable measurement."],
    "transducers":["المحوّلات الحسية","Convert physical energy or process variables into measurable signals."],
    "clamp rails or spool":["قضبان تثبيت / قطعة أنبوبية","Support clamp-on transducers or form the measuring spool."],
    "cables":["الكابلات","Carry the sensor, power or communication signals."],
    "impulse lines":["أنابيب نقل الضغط","Transmit process pressure from tapping points to the instrument."],
    "flow computer":["حاسوب التدفق","Calculates corrected flow from primary measurements and configured properties."],
    "plate":["الصفيحة","Provides the calibrated geometry of a primary flow or sealing element."],
    "carrier":["الحامل","Supports and locates the plate or mechanical component."],
    "flange union or meter run":["وصلات الفلنجة / مقطع القياس","Locates the primary flow element in the piping run."],
    "convergent inlet":["المدخل المتقارب","Accelerates flow toward the throat of a venturi tube."],
    "throat":["عنق الفنتوري","Provides the minimum flow area and associated pressure measurement point."],
    "diffuser":["الناشر","Recovers pressure as the flow area increases downstream."],
    "impact ports":["منافذ الضغط المواجهة للتدفق","Sense impact or total pressure in a pitot-type device."],
    "static ports":["منافذ الضغط الساكن","Sense static pressure for velocity or DP calculation."],
    "tapered tube":["الأنبوب المخروطي","Provides the variable-area passage of a rotameter."],
    "guides":["أدلة التوجيه","Keep the float, rotor or moving element correctly aligned."],
    "paddle/thermal probe":["مجس مجداف / حراري","Detects flow using mechanical deflection or thermal transfer."],
    "heated sensor":["حساس مسخّن","Measures heat transfer to the process stream for thermal mass-flow calculation."],
    "flow conditioner":["مهيئ نمط الجريان","Reduces swirl and improves the velocity profile before measurement."],
    "chamber":["الحجرة","Contains the moving or sensing components."],
    "reference junction":["الوصلة المرجعية","Provides the reference potential for an electrochemical or thermocouple measurement, depending on type."],
    "flow assembly":["مجموعة قياس التدفق","Combines the primary sensor, body and connection parts."],
    "platinum/gold electrode":["قطب بلاتين / ذهب","Provides the sensing surface in ORP or electrochemical measurement."],
    "conductivity cell":["خلية التوصيلية","Measures the electrical conductivity of the sample."],
    "electrodes/coil":["الأقطاب / الملف","Sense or generate the electrical/magnetic field used in measurement."],
    "optical cap or membrane":["غطاء بصري / غشاء","Protects the optical detector or sensing membrane."],
    "electrolyte where applicable":["الإلكتروليت عند وجوده","Maintains ionic conduction in the sensing electrode assembly."],
    "calibration ports":["منافذ المعايرة","Provide approved connections for verification or calibration."],
    "heated line":["خط مسخّن","Maintains sample temperature to reduce condensation or adsorption."],
    "weather guard":["واقي الطقس","Protects the instrument from direct weather exposure."],
    "detector sensor":["حساس الكاشف","Detects the target gas, flame or physical condition."],
    "heater":["السخان","Maintains the required operating temperature."],
    "mounting bracket":["حامل التثبيت","Supports the sensor or detector in the specified orientation."],
    "sampling cell":["خلية أخذ العينة","Holds the sample in the measurement zone."],
    "relay/pnp/npn output":["خرج مرحل / PNP / NPN","Provides the configured discrete electrical output."],
    "paddle, thermal, turbine or dp sensing element":["عنصر كشف مجدافي / حراري / توربيني / DP","Detects flow using the sensing principle selected by the device."],
    "switch output":["خرج المفتاح","Provides the configured discrete output signal."],
    "emitter":["الباعث","Emits the light or sensing energy used for detection."],
    "reflector for retroreflective types":["عاكس للنوع العاكس","Returns the emitted light beam to the photoelectric receiver."],
    "lever/roller/plunger":["ذراع / بكرة / مكبس","Transfers mechanical movement to the limit-switch contacts."],
    "magnet":["مغناطيس","Creates or transfers the magnetic field used by the sensor or switch."],
    "pole piece":["قطب مغناطيسي","Concentrates magnetic flux near the sensing target."],
    "connector/cable":["موصل / كابل","Provides the electrical connection and signal path."],
    "piezoelectric element or velocity coil":["عنصر كهرضغطي / ملف سرعة","Detects vibration or motion according to the sensor technology."],
    "mounting stud":["مسمار تثبيت","Secures the device to its mounting point."],
    "mushroom operator":["زر ضغط فطري","Provides a manual operator interface for a pushbutton or emergency stop."],
    "positive-opening contacts":["نقاط تلامس ذات فتح إيجابي","Provide mechanically linked contact opening in the specified safety switch."],
    "latching mechanism":["آلية التعشيق","Retains the switch or actuator state until the specified reset action."],
    "safety relay/plc interface":["واجهة مرحل / PLC أمان","Connects the safety device to the safety control logic."],
    "plug/ball/disc":["سدادة / كرة / قرص","Forms the valve closure element according to valve type."],
    "fire-safe features where specified":["خصائص مقاومة الحريق عند اشتراطها","Provide the certified fire-safe design features for the exact valve."],
    "seat/liner":["مقعد / بطانة","Provides sealing or internal surface protection."],
    "wedge/slab":["إسفين / بوابة مسطحة","Provides the gate closure element in a gate valve."],
    "handwheel/actuator":["عجلة يدوية / مشغّل","Provides manual or powered valve operation."],
    "disc/ball":["قرص / كرة","Provides the rotating or moving valve closure element."],
    "hinge or spring":["مفصل أو نابض","Guides or biases the moving check-valve closure element."],
    "pilot":["طيار / صمام تحكم طيار","Controls the main regulator or valve stage."],
    "blowdown ring":["حلقة التنفيس / ضبط الرفع","Adjusts the blowdown characteristic on applicable safety-relief valve designs."],
    "test lever where fitted":["ذراع اختبار عند وجوده","Allows a designated test action on certain relief-valve designs."],
    "local control station":["محطة تحكم محلية","Provides local start/stop or operating commands."],
    "torque switches":["مفاتيح عزم","Limit actuator torque and protect the valve mechanism."],
    "control board":["لوحة التحكم","Processes commands and actuator feedback."],
    "torque motor":["محرك عزم","Drives the actuator torque mechanism."],
    "flapper/nozzle":["رفرف / فوهة هوائية","Modulates pneumatic pressure in a positioner or relay stage."],
    "bowl":["وعاء المرشح / المنظم","Collects liquid or contaminants in a filter-regulator assembly."],
    "supply/output ports":["منافذ التغذية والخرج","Connect the pneumatic supply and actuator output."],
    "bypass":["خط التجاوز / Bypass","Provides an alternate flow path where the approved design includes it."],
    "restriction":["محدد / فتحة اختناق","Restricts flow to shape pressure or dynamic response."],
    "exhaust":["منفذ العادم الهوائي","Releases pneumatic air from the actuator or relay."],
    "cam stack":["مجموعة الكامات","Transfers actuator motion to limit-switch contacts."],
    "microswitch/proximity sensors":["مفاتيح دقيقة / حساسات قرب","Detect actuator or valve position."],
    "tapered hub":["عنق مخروطي","Provides the tapered transition from fitting or flange to pipe."],
    "weld end":["نهاية اللحام","Provides the weld preparation for piping connection."],
    "hub":["عنق / محور","Provides a mounting, connection or torque-transfer interface."],
    "welds":["اللحامات","Join the specified pressure-boundary or structural components."],
    "solid flange":["فلنجة صلبة","Provides a rigid flanged connection or backing interface."],
    "gasket contact surface":["سطح تماس الحشية","Provides the specified sealing surface finish."],
    "socket bore":["تجويف مقبس اللحام","Receives the pipe end for a socket-weld connection."],
    "weld":["اللحام","Joins the specified components according to the approved welding procedure."],
    "threaded hub":["عنق ملولب","Provides a threaded connection to the mating fitting or pipe."],
    "gasket face":["وجه الحشية / سطح الإحكام","Provides the gasket mating surface."],
    "backing flange":["فلنجة خلفية","Supports and clamps a lap-joint stub end."],
    "stub end":["نهاية Stub End","Forms the loose flange sealing face in a lap-joint arrangement."],
    "lap face":["وجه التراكب","Provides the gasket contact surface in the lap-joint assembly."],
    "bolts":["البراغي / المسامير","Provide the mechanical clamping load in the joint."],
    "winding strip":["شريط اللف","Forms the metal winding of a spiral-wound gasket."],
    "inner ring":["الحلقة الداخلية","Supports the winding and controls the inner diameter."],
    "centering ring":["حلقة التمركز","Centers the gasket between mating flanges."],
    "gasket id/od":["القطر الداخلي / الخارجي للحشية","Defines the gasket fit and sealing geometry."],
    "oval or octagonal ring":["حلقة بيضاوية أو ثمانية الأضلاع","Provides the metal sealing element in a ring-type joint."],
    "machined groove":["مجرى مشغول","Receives the ring gasket and creates the metal-to-metal sealing interface."],
    "flange faces":["وجها الفلنجتين","Provide the opposing sealing surfaces of the bolted joint."],
    "screen/basket":["شبكة / سلة الترشيح","Captures debris in a strainer or filter."],
    "differential pressure taps":["نقاط أخذ فرق الضغط","Provide pressure connections upstream and downstream of the element."],
    "float/bucket/disc/thermostatic element":["عوامة / دلو / قرص / عنصر حراري","Provides condensate detection and discharge control in a steam trap."],
    "strainer":["مصفاة","Captures debris before it reaches downstream equipment."],
    "mechanical seal":["مانع تسرب ميكانيكي","Restricts leakage along a rotating pump shaft."],
    "baseplate":["قاعدة تثبيت المعدة","Supports and aligns the driver and driven equipment."],
    "gears/screws/diaphragm/plunger":["تروس / لوالب / غشاء / مكبس","Provide the positive-displacement mechanism in the pump design."],
    "relief system":["منظومة تخفيف الضغط","Protects the pump or process against excessive discharge pressure."],
    "cylinder":["الأسطوانة","Provides the reciprocating compressor or actuator working chamber."],
    "rings":["الحلقات","Seal or guide a piston or rotating component according to design."],
    "suction/discharge valves":["صمامات السحب والطرد","Control intake and discharge flow in the compressor or pump."],
    "crankshaft":["عمود المرفق","Converts rotary motion into reciprocating piston movement."],
    "adc":["محول تناظري إلى رقمي ADC","Converts the analogue sensor signal into digital data for processing."],
    "adjustment":["آلية الضبط","Provides the specified mechanical or electronic adjustment."],
    "ai/ao":["قنوات الإدخال والإخراج التماثلي","Interface analogue process signals with the control system."],
    "alignment":["المحاذاة","Keeps coupled equipment or sensing parts in the specified alignment."],
    "anchor":["مرساة / نقطة تثبيت","Anchors the probe, float, pipe or equipment as designed."],
    "antenna":["الهوائي","Transmits or receives the radar or radio-frequency signal."],
    "armor":["درع الكابل","Provides mechanical protection for the cable."],
    "assembly":["مجموعة التجميع","Combines the specified components into the complete unit."],
    "bedding":["طبقة التبطين","Provides a protective or support layer within the cable or equipment assembly."],
    "bottom":["القاع","Forms the lower closure or bottom surface of a vessel or tank."],
    "breather":["منفّس / مرشح تنفيس","Allows pressure equalization while limiting contaminant ingress as designed."],
    "bulb/probe":["بصيلة / مجس","Senses temperature or process conditions at the measurement location."],
    "bund":["حوض احتواء ثانوي","Contains leakage around tanks or process equipment."],
    "capillary or electronic sensor":["أنبوب شعري أو حساس إلكتروني","Transfers the measurement response through a remote or electronic sensing arrangement."],
    "channel labels":["ملصقات تعريف القنوات","Identify each input/output channel and field connection."],
    "channel led":["مؤشر LED للقناة","Indicates channel status or fault state."],
    "channel/head":["القناة / الرأس","Provides the channel or sensor-head interface."],
    "coalescer":["مجمع القطرات / عنصر التجميع","Combines fine liquid droplets so they can be separated from the gas or air stream."],
    "coating":["الطلاء / طبقة الحماية","Protects the material against corrosion or environmental exposure."],
    "communication modules":["وحدات الاتصال","Provide communication interfaces between controllers, devices and networks."],
    "communications":["الاتصالات","Transfer data between the instrument, controller and supervisory systems."],
    "communicator":["جهاز الاتصال / المبرمج المحمول","Provides configuration, diagnostics and communication with supported field devices."],
    "conductor":["الموصل الكهربائي","Carries current or signal through the cable."],
    "controller/interface":["المتحكم / الواجهة","Processes commands or connects the device to the control system."],
    "controllers":["المتحكمات","Execute control logic and manage field input/output."],
    "dac":["محول رقمي إلى تناظري DAC","Converts digital controller data into an analogue output."],
    "dampers":["المخمدات","Reduce pulsation, vibration or dynamic pressure variation as designed."],
    "device dd/dtm or edd":["ملفات وصف الجهاز DD/DTM/EDD","Provide the device-specific configuration and diagnostic interface."],
    "di/do":["قنوات الإدخال / الإخراج الرقمي","Interface discrete field contacts and loads with the control system."],
    "dip switches":["مفاتيح ضبط DIP","Set device options or communication/configuration parameters."],
    "double-end stud":["مسمار ذو طرفين ملولبين","Provides threaded engagement at both ends for the specified joint."],
    "dp indicators":["مؤشرات فرق الضغط","Display differential pressure across a filter or process element."],
    "drain/breather":["منفذ تصريف / تنفيس","Drains liquid and permits controlled venting according to the approved procedure."],
    "embedment":["عمق التثبيت داخل الخرسانة","Defines the installed depth of an anchor bolt or embedded component."],
    "engineering software":["برنامج الهندسة والتهيئة","Configures, monitors and diagnoses the control or instrumentation system."],
    "eye bolt":["مسمار حلقي","Provides a designated lifting or attachment point within its rated use."],
    "feedback sensor":["حساس التغذية الراجعة","Measures actual travel, position or motion for closed-loop control."],
    "filler":["مادة الحشو","Fills the sealing or gasket structure and contributes to the designed seal."],
    "filter cartridges":["خراطيش الترشيح","Capture specified contaminants inside the filter vessel."],
    "flat or beveled form as specified":["شكل مسطح أو مشطوف حسب المواصفة","Provides the specified washer geometry and bearing interface."],
    "flow control":["عنصر / وحدة التحكم بالتدفق","Regulates or adjusts process flow within the designed operating range."],
    "flow meter":["مقياس التدفق","Measures the volumetric or mass flow of the process fluid."],
    "frame":["الهيكل / الإطار","Supports and encloses the mechanical or electrical assembly."],
    "fully threaded stud":["مسمار ملولب بالكامل","Provides threaded engagement along the full shank length."],
    "gateways":["بوابات الاتصال","Bridge data between field, control and supervisory networks."],
    "gears":["التروس","Transfer rotary motion and change speed or torque."],
    "grade/heat identification":["علامة الدرجة / رقم الصهرة","Supports material identification and batch traceability."],
    "grounding":["التأريض","Provides the specified electrical reference and protective bonding."],
    "grout":["مونة التثبيت","Fills the gap beneath a baseplate and transfers loads to the foundation."],
    "handwheel":["عجلة التشغيل اليدوية","Allows manual operation of the valve or mechanism."],
    "hart modem":["مودم اتصال HART","Interfaces a communicator or computer with the HART loop."],
    "header":["المجمع / خط التوزيع الرئيسي","Distributes process fluid, instrument air or sample flow to branches."],
    "heads":["الرؤوس / الأغطية النهائية","Close or support the end of a vessel or equipment body."],
    "heat treatment record":["سجل المعالجة الحرارية","Documents the required material heat-treatment process."],
    "heavy hex bolt or approved twist-off assembly":["مسمار سداسي ثقيل أو مجموعة شد معتمدة","Provides the structural bolting assembly specified for the joint."],
    "hex bolt, stud or threaded rod":["مسمار سداسي أو مسمار ربط أو قضيب ملولب","Provides the selected threaded fastening member."],
    "hex head":["رأس سداسي","Provides the wrenching surface for tightening or loosening."],
    "high/low ports":["منافذ الضغط العالي والمنخفض","Apply the high- and low-side pressure to a differential-pressure instrument."],
    "historian":["قاعدة / خادم سجل البيانات Historian","Stores time-series process values and events for retrieval and analysis."],
    "hmi":["واجهة الإنسان والآلة HMI","Displays process information and operator controls."],
    "hook/head/plate":["خطاف / رأس / صفيحة التثبيت","Provides the anchoring geometry for the specified bolt."],
    "impact-test and material traceability documents":["وثائق اختبار الصدم وتتبع المادة","Verify low-temperature material qualification and batch traceability."],
    "impeller/rotor":["الدافع / الدوار","Transfers energy or motion within the pump or rotating machine."],
    "input filter":["مرشح الدخل","Filters electrical or process input disturbances before evaluation."],
    "inspection port":["منفذ الفحص","Provides access for inspection or maintenance under approved isolation conditions."],
    "internal diagram":["مخطط التوصيل الداخلي","Shows internal terminals and device wiring."],
    "internals":["الأجزاء الداخلية","Include the internal working components of the equipment."],
    "isolation barrier":["حاجز العزل الكهربائي","Separates circuits and limits transferred energy according to the certified design."],
    "junction box":["صندوق التوصيل","Houses terminal connections between field cables and equipment."],
    "led":["مؤشر LED","Indicates power, status or alarm state."],
    "level devices":["أجهزة قياس / كشف المستوى","Measure or switch on the liquid or solid level."],
    "level switches":["مفاتيح المستوى","Provide discrete switching at defined level conditions."],
    "loop resistor/load":["مقاومة / حمل الحلقة","Provides the electrical load and loop impedance required by the circuit."],
    "loop supply as design requires":["تغذية الحلقة حسب التصميم","Supplies the loop when the selected input/output design requires it."],
    "lubrication":["التشحيم","Reduces friction and wear in rotating or moving parts."],
    "lubrication system":["منظومة التشحيم","Stores, filters and distributes lubricant to the machine components."],
    "male/female rotors":["دوار ذكر / دوار أنثى","Form the intermeshing screw elements in a rotary screw machine."],
    "manways":["فتحات الدخول والتفتيش","Provide access to the inside of a vessel or tank under approved isolation."],
    "markings":["العلامات التعريفية","Identify grade, type, flow direction, rating or traceability."],
    "marshalling":["لوحة تجميع وترحيل الإشارات","Organizes field wiring between junction boxes and control-system I/O."],
    "matched nuts":["الصواميل المطابقة","Match the bolt material, thread, grade and joint specification."],
    "material/heat certificate":["شهادة المادة / الصهرة","Documents chemical composition, mechanical properties and material traceability."],
    "modem/router":["مودم / موجه شبكة","Provides the communication link between field devices and remote systems."],
    "mtr":["شهادة فحص المادة MTR","Records material test results and traceability."],
    "oil":["الزيت","Lubricates, cools or seals the equipment according to its design."],
    "oil separator":["فاصل الزيت","Separates lubricant from compressed gas or air."],
    "operator stations":["محطات التشغيل","Provide operator displays and control interfaces."],
    "optional transmitter":["مرسل اختياري","Converts the sensor signal into the configured output when fitted."],
    "oscillator":["المذبذب","Generates the excitation signal used by the sensor or switching circuit."],
    "output":["الخرج","Provides the configured electrical, pneumatic or digital output."],
    "output driver":["سائق الخرج","Drives the specified output load or field circuit."],
    "output terminals":["أطراف الخرج","Connect the output channel to the field device."],
    "overload/diagnostic contacts":["نقاط تلامس الحمل الزائد / التشخيص","Provide alarm or fault contacts for the power supply or device."],
    "pair twist":["لف الأزواج","Reduces electromagnetic interference and crosstalk in signal cables."],
    "passivation/coating where specified":["التخميل / الطلاء حسب المواصفة","Improves corrosion resistance when specified for the material."],
    "plunger":["مكبس دفع / Plunger","Transfers linear force or displacement in the mechanism."],
    "power":["الطاقة / التغذية","Provides operating energy to the device or control system."],
    "power terminals":["أطراف التغذية","Connect the specified electrical supply."],
    "power/battery":["مصدر الطاقة / البطارية","Provides the operating supply or backup power."],
    "pressure gauge":["مقياس الضغط","Provides local pressure indication."],
    "pressure ports":["منافذ الضغط","Connect the measuring element to the process pressure."],
    "pressure shell":["غلاف الضغط","Contains the internal pressure within the equipment design limits."],
    "pump":["المضخة","Transfers liquid or gas energy through the process system."],
    "reference":["المرجع","Provides the reference value or potential for the measurement."],
    "relief device":["جهاز تخفيف الضغط","Protects the system against pressure exceeding the design limit."],
    "roof":["سقف الخزان","Forms the top closure of the storage tank."],
    "rtu/plc":["وحدة RTU / PLC","Collects field data and executes local control logic."],
    "safety relief":["جهاز أمان وتخفيف الضغط","Provides protective pressure relief under the certified design."],
    "sensing line":["خط الاستشعار","Transmits process pressure or condition to the sensing element."],
    "server":["الخادم","Hosts control, historian or supervisory services."],
    "servers":["الخوادم","Host control, historian or supervisory services."],
    "shafts":["الأعمدة","Transmit torque and support rotating elements."],
    "shunt/resistor":["مقاومة تحويل / مقاومة كهربائية","Converts current to a measurable voltage or provides the specified circuit load."],
    "silencers":["كاتمات الصوت","Reduce noise from pneumatic exhaust or gas discharge."],
    "snap-action contacts":["نقاط تلامس سريعة الاستجابة","Switch rapidly between contact states at the mechanical trip point."],
    "stainless stud":["مسمار ربط من الستانلس ستيل","Provides a corrosion-resistant threaded fastening member of the specified grade."],
    "strainer where specified":["مصفاة عند اشتراطها","Captures debris upstream of the instrument or valve."],
    "structural joint":["وصلة إنشائية","Transfers structural loads through the specified bolting assembly."],
    "stud or stud bolt":["مسمار ربط / Stud Bolt","Provides threaded clamping across the joint."],
    "support":["الدعامة","Supports the component and maintains its installed position."],
    "switching valves":["صمامات التبديل","Change pneumatic or process flow paths according to the control sequence."],
    "temperature/pressure compensation":["تعويض الحرارة / الضغط","Corrects the measurement for configured process conditions."],
    "threaded body":["جسم ملولب","Provides the threaded process or mounting connection."],
    "threaded ends":["نهايات ملولبة","Provide threaded mechanical connections."],
    "threshold adjustment":["ضبط عتبة التشغيل","Sets the switching threshold within the manufacturer's permitted range."],
    "tubing":["الأنابيب الصغيرة / Tubing","Carry process, impulse, pneumatic or sample fluid."],
    "twin towers or refrigeration circuit":["برجان توأمان أو دائرة تبريد","Dry compressed air using adsorption or refrigeration technology."],
    "two flange faces":["وجها فلنجتين","Provide the mating surfaces of the bolted joint."],
    "u-bolt":["مسمار على شكل U","Clamps pipe or equipment to a support."],
    "vents":["منافذ التهوية / التنفيس","Release trapped air or gas when permitted by the approved procedure."],
    "vents/drains":["منافذ التنفيس والتصريف","Provide designated vent and drain connections."],
    "vessel":["وعاء العملية / خزان الضغط","Contains process fluid within its design pressure and temperature limits."],
    "washers if specified":["الوردات عند تحديدها","Distribute bearing load when required by the bolting design."],
    "zener elements or galvanic isolator":["عناصر زينر أو عازل جلفاني","Limit hazardous-area circuit energy or isolate signals according to the certification."],
    "dew-point monitor":["مراقب نقطة الندى","Measures the dew point of compressed air or gas to monitor moisture content."],
    "coating/finish as specified":["الطلاء / التشطيب حسب المواصفة","Defines the specified protective coating or surface finish for the fastener or equipment."]
  };

  const similar = {
    "pressure-pt":["pressure-pdt","pressure-pg","pressure-ps","pressure-dpg"],
    "pressure-pdt":["pressure-pt","pressure-dpg","level-lt-dp","flow-ft-dp"],
    "pressure-pg":["pressure-dpg","pressure-pt","pressure-ps"],
    "pressure-ps":["pressure-psh-psl","temperature-ts","switches-dpsw"],
    "temperature-te-rtd":["temperature-te-tc","temperature-tt","temperature-ti","temperature-ir"],
    "temperature-te-tc":["temperature-te-rtd","temperature-tt","temperature-ir"],
    "temperature-tt":["temperature-te-rtd","temperature-te-tc","temperature-ti"],
    "level-lt-radar":["level-lt-gwr","level-lt-ult","level-lt-dp","level-lg"],
    "level-lt-gwr":["level-lt-radar","level-lt-ult","level-lt-mag"],
    "level-lt-ult":["level-lt-radar","level-lt-gwr","level-ls-vib","level-lg"],
    "level-lt-dp":["pressure-pdt","level-lt-radar","level-lt-gwr"],
    "level-ls-float":["level-ls-vib","level-ls-cap","level-ls-con"],
    "flow-ft-mag":["flow-ft-coriolis","flow-ft-vortex","flow-ft-ult","flow-ft-dp"],
    "flow-ft-coriolis":["flow-ft-mag","flow-ft-vortex","flow-ft-turb","flow-ft-thermal"],
    "flow-ft-vortex":["flow-ft-coriolis","flow-ft-mag","flow-ft-dp"],
    "flow-ft-dp":["pressure-pdt","flow-fe-orifice","flow-fe-venturi","flow-fe-pitot"],
    "flow-fe-orifice":["flow-fe-venturi","flow-fe-pitot","flow-ft-dp"],
    "switches-px-ind":["switches-px-cap","switches-px-photo","switches-ls-limit","switches-pickup"],
    "switches-px-cap":["switches-px-ind","switches-px-photo","level-ls-cap"],
    "switches-pickup":["switches-px-ind","switches-vib"],
    "valves-fcv":["valves-cv-globe","valves-cv-ball","valves-cv-bfly","valves-pos","valves-aov"],
    "valves-cv-ball":["valves-cv-globe","valves-cv-bfly","valves-cv-gate"],
    "valves-cv-globe":["valves-fcv","valves-cv-ball","valves-cv-gate"],
    "valves-pos":["valves-fcv","valves-aov","valves-ip","valves-afr","valves-vb"],
    "valves-aov":["valves-mov","valves-pos","valves-ip"],
    "hydraulic-valve-actuator":["valves-fcv","valves-pos","valves-aov","valves-mov","hydraulic-hpu-valves-accumulators"],
    "piping-flg-wn":["piping-flg-so","piping-flg-bl","piping-flg-lj","piping-flange-joint"],
    "piping-flg-so":["piping-flg-wn","piping-flg-sw","piping-flg-thd"],
    "piping-gsk-sw":["piping-gsk-rtj","piping-flange-joint"],
    "piping-gsk-rtj":["piping-gsk-sw","piping-flange-joint"],
    "piping-flange-joint":["piping-flg-wn","piping-gsk-sw","bolting-stud-b7","bolting-nut-2h"],
    "bolting-stud-b7":["bolting-stud-b7m","bolting-stud-l7","bolting-stud-b16","bolting-nut-2h","bolting-washer-f436"],
    "bolting-stud-b7m":["bolting-stud-b7","bolting-stud-l7","bolting-nut-2h"],
    "bolting-nut-2h":["bolting-stud-b7","bolting-stud-b7m","bolting-nut-4","bolting-washer-f436"],
    "mechanical-pump-cent":["mechanical-pump-pd","mechanical-motor","mechanical-gearbox"],
    "automation-ai":["automation-ao","automation-di-do","automation-barrier","automation-isolator"],
    "automation-ao":["automation-ai","automation-di-do","automation-barrier"]
  };

  const comparisons = {
    "pressure-pt":{
      ar:"PT يقيس ضغطاً بالنسبة إلى مرجع محدد (Gauge/Absolute حسب الخلية). PDT يقيس فرق ضغط بين منفذي HP وLP. PG يعطي قراءة ميكانيكية محلية، أما PS فيبدل نقاط تلامس عند حد ضبط.",
      en:"PT measures pressure against a defined reference. PDT measures the difference between HP and LP. PG is local mechanical indication; PS changes contacts at a setpoint."
    },
    "pressure-pdt":{
      ar:"لا تخلط بين مرسل DP ومرسل ضغط عادي: له منفذا HP/LP، وتتأثر قراءته بترتيب الأنابيب والارتفاع والسائل المحبوس والموازنة. استخدامه للتدفق أو المستوى يتطلب حساباً وتهيئة مناسبة.",
      en:"A DP transmitter has HP/LP ports. Impulse routing, elevation, trapped fluid and equalization matter. DP flow or level use needs the correct calculation and configuration."
    },
    "temperature-te-rtd":{
      ar:"RTD يقيس تغير المقاومة (مثل Pt100)، أما Thermocouple فيولد جهداً صغيراً من معدنين مختلفين. طريقة التوصيل وتعويض الأسلاك والقطبية تختلف.",
      en:"An RTD measures resistance change (e.g. Pt100); a thermocouple generates a small voltage from dissimilar metals. Wiring, lead compensation and polarity differ."
    },
    "level-lt-radar":{
      ar:"الرادار غير التلامسي يقيس زمن رجوع النبضة من سطح المنتج. GWR يوجه النبضة على مسبار داخل الوعاء. Ultrasonic يستخدم موجة صوتية ويتأثر بظروف الغاز والحرارة والرغوة.",
      en:"Non-contact radar measures return time from the product surface. GWR guides the pulse along a probe. Ultrasonic uses sound and is affected by gas-space conditions, temperature and foam."
    },
    "flow-ft-mag":{
      ar:"المغناطيسي يحتاج سائلاً موصلاً كهربائياً وامتلاءً مناسباً للأنبوب. Coriolis يقيس الكتلة من استجابة الأنابيب المهتزة. Vortex يعتمد على تردد الدوامات خلف جسم معيق.",
      en:"Magnetic meters need conductive liquid and suitable full-pipe conditions. Coriolis uses vibrating-tube response for mass flow. Vortex uses shedding frequency behind a bluff body."
    },
    "switches-px-ind":{
      ar:"الحثي يكشف المعادن عادةً دون تلامس؛ السعوي قد يكشف مواد غير معدنية حسب الضبط؛ الضوئي يعتمد على شعاع ضوء وعاكس أو مستقبل. لا تختبرها ببطارية أو جهد عشوائي؛ راجع التغذية ونوع الخرج.",
      en:"Inductive sensors normally detect metal; capacitive sensors can detect non-metallic materials depending on setup; photoelectric sensors use a light beam. Check supply and output type; never use a random battery."
    },
    "switches-pickup":{
      ar:"Magnetic speed pickup يولد إشارة AC عند مرور أسنان ترس حديدي؛ حساس القرب الحثي غالباً يعطي خرج تبديل إلكترونياً ويحتاج تغذية. لا تفترض أن اختبارهما الكهربائي واحد.",
      en:"A magnetic speed pickup generates AC as ferrous gear teeth pass. An inductive proximity sensor normally provides an electronic switching output and requires supply. Their electrical tests are not interchangeable."
    },
    "valves-fcv":{
      ar:"صمام التحكم يغيّر التدفق تدريجياً حسب أمر المتحكم. صمام الكرة أو البوابة اليدوي غالباً للعزل. Positioner ملحق يضبط موضع المشغّل ولا يحل محل جسم الصمام.",
      en:"A control valve modulates flow from controller demand. Manual ball or gate valves are commonly used for isolation. A positioner controls actuator travel; it is not the valve body."
    },
    "valves-pos":{
      ar:"Positioner يقارن Setpoint مع Actual Travel ويعدل ضغط المشغّل. I/P يحول 4–20 mA إلى ضغط هوائي فقط، أما Volume Booster فيرفع معدل تدفق الهواء.",
      en:"A positioner compares setpoint with actual travel and adjusts actuator pressure. An I/P converts 4–20 mA to pneumatic pressure; a volume booster increases air-flow capacity."
    },
    "bolting-stud-b7":{
      ar:"B7 وB7M ليسا بديلين تلقائياً. يجب مطابقة درجة المسمار والصامولة والمادة ودرجة الحرارة ومتطلبات مقاومة التشقق مع مواصفة المشروع وشهادات المادة؛ لا تختَر من اللون أو الشكل.",
      en:"B7 and B7M are not automatic substitutes. Match stud, nut, material, temperature and cracking-resistance requirements to the project specification and material certificates; never select by colour."
    },
    "piping-flange-joint":{
      ar:"سلامة الوصلة تعتمد على توافق الفلنجتين والحشية والبراغي وموادها وتشطيب سطح الإحكام ونمط الشد وتسلسله. لا يوجد عزم شد عام يصلح لكل وصلة.",
      en:"Joint integrity depends on flange compatibility, gasket, bolting, materials, facing finish and approved tightening pattern. There is no universal torque for every joint."
    },
    "analysis-ait-cond":[
      T("Conductivity cell / electrodes","خلية التوصيلية / الأقطاب","Measures conductance; geometry and cell constant define the usable range.","تقيس الناقلية؛ هندسة الخلية وثابتها يحددان مجال الاستخدام."),
      T("Temperature element","عنصر قياس الحرارة","Provides temperature input for configured compensation.","يوفر مدخل الحرارة للتعويض المضبوط."),
      T("Sensor body / insulation","جسم الحساس / العزل","Holds electrodes and provides chemical/mechanical protection.","يثبت الأقطاب ويوفر الحماية الكيميائية والميكانيكية."),
      T("Memosens connector / cable","موصل Memosens / الكابل","Carries digital sensor data and measurement signal to the transmitter.","ينقل بيانات الحساس الرقمية وإشارة القياس إلى المرسل.")
    ],
    "analysis-ait-do":[
      T("Optical fluorescence cap","غطاء الفلورة البصري","Contains the oxygen-sensitive fluorescent layer used by the optical sensor.","يحتوي طبقة الفلورة الحساسة للأكسجين في الحساس البصري."),
      T("Sensor optics","بصريات الحساس","Excites and reads fluorescence response to determine dissolved oxygen.","تثير الفلورة وتقيس استجابتها لتحديد الأكسجين المذاب."),
      T("Temperature element","عنصر قياس الحرارة","Provides temperature input for measurement compensation.","يوفر مدخل الحرارة لتعويض القياس."),
      T("Memosens head and cable","رأس وكابل Memosens","Transfers digital measurement and sensor data to the transmitter.","ينقل القياس الرقمي وبيانات الحساس إلى المرسل.")
    ],
    "analysis-ait-orp":[
      T("Platinum or gold sensing element","عنصر قياس بلاتين أو ذهب","Develops the ORP potential with respect to the reference system.","يولد جهد ORP بالنسبة إلى النظام المرجعي."),
      T("Reference electrode","القطب المرجعي","Provides the reference potential for ORP measurement.","يوفر الجهد المرجعي لقياس ORP."),
      T("PTFE junction / diaphragm","وصلة PTFE / الحجاب","Maintains ionic contact while limiting contamination.","تحافظ على الاتصال الأيوني مع الحد من التلوث."),
      T("Glass shaft and Memosens head","الساق الزجاجية ورأس Memosens","Provides chemical protection and digital sensor connection.","يوفر الحماية الكيميائية والاتصال الرقمي للحساس.")
    ],
    "analysis-ait-o2":[
      T("Sample gas path","مسار غاز العينة","Carries conditioned sample gas through the measuring module.","ينقل غاز العينة المهيأ عبر وحدة القياس."),
      T("Reference gas path","مسار الغاز المرجعي","Supplies the reference gas specified for the selected measuring range.","يوفر الغاز المرجعي المحدد لمجال القياس المختار."),
      T("Paramagnetic measuring chamber","حجرة القياس البارامغناطيسية","Creates the measurement response to oxygen concentration in OXYMAT 7.","تنشئ استجابة القياس لتركيز الأكسجين في OXYMAT 7."),
      T("Microflow sensor and pressure sensor","حساس التدفق الدقيق وحساس الضغط","Detects the measuring signal and compensates for sample pressure changes.","يكشف إشارة القياس ويعوض تغيرات ضغط العينة."),
      T("Heater and temperature control","السخان والتحكم الحراري","Maintains the required measuring-chamber temperature.","يحافظ على درجة حرارة حجرة القياس المطلوبة.")
    ],
    "analysis-ait-gas":[
      T("IR source","مصدر الأشعة تحت الحمراء","Emits radiation through the gas measurement path.","يبعث الأشعة عبر مسار قياس الغاز."),
      T("Sample cell / optical path","خلية العينة / المسار البصري","Contains the sample gas and optical measurement path.","تحتوي غاز العينة ومسار القياس البصري."),
      T("IR detector and filter","كاشف IR والمرشح","Measures wavelength-dependent absorption for the configured gas component.","يقيس الامتصاص المعتمد على الطول الموجي لمكون الغاز المضبوط."),
      T("Sample conditioning and flow indication","تهيئة العينة ومؤشر التدفق","Conditions sample gas and indicates the flow state where fitted.","يهيئ غاز العينة ويبين حالة التدفق عند توفره."),
      T("O2 sensor where fitted","حساس O2 عند تركيبه","Provides the oxygen channel on applicable ULTRAMAT 23 configurations.","يوفر قناة الأكسجين في تكوينات ULTRAMAT 23 المناسبة.")
    ],
    "pressure-psh-psl":[
      T("Pressure bellows / sensing element","منفاخ / عنصر استشعار الضغط","Converts pressure change into mechanical movement; HP and LP elements differ by variant.","يحول تغير الضغط إلى حركة ميكانيكية؛ يختلف عنصر HP عن LP حسب النسخة."),
      T("Range and differential spindles","مسمارا المجال والفرق","Set cut-in/cut-out and differential where adjustable; exact scales vary by KP model.","يضبطان cut-in/cut-out والفرق عند إمكانية الضبط؛ تختلف المقاييس حسب موديل KP."),
      T("SPDT contact mechanism","آلية تلامس SPDT","Provides changeover contact state for control/protection circuit.","توفر حالة تلامس تحويلية لدائرة التحكم/الحماية."),
      T("Reset mechanism","آلية إعادة الضبط","Automatic or manual reset depending on the model.","إعادة ضبط تلقائية أو يدوية حسب الموديل.")
    ],
    "level-ls-con":[
      T("Conductive probe rods","قضبان المسبار الموصلة","Detect liquid presence at the installed point levels; number and length are configurable.","تكشف وجود السائل عند نقاط المستوى المركبة؛ العدد والطول قابلان للتكوين."),
      T("Reference electrode","القطب المرجعي","Completes the conductive measurement path in the tank.","يكمل مسار القياس التوصيلي داخل الخزان."),
      T("Electronics / transmitter insert","إلكترونيات / وحدة إرسال","Converts probe conductivity into PNP or relay switching output.","تحول توصيلية المسبار إلى خرج تبديل PNP أو Relay."),
      T("M12 connector / cable","موصل M12 / الكابل","Carries supply and switching signals according to exact pinout.","ينقل التغذية وإشارات التبديل حسب pinout النسخة.")
    ],
    "level-lt-mag":[
      T("Waveguide / sensing rod","دليل الموجة / قضيب الاستشعار","Carries the torsional pulse used to calculate float position.","ينقل النبضة الالتوائية المستخدمة لحساب موضع العوامة."),
      T("Magnetic float","العوامة المغناطيسية","Moves with product/interface level and carries the position magnet.","تتحرك مع مستوى المنتج/الواجهة وتحمل مغناطيس الموضع."),
      T("Transmitter head and electronics","رأس المرسل والإلكترونيات","Times the magnetostrictive pulse and outputs level data.","تقيس زمن النبضة المغناطيسية الالتوائية وتخرج بيانات المستوى."),
      T("Temperature sensor / second float where fitted","حساس حرارة / عوامة ثانية عند تركيبها","Provides optional temperature or interface measurement on supported models.","يوفر قياس الحرارة أو الواجهة اختيارياً في الموديلات الداعمة.")
    ],
    "flow-ft-rotameter":[
      T("Tapered measuring tube","أنبوب القياس المخروطي","Creates the variable annular area as the float rises.","ينشئ مساحة حلقية متغيرة مع ارتفاع العوام."),
      T("Float","العوام","Moves to the equilibrium position corresponding to flow rate.","يتحرك إلى موضع اتزان يقابل معدل التدفق."),
      T("Scale and indicator","التدريج والمؤشر","Display flow according to fluid calibration and float reference point.","يعرضان التدفق وفق معايرة المائع ونقطة قراءة العوام."),
      T("Needle valve / regulator where fitted","صمام إبرة / منظم عند تركيبه","Controls flow or stabilizes pressure according to the variant.","يتحكم بالتدفق أو يثبت الضغط حسب النسخة.")
    ],
    "valves-cv-psv":[
      T("Inlet nozzle / seat","فوهة الدخول / المقعد","Forms the primary sealing surface and flow entry.","يشكل سطح الإحكام الأساسي ومدخل التدفق."),
      T("Disc / guide","القرص / الموجه","Lifts from the seat to release overpressure and returns to reseat.","يرتفع عن المقعد لتنفيس الضغط الزائد ثم يعود للإغلاق."),
      T("Spring and adjustment assembly","الزنبرك ومجموعة الضبط","Establishes set pressure and is protected by seals/caps.","تحدد ضغط الضبط وتحميها أختام/أغطية."),
      T("Bonnet / outlet body","الغطاء / جسم المخرج","Contains spring components and directs discharge per design.","يحتوي مكونات الزنبرك ويوجه التصريف حسب التصميم."),
      T("Nameplate and certification","لوحة البيانات والشهادة","Records set pressure, capacity, materials and code approvals.","تسجل ضغط الضبط والسعة والمواد واعتمادات الكود.")
    ],
    "pressure-dpg":[
      T("Bourdon / diaphragm sensing element","عنصر قياس بوردون / غشاء","Converts differential pressure into mechanical displacement.","يحول فرق الضغط إلى إزاحة ميكانيكية."),
      T("HP and LP pressure ports","منافذ ضغط HP وLP","Apply high and low side pressures to the differential element.","تطبق ضغط الجانب العالي والمنخفض على عنصر القياس التفاضلي."),
      T("Movement and pointer","آلية الحركة والمؤشر","Converts element displacement into dial indication.","تحول إزاحة العنصر إلى قراءة على القرص."),
      T("Case and vent","الهيكل وفتحة التنفيس","Protects the movement and provides pressure relief as designed.","يحمي آلية الحركة ويوفر تنفيساً حسب التصميم.")
    ],
    "flow-fs":[
      T("Thermal sensor tip","رأس الحساس الحراري","Senses heat transfer to infer relative liquid flow.","يستشعر انتقال الحرارة لاستنتاج التدفق النسبي للسائل."),
      T("Temperature reference element","عنصر مرجعي للحرارة","Compensates for process temperature changes.","يعوض تغيرات حرارة العملية."),
      T("Electronics and display","الإلكترونيات والشاشة","Calculates flow state and provides local indication.","تحسب حالة التدفق وتوفر عرضاً محلياً."),
      T("Switch / analog output","خرج التبديل / التماثلي","Interfaces flow threshold or measured value with control system.","يربط حد التدفق أو القيمة المقاسة بنظام التحكم.")
    ],
    "analysis-ait-dp":[
      T("Moisture sensor element","عنصر حساس الرطوبة","Measures water-vapour content for dew-point calculation.","يقيس محتوى بخار الماء لحساب نقطة الندى."),
      T("Sensor housing and filter","جسم الحساس والمرشح","Protects the sensor while allowing representative gas contact.","يحمي الحساس مع السماح بملامسة عينة غاز ممثلة."),
      T("Sample connection and cable","وصلة العينة والكابل","Carries sample gas and electrical signal to the monitor.","ينقل عينة الغاز والإشارة الكهربائية إلى وحدة العرض."),
      T("Monitor / display unit","وحدة العرض والمراقبة","Displays dew point and alarm/fault messages.","تعرض نقطة الندى ورسائل الإنذار/العطل.")
    ],
    "switches-ls-limit":[
      T("Actuator head / roller lever","رأس التشغيل / ذراع الرولر","Transfers mechanical target movement to the switch mechanism.","ينقل حركة الهدف الميكانيكية إلى آلية المفتاح."),
      T("Spring and plunger","الزنبرك والدافع","Provides snap action and return force.","يوفر حركة التبديل السريع وقوة الرجوع."),
      T("Contact block","كتلة التلامسات","Provides NO/NC/COM electrical switching contacts.","توفر تلامسات التبديل NO/NC/COM."),
      T("Enclosure and conduit entry","الهيكل ومدخل القناة","Protects contacts and seals cable/conduit entry.","يحمي التلامسات ويؤمن إحكام مدخل الكابل/القناة.")
    ],
    "automation-barrier":[
      T("Intrinsically safe input","مدخل آمن جوهرياً","Limits energy into the hazardous-area loop within certified entity parameters.","يحد الطاقة الداخلة إلى حلقة المنطقة الخطرة ضمن معاملات الكيان المعتمدة."),
      T("Galvanic isolation","العزل الكهربائي","Separates hazardous-area circuit from safe-area output and supply.","يفصل دائرة المنطقة الخطرة عن خرج وتغذية المنطقة الآمنة."),
      T("Line fault detection","كشف أعطال الخط","Detects open/short circuit when enabled and supported by the model.","يكشف قطع/قصر الخط عند تفعيله ودعمه في الموديل."),
      T("Relay output and status LEDs","خرج الريليه ومؤشرات الحالة","Transfers the input state and indicates fault/power status.","ينقل حالة المدخل ويعرض حالة العطل/التغذية.")
    ],
    "flow-ft-turb":[
      T("Rotor and blades","الدوار والشفرات","The rotor turns with fluid velocity and produces pulses proportional to flow.","يدور مع سرعة المائع وينتج نبضات متناسبة مع التدفق."),
      T("Bearings and shaft","المحامل والعمود","Support rotor rotation and determine mechanical friction/life.","تدعم دوران الدوار وتحدد الاحتكاك والعمر الميكانيكي."),
      T("Pickup coil / sensor","ملف الالتقاط / الحساس","Detects blade passage and produces a pulse train.","يكشف مرور الشفرات وينتج سلسلة نبضات."),
      T("Meter body and flow conditioner","جسم المقياس ومهيئ التدفق","Houses the rotor and provides the specified flow path.","يحتوي الدوار ويوفر مسار التدفق المحدد.")
    ],
    "flow-fe-orifice":[
      T("Orifice plate and bore","الصفيحة وفتحة القياس","Creates a defined restriction and DP proportional to flow squared.","تنشئ اختناقاً محدداً وفرق ضغط يتناسب مع مربع التدفق."),
      T("Upstream / downstream taps","نقاط الضغط قبل/بعد","Provide pressure signals for DP measurement.","توفر إشارات الضغط لقياس DP."),
      T("Orifice carrier / flange union","حامل الصفيحة / وصلة الفلنجات","Holds and centers the plate within the pipe.","يثبت الصفيحة ويوسّطها داخل الأنبوب."),
      T("Gaskets and bolting","الحشيات والمسامير","Seal the pressure boundary and maintain alignment.","تحكم حدود الضغط وتحافظ على المحاذاة.")
    ],
    "flow-fe-venturi":[
      T("Converging cone","مخروط التقارب","Accelerates fluid toward the throat and lowers static pressure.","يسرع المائع نحو الحلق ويخفض الضغط الساكن."),
      T("Throat section","منطقة الحلق","Defines the minimum area and downstream pressure tap.","تحدد أصغر مساحة ونقطة الضغط عند الحلق."),
      T("Diffuser","الناشر","Recovers pressure as flow area increases.","يستعيد الضغط مع زيادة مساحة المقطع."),
      T("Pressure taps / impulse lines","نقاط الضغط / خطوط النبض","Transmit upstream and throat pressures to DP transmitter.","تنقل ضغط upstream والحلق إلى مرسل DP.")
    ],
    "flow-fe-pitot":[
      T("Averaging head","رأس أخذ المتوسط","Collects multiple stagnation-pressure points across the pipe profile.","يجمع عدة نقاط من ضغط الركود عبر مقطع الأنبوب."),
      T("High / low pressure ports","منافذ الضغط العالي/المنخفض","Generate the differential pressure signal.","تولد إشارة فرق الضغط."),
      T("Probe stem and support","ساق المسبار والدعامة","Positions the head at the specified insertion depth and orientation.","تضع الرأس عند عمق الإدخال والاتجاه المحددين."),
      T("Isolation valve / Flo-Tap","صمام العزل / Flo-Tap","Allows insertion/retraction only on approved retractable designs.","يسمح بالإدخال والسحب فقط في التصاميم القابلة للسحب والمعتمدة.")
    ]
  };

  const photos = {
    "valves-aov":[
      {url:"https://www.emerson.com/is/image/emerson/a-prod-fish-fisher-657-actuator-x1232-1?fmt=png-alpha",alt:"Emerson Fisher 657 pneumatic diaphragm actuator with FIELDVUE positioner",caption:"Fisher 657 diaphragm actuator product photograph; confirms a 657 example, not every 657/667 size or spring configuration.",source:"Emerson Fisher",sourceUrl:"https://www.emerson.com/en/final-control/products/fisher-657",license:"Manufacturer-hosted product image; reuse subject to Emerson website terms",kind:"specific-model"}
    ],
    "valves-mov":[
      {url:"https://rcl-p-001.sitecorecontenthub.cloud/api/public/content/webpolka-rotork2015-15-12184494cropped-size600-rtkimportassetqintgb.jpg?mw=16",alt:"Rotork IQ3 electric intelligent valve actuator",caption:"Rotork IQ3 electric actuator product photograph; exact torque, voltage and enclosure variant must be checked from nameplate.",source:"Rotork",sourceUrl:"https://www.rotork.com/en/products/iq-range/iq3",license:"Manufacturer-hosted product image; reuse subject to Rotork website terms",kind:"specific-model"}
    ],
    "hydraulic-valve-actuator":[
      {url:"https://www.emerson.com/is/image/emerson/bettis-g-series-scotch-yoke-hydraulic-valve-actuator-01-1?fmt=png-alpha",alt:"Emerson Bettis G-Series hydraulic scotch-yoke valve actuator",caption:"Bettis G-Series hydraulic scotch-yoke actuator; product-family image, not a substitute for identifying the exact spring/power module.",source:"Emerson Bettis",sourceUrl:"https://www.emerson.com/en/final-control/products/bettis-g-series-hydraulic",license:"Manufacturer-hosted product image; reuse subject to Emerson website terms",kind:"specific-model"}
    ],
    "pressure-pt":[
      {url:"https://commons.wikimedia.org/wiki/Special:FilePath/Pressure-transducer_hg.jpg",alt:"SETRA Systems Model 205-2 pressure transducer, 0–25 psi",caption:"SETRA Systems Model 205-2 pressure transducer, 0–25 psi; specific model photograph.",source:"Hannes Grobe",sourceUrl:"https://commons.wikimedia.org/wiki/File:Pressure-transducer_hg.jpg",license:"CC BY-SA 4.0",kind:"specific-model"},
      {url:"https://commons.wikimedia.org/wiki/Special:FilePath/Vessel_pressure_instrumentation.jpg",alt:"Pressure instruments on a process vessel",caption:"Pressure-instrument installation example; not an exact transmitter model.",source:"Alnitak3",sourceUrl:"https://commons.wikimedia.org/wiki/File:Vessel_pressure_instrumentation.jpg",license:"CC BY-SA 4.0",kind:"application"}
    ],
    "temperature-te-rtd":[
      {url:"https://commons.wikimedia.org/wiki/Special:FilePath/Pt-100_temperature_sensor.jpg",alt:"Pt-100 industrial temperature sensor",caption:"Photograph of a Pt100 temperature sensor; product-family example, not a complete ordering code.",source:"Bitjungle",sourceUrl:"https://commons.wikimedia.org/wiki/File:Pt-100_temperature_sensor.jpg",license:"CC BY-SA 4.0",kind:"product-family"},
      {url:"https://commons.wikimedia.org/wiki/Special:FilePath/3_wire_PT100_Sensor.jpg",alt:"Three-wire PT100 resistance temperature sensor",caption:"Three-wire Pt100 RTD sensor photograph; wiring configuration is visible in the sensor leads.",source:"Suyash Dwivedi",sourceUrl:"https://commons.wikimedia.org/wiki/File:3_wire_PT100_Sensor.jpg",license:"CC BY-SA 4.0",kind:"specific-model"}
    ],
    "pressure-pdt":[
      {url:"https://commons.wikimedia.org/wiki/Special:FilePath/Differensial_Pressure_Transmitter.jpg",alt:"Rosemount differential pressure cell and transmitter",caption:"Rosemount differential-pressure cell with transmitter; model family example.",source:"Bitjungle",sourceUrl:"https://commons.wikimedia.org/wiki/File:Differensial_Pressure_Transmitter.jpg",license:"CC BY-SA 4.0",kind:"product-family"},
      {url:"https://commons.wikimedia.org/wiki/Special:FilePath/DP_cell_transmitter.jpg",alt:"Rosemount differential pressure cell transmitter",caption:"Rosemount differential-pressure cell transmitter — photograph identifies the device family, not its exact model or range.",source:"Bitjungle",sourceUrl:"https://commons.wikimedia.org/wiki/File:DP_cell_transmitter.jpg",license:"CC BY-SA 4.0",kind:"product-family"}
    ],
    "pressure-pg":[
      {url:"https://commons.wikimedia.org/wiki/Special:FilePath/Industrial_instruments_pressure_gauge.jpg",alt:"Industrial pressure gauge",caption:"Industrial dial pressure gauge — representative mechanical gauge.",source:"Palagiri",sourceUrl:"https://commons.wikimedia.org/wiki/File:Industrial_instruments_pressure_gauge.jpg",license:"CC BY-SA 3.0",kind:"product-family"}
    ],
    "valves-fcv":[
      {url:"https://commons.wikimedia.org/wiki/Special:FilePath/Control_valves.jpg",alt:"Three Fisher control valves with positioners",caption:"Three control-valve assemblies with positioners; model details vary.",source:"Bitjungle",sourceUrl:"https://commons.wikimedia.org/wiki/File:Control_valves.jpg",license:"CC BY-SA 4.0",kind:"application"}
    ],
    "valves-pos":[
      {url:"https://commons.wikimedia.org/wiki/Special:FilePath/Control_valve_with_positioner.jpg",alt:"Fisher control valve with positioner",caption:"Fisher control valve with positioner; assembly photograph, exact model code is not stated.",source:"Bitjungle",sourceUrl:"https://commons.wikimedia.org/wiki/File:Control_valve_with_positioner.jpg",license:"CC BY-SA 4.0",kind:"product-family"},
      {url:"https://commons.wikimedia.org/wiki/Special:FilePath/Actuator_positioner.jpg",alt:"Actuator positioner setpoint actual-value and feedback illustration",caption:"Positioner function illustration: setpoint, actual position and feedback path. This is a schematic illustration, not a specific current product model.",source:"Khepster",sourceUrl:"https://commons.wikimedia.org/wiki/File:Actuator_positioner.jpg",license:"CC BY 3.0",kind:"diagram"}
    ],
    "switches-px-ind":[
      {url:"https://commons.wikimedia.org/wiki/Special:FilePath/Pepperl%2BFuchs_inductive_proximity_switch_3RG4113-3AG33-PF.jpg",alt:"Pepperl+Fuchs M18 inductive proximity switch",caption:"Pepperl+Fuchs 3RG4113 M18 sensor; Commons description states an 8 mm operating distance.",source:"Lucasbosch",sourceUrl:"https://commons.wikimedia.org/wiki/File:Pepperl%2BFuchs_inductive_proximity_switch_3RG4113-3AG33-PF.jpg",license:"CC BY-SA 3.0",kind:"specific-model"}
    ],
    "temperature-te-tc":[
      {url:"https://commons.wikimedia.org/wiki/Special:FilePath/Thermocouple.jpg",alt:"Thermocouple being prepared for temperature measurement",caption:"Thermocouple preparation/application photograph; it is not a model-specific sensor product image.",source:"Maria Di Nezza",sourceUrl:"https://commons.wikimedia.org/wiki/File:Thermocouple.jpg",license:"CC BY 4.0",kind:"application"}
    ],
    "flow-ft-coriolis":[
      {url:"https://commons.wikimedia.org/wiki/Special:FilePath/Coriolis_Flow_Meter.jpg",alt:"Coriolis flow meter",caption:"Coriolis flowmeter photograph; product family example, not a named model.",source:"Bitjungle",sourceUrl:"https://commons.wikimedia.org/wiki/File:Coriolis_Flow_Meter.jpg",license:"CC BY-SA 4.0",kind:"product-family"}
    ],
    "flow-fe-orifice":[
      {url:"https://commons.wikimedia.org/wiki/Special:FilePath/Orifice_plate.jpg",alt:"Orifice plate used for flow measurement",caption:"Small orifice plate used for flow measurement; verify bore, tapping arrangement and standard from the approved datasheet.",source:"Bitjungle",sourceUrl:"https://commons.wikimedia.org/wiki/File:Orifice_plate.jpg",license:"CC BY-SA 4.0",kind:"specific-model"}
    ],
    "flow-ft-mag":[
      {url:"https://commons.wikimedia.org/wiki/Special:FilePath/OPTIFLUX_2000.jpg",alt:"KROHNE OPTIFLUX 2000 electromagnetic flowmeter",caption:"KROHNE OPTIFLUX 2000 electromagnetic flowmeter.",source:"KROHNE",sourceUrl:"https://commons.wikimedia.org/wiki/File:OPTIFLUX_2000.jpg",license:"CC BY-SA 4.0",kind:"specific-model"},
      {url:"https://commons.wikimedia.org/wiki/Special:FilePath/Electromagnetic_Flow_Meter.png",alt:"Electromagnetic flowmeter illustration",caption:"Electromagnetic flowmeter example; verify body, liner and electrode details by model.",source:"Vision World Tech Private Limited",sourceUrl:"https://commons.wikimedia.org/wiki/File:Electromagnetic_Flow_Meter.png",license:"CC0 1.0",kind:"product-family"}
    ],
    "analysis-ait-ph":[
      {url:"https://www.fr.endress.com/__image/a/1453982/k/c0aa3bd546db59d30689ca36911af93637c42a13/ar/16-9/w/771/t/jpg/b/ffffff/n/true/fn/CM44P_DIN_rail_version.jpg",alt:"Endress+Hauser Liquiline CM44P DIN-rail process transmitter",caption:"Official Liquiline CM44P DIN-rail version photograph; the displayed channel is photometer mode, while the product family supports pH sensors with compatible configuration.",source:"Endress+Hauser",sourceUrl:"https://www.fr.endress.com/en/endress-hauser-group/press-center/news-and-press-releases/surveillance-process-simplicite",license:"Manufacturer-hosted image; reuse subject to Endress+Hauser website terms",kind:"specific-model"}
    ],
    "piping-flange-joint":[
      {url:"https://commons.wikimedia.org/wiki/Special:FilePath/Conflat_Flange.jpg",alt:"ConFlat flange, copper gasket and blank flange",caption:"ConFlat vacuum flange with copper gasket and blank flange; not an ASME process-pipe flange.",source:"Kkmurray",sourceUrl:"https://commons.wikimedia.org/wiki/File:Conflat_Flange.jpg",license:"GFDL 1.2 or later",kind:"comparison-only"}
    ],
    "level-lt-dp":[
      {url:"https://commons.wikimedia.org/wiki/Special:FilePath/Differential_Pressure_Level_Transmitter.jpg",alt:"Differential pressure cell transmitter used for tank level measurement",caption:"DP cell transmitter application for tank level measurement; confirms a typical installation, not a specific model or range.",source:"Bitjungle",sourceUrl:"https://commons.wikimedia.org/wiki/File:Differential_Pressure_Level_Transmitter.jpg",license:"CC BY-SA 4.0",kind:"application"}
    ],
    "level-lt-radar":[
      {url:"https://commons.wikimedia.org/wiki/Special:FilePath/LevelPro_Radar_Level_Sensor_%26_High_Level_Switch.jpg",alt:"LevelPro radar level sensor and high-level switch",caption:"LevelPro radar level sensor and high-level switch; product-family photo, not necessarily the same hardware as every radar transmitter.",source:"Steve Mueller 1919",sourceUrl:"https://commons.wikimedia.org/wiki/File:LevelPro_Radar_Level_Sensor_%26_High_Level_Switch.jpg",license:"CC BY-SA 4.0",kind:"product-family"}
    ],
    "bolting-stud-b7":[
      {url:"https://commons.wikimedia.org/wiki/Special:FilePath/Stud_bolt_1.jpg",alt:"Industrial stud bolt",caption:"Stud bolt example for component identification; this image does not identify ASTM grade or material certification.",source:"Jibiki",sourceUrl:"https://commons.wikimedia.org/wiki/File:Stud_bolt_1.jpg",license:"Public domain",kind:"product-family"}
    ],
    "bolting-nut-2h":[
      {url:"https://commons.wikimedia.org/wiki/Special:FilePath/Nuts_and_bolts.jpg",alt:"Assorted nuts and bolts for engineering works",caption:"General engineering nuts and bolts photograph; not an ASTM A194 2H grade identification image.",source:"Gausanchennai",sourceUrl:"https://commons.wikimedia.org/wiki/File:Nuts_and_bolts.jpg",license:"CC BY-SA 4.0",kind:"application"}
    ],
    "pressure-msv":[
      {url:"https://www.emerson.com/is/image/emerson/rosemount-305-instrument-manifold-1-5-valve-manifolds-3?fmt=webp-alpha&qlt=95",alt:"Emerson Rosemount 305 five-valve integral manifold",caption:"Official Rosemount 305 manifold product image; the exact valve count and body style must be checked against the installed order code.",source:"Emerson",sourceUrl:"https://www.emerson.com/en/measurement-instrumentation/products/rosemount-305-instrument-manifold-family",license:"Manufacturer-hosted image; reuse subject to Emerson website terms",kind:"specific-model"}
    ],
    "switches-pickup":[
      {url:"https://www.barksdale.com/sites/default/files/products/Mag%20PIckup.png",alt:"Dynalco magnetic pickup speed sensor",caption:"Official Dynalco magnetic pickup family photograph; not an exact M155 dimensioned view.",source:"Barksdale / Dynalco",sourceUrl:"https://www.barksdale.com/products/dynalco-magnetic-pickups",license:"Manufacturer-hosted image; reuse subject to Barksdale website terms",kind:"product-family"}
    ],
    "analysis-ait-o2":[
      {url:"https://mall.industry.siemens.com/mall/collaterals/files/209/jpg/07/57/P_PA10_XX_00309t.jpg",alt:"Siemens OXYMAT 7 paramagnetic oxygen analyzer module",caption:"Official Siemens SiePortal product image of OXYMAT 7 module; exact GA700 base-unit and gas-path variant must be checked.",source:"Siemens",sourceUrl:"https://sieportal.siemens.com/en-ww/products-services/10140309",license:"Manufacturer-hosted image; reuse subject to Siemens website terms",kind:"specific-model"}
    ],
    "analysis-ait-orp":[
      {url:"https://www.endress.com/__image/a/9145433/k/ed0c645d60893fd6323828838ef0c21d156098bb/ar/1-1/w/299/t/jpg/b/ffffff/n/true/fn/CPS12E-ORP-sensor-platinum-cap.jpg",alt:"Endress+Hauser Memosens CPS12E ORP sensor with platinum cap",caption:"Official CPS12E ORP sensor product image with platinum cap; the exact Pt/Au sensing element and order code must match the installed unit.",source:"Endress+Hauser",sourceUrl:"https://www.endress.com/en/support-overview/contact-support/support-memosens-cps12e",license:"Manufacturer-hosted image; reuse subject to Endress+Hauser website terms",kind:"specific-model"}
    ],
    "pressure-psh-psl":[
      {url:"https://designcenter.danfoss.com/_next/image?url=https%3A%2F%2Fassets.danfoss.com%2Fphotos%2Fpreview%2Flatest%2F531154%2FID539561258372-0101.jpg&w=1920&q=75",alt:"Danfoss KP high and low pressure switch",caption:"Official Danfoss KP pressure switch family image; identify HP/LP and reset variant from the exact order code.",source:"Danfoss",sourceUrl:"https://designcenter.danfoss.com/products/climate-solutions-for-cooling/switches/pressure-switches/kp?tab=products",license:"Manufacturer-hosted image; reuse subject to Danfoss website terms",kind:"product-family"}
    ],
    "level-ls-con":[
      {url:"https://www.mx.endress.com/__image/a/39039/ar/1-1/w/512/t/jpg/b/ffffff/n/true/fn/Liquipoint_FTW31_PP.jpg",alt:"Endress+Hauser Liquipoint FTW31 conductive point level switch",caption:"Official FTW31 rod-probe product image; probe count/length and output type depend on order code.",source:"Endress+Hauser",sourceUrl:"https://www.endress.com/en/field-instruments-overview/level-measurement/Conductive-level-Liquipoint-FTW31",license:"Manufacturer-hosted image; reuse subject to Endress+Hauser website terms",kind:"specific-model"}
    ],
    "valves-cv-psv":[
      {url:"https://www.emerson.com/is/image/emerson/omni-trim-direct-pressure-relief-valves-2?fmt=png-alpha",alt:"Emerson Crosby OMNI-TRIM pressure relief valves",caption:"Official Crosby OMNI-TRIM relief valve family photograph; exact type, set pressure and certification must be verified from the nameplate.",source:"Emerson",sourceUrl:"https://www.emerson.com/en/final-control/products/crosby-omni-900-series",license:"Manufacturer-hosted image; reuse subject to Emerson website terms",kind:"product-family"}
    ],
    "flow-ft-turb":[
      {url:"https://hofferflow.com/wp-content/uploads/2023/08/triflowmeter-300x300-1.jpg",alt:"Hoffer turbine flowmeter product assembly",caption:"Official Hoffer turbine flowmeter product-family photograph; exact rotor, pickup and process connection depend on model.",source:"Hoffer Flow Control",sourceUrl:"https://hofferflow.com/turbine-flow-meters/",license:"Manufacturer-hosted image; reuse subject to Hoffer website terms",kind:"product-family"}
    ],
    "analysis-ait-do":[
      {url:"https://www.de.endress.com/__image/a/42254/ar/1-1/w/512/t/jpg/b/ffffff/n/true/fn/COS61D_front.jpg",alt:"Endress+Hauser Oxymax COS61D optical dissolved oxygen sensor",caption:"Official Oxymax COS61D sensor photograph; confirm exact cable/head and order-code variant.",source:"Endress+Hauser",sourceUrl:"https://www.endress.com/en/field-instruments-overview/liquid-analysis-product-overview/oxygen-optical-sensor-cos61d",license:"Manufacturer-hosted image; reuse subject to Endress+Hauser website terms",kind:"specific-model"}
    ],
    "analysis-ait-cond":[
      {url:"https://www.fr.endress.com/__image/a/1453982/k/c0aa3bd546db59d30689ca36911af93637c42a13/ar/16-9/w/771/t/jpg/b/ffffff/n/true/fn/CM44P_DIN_rail_version.jpg",alt:"Endress+Hauser Liquiline CM44P DIN-rail multi-parameter transmitter",caption:"Official CM44P transmitter photograph; conductivity sensor itself is not shown and must be identified separately by its order code.",source:"Endress+Hauser",sourceUrl:"https://www.fr.endress.com/en/endress-hauser-group/press-center/news-and-press-releases/surveillance-process-simplicite",license:"Manufacturer-hosted image; reuse subject to Endress+Hauser website terms",kind:"product-family"}
    ],
    "analysis-fd":[
      {url:"https://assetlibrary.msasafety.com/transform/3b22d1b1-8dc1-42ee-afb7-3212786f3fcd/FL5000-900x900",alt:"MSA General Monitors FL5000 multi-spectrum infrared flame detector",caption:"Official MSA FL5000 product photograph, red detector on mounting bracket; exact order code and hazardous-area approvals must be confirmed from the nameplate.",source:"MSA Safety",sourceUrl:"https://us.msasafety.com/Fixed-Gas-%26-Flame-Detection/Flame-Detectors/FL5000-MSIR-Flame-Detector/pn/10225125",license:"Manufacturer-hosted image; reuse subject to MSA website terms",kind:"specific-model"}
    ],
    "mechanical-pump-cent":[
      {url:"https://commons.wikimedia.org/wiki/Special:FilePath/NWO-Pumpe2.JPG",alt:"Centrifugal pump and electric motor at pipeline station",caption:"Centrifugal pump driven by an electric motor in a pipeline installation.",source:"Wilfra / Nord-West-Oelleitung permission",sourceUrl:"https://commons.wikimedia.org/wiki/File:NWO-Pumpe2.JPG",license:"Public domain worldwide",kind:"application"}
    ],
    "speed-m155":[
      {url:"https://cdn.radwell.com/productgoogleimages/e7b8805d85e74022b806cce1e9ffffde.jpg",alt:"Dynalco M155 magnetic pickup speed sensor",caption:"Reseller listing photograph identified as Dynalco M155; illustrative product image only. Confirm connector, dimensions and exact variant against the installed nameplate and manufacturer documentation.",source:"Radwell reseller listing",sourceUrl:"https://www.radwell.com/Buy/BARKSDALE/DYNALCO/M155",license:"Third-party reseller-hosted image; reuse/display terms not independently verified",kind:"specific-model"}
    ],
    "calibration-f754":[
      {url:"https://static.grainger.com/rp/s/is/image/Grainger/F-754_01a_c__QDJG_v3",alt:"Fluke 754 Documenting Process Calibrator",caption:"Product photograph identified by a reseller as Fluke 754. Use it for visual identification only; confirm the instrument label and exact revision on the physical unit.",source:"Grainger reseller listing",sourceUrl:"https://www.grainger.com/product/FLUKE-Multifunction-Calibrator-Documenting-806NJ0",license:"Third-party reseller image; reuse/display rights not independently verified",kind:"specific-model"}
    ],
    "calibration-mc6":[
      {url:"https://www.beamex.com/app/uploads/2022/11/mc6-straight-forward-v1-960x758.png",alt:"Beamex MC6 Advanced Field Calibrator and Communicator",caption:"Official Beamex MC6 product photograph. Connector arrangement and available options must be checked against the exact unit configuration.",source:"Beamex",sourceUrl:"https://www.beamex.com/us/calibrators/beamex-mc6/",license:"Manufacturer-hosted image; reuse subject to Beamex terms",kind:"specific-model"}
    ],
    "calibration-dpi611":[
      {url:"https://www.nexinstrument.com/cdn-cgi/image/quality%3D100/assets/images/DPI611-13G.png",alt:"Druck DPI 611 handheld pressure calibrator",caption:"Reseller product photograph labelled DPI611-13G. Pressure range and pressure type must be read from the actual unit suffix and calibration certificate.",source:"Nex Instrument reseller listing",sourceUrl:"https://www.nexinstrument.com/DPI611-13G",license:"Third-party reseller image; reuse/display rights not independently verified",kind:"specific-model"}
    ],
    "valves-act-657-667":[
      {url:"https://www.emerson.com/is/image/emerson/fisher-667-size-i-actuator-with-integral-mounted-fieldvue-dvc6200-instrument-3?fmt=png-alpha",alt:"Emerson Fisher 667 size I diaphragm actuator with integral FIELDVUE DVC6200",caption:"Official Emerson image of a Fisher 667 size I actuator with integral DVC6200. It is not a universal picture of every 657/667 size or accessory configuration; verify the installed nameplate.",source:"Emerson",sourceUrl:"https://www.emerson.com/en/final-control/products/fisher-667",license:"Manufacturer-hosted product image; reuse subject to Emerson terms",kind:"specific-model"}
    ],
    "analysis-gc-maxum-ii":[
      {url:"https://www.valmet.com/globalassets/automation/analyzers-and-measurements/gas-chromatograph/as2024_3x1-system-integration-field-service_361.jpg?format=webp&quality=70&width=1290",alt:"Valmet MAXUM II process gas chromatograph system image",caption:"Official Valmet process gas chromatography image associated with MAXUM II support. It illustrates the product family and integration context, not the exact configuration of a particular installed analyzer.",source:"Valmet",sourceUrl:"https://www.valmet.com/automation/analyzers-measurements/gas-chromatographs/",license:"Manufacturer-hosted image; reuse subject to Valmet terms",kind:"family"}
    ],
    "automation-sis-1756-l84es":[
      {url:"https://www.rockwellautomation.com/resources/images/productinfo/IDW_1000x1000/1756/1756-L84ES_1000x1000.jpg",alt:"Rockwell Automation GuardLogix 5580 controller catalog number 1756-L84ES",caption:"Official Rockwell product image for catalog number 1756-L84ES. Confirm series, firmware and safety partner from the installed unit label.",source:"Rockwell Automation",sourceUrl:"https://www.rockwellautomation.com/en-us/products/details.1756-l84es.html",license:"Manufacturer-hosted product image; reuse subject to Rockwell terms",kind:"specific-model"}
    ]
  };

  const categoryName = {
    pressure:["ضغط","Pressure"],temperature:["حرارة","Temperature"],level:["مستوى","Level"],flow:["تدفق","Flow"],analysis:["تحليل","Analysis"],switches:["مفاتيح وحساسات","Switches & sensors"],valves:["صمامات","Valves"],piping:["أنابيب وفلنجات","Piping & flanges"],mechanical:["معدات ميكانيكية","Mechanical equipment"],bolting:["مسامير وربط","Bolting"],automation:["تحكم وكهرباء","Automation & electrical"],speed:["سرعة وحساسات مغناطيسية","Speed & magnetic pickups"],calibration:["معايرة وأجهزة اختبار","Calibration & test equipment"]
  };

  const comparisonNotes = {
    "pressure-pt":{ar:"PT يقيس الضغط بالنسبة إلى مرجع محدد. PDT يقيس الفرق بين HP وLP. PG قراءة ميكانيكية محلية، أما PS فيبدل نقاط تلامس عند حد ضبط.",en:"PT measures pressure against a defined reference. PDT measures HP-to-LP differential. PG is mechanical local indication; PS changes contacts at a setpoint."},
    "pressure-pdt":{ar:"مرسل DP له منفذا HP/LP؛ تؤثر مسارات الضغط والارتفاع والسائل المحبوس والموازنة في القراءة. تطبيقات التدفق أو المستوى تحتاج حساباً وتهيئة صحيحة.",en:"A DP transmitter has HP/LP ports. Impulse routing, elevation, trapped fluid and equalization affect readings. Flow/level applications need correct calculations and configuration."},
    "temperature-te-rtd":{ar:"RTD يقيس تغير المقاومة مثل Pt100؛ Thermocouple يولد جهداً صغيراً من معدنين مختلفين. تختلف طريقة التوصيل والتعويض والقطبية.",en:"An RTD measures resistance change, e.g. Pt100; a thermocouple generates a small voltage from dissimilar metals. Wiring, compensation and polarity differ."},
    "level-lt-radar":{ar:"الرادار غير التلامسي يقيس زمن رجوع النبضة. GWR يوجه النبضة على مسبار. Ultrasonic يستخدم موجة صوتية ويتأثر بظروف الغاز والحرارة والرغوة.",en:"Non-contact radar measures pulse return time. GWR guides a pulse along a probe. Ultrasonic uses sound and is affected by vapour-space conditions, temperature and foam."},
    "flow-ft-mag":{ar:"المغناطيسي يحتاج سائلاً موصلاً وأنبوباً ممتلئاً حسب التطبيق. Coriolis يقيس التدفق الكتلي من استجابة أنابيب مهتزة. Vortex يعتمد على تردد الدوامات.",en:"Magnetic meters need conductive liquid and suitable full-pipe conditions. Coriolis uses vibrating-tube response for mass flow. Vortex uses vortex-shedding frequency."},
    "switches-px-ind":{ar:"الحثي يكشف المعادن عادةً؛ السعوي قد يكشف مواد غير معدنية حسب الضبط؛ الضوئي يعتمد على شعاع. تحقق من التغذية ونوع الخرج ولا تختبر بجهد عشوائي.",en:"Inductive sensors normally detect metal; capacitive sensors can detect non-metallic materials; photoelectric sensors use a beam. Check supply/output type; never apply random voltage."},
    "switches-pickup":{ar:"Magnetic speed pickup يولد إشارة AC عند مرور أسنان ترس حديدي؛ حساس القرب الحثي غالباً خرج تبديل إلكتروني ويحتاج تغذية. لا تخلط اختباراتهما.",en:"A magnetic speed pickup generates AC as ferrous teeth pass; an inductive proximity sensor usually provides an electronic switching output and requires supply. Tests differ."},
    "valves-fcv":{ar:"صمام التحكم يغير التدفق تدريجياً؛ صمام الكرة أو البوابة اليدوي غالباً للعزل. Positioner ملحق يضبط حركة المشغّل ولا يحل محل جسم الصمام.",en:"A control valve modulates flow; manual ball or gate valves are often for isolation. A positioner controls actuator travel; it is not the valve body."},
    "valves-pos":{ar:"Positioner يقارن Setpoint مع Actual Travel ويعدل ضغط المشغّل. I/P يحول 4–20 mA إلى ضغط، وVolume Booster يزيد سعة تدفق الهواء.",en:"A positioner compares setpoint with actual travel and adjusts actuator pressure. An I/P converts 4–20 mA to pressure; a volume booster increases air-flow capacity."},
    "bolting-stud-b7":{ar:"B7 وB7M ليسا بديلين تلقائياً. طابق درجة المسمار والصامولة والمادة والحرارة ومتطلبات مقاومة التشقق مع مواصفة المشروع والشهادات؛ لا تختَر باللون.",en:"B7 and B7M are not automatic substitutes. Match stud, nut, material, temperature and cracking-resistance requirements to project specification and certificates; never select by colour."},
    "piping-flange-joint":{ar:"سلامة الوصلة تعتمد على توافق الفلنجتين والحشية والبراغي والمواد وتشطيب الوجه وتسلسل الشد. لا يوجد عزم عام يصلح لكل وصلة.",en:"Joint integrity depends on flange, gasket, bolting, materials, facing finish and approved tightening sequence. No universal torque applies to every joint."}
  };

  const manufacturerPages = {
    "pressure-pt":[["Emerson Rosemount 3051 product family","https://www.emerson.com/en/measurement-instrumentation/products/rosemount-3051-pressure-transmitter-family"],["Emerson Rosemount 3051S high-static DP variant","https://www.emerson.com/en/measurement-instrumentation/products/rosemount-3051s-high-static-transmitter"],["Siemens SITRANS P320/P420","https://www.siemens.com/en-us/products/sitrans/p320-p420/"]],
    "valves-pos":[["Siemens SIPART PS2 official page","https://www.siemens.com/en-us/products/sitrans/sipart-ps2/"],["Emerson Fisher DVC6200 product page","https://www.emerson.com/en/final-control/products/fisher-dvc6200"],["Fisher FIELDVUE DVC6200 Quick Start Guide","https://www.emerson.com/is/content/emerson/en/final-control/flow-controls/documents/quick-start-guide-fieldvue-dvc6200-series-digital-valve-controllers-en.pdf"]],
    "level-lt-ult":[["Prosonic S FMU90 Technical Information TI00397FEN, 2025-04-28","https://bdih-download.endress.com/file/98e97bf191e6d61005df11ee369c4c7c/TI00397FEN_2025-00.pdf"]],
    "level-lt-radar":[["Emerson Rosemount 5408 radar transmitter product family","https://www.emerson.com/en/measurement-instrumentation/products/rosemount-5408-non-contacting-radar-transmitter"],["Rosemount 5408 Reference Manual, Rev CH, January 2025","https://www.emerson.com/is/content/emerson/en/measurement-instrumentation/technical/products/level/documents/dl-rmt-5408-non-contacting-radar-transmitter-202470.pdf"],["Rosemount 5408 / 5408:SIS ordering guide, November 2025","https://www.emerson.com/is/content/emerson/en/measurement-instrumentation/technical/products/level/documents/doc-rosemount-00813-0100-4408.pdf"]],
    "flow-ft-mag":[["Endress+Hauser Proline Promag P 300 product family","https://www.us.endress.com/en/field-instruments-overview/flow-measurement-product-overview/electromagnetic-flowmeter-Promag-p300-5p3b"],["KROHNE electromagnetic flowmeter family","https://www.krohne.com/en/products/flow-measurement/electromagnetic-flowmeters"]],
    "pressure-pg":[["WIKA Datasheet 23X.50 4.5 for models 232.50 / 233.50, issue 01/2026","https://www.wika.com/media/Data-sheets/Pressure/Pressure-gauges/ds_23x.50_4.5_en_us.pdf"]],
    "pressure-pdt":[["Emerson Rosemount 3051S High Static DP transmitter","https://www.emerson.com/en/measurement-instrumentation/products/rosemount-3051s-high-static-transmitter"]],
    "switches-px-ind":[["Pepperl+Fuchs inductive sensors","https://www.pepperl-fuchs.com/global/en/classid_142.htm"]],
    "bolting-stud-b7":[["ASTM A193/A193M bolting material","https://store.astm.org/a0193_a0193m-26.html"],["ASTM A194/A194M nuts","https://store.astm.org/a0194_a0194m-26.html"]],
    "piping-flg-wn":[["ASME B16.5 flange standard","https://www.asme.org/codes-standards/find-codes-standards/b16-5-pipe-flanges-flanged-fittings-nps-1-2-nps-24-metric-inch-standard/2025"]],
    "valves-cv-globe":[["ASME B16.34 valve standard","https://www.asme.org/codes-standards/find-codes-standards/b16-34-valves-flanged-threaded-welding-end"]],
    "calibration-f754":[
      ["Fluke 754 official product page and documentation","https://www.fluke.com/en-us/product/calibration-tools/multifunction-calibrators/fluke-754"],
      ["Fluke 753/754 User Manual","https://assets.fluke.com/manuals/75x_____umeng0100.pdf"],
      ["Fluke 754 HART Mode User Guide","https://assets.fluke.com/manuals/754hart_ugeng0000.pdf"]
    ],
    "calibration-mc6":[
      ["Beamex MC6 official product page","https://www.beamex.com/us/calibrators/beamex-mc6/"],
      ["Beamex MC6 technical specifications","https://www.beamex.com/calibrators/beamex-mc6/technical-specifications/"],
      ["Beamex MC6 User Manual","https://www.beamex.com/app/uploads/2026/06/mc6-user-manualeng.pdf"]
    ],
    "calibration-dpi611":[
      ["Druck DPI 611 official product page and resources","https://druck.com/product/dpi-611-handheld-pressure-calibrator/"],
      ["Druck DPI 611 User Manual K0571","https://crane.bynder.com/asset/459b854a-2ed3-4a8a-a633-b92e43969a81/K0571-DPI611-User-Manual.pdf"],
      ["Druck DPI 611 manufacturer support page","https://www.bakerhughes.com/druck/test-and-calibration-instrumentation/dpi-611"],
    ],
    "valves-act-657-667":[
      ["Emerson Fisher 657 official product page","https://www.emerson.com/en/final-control/products/fisher-657"],
      ["Emerson Fisher 667 official product page","https://www.emerson.com/en/final-control/products/fisher-667"],
      ["Fisher 657 instruction manual D100306X012 (sizes 30/30i–70/70i and 87)","https://www.emerson.com/is/content/emerson/en/final-control/flow-controls/documents/d100306x012-instruction-manual-657-diaphragm-actuator-sizes-30-30i-through-70-70i-and-87-fisher.pdf"],
      ["Fisher 667 instruction manual D100310X012","https://www.emerson.com/is/content/emerson/en/final-control/flow-controls/documents/d100310x012-667-diaphragm-actuator-sizes-30-30i-76-76i-and-87-fisher.pdf"],
      ["Fisher 657 sizes 80/100 instruction manual D100307X012","https://www.emerson.com/is/content/emerson/en/final-control/flow-controls/documents/d100307x012-instruction-manual-657-diaphragm-actuators-size-80-and-100-fisher.pdf"],
      ["Fisher 667 sizes 80/100 instruction manual D100311X012","https://www.emerson.com/is/content/emerson/en/final-control/flow-controls/documents/d100311x012-instruction-manual-667-diaphragm-actuators-size-80-and-100-fisher.pdf"],
      ["Fisher 657/667 safety manual D104327X012","https://www.emerson.com/is/content/emerson/en/final-control/flow-controls/actuators/documents/FCV-OSI-Instruction-Manual-Supplement_-Safety-Manual-for-Fisher-657-667-Actuators-D104327X012-EN.pdf"]
    ],
    "analysis-gc-maxum-ii":[
      ["Siemens MAXUM edition II Process Gas Chromatograph manual 2000596-001","https://support.industry.siemens.com/cs/attachments/42017550/MAXUM_Edition_II_Manual_2000596.pdf"],
      ["Siemens MAXUM edition II General Maintenance Manual A5E42019842001","https://cache.industry.siemens.com/dl/files/983/109759983/att_972239/v1/a5e42019842001-Maxum-ii-general-maintenance.pdf"],
      ["Siemens MAXUM edition II Application Catalog AP 01","https://cache.industry.siemens.com/dl/files/414/109765414/att_978610/v1/maxumII_ap01_en.pdf"]
    ],
    "automation-sis-1756-l84es":[
      ["Rockwell GuardLogix 5580 controller 1756-L84ES official product page","https://www.rockwellautomation.com/en-us/products/details.1756-l84es.html"],
      ["Rockwell GuardLogix 5580 safety partner 1756-L8SP official product page","https://www.rockwellautomation.com/en-us/products/details.1756-l8sp.html"],
      ["GuardLogix 5580 Safety Application Instructions","https://www.rockwellautomation.com/en-gb/docs/technical/logix5000/_online/1756-rm012/guardlogix-5580-and-compact-guardlogix-5580-safety/safety-application-instructions.html"],
      ["GuardLogix 5580 and 5570 Systems Selection Guide 1756-SG002","https://literature.rockwellautomation.com/idc/groups/literature/documents/sg/1756-sg002_-en-p.pdf"]
    ]
  };

  const words = {
    ar:{
      symbol:"رمز تعريفي مبسط",
      drawing:"رسم تعريفي للأجزاء",
      drawingNote:"رسم تعليمي تخطيطي مولّد للتعريف، وليس رسماً تصنيعياً أو تركيبياً خاصاً بموديل بعينه.",
      parts:"الأجزاء والتسميات",
      function:"الوظيفة",
      related:"أجهزة قريبة أو من الفئة نفسها للمقارنة",
      comparison:"الفروق المهمة",
      sources:"صفحات الشركات والمراجع",
      notTranslated:"التسمية العربية التفصيلية غير مراجعة بعد؛ طابقها مع دليل الشركة للموديل المحدد.",
      tagNote:"الرمز المعروض مرجع مبسط. اعتماد ISA-5.1 النهائي وتفسير الحروف والخطوط يجب أن يطابق معيار المشروع والنسخة المعتمدة.",
      equipNote:"رسم مرجعي للمعدة، وليس رمز ISA قياسياً.",
      photoCaution:"تحقق من تعليق كل صورة: قد تكون صورة تطبيق عامة أو لموديل آخر ولا تثبت التطابق مع جهاز الموقع.",
      imageExact:"موديل محدد",imageFamily:"نوع / عائلة",imageApplication:"تطبيق ميداني",imageOther:"للمقارنة فقط",
      imageSearch:"ابحث عن صور لهذا الموديل",
      manualSearch:"ابحث عن Datasheet / Manual / Wiring"
    },
    en:{
      symbol:"Simplified identification symbol",
      drawing:"Component identification drawing",
      drawingNote:"Original educational schematic; not a manufacturer drawing or model-specific installation drawing.",
      parts:"Parts and labels",
      function:"Function",
      related:"Similar devices or records in the same category",
      comparison:"Important differences",
      sources:"Manufacturer and reference pages",
      notTranslated:"Arabic wording has not been reviewed; match this part to the exact manufacturer manual.",
      tagNote:"The symbol is a simplified aid. Final ISA-5.1 interpretation must follow the project's adopted standard and revision.",
      equipNote:"Equipment reference drawing, not a standardized ISA symbol.",
      photoCaution:"Check each caption: an image may be generic or show another model and does not prove a field device is identical.",
      imageExact:"Specific model",imageFamily:"Family / type",imageApplication:"Application",imageOther:"Comparison only",
      imageSearch:"Search images for this model",
      manualSearch:"Search datasheet / manual / wiring"
    }
  };

  function lang(){return document.documentElement?.lang==="en"?"en":"ar";}
  function tr(k){return words[lang()][k]||k;}
  function esc(v){return String(v??"").replace(/[&<>"']/g,c=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"}[c]));}
  function clean(s){return String(s||"").toLowerCase().replace(/\./g,"").trim();}
  function partsFor(record){
    if(detailed[record.id]) return detailed[record.id].map((p,i)=>({...p,number:i+1,verifiedArabic:true}));
    return String(record.components||"").split(";").map(x=>x.trim()).filter(Boolean).slice(0,12).map((en,i)=>{
      const m=partNames[clean(en)]||partNames[clean(en.replace(/\.$/,""))];
      return {number:i+1,en,ar:m?.[0]||fallbackArabicPart(en,record.category),functionEn:m?.[1]||"",functionAr:"",verifiedArabic:!!m,arabicLabelSource:m?"curated":"family-term-map"};
    });
  }
  function kindOf(r){
    if(r.category==="pressure")return "pressure";
    if(r.category==="temperature")return "temperature";
    if(r.category==="level")return "level";
    if(r.category==="flow")return "flow";
    if(r.category==="analysis")return "analysis";
    if(r.category==="switches")return "switch";
    if(r.category==="valves")return "valve";
    if(r.category==="piping")return "flange";
    if(r.category==="bolting")return "bolting";
    if(r.category==="mechanical")return r.id.includes("pump")?"pump":"mechanical";
    return "automation";
  }
  function drawingSvg(record){
    const kind=kindOf(record);
    const shapes={
      pressure:'<rect x="245" y="66" width="150" height="88" rx="18" fill="#19344a" stroke="#67d7e4" stroke-width="3"/><rect x="286" y="84" width="68" height="32" rx="5" fill="#07131f" stroke="#b9e8e8"/><text x="320" y="105" text-anchor="middle" fill="#eaf5f7" font-size="13">PV</text><path d="M278 154V211H362V154M320 211V245" stroke="#d3e4ec" stroke-width="8" fill="none"/><path d="M245 110H190V170M395 110H450V170" stroke="#e6b968" stroke-width="6" fill="none"/><path d="M190 170H450" stroke="#e6b968" stroke-width="6"/><path d="M270 66L190 38H28M355 84L450 38H600M320 245H585" stroke="#67d7e4" stroke-width="2" fill="none"/><g fill="#eaf5f7" font-size="13"><text x="18" y="30">1 · Head / display</text><text x="463" y="30">2 · Electronics</text><text x="470" y="266">3 · Sensor / process connection</text></g>',
      temperature:'<rect x="255" y="40" width="130" height="62" rx="12" fill="#19344a" stroke="#67d7e4" stroke-width="3"/><rect x="286" y="55" width="68" height="25" rx="4" fill="#06131d"/><path d="M320 102V228" stroke="#d5e1e8" stroke-width="11" stroke-linecap="round"/><path d="M308 222H332" stroke="#e6b968" stroke-width="15"/><path d="M255 70H155L80 40M385 70H490L565 40M320 180H510L565 220" stroke="#67d7e4" stroke-width="2" fill="none"/><g fill="#eaf5f7" font-size="13"><text x="18" y="32">1 · Head / terminals</text><text x="480" y="32">2 · Transmitter (if fitted)</text><text x="470" y="241">3 · Sheath / sensing tip</text></g>',
      level:'<path d="M218 66Q218 48 240 48H400Q422 48 422 66V230Q422 250 400 250H240Q218 250 218 230Z" fill="#142c3e" stroke="#d8e7ed" stroke-width="3"/><path d="M222 174H418V230Q418 246 400 246H240Q222 246 222 230Z" fill="#276b7d" opacity=".8"/><rect x="291" y="20" width="58" height="34" rx="8" fill="#1a455b" stroke="#70e3e7" stroke-width="3"/><path d="M320 54V151" stroke="#70e3e7" stroke-width="3" stroke-dasharray="7 7"/><path d="M280 155Q300 142 320 155T360 155" fill="none" stroke="#eac16a" stroke-width="3"/><path d="M291 20H150L75 50M349 36H485L565 60M360 155H500L565 184" stroke="#67d7e4" stroke-width="2" fill="none"/><g fill="#eaf5f7" font-size="13"><text x="18" y="44">1 · Sensor / radar</text><text x="470" y="50">2 · Antenna / probe</text><text x="468" y="203">3 · Product surface</text></g>',
      flow:'<path d="M72 124H568" stroke="#9caeb8" stroke-width="40" stroke-linecap="round"/><path d="M72 124H568" stroke="#07131d" stroke-width="27"/><path d="M250 98H390V151H250Z" fill="#24506a" stroke="#67d7e4" stroke-width="3"/><rect x="298" y="42" width="96" height="58" rx="12" fill="#1b3c52" stroke="#67d7e4" stroke-width="3"/><rect x="323" y="56" width="48" height="20" rx="4" fill="#07131f"/><path d="M115 124H205M190 110L205 124L190 138M445 124H530M515 110L530 124L515 138" stroke="#e8bd69" stroke-width="3" fill="none"/><path d="M345 100V85M260 151L220 213H104M390 59L470 32H560" stroke="#67d7e4" stroke-width="2" fill="none"/><g fill="#eaf5f7" font-size="13"><text x="18" y="228">1 · Measuring tube / primary element</text><text x="470" y="28">2 · Transmitter / converter</text></g>',
      analysis:'<rect x="220" y="42" width="200" height="190" rx="14" fill="#17354b" stroke="#67d7e4" stroke-width="3"/><rect x="260" y="68" width="120" height="40" rx="5" fill="#06131d" stroke="#a9dfe7"/><path d="M75 150H220M420 150H560" stroke="#e7ba66" stroke-width="4" fill="none"/><circle cx="320" cy="160" r="26" fill="#0b1d2a" stroke="#67d7e4" stroke-width="3"/><path d="M320 186V220" stroke="#67d7e4" stroke-width="3"/><path d="M260 108L160 50H75M380 108L478 50H560" stroke="#67d7e4" stroke-width="2" fill="none"/><g fill="#eaf5f7" font-size="13"><text x="18" y="43">1 · Sample inlet / conditioning</text><text x="460" y="43">2 · Analyzer / display</text></g>',
      switch:'<rect x="160" y="95" width="240" height="70" rx="34" fill="#183b52" stroke="#67d7e4" stroke-width="3"/><rect x="140" y="112" width="35" height="36" rx="8" fill="#b5c7d0" stroke="#edf7f9" stroke-width="2"/><rect x="400" y="111" width="36" height="38" rx="8" fill="#263b4b" stroke="#d9e8ee" stroke-width="2"/><circle cx="330" cy="130" r="8" fill="#eec46d"/><path d="M110 129H140M436 129H520" stroke="#e7bd6e" stroke-width="4"/><rect x="520" y="96" width="55" height="66" rx="7" fill="#647987" stroke="#e6edf2" stroke-width="2"/><path d="M175 95L125 50H45M380 95L455 48H570M330 138V210H545" stroke="#67d7e4" stroke-width="2" fill="none"/><g fill="#eaf5f7" font-size="13"><text x="18" y="44">1 · Sensing face</text><text x="455" y="42">2 · Body / electronics</text><text x="460" y="229">3 · Target / output</text></g>',
      valve:'<path d="M150 190H250L286 160H354L390 190H490V222H150Z" fill="#334e61" stroke="#d9e7ee" stroke-width="3"/><path d="M286 160L320 125L354 160" stroke="#e8bc68" stroke-width="5" fill="none"/><path d="M320 125V99" stroke="#dce8ef" stroke-width="10"/><rect x="255" y="40" width="130" height="58" rx="24" fill="#1b4058" stroke="#67d7e4" stroke-width="3"/><rect x="375" y="50" width="90" height="48" rx="8" fill="#16344a" stroke="#e8bd69" stroke-width="3"/><path d="M255 69L170 35H50M465 74H520L568 42M320 225V260H545" stroke="#67d7e4" stroke-width="2" fill="none"/><g fill="#eaf5f7" font-size="13"><text x="18" y="28">1 · Actuator</text><text x="470" y="30">2 · Positioner (if fitted)</text><text x="460" y="274">3 · Stem / trim / body</text></g>',
      flange:'<path d="M118 58H234V220H118ZM406 58H522V220H406Z" fill="#647a88" stroke="#dce8ee" stroke-width="3"/><path d="M234 58H406V220H234Z" fill="#ba9e6b" opacity=".8" stroke="#f0d8a6" stroke-width="2"/><path d="M255 60V218M385 60V218" stroke="#e9bd69" stroke-width="4" stroke-dasharray="5 6"/><g fill="#07131d" stroke="#eaf2f6" stroke-width="2"><circle cx="150" cy="85" r="8"/><circle cx="202" cy="85" r="8"/><circle cx="150" cy="190" r="8"/><circle cx="202" cy="190" r="8"/><circle cx="438" cy="85" r="8"/><circle cx="490" cy="85" r="8"/><circle cx="438" cy="190" r="8"/><circle cx="490" cy="190" r="8"/></g><path d="M175 50L95 22H25M320 135V36H560M465 220L520 252H610" stroke="#67d7e4" stroke-width="2" fill="none"/><g fill="#eaf5f7" font-size="13"><text x="18" y="18">1 · Flange face / bolts</text><text x="455" y="28">2 · Gasket</text><text x="480" y="270">3 · Nuts / studs</text></g>',
      bolting:'<rect x="302" y="38" width="36" height="208" rx="7" fill="#9cadb7" stroke="#eaf2f6" stroke-width="2"/><path d="M302 58H338M302 68H338M302 78H338M302 88H338M302 98H338M302 108H338M302 118H338M302 128H338M302 138H338M302 148H338M302 158H338M302 168H338M302 178H338M302 188H338M302 198H338M302 208H338" stroke="#263c4b" stroke-width="2"/><path d="M275 65L302 47H338L365 65L338 83H302Z" fill="#637d8e" stroke="#e9f1f5" stroke-width="2"/><path d="M275 211L302 193H338L365 211L338 229H302Z" fill="#637d8e" stroke="#e9f1f5" stroke-width="2"/><path d="M290 28H350V40H290ZM290 236H350V248H290Z" fill="#b1a078" stroke="#f0d8a6" stroke-width="2"/><path d="M302 47H115L55 25M338 211H500L560 235M290 242H135L65 265" stroke="#67d7e4" stroke-width="2" fill="none"/><g fill="#eaf5f7" font-size="13"><text x="18" y="20">1 · Stud / bolt</text><text x="460" y="245">2 · Nut</text><text x="18" y="277">3 · Washer (if specified)</text></g>',
      pump:'<rect x="70" y="99" width="155" height="92" rx="14" fill="#526c7a" stroke="#dbe8ef" stroke-width="3"/><path d="M225 120Q335 45 390 130Q390 204 225 170Z" fill="#1d4960" stroke="#67d7e4" stroke-width="3"/><circle cx="320" cy="151" r="38" fill="#0b2030" stroke="#e6bd69" stroke-width="3"/><path d="M320 113Q355 135 339 158Q322 179 288 158Q295 130 320 113Z" fill="#6bc9d5"/><rect x="410" y="105" width="145" height="84" rx="12" fill="#314f60" stroke="#dbe8ef" stroke-width="3"/><path d="M225 150H410" stroke="#e8bd68" stroke-width="8"/><path d="M120 99V65H30M320 110V50H450M475 190V238H590" stroke="#67d7e4" stroke-width="2" fill="none"/><g fill="#eaf5f7" font-size="13"><text x="18" y="56">1 · Pump casing</text><text x="430" y="42">2 · Impeller / shaft</text><text x="465" y="258">3 · Motor / coupling</text></g>',
      mechanical:'<rect x="210" y="75" width="220" height="150" rx="16" fill="#19384e" stroke="#67d7e4" stroke-width="3"/><path d="M238 112H402M238 148H402M238 184H402" stroke="#8da6b4" stroke-width="3"/><circle cx="320" cy="150" r="35" fill="#081724" stroke="#e8bd68" stroke-width="3"/><path d="M320 115V185M285 150H355" stroke="#67d7e4" stroke-width="3"/><path d="M210 110H120L60 60M430 110H510L575 60M320 185V250H560" stroke="#67d7e4" stroke-width="2" fill="none"/><g fill="#eaf5f7" font-size="13"><text x="15" y="53">1 · Body / casing</text><text x="470" y="52">2 · Internals</text><text x="470" y="269">3 · Connections / supports</text></g>',
      automation:'<rect x="100" y="65" width="440" height="170" rx="12" fill="#142d40" stroke="#67d7e4" stroke-width="3"/><g fill="#27516b" stroke="#a8e4e8" stroke-width="2"><rect x="125" y="90" width="82" height="118" rx="6"/><rect x="218" y="90" width="82" height="118" rx="6"/><rect x="311" y="90" width="82" height="118" rx="6"/><rect x="404" y="90" width="82" height="118" rx="6"/></g><g fill="#eaf5f7" font-size="15" text-anchor="middle"><text x="166" y="130">PSU</text><text x="259" y="130">CPU</text><text x="352" y="130">AI</text><text x="445" y="130">AO / DI</text></g><path d="M166 208V250H50M259 208V250H320M445 208V250H590" stroke="#e6bb68" stroke-width="2" fill="none"/><g fill="#eaf5f7" font-size="13"><text x="18" y="270">1 · Power</text><text x="280" y="270">2 · Controller</text><text x="500" y="270">3 · I/O modules</text></g>'
    };
    const labels=partsFor(record).slice(0,6).map(p=>lang()==="en"?p.en:(p.ar||p.en)).join(" · ");
    return '<svg viewBox="0 0 640 290" role="img" aria-label="'+esc(record.name?.en||record.tag)+' component diagram" xmlns="http://www.w3.org/2000/svg"><rect width="640" height="290" rx="14" fill="#071623"/>'+(shapes[kind]||shapes.mechanical)+'<text x="320" y="286" fill="#8ca7b5" text-anchor="middle" font-size="9">'+esc(record.tag)+' · '+esc(labels)+'</text></svg>';
  }
  function symbolSvg(record){
    const tag=esc(record.tag||"");
    if(["pressure","temperature","level","flow","analysis","switches"].includes(record.category)){
      return '<svg viewBox="0 0 230 118" role="img" aria-label="Simplified instrument identification bubble"><path d="M12 58H75M155 58H218" stroke="#d9e7ee" stroke-width="2"/><circle cx="115" cy="58" r="40" fill="#102b40" stroke="#75dce5" stroke-width="3"/><text x="115" y="64" font-size="'+(tag.length>5?12:16)+'" font-weight="700" text-anchor="middle" fill="#f2f7f9">'+tag+'</text><text x="115" y="111" text-anchor="middle" fill="#9eb4c1" font-size="9">FUNCTIONAL TAG</text></svg>';
    }
    if(record.category==="valves"){
      return '<svg viewBox="0 0 230 118" role="img" aria-label="Simplified valve reference"><path d="M12 72H218" stroke="#d9e7ee" stroke-width="3"/><path d="M75 45L115 72L75 99ZM155 45L115 72L155 99Z" fill="#193e54" stroke="#75dce5" stroke-width="3"/><path d="M115 45V26M85 26H145L115 8Z" fill="#193e54" stroke="#e8bf6d" stroke-width="2"/><text x="115" y="115" fill="#9eb4c1" text-anchor="middle" font-size="9">'+tag+' · simplified</text></svg>';
    }
    return '<svg viewBox="0 0 230 118" role="img" aria-label="Equipment reference block"><rect x="48" y="20" width="134" height="76" rx="12" fill="#102b40" stroke="#75dce5" stroke-width="3"/><text x="115" y="62" font-size="16" font-weight="700" text-anchor="middle" fill="#f2f7f9">'+tag+'</text><text x="115" y="111" text-anchor="middle" fill="#9eb4c1" font-size="9">EQUIPMENT REFERENCE</text></svg>';
  }
  function fallbackArabicPart(en,category){
    const value=String(en||"").toLowerCase();
    const rules=[
      [/o[- ]?ring/,"حلقة O-Ring"],[/ferrule/,"حلقة الضغط Ferrule"],[/thread|pitch|tapered|parallel/,"القلاوظ وخطوته"],[/male.*female|female.*male/,"الأطراف الذكرية والأنثوية"],[/male|female/,"طرف التوصيل الذكري أو الأنثوي"],[/outside diameter|\bod\b/,"القطر الخارجي OD"],[/inside diameter|\bid\b/,"القطر الداخلي ID"],[/wall thickness|schedule/,"سماكة الجدار والجدول"],[/sealant|sealing|gasket|washer/,"عنصر الإحكام"],[/adapter/,"المهايئ"],[/bushing/,"الجلبة"],[/bulkhead|panel/,"وصلة العبور عبر اللوحة"],[/union/,"وصلة يونيون"],[/coupling/,"وصلة كوبلن"],[/nipple/,"وصلة نيبل"],[/plug/,"السدادة"],[/cap/,"الغطاء"],[/flange/,"الفلنجة"],[/elbow/,"الكوع"],[/tee/,"وصلة تي"],[/reducer/,"المخفض"],[/cross/,"وصلة صليبية"],[/branch|olet/,"وصلة التفريع"],[/pipe/,"الأنبوب"],[/tube/,"التيوب"],[/bolt|stud/,"مسمار الربط"],[/nut/,"الصامولة"],[/pin/,"الدبوس"],[/key/,"المفتاح"],[/circlip|snap ring|retaining ring/,"حلقة التثبيت"],[/spring/,"النابض"],[/rivet/,"البرشام"],[/bearing/,"المحمل"],[/shaft/,"العمود"],[/gear/,"الترس"],[/rotor/,"الدوار"],[/cylinder/,"الأسطوانة"],[/filter/,"المرشح"],[/regulator/,"المنظم"],[/pump/,"المضخة"],[/accumulator/,"المراكم"],[/reservoir/,"الخزان"],[/valve/,"الصمام"],[/motor/,"المحرك"],[/body/,"الجسم"],[/seat/,"مقعد الإحكام"],[/port/,"المنفذ"],[/coil/,"الملف"],[/diaphragm/,"الغشاء"],[/seal/,"مانع التسرب"],[/material|coating/,"المادة والطلاء"],[/pressure/,"جزء مرتبط بالضغط"],[/air/,"مجموعة الهواء"],[/hydraulic/,"المجموعة الهيدروليكية"],[/pneumatic/,"المجموعة الهوائية"]
    ];
    const found=rules.find(([pattern])=>pattern.test(value));
    if(found)return found[1];
    if(category==="piping")return "مكوّن من مجموعة الأنابيب والوصلات";
    if(category==="bolting")return "عنصر تثبيت ميكانيكي";
    if(category==="mechanical")return "مكوّن من المعدة الميكانيكية";
    return "مكوّن من المجموعة الصناعية";
  }
  function enrich(r){
    const sourceParts=detailed[r.id]||String(r.components||"").split(";").map(x=>x.trim()).filter(Boolean).slice(0,12).map((en,i)=>{
      const m=partNames[clean(en)]||partNames[clean(en.replace(/\.$/,""))];
      return {number:i+1,en,ar:m?.[0]||fallbackArabicPart(en,r.category),functionEn:m?.[1]||"",functionAr:"",verifiedArabic:!!m,arabicLabelSource:m?"curated":"family-term-map"};
    });
    // Manufacturer image records embedded in the source list are images, not physical components.
    const inlinePhotos=sourceParts.filter(part=>part&&typeof part==="object"&&typeof part.url==="string");
    r.detailedParts=sourceParts.filter(part=>!(part&&typeof part==="object"&&typeof part.url==="string"))
      .map((part,i)=>({...part,number:part.number||i+1}));
    const curatedRelated=(similar[r.id]||[]).filter(id=>byId.has(id));
    const sameCategory=records.filter(item=>item.category===r.category && item.id!==r.id).slice(0,4).map(item=>item.id);
    r.relatedIds=[...new Set([...curatedRelated,...sameCategory])].slice(0,6);
    r.relatedSource=curatedRelated.length?"curated-similarity":"same-category";
    r.comparisonNote=comparisonNotes[r.id]||null;
    const detailedDrawingIds={
      "pressure-pt":"pressure-cutaway",
      "valves-fcv":"control-valve-cutaway",
      "valves-pos":"control-valve-cutaway",
      "flow-ft-mag":"mag-flowmeter",
      "level-lt-radar":"radar-level-tank"
    };
    const sourceDrawingId=detailedDrawingIds[r.id];
    const sourceDrawing=(window.InstrumentationEngineeringModels||[]).find(model=>model.id===sourceDrawingId);
    r.drawingSvg=sourceDrawing?.svg||drawingSvg(r);
    r.drawingConcept=sourceDrawing?.concept||null;
    r.drawingSource=sourceDrawing?"original-engineering-cutaway":"generated-category-schematic";
    r.symbolSvg=symbolSvg(r);
    r.symbolIsIsaBubble=["pressure","temperature","level","flow","analysis","switches"].includes(r.category);
    r.manufacturerPages=manufacturerPages[r.id]||[];
    const photoCandidates=[...(r.photos||[]),...inlinePhotos,...(photos[r.id]||[])];
    const seenPhotoRecords=new Set();
    r.photos=photoCandidates.filter(photo=>{
      if(!photo||typeof photo.url!=="string")return false;
      const identity=[photo.url,photo.sourceUrl||"",photo.source||"",photo.kind||""].join("|");
      if(seenPhotoRecords.has(identity))return false;
      seenPhotoRecords.add(identity);return true;
    });
    r.visualSearchTerms=[r.name?.en,r.tag,...(r.models||[])].filter(Boolean).join(" ");
    r.recordCompleteness={namedParts:r.detailedParts.filter(p=>p.ar).length,partsTotal:r.detailedParts.length,hasPhoto:r.photos.length>0,hasModelPages:r.manufacturerPages.length>0||r.references.length>0,hasComparison:!!r.comparisonNote||r.relatedIds.length>0};
    return r;
  }
  records.forEach(enrich);
  window.InstrumentationProfessionalEnrichment={
    version:"1.1.0",
    recordCount:records.length,
    detailedRecordCount:Object.keys(detailed).length,
    curatedPhotoRecordCount:Object.keys(photos).length,
    translatePart:key=>partNames[clean(key)]?.[0]||"",
    enrich,
    tr:key=>words[lang()][key]||key
  };
})();
