"use strict";
(() => {
  const records = window.InstrumentationProfessionalCatalogue;
  if (!Array.isArray(records)) throw new Error("Load the professional catalogue before industrial equipment expansion.");
  const ids = new Set(records.map(item => item.id));
  const ref = (label, url, sourceKind = "manufacturer-product-information") => ({label, url, sourceKind});
  const part = (number, en, ar, functionEn, functionAr) => ({number, en, ar, functionEn, functionAr});
  const commonSafety = "Apply the site energy-isolation and permit system. Identify and isolate every electrical, mechanical, pressure, thermal, chemical and stored-energy source; verify zero-energy state before opening or servicing. Follow the exact equipment manual and approved site drawings. Never defeat guards, trips or interlocks.";
  const make = (x) => ({
    id:x.id, category:x.category, tag:x.tag, name:{en:x.en,ar:x.ar}, aliases:x.aliases,
    manufacturers:x.manufacturers, models:x.models, modelCodes:[], partNumbers:[], orderCodes:[],
    principle:x.principle, components:x.parts.map(p=>p.en+" — "+p.functionEn).join("; "),
    inspection:x.inspection, faults:x.faults, safety:x.safety || commonSafety,
    references:x.refs, manufacturerPages:x.refs.map(r=>[r.label,r.url]),
    detailedParts:x.parts, relatedIds:x.related, photos:[],
    equipmentLayer:x.layer || "industrial-equipment",
    evidenceScope:"family-reference",
    scopeNote:"Family-level technical dossier. The listed manufacturers and product families are discovery examples, not confirmation of an installed model. Confirm the nameplate, exact series, options, ratings, materials, drawings and current manufacturer manual before model-specific decisions.",
    arabicTechnical:Object.freeze({
      principle:x.principleAr, components:x.parts.map(p=>p.ar+" — "+p.functionAr).join("؛ "),
      inspection:x.inspectionAr, faults:x.faultsAr, safety:x.safetyAr || "اعزل جميع مصادر الطاقة وفق إجراء الموقع وتصريح العمل، بما فيها الكهرباء والضغط والحركة والحرارة والطاقة المخزنة. تحقق من حالة انعدام الطاقة قبل الفك، واتبع دليل الموديل والرسومات المعتمدة. لا تلغِ الحواجز أو الحمايات أو interlocks."
    }),
    arabicTechnicalScope:"ملف عائلي ثنائي اللغة؛ لا يمثل تعليمات موديل محدد ولا يثبت حدود التشغيل أو التوافق."
  });
  const additions = [
    {
      id:"mechanical-compressor-screw",category:"mechanical",tag:"COMP-SCR",en:"Rotary screw compressor",ar:"ضاغط لولبي دوار",
      aliases:["screw compressor","rotary screw air compressor","oil injected compressor","oil free screw compressor","ضاغط برغي","كمبريسور لولبي"],
      manufacturers:["Atlas Copco","Ingersoll Rand","Kaeser","Howden"],
      models:["Atlas Copco GA / ZR-ZT families","Kaeser CSG / ASD families","Ingersoll Rand R-Series (verify exact series)"],
      principle:"A pair of meshing helical rotors traps and compresses gas as the chambers move along the rotor length. Oil-injected and oil-free designs have different sealing, cooling and air-quality arrangements; single-stage, two-stage, fixed-speed and VSD variants must not be conflated.",
      principleAr:"يحصر زوج من الدوارات الحلزونية الغاز بين الفصوص والغلاف ثم يقلل حجم الحجرة أثناء انتقالها على طول الدوار. تختلف الضواغط المحقونة بالزيت عن الخالية من الزيت في الإحكام والتبريد وجودة الهواء، كما تختلف مراحل الضغط وطريقة التحكم.",
      parts:[
        part(1,"Male and female rotors","الدوار الذكري والأنثوي","Intermesh to trap and compress the gas.","يتشابكان لحجز الغاز وضغطه."),
        part(2,"Airend casing","غلاف وحدة الضغط","Maintains rotor clearances and the compression chamber.","يحافظ على الخلوصات وحجرة الضغط."),
        part(3,"Inlet control valve","صمام التحكم في السحب","Regulates or unloads incoming air according to the control design.","ينظم هواء السحب أو يفرغ الحمل حسب نظام التحكم."),
        part(4,"Oil separator element (oil-injected type)","عنصر فصل الزيت (للنوع المحقون)","Separates entrained oil from compressed air in oil-injected packages.","يفصل الزيت المحمول مع الهواء في الضواغط المحقونة."),
        part(5,"Aftercooler and moisture separator","مبرد لاحق وفاصل رطوبة","Cools discharge air and removes condensed liquid where fitted.","يبرد هواء الطرد ويفصل السائل المتكاثف عند وجوده.")
      ],
      inspection:"Identify oil-injected versus oil-free design, stage count, rated pressure/flow and control mode from the nameplate. Review inlet restriction, discharge temperature, oil condition, separator differential pressure, cooler cleanliness, condensate drains, vibration and controller alarms against the exact manual.",
      inspectionAr:"حدد أولاً نوع الضاغط ومراحل الضغط والضغط والتدفق الاسميين وطريقة التحكم من لوحة البيانات. افحص مقاومة السحب وحرارة الطرد وحالة الزيت وفرق ضغط الفاصل ونظافة المبرد ومصارف المكثفات والاهتزاز وإنذارات وحدة التحكم وفق دليل الموديل.",
      faults:"Low capacity may involve inlet restriction, unloading control, leaks or rotor wear. High discharge temperature may involve cooling failure, oil-flow problems or excessive operating conditions. Oil carryover, abnormal noise, high separator differential pressure and repeated trips each require model-specific checks.",
      faultsAr:"انخفاض السعة قد ينتج عن انسداد السحب أو خلل التفريغ أو التسرب أو تآكل وحدة الضغط. ارتفاع حرارة الطرد قد يرتبط بالتبريد أو تدفق الزيت أو ظروف التشغيل. انتقال الزيت أو الضجيج أو ارتفاع فرق ضغط الفاصل أو تكرار الفصل تحتاج فحوصاً خاصة بالموديل.",
      refs:[ref("Atlas Copco ZR/ZT oil-free rotary screw compressor family","https://www.atlascopco.com/en-us/compressors/products/Air-compressor/oil-free-air-compressors/rotary-screw-air-compressors-zr-zt")]
      ,related:["mechanical-air-dryer","pneumatic-air-preparation-cylinders","automation-motor-induction","automation-vfd","automation-mcc-switchgear"],layer:"mechanical-equipment"
    },
    {
      id:"mechanical-compressor-reciprocating",category:"mechanical",tag:"COMP-REC",en:"Reciprocating compressor",ar:"ضاغط ترددي",
      aliases:["piston compressor","reciprocating gas compressor","ضاغط مكبسي","كمبريسور بستم"],
      manufacturers:["Atlas Copco","Howden","Burckhardt Compression","Ingersoll Rand"],
      models:["API 618 reciprocating compressor packages (project-specific)","Atlas Copco piston compressor families"],
      principle:"A piston moving inside a cylinder reduces gas volume and raises pressure through suction and discharge valves. Multistage machines use intercooling and stage-specific clearances; process-gas machines differ materially from small air compressors.",
      principleAr:"يتحرك المكبس داخل الأسطوانة فيقل حجم الغاز ويرتفع ضغطه عبر صمامات السحب والطرد. تستخدم الآلات متعددة المراحل تبريداً بينياً وخلوصات خاصة بكل مرحلة، وتختلف ضواغط غازات العمليات عن ضواغط الهواء الصغيرة.",
      parts:[
        part(1,"Cylinder and liner","الأسطوانة والبطانة","Form the compression chamber and guide the piston.","تشكل حجرة الضغط وتوجه المكبس."),
        part(2,"Piston and piston rings","المكبس وحلقات المكبس","Compress gas and control leakage across the piston clearance.","تضغط الغاز وتحد من التسرب عبر خلوص المكبس."),
        part(3,"Suction and discharge valves","صمامات السحب والطرد","Admit gas and discharge it at the designed pressure differential.","تسمح بدخول الغاز وطرده عند فرق الضغط المصمم."),
        part(4,"Connecting rod and crankshaft","ذراع التوصيل وعمود المرفق","Convert rotary drive into reciprocating piston motion.","يحولان الحركة الدورانية إلى حركة ترددية للمكبس."),
        part(5,"Packing and distance piece","حشوة الإحكام وحجرة الفصل","Control rod leakage and separate process gas from the crankcase as designed.","تحد من تسرب الغاز حول القضيب وتفصل منطقة العملية عن علبة المرفق حسب التصميم.")
      ],
      inspection:"Check cylinder stage identification, suction/discharge valve condition, packing leakage, lubrication, rod runout, vibration, pulsation, cooling, foundation and protection trips. Compare clearances and wear limits only with the exact compressor manual and approved inspection procedure.",
      inspectionAr:"تحقق من تعريف كل مرحلة وحالة صمامات السحب والطرد وتسرب الحشوة والتزييت وانحراف القضيب والاهتزاز والنبضات والتبريد والأساس وحمايات الفصل. قارن الخلوصات وحدود التآكل بدليل الضاغط الدقيق وإجراء الفحص المعتمد.",
      faults:"Valve leakage can reduce capacity and raise discharge temperature. Ring or liner wear can increase blow-by. Packing leakage, lubrication failure, liquid carryover, pulsation and misalignment can cause abnormal operation or damage.",
      faultsAr:"تسرب الصمامات يخفض السعة وقد يرفع حرارة الطرد. تآكل الحلقات أو البطانة يزيد تسرب الغاز الداخلي. كما قد يسبب تسرب الحشوة أو فشل التزييت أو دخول السوائل أو النبضات أو سوء المحاذاة تشغيلاً غير طبيعي أو تلفاً.",
      refs:[ref("Atlas Copco oil-free piston and reciprocating compressor range","https://www.atlascopco.com/en-za/compressors/air-compressor-products-for-every-application/oil-free-air-compressor/oil-free-air-compressor-product-range")]
      ,related:["mechanical-compressor-screw","mechanical-air-dryer","automation-motor-induction","automation-vfd"],layer:"mechanical-equipment"
    },
    {
      id:"mechanical-heat-exchanger-shell-tube",category:"mechanical",tag:"HX-ST",en:"Shell-and-tube heat exchanger",ar:"مبادل حراري غلاف وأنابيب",
      aliases:["shell and tube exchanger","tubular heat exchanger","bundle exchanger","مبادل أنبوبي","مبادل غلاف وأنابيب"],
      manufacturers:["Alfa Laval","Kelvion","SPX FLOW","API Heat Transfer"],
      models:["TEMA exchanger configurations (type-specific)"],
      principle:"One fluid flows through a tube bundle while another flows through the shell side, transferring heat across the tube wall. Pass arrangement, baffles, flow direction, fouling allowance and mechanical design are service-specific.",
      principleAr:"يمر مائع داخل حزمة الأنابيب ويمر مائع آخر في جانب الغلاف، فتنتقل الحرارة عبر جدار الأنابيب. يعتمد ترتيب الممرات والحواجز واتجاه الجريان ومخصصات الترسب والتصميم الميكانيكي على الخدمة.",
      parts:[
        part(1,"Shell","الغلاف","Contains the shell-side fluid and pressure boundary.","يحتوي مائع جانب الغلاف ويشكل حد الضغط."),
        part(2,"Tube bundle","حزمة الأنابيب","Provides the heat-transfer surface between the two fluids.","توفر سطح انتقال الحرارة بين المائعين."),
        part(3,"Tube sheets","صفائح تثبيت الأنابيب","Locate and seal tube ends at the exchanger ends.","تثبت أطراف الأنابيب وتحكم إغلاقها عند النهايات."),
        part(4,"Baffles","الحواجز","Direct shell-side flow and support tubes, according to design.","توجه جريان جانب الغلاف وتدعم الأنابيب وفق التصميم."),
        part(5,"Channel and covers","حجرة التوزيع والأغطية","Distribute tube-side flow and provide access for inspection.","توزع جريان جانب الأنابيب وتتيح الوصول للفحص.")
      ],
      inspection:"Compare inlet/outlet temperatures and pressure drops with the process baseline. Check leakage, fouling, vibration, corrosion, tube plugging history, supports and thermal expansion. Hydrotest, bundle pulling and tube repair require the approved exchanger procedure and pressure-boundary controls.",
      inspectionAr:"قارن درجات حرارة الدخول والخروج وفروق الضغط مع خط الأساس للعملية. افحص التسرب والترسب والاهتزاز والتآكل وسجل سد الأنابيب والدعامات والتمدد الحراري. يتطلب اختبار الضغط وسحب الحزمة وإصلاح الأنابيب إجراء المبادل المعتمد وضوابط حدود الضغط.",
      faults:"Reduced heat duty can result from fouling, flow maldistribution, gas binding or changed process conditions. Cross-leakage may occur through tube failure or joint defects. Vibration-induced tube damage and corrosion require engineering assessment.",
      faultsAr:"انخفاض الحمل الحراري قد ينتج عن الترسب أو سوء توزيع الجريان أو احتباس الغاز أو تغير ظروف العملية. قد يحدث اختلاط بين المائعين بسبب تلف الأنابيب أو الوصلات. تلف الأنابيب بالاهتزاز والتآكل يحتاج تقييماً هندسياً.",
      refs:[ref("Alfa Laval heat exchanger portfolio and technology overview","https://www.alfalaval.com/heat-exchangers/")]
      ,related:["mechanical-heat-exchanger-plate","mechanical-boiler-steam-generator","mechanical-cooling-tower","mechanical-filter-strainer","automation-motor-induction"],layer:"process-equipment"
    },
    {
      id:"mechanical-heat-exchanger-plate",category:"mechanical",tag:"HX-PL",en:"Plate heat exchanger",ar:"مبادل حراري صفائحي",
      aliases:["plate and frame exchanger","gasketed plate heat exchanger","PHE","مبادل صفائحي","مبادل ألواح"],
      manufacturers:["Alfa Laval","Kelvion","SWEP","Danfoss"],
      models:["Alfa Laval Industrial line (configuration-specific)","Gasketed / semi-welded / brazed plate families"],
      principle:"Corrugated plates create alternating flow channels for hot and cold media. Gaskets or welded joints separate the circuits; plate pattern, gasket material, pass arrangement and tightening dimensions depend on the selected design.",
      principleAr:"تكوّن الصفائح المموجة قنوات متبادلة للمائع الساخن والبارد. تفصل الحشيات أو اللحامات بين الدائرتين؛ ويعتمد شكل الصفائح ومادة الحشية وعدد الممرات وأبعاد الشد على التصميم المختار.",
      parts:[
        part(1,"Frame plate","الصفيحة الثابتة","Supports the plate pack and connection ports.","تدعم حزمة الصفائح ومنافذ التوصيل."),
        part(2,"Pressure plate","صفيحة الضغط المتحركة","Clamps the plate pack within the designed limits.","تضغط حزمة الصفائح ضمن الحدود المصممة."),
        part(3,"Corrugated heat-transfer plates","صفائح انتقال الحرارة المموجة","Provide heat-transfer area and guide the flow channels.","توفر مساحة انتقال الحرارة وتوجه قنوات الجريان."),
        part(4,"Gaskets","الحشيات","Separate hot and cold circuits and seal the plate channels.","تفصل الدائرتين الساخنة والباردة وتحكم قنوات الصفائح."),
        part(5,"Carrying and guide bars","قضبان الحمل والتوجيه","Support and align the plate pack during assembly.","تحمل حزمة الصفائح وتحافظ على محاذاتها أثناء التجميع.")
      ],
      inspection:"Record plate-pack dimension only using the exact maker's method. Check external leakage, gasket condition, plate corrosion, fouling, pressure drop and approach temperature. Opening, cleaning, plate rearrangement and tightening must follow the exact series instructions.",
      inspectionAr:"سجل بُعد حزمة الصفائح بالطريقة المحددة من المصنع فقط. افحص التسرب الخارجي وحالة الحشيات وتآكل الصفائح والترسب وفارق الضغط واقتراب درجات الحرارة. يجب أن يتبع الفتح والتنظيف وإعادة ترتيب الصفائح والشد تعليمات السلسلة الدقيقة.",
      faults:"External leakage may indicate gasket damage or incorrect assembly. Cross-contamination may indicate a plate defect. Reduced duty or rising pressure drop may indicate fouling, blocked channels or changed flow conditions.",
      faultsAr:"قد يدل التسرب الخارجي على تلف الحشية أو التجميع غير الصحيح. وقد يشير اختلاط المائعين إلى تلف صفيحة. انخفاض الأداء الحراري أو ارتفاع فرق الضغط قد يدل على الترسب أو انسداد القنوات أو تغير ظروف الجريان.",
      refs:[ref("Alfa Laval industrial gasketed plate heat exchanger line","https://www.alfalaval.com/products/heat-transfer/plate-heat-exchangers/gasketed-plate-and-frame-heat-exchangers/industrial-line/")]
      ,related:["mechanical-heat-exchanger-shell-tube","mechanical-boiler-steam-generator","mechanical-cooling-tower"],layer:"process-equipment"
    },
    {
      id:"mechanical-boiler-steam-generator",category:"mechanical",tag:"BOILER",en:"Industrial boiler / steam generator",ar:"غلاية صناعية / مولد بخار",
      aliases:["steam boiler","fire tube boiler","water tube boiler","steam generator","غلاية بخار","مولد البخار"],
      manufacturers:["Bosch Industriekessel","Cleaver-Brooks","Babcock & Wilcox","Miura"],
      models:["Fire-tube and water-tube families (design-specific)"],
      principle:"A boiler transfers heat from combustion or another heat source to water to produce steam or hot water. Fire-tube and water-tube designs differ in pressure boundary arrangement, circulation and maintenance access; burner management and water chemistry are critical.",
      principleAr:"تنقل الغلاية الحرارة من الاحتراق أو مصدر حراري آخر إلى الماء لإنتاج البخار أو الماء الساخن. يختلف تصميم أنابيب اللهب عن أنابيب الماء في ترتيب حدود الضغط والدوران والوصول للصيانة، كما أن إدارة الموقد وكيمياء الماء أساسيتان.",
      parts:[
        part(1,"Pressure vessel / shell or drum","وعاء الضغط / جسم الغلاية أو الأسطوانة","Contains water and steam at the design pressure.","يحتوي الماء والبخار عند ضغط التصميم."),
        part(2,"Furnace and burner","حجرة الاحتراق والموقد","Release and control heat input according to the burner management system.","ينتجان الحرارة ويتحكمان فيها وفق نظام إدارة الموقد."),
        part(3,"Heat-transfer tubes","أنابيب انتقال الحرارة","Transfer combustion-gas heat to water or steam.","تنقل حرارة غازات الاحتراق إلى الماء أو البخار."),
        part(4,"Feedwater system","نظام مياه التغذية","Supplies treated water at the required operating conditions.","يزود الغلاية بمياه معالجة وفق ظروف التشغيل المطلوبة."),
        part(5,"Safety and level protection devices","أجهزة الحماية والمستوى","Monitor and protect critical pressure, flame and water-level conditions.","تراقب وتحمي ظروف الضغط واللهب ومستوى الماء الحرجة.")
      ],
      inspection:"Review statutory inspection status, nameplate, design pressure, burner management, flame safeguard, low-water protection, feedwater quality, blowdown, refractory, tube condition and safety-valve certificates. Testing and operation are restricted to competent authorized boiler personnel.",
      inspectionAr:"راجع حالة الفحص النظامي ولوحة البيانات وضغط التصميم وإدارة الموقد وحماية اللهب وحماية انخفاض الماء وجودة مياه التغذية والتفوير والبطانة الحرارية والأنابيب وشهادات صمامات الأمان. يقتصر الاختبار والتشغيل على أفراد مؤهلين ومصرح لهم بالغلايات.",
      faults:"Carryover, unstable level, poor combustion, flame failure, scale, corrosion and tube leakage are possible failure modes. Alarm and trip causes must be investigated through the approved boiler and burner procedures; never bypass low-water or flame safeguards.",
      faultsAr:"من الأعطال المحتملة حمل قطرات الماء مع البخار وعدم استقرار المستوى وسوء الاحتراق وفشل اللهب والترسب والتآكل وتسرب الأنابيب. يجب فحص أسباب الإنذار والفصل بإجراءات الغلاية والموقد المعتمدة، ويحظر تجاوز حماية انخفاض الماء أو اللهب.",
      refs:[ref("Spirax Sarco steam system product and application overview","https://www.spiraxsarco.com/learn-about-steam")]
      ,related:["mechanical-heat-exchanger-shell-tube","mechanical-heat-exchanger-plate","utilities-steam-condensate-system","automation-motor-induction","safety-fire-gas-system"],layer:"process-equipment"
    },
    {
      id:"mechanical-turbine-steam",category:"mechanical",tag:"TURB-ST",en:"Industrial steam turbine",ar:"توربين بخاري صناعي",
      aliases:["steam turbine","turbine driver","steam driven compressor","توربين بخاري","توربينة"],
      manufacturers:["Siemens Energy","Mitsubishi Power","MAN Energy Solutions","Elliott Group"],
      models:["Siemens Energy industrial steam turbine portfolio (unit-specific)"],
      principle:"High-pressure steam expands through stationary and rotating blade rows, converting thermal and pressure energy into shaft work. Turbine type, extraction, back-pressure, condensing arrangement, governing and trip systems depend on the duty.",
      principleAr:"يتمدد البخار عالي الضغط عبر صفوف الريش الثابتة والمتحركة، محولاً الطاقة الحرارية والضغطية إلى شغل على العمود. يعتمد نوع التوربين والسحب وضغط العادم والتكثيف والتحكم والحماية على التطبيق.",
      parts:[
        part(1,"Rotor and shaft","الدوار والعمود","Carry rotating blades and transmit mechanical power to the driven machine.","يحمل الريش المتحركة وينقل القدرة الميكانيكية إلى المعدة المدارة."),
        part(2,"Stationary and moving blades","الريش الثابتة والمتحركة","Direct and extract energy from the steam flow.","توجه جريان البخار وتستخلص طاقته."),
        part(3,"Casing and diaphragms","الغلاف والحواجز الداخلية","Contain steam and support stationary blade rows.","تحتوي البخار وتدعم صفوف الريش الثابتة."),
        part(4,"Governing and stop valves","صمامات التحكم والإيقاف","Regulate steam admission and provide trip isolation as designed.","تنظم دخول البخار وتوفر العزل عند الفصل وفق التصميم."),
        part(5,"Bearing and lubrication system","المحامل ونظام التزييت","Support the rotor and maintain the specified lubricating film.","تدعم الدوار وتحافظ على طبقة التزييت المطلوبة.")
      ],
      inspection:"Trend vibration, bearing metal temperature, lube-oil pressure/temperature, differential expansion, axial position, speed, steam conditions, drain status and trip-system health. Startup, barring, turning gear and overspeed tests require the exact OEM procedure.",
      inspectionAr:"تابع اتجاهات الاهتزاز وحرارة معدن المحامل وضغط وحرارة زيت التزييت والتمدد التفاضلي والموضع المحوري والسرعة وظروف البخار ومصارف المكثفات وحالة نظام الفصل. يتطلب البدء وجهاز التدوير واختبار زيادة السرعة إجراء المصنع الدقيق.",
      faults:"High vibration, rubs, bearing distress, steam leakage, water induction, poor vacuum and control-valve sticking can threaten the machine. Trip and overspeed protection must never be bypassed.",
      faultsAr:"قد يهدد المعدة كل من الاهتزاز العالي واحتكاك الأجزاء وتدهور المحامل وتسرب البخار ودخول الماء وضعف التفريغ وتعليق صمام التحكم. يمنع تجاوز الحماية أو الفصل عند زيادة السرعة.",
      refs:[ref("Siemens Energy steam turbine portfolio","https://www.siemens-energy.com/content/siemensenergy-aem/global/en/home/products-services/product-offerings/steam-turbines.html")]
      ,related:["mechanical-boiler-steam-generator","utilities-steam-condensate-system","automation-motor-induction","automation-mcc-switchgear"],layer:"process-equipment"
    },
    {
      id:"mechanical-cooling-tower",category:"mechanical",tag:"CT",en:"Industrial cooling tower",ar:"برج تبريد صناعي",
      aliases:["cooling tower","induced draft cooling tower","forced draft cooling tower","برج تبريد","برج مياه التبريد"],
      manufacturers:["SPX Cooling Technologies","EVAPCO","Baltimore Aircoil Company"],
      models:["Induced-draft / forced-draft / crossflow / counterflow families"],
      principle:"A cooling tower rejects heat from circulating water primarily through evaporation and sensible heat transfer to an air stream. Fan, fill, drift eliminators, water distribution and basin design vary with tower type.",
      principleAr:"يرفض برج التبريد الحرارة من ماء التدوير أساساً بالتبخر وانتقال الحرارة المحسوسة إلى تيار الهواء. تختلف المروحة والحشوات ومزيلات الرذاذ وتوزيع الماء والحوض حسب نوع البرج.",
      parts:[
        part(1,"Fill pack","حشوات التبريد","Increase air-water contact area and residence time.","تزيد مساحة التلامس بين الهواء والماء وزمنه."),
        part(2,"Fan and drive","المروحة ونظام إدارتها","Move air through the tower in mechanical-draft designs.","تحرك الهواء عبر البرج في التصاميم ذات السحب الميكانيكي."),
        part(3,"Water distribution system","نظام توزيع الماء","Distributes hot return water over the fill.","يوزع ماء الرجوع الساخن فوق الحشوات."),
        part(4,"Drift eliminators","مزيلات الرذاذ","Reduce liquid droplet carryover in the exhaust air.","تقلل انتقال قطرات الماء مع هواء الطرد."),
        part(5,"Cold-water basin","حوض الماء البارد","Collects cooled water for return to the process.","يجمع الماء المبرد لإعادته إلى العملية.")
      ],
      inspection:"Check approach and range against design conditions, water chemistry, blowdown, basin cleanliness, fill scaling, nozzle blockage, fan vibration, gearbox/belt condition, drift eliminators and biological-control program. Follow site water-treatment and Legionella controls.",
      inspectionAr:"افحص Approach وRange مقارنة بظروف التصميم وكيمياء الماء والتفوير ونظافة الحوض وترسب الحشوات وانسداد الفوهات واهتزاز المروحة وحالة علبة التروس أو السيور ومزيلات الرذاذ وبرنامج المعالجة البيولوجية. اتبع ضوابط معالجة المياه ومخاطر Legionella بالموقع.",
      faults:"Poor cooling may result from fouled fill, blocked nozzles, fan faults, air recirculation or water-distribution imbalance. Excessive drift, vibration, corrosion and biological growth need controlled investigation.",
      faultsAr:"قد ينتج ضعف التبريد عن اتساخ الحشوات أو انسداد الفوهات أو عطل المروحة أو إعادة تدوير الهواء أو سوء توزيع الماء. يحتاج الرذاذ الزائد والاهتزاز والتآكل والنمو البيولوجي إلى فحص منضبط.",
      refs:[ref("SPX Cooling Technologies cooling tower products","https://spxcooling.com/")]
      ,related:["mechanical-heat-exchanger-shell-tube","mechanical-heat-exchanger-plate","mechanical-pump-cent","automation-motor-induction"],layer:"utilities"
    },
    {
      id:"mechanical-separator",category:"mechanical",tag:"SEP",en:"Industrial separator / centrifuge",ar:"فاصل صناعي / جهاز طرد مركزي",
      aliases:["centrifugal separator","disk stack centrifuge","decanter centrifuge","oil water separator","فاصل طرد مركزي","ديسكانتر"],
      manufacturers:["GEA","Alfa Laval","Flottweg"],
      models:["Disk-stack separator / decanter centrifuge families"],
      principle:"Separation equipment divides phases using gravity, centrifugal force, coalescence or filtration. A disk-stack separator is suited to liquid-oriented separation duties; decanters typically address higher solids loads. Selection depends on phases, density difference, viscosity, solids and throughput.",
      principleAr:"تفصل المعدات الأطوار باستخدام الجاذبية أو القوة الطاردة المركزية أو الاندماج أو الترشيح. يناسب فاصل الأقراص الأعمال السائلة غالباً، بينما تعالج أجهزة Decanter عادة أحمال مواد صلبة أعلى. يعتمد الاختيار على الأطوار وفروق الكثافة واللزوجة والمواد الصلبة والتدفق.",
      parts:[
        part(1,"Bowl / rotor","الوعاء الدوار","Generates centrifugal acceleration and contains the separation zone.","ينتج التسارع الطارد المركزي ويحتوي منطقة الفصل."),
        part(2,"Disk stack (where fitted)","حزمة الأقراص (عند وجودها)","Shortens separation distance and increases effective area.","تقلل مسافة الفصل وتزيد المساحة الفعالة."),
        part(3,"Feed distributor","موزع التغذية","Accelerates and distributes feed into the bowl.","يسرع التغذية ويوزعها داخل الوعاء."),
        part(4,"Solids discharge mechanism","آلية طرد المواد الصلبة","Removes accumulated solids according to separator design.","تزيل المواد الصلبة المتراكمة وفق تصميم الفاصل."),
        part(5,"Drive and bearings","نظام الإدارة والمحامل","Accelerate and support the rotating assembly.","يدير المجموعة الدوارة ويدعمها.")
      ],
      inspection:"Verify the process separation objective and machine type. Trend bowl speed, vibration, bearing temperature, drive load, feed conditions, solids discharge, seals and interlocks. Rotor opening, balancing and overspeed-related work require OEM-authorized procedures and specialist competence.",
      inspectionAr:"تحقق من هدف الفصل ونوع الآلة. تابع سرعة الوعاء والاهتزاز وحرارة المحامل وحمل الإدارة وظروف التغذية وطرد المواد الصلبة والأختام ودوائر الحماية. يتطلب فتح الدوار وموازنته والأعمال المرتبطة بزيادة السرعة إجراءات المصنع وكفاءة متخصصة.",
      faults:"Poor separation may result from incorrect feed conditions, fouling, damaged disks, incorrect bowl configuration or inadequate speed. Vibration, imbalance and bearing faults are critical rotating-equipment warnings.",
      faultsAr:"قد ينتج ضعف الفصل عن ظروف تغذية غير مناسبة أو ترسب أو تلف الأقراص أو إعداد غير مناسب للوعاء أو سرعة غير كافية. الاهتزاز وعدم الاتزان وأعطال المحامل إنذارات حرجة لمعدة دوارة.",
      refs:[ref("GEA centrifugal separators — operating principle and application families","https://www.gea.com/en/products/centrifuges-separation/centrifugal-separator/")]
      ,related:["mechanical-filter-strainer","mechanical-pump-cent","automation-motor-induction","mechanical-pressure-vessel"],layer:"process-equipment"
    },
    {
      id:"mechanical-pressure-vessel",category:"mechanical",tag:"PV",en:"Industrial pressure vessel",ar:"وعاء ضغط صناعي",
      aliases:["pressure vessel","separator vessel","drum","receiver","وعاء مضغوط","خزان ضغط"],
      manufacturers:["Manufacturer and fabricator are project-specific"],
      models:["ASME Section VIII / applicable jurisdictional code designs"],
      principle:"A pressure vessel contains liquid or gas above or below atmospheric pressure within a mechanically designed boundary. Design code, material, corrosion allowance, weld details, inspection category and relief protection are specific to the vessel and jurisdiction.",
      principleAr:"يحتوي وعاء الضغط سائلاً أو غازاً عند ضغط أعلى أو أقل من الضغط الجوي ضمن حد ميكانيكي مصمم. يرتبط كود التصميم والمادة ومخصص التآكل واللحامات وفئة الفحص وحماية التنفيس بالوعاء والجهة التنظيمية.",
      parts:[
        part(1,"Shell","جسم الوعاء","Forms the cylindrical or shaped pressure boundary.","يشكل حد الضغط الأسطواني أو المشكل."),
        part(2,"Heads","الرؤوس","Close the vessel ends using the specified geometry.","تغلق نهايتي الوعاء بالشكل المحدد."),
        part(3,"Nozzles and manways","الفوهات وفتحات الدخول","Provide process connections and controlled access.","توفر وصلات العملية والوصول المنضبط."),
        part(4,"Supports and lifting attachments","الدعامات وملحقات الرفع","Transfer loads to the foundation and support handling.","تنقل الأحمال إلى الأساس وتدعم المناولة."),
        part(5,"Pressure relief device connection","وصلة جهاز تخفيف الضغط","Provides the designed interface for overpressure protection.","توفر واجهة حماية زيادة الضغط المصممة.")
      ],
      inspection:"Read the nameplate and data report; verify design code, MAWP, design temperature, corrosion allowance, material, inspection history, NDE and relief-device records. Thickness surveys and fitness-for-service evaluations must be performed by qualified personnel under applicable codes.",
      inspectionAr:"اقرأ لوحة البيانات وتقرير التصنيع؛ تحقق من كود التصميم وMAWP ودرجة التصميم ومخصص التآكل والمادة وسجل الفحص والفحوص غير الإتلافية وسجلات جهاز تخفيف الضغط. يجب أن ينفذ قياس السماكة وتقييم صلاحية الخدمة مختصون وفق الأكواد المعمول بها.",
      faults:"Corrosion, cracking, erosion, fatigue, nozzle loads, support settlement and overpressure are potential damage mechanisms. A vessel's external appearance alone cannot establish fitness for service.",
      faultsAr:"من آليات التلف المحتملة التآكل والتشقق والتعرية والتعب وأحمال الفوهات وهبوط الدعامات وزيادة الضغط. لا يكفي المظهر الخارجي وحده للحكم على صلاحية الوعاء للخدمة.",
      refs:[ref("ASME Boiler and Pressure Vessel Code — Section VIII overview","https://www.asme.org/codes-standards/find-codes-standards/bpvc-viii-1-bpvc-section-viii-rules-construction-pressure-vessels")]
      ,related:["mechanical-separator","mechanical-boiler-steam-generator","mechanical-storage-tank","safety-fire-gas-system","mechanical-filter-strainer"],layer:"process-equipment"
    },
    {
      id:"mechanical-reactor",category:"mechanical",tag:"REACT",en:"Industrial reactor",ar:"مفاعل صناعي",
      aliases:["process reactor","chemical reactor","agitated reactor","CSTR","PFR","مفاعل كيميائي","مفاعل عمليات"],
      manufacturers:["Plant and reactor OEM are process-specific"],
      models:["Batch / CSTR / tubular / fixed-bed / fluidized-bed reactor families"],
      principle:"A reactor provides controlled conditions for chemical or physical transformation. Reactor type, mixing, heat removal, catalyst arrangement, residence time, materials and pressure boundary are selected for the process chemistry and hazard study.",
      principleAr:"يوفر المفاعل ظروفاً مضبوطة للتحول الكيميائي أو الفيزيائي. يعتمد النوع والخلط وإزالة الحرارة وترتيب المحفز وزمن المكوث والمواد وحدود الضغط على كيمياء العملية ودراسة المخاطر.",
      parts:[
        part(1,"Reactor vessel / shell","وعاء المفاعل","Contains the reaction volume and pressure boundary.","يحتوي حجم التفاعل ويشكل حد الضغط."),
        part(2,"Agitator or mixing system (where fitted)","المقلب أو نظام الخلط (عند وجوده)","Provides mixing and mass transfer as required by the process.","يوفر الخلط وانتقال المادة حسب متطلبات العملية."),
        part(3,"Heat-transfer jacket or coil","غلاف أو ملف انتقال الحرارة","Adds or removes heat under the process design.","يضيف الحرارة أو يزيلها وفق تصميم العملية."),
        part(4,"Feed and discharge nozzles","فوهات التغذية والتفريغ","Introduce reactants and remove product or waste streams.","تدخل المتفاعلات وتخرج المنتج أو تيارات النفايات."),
        part(5,"Instrumentation and safety interlocks","أجهزة القياس وتشابكات الحماية","Monitor process variables and implement approved protective actions.","تراقب متغيرات العملية وتنفيذ إجراءات الحماية المعتمدة.")
      ],
      inspection:"Review process hazard analysis, approved operating envelope, temperature/pressure trends, agitation, heat-transfer performance, materials compatibility, relief path, inerting, seals and interlocks. Cleaning and entry require specific chemical, confined-space and energy-isolation controls.",
      inspectionAr:"راجع تحليل مخاطر العملية ومجال التشغيل المعتمد واتجاهات الحرارة والضغط والخلط وأداء انتقال الحرارة وتوافق المواد ومسار التنفيس والخمول والأختام والتشابكات. يتطلب التنظيف والدخول ضوابط كيميائية ودخول الأماكن المحصورة وعزل الطاقة.",
      faults:"Loss of mixing, cooling failure, fouling, catalyst degradation, seal leakage and runaway reaction are possible process hazards. Never troubleshoot a reactor by changing conditions outside the approved operating envelope.",
      faultsAr:"من المخاطر المحتملة فقدان الخلط وفشل التبريد والترسب وتدهور المحفز وتسرب الأختام والتفاعل الجامح. لا تعالج عطل المفاعل بتغيير الظروف خارج مجال التشغيل المعتمد.",
      refs:[ref("OSHA control of hazardous energy overview","https://www.osha.gov/control-hazardous-energy")]
      ,related:["mechanical-mixer-agitator","mechanical-pressure-vessel","mechanical-heat-exchanger-shell-tube","safety-fire-gas-system","automation-motor-induction"],layer:"process-equipment"
    },
    {
      id:"mechanical-mixer-agitator",category:"mechanical",tag:"MIX",en:"Industrial mixer / agitator",ar:"خلاط / مقلب صناعي",
      aliases:["agitator","mixer","impeller","static mixer","مقلب","خلاط صناعي"],
      manufacturers:["SPX FLOW","Alfa Laval","EKATO","Sulzer"],
      models:["Top-entry / side-entry / bottom-entry / static mixer families"],
      principle:"Mixers transfer momentum to process fluids to blend, suspend, disperse or promote heat and mass transfer. Impeller geometry, speed, baffles, viscosity, gas content and vessel geometry determine the mixing regime.",
      principleAr:"تنقل الخلاطات كمية الحركة إلى مائع العملية للمزج أو تعليق الجسيمات أو التشتيت أو تحسين انتقال الحرارة والكتلة. يحدد شكل الدافع والسرعة والحواجز واللزوجة والغاز وهندسة الوعاء نظام الخلط.",
      parts:[
        part(1,"Impeller","الدافع","Transfers energy to the fluid and creates circulation or shear.","ينقل الطاقة إلى المائع وينشئ الدوران أو القص."),
        part(2,"Shaft","العمود","Transmits torque from the drive to the impeller.","ينقل العزم من وحدة الإدارة إلى الدافع."),
        part(3,"Mechanical seal or packing","الختم الميكانيكي أو الحشوة","Limits leakage at the shaft penetration.","يحد من التسرب حول اختراق العمود."),
        part(4,"Gearbox / drive","علبة التروس / الإدارة","Provides the required speed and torque.","توفر السرعة والعزم المطلوبين."),
        part(5,"Baffles","حواجز الخلط","Reduce bulk swirl and improve mixing patterns where designed.","تقلل الدوران الكتلي وتحسن نمط الخلط عند تصميمها.")
      ],
      inspection:"Check shaft alignment, bearing condition, seal leakage, gearbox oil, coupling guard, impeller attachment, vibration, motor current and process mixing results. Confirm whether the vessel must be empty or isolated before internal inspection.",
      inspectionAr:"افحص محاذاة العمود وحالة المحامل وتسرب الختم وزيت علبة التروس وغطاء القارنة وتثبيت الدافع والاهتزاز وتيار المحرك ونتائج الخلط. تحقق مما إذا كان يلزم تفريغ الوعاء أو عزله قبل الفحص الداخلي.",
      faults:"Poor mixing may result from wrong speed, damaged impeller, changed viscosity, gas entrainment or missing baffles. High vibration can indicate misalignment, bent shaft, imbalance, bearing wear or loose supports.",
      faultsAr:"قد ينتج ضعف الخلط عن سرعة غير مناسبة أو تلف الدافع أو تغير اللزوجة أو احتجاز الغاز أو غياب الحواجز. قد يشير الاهتزاز العالي إلى سوء المحاذاة أو انحناء العمود أو عدم الاتزان أو تآكل المحامل أو ارتخاء الدعامات.",
      refs:[ref("Alfa Laval industrial process equipment portfolio","https://www.alfalaval.com/")]
      ,related:["mechanical-reactor","automation-motor-induction","automation-vfd","mechanical-pressure-vessel"],layer:"process-equipment"
    },
    {
      id:"mechanical-filter-strainer",category:"mechanical",tag:"FLT",en:"Industrial filter / strainer",ar:"مرشح / مصفاة صناعية",
      aliases:["basket strainer","Y strainer","duplex filter","cartridge filter","bag filter","فلتر صناعي","مصفاة Y"],
      manufacturers:["Eaton","Parker","E+H / filtration partners","Evoqua"],
      models:["Y / basket / duplex / cartridge / bag filter families"],
      principle:"A filter or strainer removes particles from a fluid by retaining them on a screen, mesh, cartridge, bag or porous medium. A strainer generally protects downstream equipment from coarse debris; finer filtration depends on media and rating.",
      principleAr:"يزيل المرشح أو المصفاة الجسيمات من المائع بحجزها على شبكة أو خرطوشة أو كيس أو وسط مسامي. تحمي المصفاة عادة المعدات اللاحقة من الشوائب الكبيرة، بينما يعتمد الترشيح الدقيق على الوسط وتصنيفه.",
      parts:[
        part(1,"Housing / body","الهيكل / الجسم","Contains the filter element and process pressure boundary.","يحتوي عنصر الترشيح ويشكل حد ضغط العملية."),
        part(2,"Screen / filter element","الشبكة / عنصر الترشيح","Retains particles according to the specified filtration rating.","يحتجز الجسيمات وفق درجة الترشيح المحددة."),
        part(3,"Cover and closure","الغطاء وآلية الإغلاق","Provides access for element inspection and replacement.","تتيح الوصول لفحص العنصر واستبداله."),
        part(4,"Differential pressure ports","منافذ فرق الضغط","Allow monitoring of pressure drop across the element where fitted.","تتيح مراقبة فرق الضغط عبر العنصر عند وجودها."),
        part(5,"Drain and vent connections","وصلات التصريف والتنفيـس","Support controlled draining and venting under the approved procedure.","تدعم التصريف والتنفيـس المنضبطين وفق الإجراء المعتمد.")
      ],
      inspection:"Identify filter type, micron rating or mesh, material, pressure class and flow direction. Trend differential pressure, inspect bypass arrangements, element condition, seal compatibility and drain/vent points. Never open a pressurized housing.",
      inspectionAr:"حدد نوع المرشح ودقة الترشيح أو الشبكة والمادة وفئة الضغط واتجاه الجريان. تابع فرق الضغط وافحص التجاوز وحالة العنصر وتوافق الأختام ونقاط التصريف والتنفيـس. لا تفتح هيكلاً مضغوطاً.",
      faults:"Rising differential pressure suggests loading or blockage; low differential pressure with poor downstream quality may indicate element rupture, bypass leakage or incorrect element selection. Housing leaks may arise from damaged seals or closure defects.",
      faultsAr:"يشير ارتفاع فرق الضغط غالباً إلى تراكم الشوائب أو الانسداد؛ أما فرق الضغط المنخفض مع سوء جودة المائع بعد المرشح فقد يدل على تمزق العنصر أو تسرب مسار التجاوز أو اختيار عنصر غير مناسب. قد ينتج تسرب الهيكل عن تلف الأختام أو عيب الإغلاق.",
      refs:[ref("Parker filtration product and technology information","https://www.parker.com/")]
      ,related:["mechanical-pump-cent","mechanical-separator","mechanical-pressure-vessel","flow-ft-mag","pressure-pdt"],layer:"process-equipment"
    },
    {
      id:"automation-motor-induction",category:"automation",tag:"MTR",en:"Industrial induction motor",ar:"محرك حثي صناعي",
      aliases:["electric motor","induction motor","asynchronous motor","TEFC motor","محرك كهربائي","محرك حثي"],
      manufacturers:["ABB","Siemens","WEG","Nidec"],
      models:["ABB IEC low-voltage motor families","Siemens SIMOTICS families","WEG W22 families"],
      principle:"An AC induction motor creates a rotating magnetic field in the stator that induces rotor current and produces torque. Nameplate voltage, frequency, connection, efficiency, duty, enclosure, cooling and hazardous-area marking govern selection and operation.",
      principleAr:"ينشئ الجزء الثابت مجالاً مغناطيسياً دواراً يحث تياراً في الدوار وينتج العزم. تتحكم بيانات لوحة المحرك من جهد وتردد وتوصيل وكفاءة ونمط خدمة وهيكل وتبريد وتصنيف منطقة خطرة في الاختيار والتشغيل.",
      parts:[
        part(1,"Stator core and windings","قلب الجزء الثابت وملفاته","Create the rotating magnetic field when supplied correctly.","تنتج المجال المغناطيسي الدوار عند تغذيتها بشكل صحيح."),
        part(2,"Rotor and shaft","الدوار والعمود","Develop torque and transmit mechanical output.","ينتجان العزم وينقلان القدرة الميكانيكية."),
        part(3,"Bearings","المحامل","Support the rotor and maintain the required air gap.","تدعم الدوار وتحافظ على الفجوة الهوائية المطلوبة."),
        part(4,"Cooling fan and enclosure","مروحة التبريد والهيكل","Remove heat and provide the specified environmental protection.","يزيلان الحرارة ويوفران الحماية البيئية المحددة."),
        part(5,"Terminal box and links","صندوق الأطراف والجسور","Provide the approved electrical connection arrangement.","توفر ترتيب التوصيل الكهربائي المعتمد.")
      ],
      inspection:"Read the exact nameplate: kW, voltage, current, frequency, speed, connection, duty, efficiency, IP/IC code and hazardous-area marking. Check insulation condition, winding resistance, bearing condition, vibration, temperature, alignment, earthing and protection settings using approved test limits.",
      inspectionAr:"اقرأ لوحة البيانات الدقيقة: القدرة والجهد والتيار والتردد والسرعة والتوصيل ونمط الخدمة والكفاءة ورمز IP/IC وتصنيف المنطقة الخطرة. افحص العزل ومقاومة الملفات والمحامل والاهتزاز والحرارة والمحاذاة والتأريض وإعدادات الحماية بحدود الاختبار المعتمدة.",
      faults:"Failure to start may involve supply, protection, interlocks, winding or mechanical load. Overheating can result from overload, phase imbalance, cooling blockage, wrong connection or unsuitable VFD settings. Vibration may arise from alignment, balance, bearings or foundation.",
      faultsAr:"قد ينتج عدم البدء عن التغذية أو الحماية أو التشابكات أو الملفات أو الحمل الميكانيكي. وقد ينتج ارتفاع الحرارة عن الحمل الزائد أو عدم توازن الأطوار أو انسداد التبريد أو توصيل خاطئ أو إعداد غير مناسب للمغير. وقد يرتبط الاهتزاز بالمحاذاة أو الاتزان أو المحامل أو الأساس.",
      refs:[ref("ABB IEC low-voltage motors","https://www.abb.com/global/en/areas/motion/motors-generators/low-voltage-motors/iec-low-voltage-motors"),ref("Siemens SIMOTICS motors","https://www.siemens.com/en-us/products/simotics/")]
      ,related:["mechanical-pump-cent","mechanical-compressor-screw","mechanical-compressor-reciprocating","automation-vfd","automation-mcc-switchgear","automation-generator"],layer:"electrical-equipment"
    },
    {
      id:"automation-generator",category:"automation",tag:"GEN",en:"Industrial generator / alternator",ar:"مولد كهربائي / ألترنيتور صناعي",
      aliases:["alternator","synchronous generator","diesel generator","مولد","جنريتر"],
      manufacturers:["ABB","Siemens Energy","Cummins","Caterpillar"],
      models:["Synchronous generator families (rating and excitation specific)"],
      principle:"A generator converts mechanical shaft power into electrical power by electromagnetic induction. Output voltage and frequency depend on speed, pole count, excitation and load; protection, cooling and earthing arrangements are package-specific.",
      principleAr:"يحول المولد القدرة الميكانيكية على العمود إلى قدرة كهربائية بالحث الكهرومغناطيسي. يعتمد جهد وتردد الخرج على السرعة وعدد الأقطاب والإثارة والحمل، كما تختلف الحماية والتبريد والتأريض حسب المجموعة.",
      parts:[
        part(1,"Stator core and windings","قلب وملفات الجزء الثابت","Provide the armature winding where generated voltage appears.","توفر ملفات العضو الثابت التي يظهر فيها الجهد المتولد."),
        part(2,"Rotor field system","نظام المجال في الدوار","Creates the magnetic field through the excitation system.","ينشئ المجال المغناطيسي عبر نظام الإثارة."),
        part(3,"Excitation and AVR","الإثارة ومنظم الجهد AVR","Controls field current to regulate terminal voltage.","يتحكم في تيار المجال لتنظيم جهد الأطراف."),
        part(4,"Bearings and shaft","المحامل والعمود","Support rotation and transmit prime-mover torque.","تدعم الدوران وتنقل عزم المحرك الأولي."),
        part(5,"Cooling and ventilation","التبريد والتهوية","Remove losses using the specified cooling arrangement.","تزيل الفواقد باستخدام ترتيب التبريد المحدد.")
      ],
      inspection:"Verify nameplate rating, speed, frequency, voltage, power factor, excitation, neutral grounding and protection scheme. Trend winding/bearing temperatures, vibration, insulation, air gap and cooling. Synchronizing and protection tests require the approved electrical procedure and competent personnel.",
      inspectionAr:"تحقق من القدرة والسرعة والتردد والجهد ومعامل القدرة والإثارة وتأريض المحايد ومخطط الحماية من لوحة البيانات. تابع حرارة الملفات والمحامل والاهتزاز والعزل والفجوة الهوائية والتبريد. تتطلب المزامنة واختبارات الحماية إجراءً كهربائياً معتمداً وأفراداً مؤهلين.",
      faults:"Voltage instability may involve AVR, excitation or sensing circuits. Low insulation resistance, overheating, vibration, bearing damage and abnormal waveform require electrical and mechanical diagnosis.",
      faultsAr:"قد يرتبط عدم استقرار الجهد بمنظم AVR أو الإثارة أو دوائر الاستشعار. يحتاج انخفاض مقاومة العزل وارتفاع الحرارة والاهتزاز وتلف المحامل وتشوه شكل الموجة إلى تشخيص كهربائي وميكانيكي.",
      refs:[ref("ABB motors and generators portfolio","https://www.abb.com/global/en/areas/motion/motors-generators")]
      ,related:["automation-motor-induction","automation-transformer","automation-mcc-switchgear","automation-ups-battery"],layer:"electrical-equipment"
    },
    {
      id:"automation-transformer",category:"automation",tag:"TR",en:"Industrial power transformer",ar:"محول قدرة صناعي",
      aliases:["power transformer","distribution transformer","control transformer","محول كهربائي","ترانسفورمر"],
      manufacturers:["Siemens Energy","ABB","Hitachi Energy","Schneider Electric"],
      models:["Oil-immersed and dry-type transformer families"],
      principle:"A transformer transfers AC electrical energy between windings by magnetic induction, changing voltage and current while preserving frequency. Vector group, impedance, cooling, insulation system, tap arrangement and earthing are specific to the nameplate and system design.",
      principleAr:"ينقل المحول الطاقة الكهربائية المتناوبة بين الملفات بالحث المغناطيسي مع تغيير الجهد والتيار مع بقاء التردد. ترتبط مجموعة المتجهات والممانعة والتبريد ونظام العزل ومغير النقرات والتأريض بلوحة البيانات وتصميم الشبكة.",
      parts:[
        part(1,"Magnetic core","القلب المغناطيسي","Provides the magnetic path linking the windings.","يوفر المسار المغناطيسي الرابط بين الملفات."),
        part(2,"HV and LV windings","ملفات الجهد العالي والمنخفض","Transfer energy through electromagnetic induction.","تنقل الطاقة بالحث الكهرومغناطيسي."),
        part(3,"Insulation system","نظام العزل","Separates windings and live parts from each other and earth.","يعزل الملفات والأجزاء الحية عن بعضها وعن الأرض."),
        part(4,"Cooling system","نظام التبريد","Removes transformer losses using oil, air or other specified media.","يزيل فواقد المحول باستخدام الزيت أو الهواء أو وسط محدد."),
        part(5,"Tap changer and bushings","مغير النقرات والعوازل الطرفية","Provide voltage adjustment and insulated external connections.","يوفران ضبط الجهد والتوصيلات الخارجية المعزولة.")
      ],
      inspection:"Check nameplate, vector group, ratio, impedance, tap position, temperature, oil level/quality where applicable, breather, bushings, earthing, protection relays and leak condition. Electrical tests and oil sampling require the exact transformer standard, test plan and qualified authorization.",
      inspectionAr:"افحص لوحة البيانات ومجموعة المتجهات ونسبة التحويل والممانعة وموضع النقرات والحرارة ومستوى وجودة الزيت عند وجوده ومجفف الهواء والعوازل والتأريض ومرحلات الحماية والتسرب. تتطلب الاختبارات الكهربائية وأخذ عينات الزيت معيار المحول وخطة اختبار وتفويضاً مؤهلاً.",
      faults:"Overheating, partial discharge, winding deformation, insulation aging, oil leakage, bushing failure and incorrect tap position are possible issues. Do not operate or test outside the approved switching and electrical safety procedures.",
      faultsAr:"من المشكلات المحتملة ارتفاع الحرارة والتفريغ الجزئي وتشوه الملفات وتقادم العزل وتسرب الزيت وفشل العوازل الطرفية وموضع نقرات غير صحيح. يمنع التشغيل أو الاختبار خارج إجراءات المناورة والسلامة الكهربائية المعتمدة.",
      refs:[ref("Siemens Energy transformer portfolio","https://www.siemens-energy.com/global/en/home/products-services/product-offerings/transformers.html")]
      ,related:["automation-mcc-switchgear","automation-generator","automation-ups-battery"],layer:"electrical-equipment"
    },
    {
      id:"automation-vfd",category:"automation",tag:"VFD",en:"Variable frequency drive (VFD)",ar:"مغير التردد والسرعة VFD",
      aliases:["variable speed drive","frequency inverter","AC drive","VSD","إنفرتر","مغير سرعة"],
      manufacturers:["ABB","Siemens","Schneider Electric","Danfoss","Rockwell Automation"],
      models:["ABB ACS drive families","Siemens SINAMICS families","Schneider Altivar families"],
      principle:"A VFD rectifies incoming AC, manages a DC link and synthesizes variable-frequency/voltage output for an AC motor. Drive topology, control mode, braking, filters, safety functions and motor-cable constraints depend on the exact drive and installation.",
      principleAr:"يقوم مغير التردد بتقويم دخل AC وإدارة وصلة DC ثم توليد خرج متغير التردد والجهد للمحرك. تعتمد بنية المغير ونمط التحكم والكبح والمرشحات ووظائف السلامة وقيود كابل المحرك على الموديل والتركيب.",
      parts:[
        part(1,"Rectifier stage","مرحلة التقويم","Converts incoming AC to DC.","تحول دخل التيار المتناوب إلى مستمر."),
        part(2,"DC link capacitors and bus","مكثفات وناقل وصلة DC","Smooth and store energy in the intermediate DC circuit.","تنعّم وتخزن الطاقة في دائرة DC الوسيطة."),
        part(3,"Inverter power stage","مرحلة العاكس","Switches DC to create controlled variable-frequency AC output.","تبدل جهد DC لتوليد خرج AC متغير التردد ومتحكم به."),
        part(4,"Control electronics and feedback","إلكترونيات التحكم والتغذية الراجعة","Execute motor control, monitoring and communication.","تنفذ التحكم بالمحرك والمراقبة والاتصالات."),
        part(5,"Cooling system","نظام التبريد","Removes semiconductor and internal losses.","يزيل حرارة أشباه الموصلات والفواقد الداخلية.")
      ],
      inspection:"Identify drive model, firmware, supply, motor data, control mode, I/O, communication, braking and safety options. Review fault history, DC-link status, cooling, filters, motor insulation compatibility, cable length and parameter backup. Wait for the maker's DC-bus discharge indication and verify absence of voltage before access.",
      inspectionAr:"حدد موديل المغير والبرنامج الثابت والتغذية وبيانات المحرك ونمط التحكم والمداخل والمخارج والاتصالات والكبح وخيارات السلامة. راجع سجل الأعطال وحالة وصلة DC والتبريد والمرشحات وتوافق عزل المحرك وطول الكابل ونسخة الإعدادات. انتظر مؤشر تفريغ ناقل DC من المصنع وتحقق من غياب الجهد قبل الوصول.",
      faults:"Overcurrent may arise from load, acceleration, short circuit or motor data. DC over/undervoltage can involve supply or regenerative energy. Overtemperature may involve cooling or ambient conditions. Communication and earth faults need the exact drive diagnostics.",
      faultsAr:"قد ينتج التيار الزائد عن الحمل أو التسارع أو القصر أو بيانات المحرك. وقد يرتبط ارتفاع أو انخفاض جهد DC بالتغذية أو الطاقة الراجعة. يرتبط ارتفاع الحرارة بالتبريد أو الجو المحيط، وتتطلب أعطال الاتصال والأرضي تشخيص المغير الدقيق.",
      refs:[ref("ABB variable-speed drives","https://www.abb.com/global/en/areas/motion/drives")]
      ,related:["automation-motor-induction","mechanical-pump-cent","mechanical-compressor-screw","automation-mcc-switchgear"],layer:"electrical-equipment"
    },
    {
      id:"automation-mcc-switchgear",category:"automation",tag:"MCC",en:"MCC / industrial switchgear",ar:"مركز تحكم المحركات / لوحات التوزيع",
      aliases:["motor control center","switchboard","switchgear","MCC panel","لوحة MCC","سويتشجير"],
      manufacturers:["Siemens","ABB","Schneider Electric","Eaton"],
      models:["Siemens SIVACON S8 and SIVACON 8PS systems","IEC 61439 assembly families"],
      principle:"An MCC or switchgear assembly distributes electrical power and houses switching, protection, control and monitoring devices. Form of separation, short-circuit rating, busbar arrangement, withdrawable/fixed units and enclosure protection must be verified from the assembly documentation.",
      principleAr:"يوزع مركز التحكم بالمحركات أو السويتشجير الطاقة الكهربائية ويضم أجهزة الفصل والحماية والتحكم والمراقبة. يجب التحقق من شكل الفصل وتصنيف تحمل القصر وترتيب القضبان والوحدات السحّابة أو الثابتة وحماية الهيكل من وثائق اللوحة.",
      parts:[
        part(1,"Main busbars","قضبان التوزيع الرئيسية","Distribute power to outgoing functional units.","توزع القدرة على الوحدات الخارجة."),
        part(2,"Circuit breakers / switch disconnectors","قواطع الدائرة / مفاتيح الفصل","Switch and isolate circuits within their rated duty.","تفصل وتؤمن عزل الدوائر ضمن تصنيفها."),
        part(3,"Motor starters / contactors","بادئات المحركات / الكونتاكتورات","Switch motor feeders and control starts/stops as designed.","تتحكم في مغذيات المحركات وبدء وإيقاف التشغيل حسب التصميم."),
        part(4,"Protection relays","مرحلات الحماية","Detect electrical faults and initiate configured trips.","تكشف الأعطال الكهربائية وتصدر أوامر الفصل المضبوطة."),
        part(5,"Control wiring and terminals","أسلاك التحكم والأطراف","Connect interlocks, indications and control signals.","تربط التشابكات والإشارات وأوامر التحكم.")
      ],
      inspection:"Verify assembly nameplate, short-circuit rating, circuit schedule, protection settings, arc-flash and earthing documentation. Check temperature rise signs, contamination, mechanical interlocks, breaker condition, torque records and thermography under approved energized-work rules.",
      inspectionAr:"تحقق من لوحة التجميعة وتصنيف تحمل القصر وجدول الدوائر وإعدادات الحماية ووثائق القوس الكهربائي والتأريض. افحص علامات ارتفاع الحرارة والتلوث والتشابكات الميكانيكية وحالة القواطع وسجلات الشد والتصوير الحراري وفق قواعد العمل المكهرب المعتمدة.",
      faults:"A feeder trip may involve overload, short circuit, earth fault, protection setting, control interlock or motor issue. Hot joints, tracking, contamination and breaker mechanism faults require competent electrical investigation.",
      faultsAr:"قد ينتج فصل المغذي عن حمل زائد أو قصر أو عطل أرضي أو إعداد حماية أو تشابك تحكم أو مشكلة بالمحرك. تحتاج الوصلات الساخنة وآثار التفريغ والتلوث وأعطال آلية القاطع إلى فحص كهربائي مؤهل.",
      refs:[ref("Siemens SIVACON low-voltage power distribution systems","https://www.siemens.com/en-us/products/sivacon/")]
      ,related:["automation-motor-induction","automation-vfd","automation-transformer","automation-generator","automation-ups-battery"],layer:"electrical-equipment"
    },
    {
      id:"automation-ups-battery",category:"automation",tag:"UPS",en:"Industrial UPS and battery system",ar:"مزود طاقة غير منقطع وبطاريات صناعية",
      aliases:["uninterruptible power supply","DC battery bank","industrial UPS","UPS system","بطارية احتياطية","يو بي إس"],
      manufacturers:["Eaton","Schneider Electric","Vertiv","Siemens"],
      models:["Online double-conversion UPS families","VRLA / Ni-Cd / lithium battery systems (chemistry-specific)"],
      principle:"A UPS maintains specified critical loads during supply disturbances using rectifier/charger, DC energy storage and inverter or static bypass paths. Battery chemistry, autonomy, redundancy and bypass arrangements are project-specific.",
      principleAr:"يحافظ نظام UPS على تغذية الأحمال الحرجة أثناء اضطرابات المصدر باستخدام المقوم/الشاحن وتخزين الطاقة المستمر والعاكس أو مسار التجاوز الساكن. تعتمد كيمياء البطارية وزمن الاستقلالية والازدواجية والتجاوز على المشروع.",
      parts:[
        part(1,"Rectifier / charger","المقوم / الشاحن","Converts input power and maintains the DC bus and battery charge.","يحول دخل الطاقة ويحافظ على ناقل DC وشحن البطارية."),
        part(2,"Battery strings","سلاسل البطاريات","Store energy for the specified backup duration.","تخزن الطاقة لمدة الاحتياط المحددة."),
        part(3,"Inverter","العاكس","Supplies regulated AC to protected loads.","يزود الأحمال المحمية بتيار متناوب منظم."),
        part(4,"Static bypass switch","مفتاح التجاوز الساكن","Transfers load to an alternate source under configured conditions.","ينقل الحمل إلى مصدر بديل عند تحقق شروط محددة."),
        part(5,"Battery monitoring and protection","مراقبة البطارية وحمايتها","Monitor battery condition and protect against unsafe operation.","تراقب حالة البطارية وتحمي من التشغيل غير الآمن.")
      ],
      inspection:"Check UPS topology, load, autonomy requirement, battery chemistry, string configuration, ambient temperature, ventilation, alarms, bypass source and maintenance history. Battery impedance/capacity tests and replacement must follow the battery and UPS manufacturer's safety procedure.",
      inspectionAr:"تحقق من بنية UPS والحمل وزمن الاستقلالية المطلوب وكيمياء البطارية وتكوين السلاسل وحرارة الجو والتهوية والإنذارات ومصدر التجاوز وسجل الصيانة. يجب أن تتبع اختبارات ممانعة/سعة البطارية واستبدالها إجراءات السلامة الخاصة بالمصنع.",
      faults:"Reduced autonomy may indicate battery aging, imbalance or charging faults. Transfer alarms may involve bypass availability or synchronization. Inverter faults, DC-bus issues and ventilation problems require exact event-log interpretation.",
      faultsAr:"قد يدل انخفاض زمن الاحتياط على تقادم البطارية أو عدم توازن السلاسل أو خلل الشحن. وقد ترتبط إنذارات التحويل بتوفر التجاوز أو التزامن. تتطلب أعطال العاكس وناقل DC والتهوية قراءة سجل الأحداث الخاص بالموديل.",
      refs:[ref("Eaton UPS systems and product portfolio","https://www.eaton.com/us/en-us/catalog/backup-power-ups-surge-it-power-distribution.html")]
      ,related:["automation-mcc-switchgear","automation-transformer","automation-generator","automation-motor-induction"],layer:"electrical-equipment"
    },
    {
      id:"utilities-instrument-air-system",category:"mechanical",tag:"IA",en:"Instrument air system",ar:"نظام هواء الأجهزة",
      aliases:["instrument air","compressed air treatment","air receiver","instrument air dryer","هواء الأجهزة","شبكة الهواء المضغوط"],
      manufacturers:["Atlas Copco","Parker","SMC","Kaeser"],
      models:["Oil-free compressor / dryer / receiver / filtration package families"],
      principle:"An instrument-air system supplies clean, dry and sufficiently reliable compressed air to pneumatic instruments and actuators. Compressor redundancy, receiver volume, filtration, drying technology, dew point target and distribution design are site-specific.",
      principleAr:"يزود نظام هواء الأجهزة أجهزة القياس والمشغلات الهوائية بهواء مضغوط نظيف وجاف وموثوق. تعتمد ازدواجية الضواغط وحجم الخزان والترشيح وتقنية التجفيف وهدف نقطة الندى وتصميم الشبكة على الموقع.",
      parts:[
        part(1,"Air compressor","ضاغط الهواء","Generates compressed air for the distribution system.","ينتج الهواء المضغوط لشبكة التوزيع."),
        part(2,"Aftercooler and moisture separator","مبرد لاحق وفاصل رطوبة","Cool air and remove bulk condensate.","يبرد الهواء ويزيل المكثفات الرئيسية."),
        part(3,"Air receiver","خزان الهواء","Buffers demand and stabilizes system pressure.","يوازن الطلب ويساعد على استقرار ضغط النظام."),
        part(4,"Dryer and filters","المجفف والمرشحات","Reduce water vapour, oil and particles to the specified air quality.","تقلل بخار الماء والزيت والجسيمات إلى جودة الهواء المحددة."),
        part(5,"Distribution header and drains","خط التوزيع الرئيسي والمصارف","Deliver air to users and remove collected condensate.","يوصل الهواء للمستهلكين ويزيل المكثفات المتجمعة.")
      ],
      inspection:"Trend header pressure, dew point, compressor duty/standby, filter differential pressure, drain operation, receiver condition and air quality at critical users. Confirm the site's instrument-air specification; do not substitute a generic dew-point or pressure target.",
      inspectionAr:"تابع ضغط الخط الرئيسي ونقطة الندى وتناوب الضاغط العامل والاحتياطي وفرق ضغط المرشحات وعمل المصارف وحالة الخزان وجودة الهواء عند المستهلكين الحرجين. تحقق من مواصفة هواء الأجهزة بالموقع ولا تستبدلها بقيمة عامة لنقطة الندى أو الضغط.",
      faults:"Low pressure may result from compressor capacity, leaks, blocked filters or abnormal demand. Wet air may indicate dryer, drain or aftercooler problems. Oil or particles can cause sticky pneumatic valves and unreliable actuator response.",
      faultsAr:"قد ينتج انخفاض الضغط عن سعة الضاغط أو التسرب أو انسداد المرشحات أو طلب غير طبيعي. وقد يدل الهواء الرطب على خلل المجفف أو المصارف أو المبرد اللاحق. يسبب الزيت أو الغبار التصاق الصمامات الهوائية وضعف استجابة المشغلات.",
      refs:[ref("Atlas Copco industrial compressor and air treatment range","https://www.atlascopco.com/en-us/compressors/products/Air-compressor/oil-free-air-compressors/rotary-screw-air-compressors-zr-zt")]
      ,related:["mechanical-compressor-screw","mechanical-compressor-reciprocating","mechanical-air-dryer","pneumatic-air-preparation-cylinders","valves-pos","valves-ip"],layer:"utilities"
    },
    {
      id:"utilities-steam-condensate-system",category:"mechanical",tag:"STM",en:"Steam and condensate system",ar:"نظام البخار والمكثفات",
      aliases:["steam distribution","condensate return","steam trap station","steam header","شبكة البخار","خط المكثفات"],
      manufacturers:["Spirax Sarco","TLV","Armstrong International","Watson McDaniel"],
      models:["Thermodynamic / float-thermostatic / inverted-bucket steam trap families"],
      principle:"A steam system generates, distributes and uses steam, then collects condensate for return or treatment. Pressure reduction, drainage, trap selection, insulation, water hammer control and condensate recovery are interconnected design issues.",
      principleAr:"ينتج نظام البخار البخار ويوزعه ويستخدمه ثم يجمع المكثفات لإرجاعها أو معالجتها. يرتبط خفض الضغط والتصريف واختيار المصائد والعزل ومنع الطرق المائي واسترجاع المكثفات بعضها ببعض.",
      parts:[
        part(1,"Steam header and branch piping","خط البخار الرئيسي والفروع","Distribute steam at the designed pressure and temperature.","توزع البخار عند ضغط وحرارة التصميم."),
        part(2,"Pressure reducing station","محطة تخفيض الضغط","Controls downstream steam pressure where required.","تتحكم في ضغط البخار downstream عند الحاجة."),
        part(3,"Steam trap","مصيدة البخار","Discharges condensate and air while limiting live-steam loss according to trap type.","تصرف المكثفات والهواء مع الحد من فقد البخار الحي حسب نوع المصيدة."),
        part(4,"Condensate return line","خط إرجاع المكثفات","Returns recovered condensate to the feedwater system.","يعيد المكثفات المسترجعة إلى نظام مياه التغذية."),
        part(5,"Isolation, check and safety devices","أجهزة العزل وعدم الرجوع والحماية","Support isolation and protect the system according to the approved design.","تدعم العزل وتحمي النظام وفق التصميم المعتمد.")
      ],
      inspection:"Check steam quality, pressure/temperature, insulation, supports, expansion, trap performance, condensate backpressure, flash steam and water hammer indicators. Survey steam traps using an approved method and verify the trap type and operating envelope.",
      inspectionAr:"افحص جودة البخار والضغط والحرارة والعزل والدعامات والتمدد وأداء المصائد والضغط الخلفي للمكثفات والبخار الوميضي ومؤشرات الطرق المائي. افحص المصائد بطريقة معتمدة وتحقق من نوع المصيدة ومجال تشغيلها.",
      faults:"Failed-open traps waste steam; failed-closed traps can flood equipment and cause poor heat transfer or water hammer. Flash steam may be mistaken for live-steam leakage. Condensate return issues can affect boiler feedwater and energy balance.",
      faultsAr:"تسبب المصيدة العالقة مفتوحة فقد البخار، بينما قد تؤدي العالقة مغلقة إلى غمر المعدات وضعف انتقال الحرارة أو الطرق المائي. قد يختلط البخار الوميضي بتسرب البخار الحي. تؤثر مشاكل إرجاع المكثفات في مياه تغذية الغلاية وتوازن الطاقة.",
      refs:[ref("Spirax Sarco steam traps and steam system knowledge base","https://www.spiraxsarco.com/learn-about-steam")]
      ,related:["mechanical-boiler-steam-generator","mechanical-turbine-steam","mechanical-heat-exchanger-shell-tube","mechanical-heat-exchanger-plate","piping-trap"],layer:"utilities"
    },
    {
      id:"safety-fire-gas-system",category:"automation",tag:"FGS",en:"Fire and gas detection system",ar:"نظام كشف الحريق والغاز",
      aliases:["fire and gas","F&G","gas detection system","flame detection system","كواشف الغاز","نظام الحريق والغاز"],
      manufacturers:["Honeywell","Dräger","MSA","Det-Tronics","Emerson"],
      models:["Fixed gas detector / flame detector / fire panel families"],
      principle:"A fire-and-gas system detects defined hazardous conditions using gas, flame, smoke or heat detectors and communicates alarms or approved protective actions to the control or safety system. Detector coverage, voting, alarm thresholds and cause-and-effect logic are project-specific.",
      principleAr:"يكتشف نظام الحريق والغاز الظروف الخطرة المحددة باستخدام كواشف الغاز أو اللهب أو الدخان أو الحرارة، ثم يرسل الإنذارات أو إجراءات الحماية المعتمدة إلى نظام التحكم أو السلامة. تعتمد تغطية الكواشف والتصويت وحدود الإنذار ومنطق Cause & Effect على المشروع.",
      parts:[
        part(1,"Gas detector","كاشف الغاز","Measures a target gas using the specified sensing technology.","يقيس الغاز المستهدف بتقنية الاستشعار المحددة."),
        part(2,"Flame / heat detector","كاشف اللهب / الحرارة","Detects fire signatures within its certified field of view or sensing range.","يكشف مؤشرات الحريق ضمن مجال الرؤية أو الاستشعار المعتمد."),
        part(3,"Field interface and power supply","واجهة الحقل ومصدر التغذية","Supply and communicate with detectors using the approved architecture.","يزود الكواشف بالطاقة والاتصال وفق البنية المعتمدة."),
        part(4,"Fire and gas controller","متحكم الحريق والغاز","Processes detector inputs, diagnostics and configured logic.","يعالج مداخل الكواشف والتشخيص والمنطق المضبوط."),
        part(5,"Alarm and output devices","أجهزة الإنذار والخرج","Provide audible, visual or interfaced outputs as designed.","توفر مخارج سمعية أو مرئية أو مرتبطة بأنظمة أخرى وفق التصميم.")
      ],
      inspection:"Verify detector technology, target gas, range, location, coverage study, calibration gas, bump-test method, environmental limits, proof-test interval, alarm setpoints and cause-and-effect. Use the exact detector manual and site safety-system test procedure.",
      inspectionAr:"تحقق من تقنية الكاشف والغاز المستهدف والمدى والموقع ودراسة التغطية وغاز المعايرة وطريقة اختبار الاستجابة والظروف البيئية وفترة Proof Test وحدود الإنذار ومنطق Cause & Effect. استخدم دليل الكاشف الدقيق وإجراء اختبار نظام السلامة بالموقع.",
      faults:"False alarms may involve contamination, weather, optical obstruction or cross-sensitivity. Failure to detect may involve sensor poisoning, expired calibration, wrong gas selection, blocked optics or wiring/network faults. Do not bypass a detector without formal authorization and compensating measures.",
      faultsAr:"قد تنتج الإنذارات الكاذبة عن التلوث أو الطقس أو حجب العدسة أو الحساسية المتقاطعة. وقد ينتج فشل الكشف عن تسمم الحساس أو انتهاء المعايرة أو اختيار غاز خاطئ أو انسداد البصريات أو خلل الأسلاك والشبكة. لا تتجاوز كاشفاً دون تصريح رسمي وتدابير تعويضية.",
      refs:[ref("OSHA control of hazardous energy and safety overview","https://www.osha.gov/control-hazardous-energy")]
      ,related:["analysis-gd","analysis-fd","automation-mcc-switchgear","automation-ups-battery","mechanical-pressure-vessel"],layer:"safety-systems"
    },
    {
      id:"safety-firefighting-system",category:"mechanical",tag:"FIRE",en:"Industrial fire protection system",ar:"نظام مكافحة الحريق الصناعي",
      aliases:["firewater system","fire pump","fire hydrant","sprinkler system","deluge system","شبكة مكافحة الحريق","مضخة الحريق"],
      manufacturers:["NAFFCO","Johnson Controls","Victaulic","Grundfos"],
      models:["Firewater pump / hydrant / deluge / sprinkler system families"],
      principle:"A fire protection system supplies and distributes water, foam or another approved extinguishing medium to defined hazards. Pump arrangement, water storage, ring main, valves, monitors, deluge logic and fire-code requirements depend on the facility hazard analysis and applicable authority.",
      principleAr:"يوفر نظام مكافحة الحريق ويوزع الماء أو الرغوة أو وسط إطفاء معتمداً على مناطق الخطر المحددة. يعتمد ترتيب المضخات والتخزين والشبكة الحلقية والصمامات والمدافع ومنطق Deluge ومتطلبات الكود على تحليل مخاطر المنشأة والجهة المختصة.",
      parts:[
        part(1,"Firewater storage tank","خزان مياه الحريق","Stores the required firewater reserve under the approved design.","يخزن احتياطي مياه الحريق وفق التصميم المعتمد."),
        part(2,"Fire pump set","مجموعة مضخات الحريق","Supplies the required firewater flow and pressure.","توفر تدفق وضغط مياه الحريق المطلوبين."),
        part(3,"Ring main and hydrants","الشبكة الحلقية وحنفيات الحريق","Distribute water to designated firewater points.","توزع الماء إلى نقاط مكافحة الحريق المحددة."),
        part(4,"Deluge / sprinkler valves","صمامات Deluge / الرشاشات","Release or distribute extinguishing medium in the protected zone.","تطلق أو توزع وسط الإطفاء في المنطقة المحمية."),
        part(5,"Fire monitors and hose stations","مدافع الحريق ومحطات الخراطيم","Provide manual or fixed application points.","توفر نقاط تطبيق يدوية أو ثابتة.")
      ],
      inspection:"Check fire pump readiness, suction source, controller status, test records, ring-main pressure, valve supervisory status, hydrant access, hose condition and deluge release path. Do not close or isolate a firewater section without an approved impairment permit and compensating fire watch/control.",
      inspectionAr:"افحص جاهزية مضخة الحريق ومصدر السحب وحالة المتحكم وسجلات الاختبار وضغط الشبكة وحالة مراقبة الصمامات وإمكانية الوصول للحنفيات وحالة الخراطيم ومسار إطلاق Deluge. لا تغلق أو تعزل جزءاً من شبكة الحريق دون تصريح تعطيل معتمد وتدابير تعويضية ومراقبة حريق.",
      faults:"Failure to start may involve power, controller, suction, priming or interlocks. Low pressure may result from leakage, closed valves or pump degradation. Unwanted deluge release and unavailable firewater are critical impairments requiring immediate site escalation.",
      faultsAr:"قد يرتبط فشل البدء بالتغذية أو المتحكم أو السحب أو التحضير أو التشابكات. وقد ينتج انخفاض الضغط عن التسرب أو صمام مغلق أو تدهور المضخة. يعد الإطلاق غير المرغوب لـDeluge أو عدم توفر مياه الحريق تعطلاً حرجاً يجب تصعيده فوراً بالموقع.",
      refs:[ref("OSHA control of hazardous energy overview","https://www.osha.gov/control-hazardous-energy")]
      ,related:["mechanical-pump-cent","mechanical-storage-tank","automation-mcc-switchgear","safety-fire-gas-system"],layer:"safety-systems"
    },
    {
      id:"mechanical-lifting-hoist-crane",category:"mechanical",tag:"LIFT",en:"Industrial lifting equipment / hoist",ar:"معدات الرفع الصناعية / الرافعة",
      aliases:["overhead crane","chain hoist","wire rope hoist","lifting equipment","رافعة علوية","ونش","رافعة سلسلة"],
      manufacturers:["Konecranes","Demag","ABUS","STAHL CraneSystems"],
      models:["Electric chain hoist / wire-rope hoist / overhead crane families"],
      principle:"Lifting equipment raises, lowers and moves loads through a rated mechanical structure, hoist drive, rope or chain and load-handling attachments. Safe working load, duty class, reeving, travel limits and inspection regime are specific to the equipment and lift plan.",
      principleAr:"ترفع معدات الرفع الأحمال وتنزلها وتحركها عبر هيكل ميكانيكي مصنف ورافعة وسلك أو سلسلة وملحقات حمل. يعتمد الحمل الآمن وفئة الخدمة وترتيب الحبال وحدود الحركة ونظام الفحص على المعدة وخطة الرفع.",
      parts:[
        part(1,"Bridge / runway structure","الجسر ومسار الحركة","Carry the crane and transfer loads to the supporting structure.","يحمل الرافعة وينقل الأحمال إلى الهيكل الداعم."),
        part(2,"Hoist motor and gearbox","محرك الرفع وعلبة التروس","Drive the lifting mechanism at the designed speed and torque.","يديران آلية الرفع بالسرعة والعزم المصممين."),
        part(3,"Wire rope or load chain","حبل السلك أو سلسلة الحمل","Transmits the lifting force to the hook block.","تنقل قوة الرفع إلى مجموعة الخطاف."),
        part(4,"Hook block and latch","مجموعة الخطاف ولسان الأمان","Connect the load and help prevent unintended disengagement.","تربط الحمل وتساعد على منع الانفصال غير المقصود."),
        part(5,"Brakes and limit switches","المكابح ومفاتيح نهاية المشوار","Stop and limit movement under designed operating conditions.","توقف الحركة وتحدها ضمن ظروف التشغيل المصممة.")
      ],
      inspection:"Verify SWL/WLL markings, certification, inspection status, lift plan, sling/accessory identification, rope/chain condition, hook latch, brake, limit switches and emergency stop. Lifting operations require competent personnel, exclusion zones and approved rigging arrangements.",
      inspectionAr:"تحقق من علامات SWL/WLL والشهادة وحالة الفحص وخطة الرفع وتعريف الملحقات وحالة الحبل أو السلسلة ولسان الخطاف والمكابح ومفاتيح نهاية المشوار والتوقف الطارئ. تتطلب عمليات الرفع أفراداً مؤهلين ومناطق عزل وترتيبات ربط معتمدة.",
      faults:"Brake slip, rope damage, chain wear, abnormal noise, skewing, limit-switch failure and overload indications require removal from service and competent inspection. Never stand under a suspended load.",
      faultsAr:"يستلزم انزلاق المكبح أو تلف الحبل أو تآكل السلسلة أو الضجيج أو الانحراف أو فشل مفاتيح النهاية أو مؤشرات الحمل الزائد إخراج المعدة من الخدمة وفحصاً مؤهلاً. يمنع الوقوف تحت حمل معلق.",
      refs:[ref("OSHA control of hazardous energy overview","https://www.osha.gov/control-hazardous-energy")]
      ,related:["automation-motor-induction","automation-mcc-switchgear","automation-vfd"],layer:"workshop-equipment"
    }
  ];
  const added=[];
  for (const item of additions) {
    if (ids.has(item.id)) continue;
    const record=make(item);
    records.push(record);
    ids.add(item.id);
    added.push(item.id);
  }
  const links = {
    "mechanical-compressor-screw":["mechanical-compressor-reciprocating","utilities-instrument-air-system","mechanical-air-dryer","automation-motor-induction","automation-vfd"],
    "mechanical-compressor-reciprocating":["mechanical-compressor-screw","utilities-instrument-air-system","automation-motor-induction"],
    "mechanical-heat-exchanger-shell-tube":["mechanical-heat-exchanger-plate","mechanical-boiler-steam-generator","mechanical-cooling-tower"],
    "mechanical-heat-exchanger-plate":["mechanical-heat-exchanger-shell-tube","mechanical-boiler-steam-generator","mechanical-cooling-tower"],
    "mechanical-boiler-steam-generator":["mechanical-turbine-steam","utilities-steam-condensate-system","mechanical-heat-exchanger-shell-tube"],
    "mechanical-turbine-steam":["mechanical-boiler-steam-generator","utilities-steam-condensate-system"],
    "mechanical-cooling-tower":["mechanical-heat-exchanger-shell-tube","mechanical-heat-exchanger-plate"],
    "mechanical-separator":["mechanical-pressure-vessel","mechanical-filter-strainer"],
    "mechanical-pressure-vessel":["mechanical-separator","mechanical-reactor","mechanical-storage-tank"],
    "mechanical-reactor":["mechanical-mixer-agitator","mechanical-pressure-vessel","mechanical-heat-exchanger-shell-tube"],
    "mechanical-mixer-agitator":["mechanical-reactor","automation-motor-induction","automation-vfd"],
    "mechanical-filter-strainer":["mechanical-pump-cent","mechanical-separator","pressure-pdt","flow-ft-mag"],
    "automation-motor-induction":["mechanical-pump-cent","mechanical-compressor-screw","automation-vfd","automation-mcc-switchgear"],
    "automation-generator":["automation-transformer","automation-mcc-switchgear","automation-ups-battery"],
    "automation-transformer":["automation-mcc-switchgear","automation-generator","automation-ups-battery"],
    "automation-vfd":["automation-motor-induction","mechanical-pump-cent","mechanical-compressor-screw"],
    "automation-mcc-switchgear":["automation-motor-induction","automation-vfd","automation-transformer"],
    "automation-ups-battery":["automation-mcc-switchgear","automation-transformer","automation-generator"],
    "utilities-instrument-air-system":["mechanical-compressor-screw","mechanical-compressor-reciprocating","mechanical-air-dryer","pneumatic-air-preparation-cylinders","valves-pos"],
    "utilities-steam-condensate-system":["mechanical-boiler-steam-generator","mechanical-turbine-steam","piping-trap"],
    "safety-fire-gas-system":["analysis-gd","analysis-fd","automation-mcc-switchgear"],
    "safety-firefighting-system":["mechanical-pump-cent","mechanical-storage-tank","automation-mcc-switchgear"],
    "mechanical-lifting-hoist-crane":["automation-motor-induction","automation-mcc-switchgear","automation-vfd"]
  };
  for (const [id, related] of Object.entries(links)) {
    const record=records.find(item=>item.id===id);
    if(record) record.relatedIds=[...new Set([...(record.relatedIds||[]),...related.filter(target=>ids.has(target))])];
  }
  // Make every declared equipment relationship navigable in both directions.
  for (const [id, related] of Object.entries(links)) {
    for (const target of related) {
      const record=records.find(item=>item.id===target);
      if(record) record.relatedIds=[...new Set([...(record.relatedIds||[]),id])];
    }
  }
  window.InstrumentationIndustrialEquipmentExpansion={
    version:"1.0.0",added:added.length,ids:added,
    scope:"Family-level industrial equipment and systems. Exact model procedures and ratings require the exact OEM manual and approved site documents."
  };
})();