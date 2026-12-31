"use strict";
(function(){
  const core=window.InstrumentationFieldCore;
  if(!core)return;
  const $=id=>document.getElementById(id);
  const lang=()=>document.documentElement.lang==="en"?"en":"ar";
  const copy={
    ar:{
      cal:"مختبر المعايرة",wiringTitle:"توصيلات ومسارات إشارة شائعة",fourWire:"مرسل 4 أسلاك",fourWireNote:"التغذية منفصلة عن خرج الإشارة في كثير من التصاميم؛ راجع مخطط أطراف الموديل ولا تفترض عزل الخرج أو نوع التغذية.",rtd3:"مفهوم RTD ثلاثي الأسلاك",rtd3Note:"يوضح الرسم ترتيب A/B/B المفاهيمي فقط. استخدم مخطط المصنع؛ ألوان الأسلاك ليست موحدة بين الشركات.",tc:"حلقة Thermocouple",tcNote:"حافظ على نوع وسلامة قطبية سلك التمديد. تعويض الوصلة الباردة قد يكون في المرسل أو بطاقة الإدخال.",ioChain:"مسار الإشارة من الحقل إلى التحكم",ioChainNote:"أرقام الأطراف والحواجز والتأريض وshield termination تؤخذ من Loop Diagram وTermination Drawing المعتمدين.",pneumatic:"مسار التحكم الهوائي",pneumaticNote:"I/P قد يحول 4–20 mA إلى خرج هوائي نموذجي؛ قيمة الضغط ونوع الهواء والتركيب تعتمد على الموديل. لا تحرك الصمام دون إذن التشغيل.",principle:"المبدأ",use:"الاستخدام",checks:"نقاط الفحص",limit:"القيود والتنبيهات",navCal:"المعايرة والمختبر",intro:"ورقة تحقق تعليمية لخمس نقاط. أدخل قراءات As-found وحدود السماحية المعتمدة من مواصفة الجهاز/الموقع. لا يقوم المختبر بتعديل الجهاز.",
      lrv:"LRV",urv:"URV",tol:"السماحية (% من Span)",observed:"قراءة المرجع/الجهاز",expected:"القيمة المتوقعة",ma:"mA المتوقع",error:"الخطأ (% من Span)",result:"النتيجة",run:"احسب التحقق",need:"أدخل القراءات الخمس والسماحية المعتمدة أولاً.",pass:"ضمن السماحية المدخلة",fail:"خارج السماحية المدخلة",notPass:"غير محسوم — أكمل البيانات",worksheet:"سجل As-found فقط. لا تغيّر Zero/Span أو Trim بناءً على هذه النتيجة وحدها.",
      loop:"ميزانية جهد حلقة 4–20 mA",supply:"جهد التغذية (V)",current:"التيار (mA)",load:"مجموع الحمل (Ω)",minimum:"أقل جهد مطلوب عند الجهاز (V)",calc:"احسب",available:"الجهد المتاح للجهاز",drop:"هبوط الجهد على الحمل",margin:"هامش الجهد",enough:"الميزانية الحسابية كافية",notEnough:"الميزانية الحسابية غير كافية",loopNote:"حساب مبسط DC. أضف مقاومة الكابل والحواجز وAI/HART وأي أحمال أخرى، ثم قارن بحدود دليل الموديل. لا تفصل الأسلاك أثناء التشغيل.",
      diagram:"مخطط حلقة مبسط — 2-wire",diagramNote:"رسم تعليمي مفاهيمي؛ تحقق من القطبية وطريقة توصيل AI ومقاومته من مخطط المشروع ودليل الجهاز.",
      guides:"مذكرات ميدانية حسب نوع الجهاز",pt:"Pressure Transmitter",pt1:"تحقق من Tag وRange والوحدة ونسخة الدليل أولاً.",pt2:"وثّق As-found قبل أي تعديل، وحدد مرجع ضغط معايراً مناسباً.",pt3:"نفّذ نقاط الاختبار والسماحية حسب إجراء الموقع ودليل الموديل.",pt4:"قارن PV المحلي وخرج mA وقراءة AI/DCS كلٌّ على حدة.",pt5:"Sensor Trim وOutput Trim عمليتان مختلفتان؛ لا تنفذهما إلا عند ثبوت الحاجة ووفق الدليل.",
      temp:"RTD / Thermocouple",temp1:"تحقق من نوع الحساس وعدد الأسلاك ومواد التمديد وتهيئة المدخل.",temp2:"استخدم dry-block أو مصدر حرارة ومرجعاً مناسبين ومعايرين.",temp3:"انتبه إلى تعويض الوصلة الباردة للـ Thermocouple ومقاومة الأسلاك للـ RTD.",temp4:"لا تخلط بين اختبار الحساس واختبار transmitter أو قناة PLC.",temp5:"اتبع حدود الغمر والثبات والسماحية المحددة للموديل.",
      valve:"Control Valve / Positioner",valve1:"قارن أمر التحكم مع Feedback الفعلي وسجل اتجاه الفعل وFail action.",valve2:"تحقق من هواء التغذية والمنظم والأنابيب والتسريب حسب تصريح العمل.",valve3:"راجع تشخيص positioner ورسائل الخطأ قبل أي ضبط.",valve4:"ميّز بين مشكلة إشارة، هواء، positioner، actuator أو احتكاك ميكانيكي.",valve5:"اختبار Stroke قد يحرك العملية؛ لا تنفذه دون موافقة التشغيل وعزل/خطة اختبار معتمدة.",
      scenario:"محاكي تشخيص ميداني",choose:"اختر الحالة",check:"تحقق من الإجابة",reset:"إعادة",answer:"الخطوة الأنسب أولاً",s1:"قراءة PLC تساوي 25%، بينما شاشة الجهاز 50% والخرج 12 mA.",s2:"خرج الحلقة ثابت قرب 3.6 mA.",s3:"قراءة الضغط تتذبذب بسرعة بينما العملية مستقرة.",s4:"صمام التحكم لا يتحرك رغم تغير أمر الخرج.",o1:["غيّر Zero/Span مباشرة","تحقق من Scaling ومدى AI والقياس عند أطراف AI","استبدل الحساس فوراً"],o2:["اعتبرها إشارة عطل محتملة وتحقق من إعدادات alarm ودليل الموديل والطاقة/الحلقة","ارفع التيار يدوياً","عطّل الإنذار"],o3:["راجع التوصيلات والتأريض والـ impulse lines وظروف العملية قبل تغيير damping","ارفع damping إلى الحد الأقصى","نفّذ trim فوراً"],o4:["تحقق من command/feedback وهواء التغذية وتشخيص positioner مع تصريح يسمح بالحركة","ارفع ضغط الهواء عشوائياً","افصل interlock"],why1:"12 mA تمثل 50% من المجال الخطي. الاختلاف غالباً في scaling أو قناة AI أو مسار الإشارة؛ قِس وتحقق قبل تعديل الجهاز.",
      why2:"3.6 mA قد تكون حالة fault indication في بعض التهيئات، لكنها ليست قاعدة مطلقة. راجع NAMUR/configuration ودليل الموديل وافحص التغذية والحلقة بأمان.",
      why3:"التذبذب قد يأتي من التوصيلات أو التأريض أو خطوط النبض أو العملية أو الإعدادات. اجمع الأدلة واعزل السبب قبل تغيير damping.",
      why4:"فرّق بين الإشارة والهواء والـ positioner والـ actuator والاحتكاك. لا تتجاوز interlocks ولا تحرك الصمام دون إذن.",
      s5:"قراءة LT بنظام DP في خزان مغلق أصبحت مختلفة بعد تغيير بيانات العملية؛ ما أول تحقق؟",s6:"عداد FT عبر Orifice يعطي تدفقاً مرتفعاً بعد تعديل إعدادات PLC.",s7:"في Loop Check، خرج المرسل 12 mA بينما DCS يعرض 75% من المجال.",s8:"صمام التحكم لا يصل إلى الوضع المطلوب، وضغط هواء الأجهزة يهبط عند الحركة.",
      o5:["نفّذ Zero Trim فوراً","راجع كثافة السائل وWet/Dry Leg وLRV/URV وتصميم توصيل DP","غيّر خرج 4 mA إلى قيمة أقل"],
      o6:["تحقق من تطبيق Square Root مرة واحدة فقط ثم راجع Scaling ومدى DP","بدّل Orifice دون فحص","ارفع damping مباشرة"],
      o7:["تحقق من نوع AI والمدى والـ scaling وقِس الإشارة عند أطراف القناة","نفّذ Sensor Trim فوراً","استبدل المرسل مباشرة"],
      o8:["تحقق من ضغط وجودة Instrument Air والمرشح والمنظم والتسرب وفق التصريح والمواصفة","ارفع ضغط المنظم عشوائياً","عطّل limit switches"],
      why5:"تغير الكثافة أو تركيب wet/dry leg أو إعدادات LRV/URV قد يغيّر علاقة DP بالمستوى. قارن بيانات العملية والتوصيل والتهيئة بالوثائق قبل أي trim.",
      why6:"في DP flow يجب تطبيق الجذر التربيعي مرة واحدة فقط. تحقق من مكانه في المرسل أو DCS/PLC، ومن scaling ومدى DP قبل تغيير الجهاز.",
      why7:"12 mA تمثل 50% من المجال الخطي 4–20 mA. افحص إعداد قناة AI والـ scaling والتوصيلات وقياس الأطراف قبل تعديل المرسل.",
      why8:"هبوط ضغط الهواء أثناء الحركة قد يشير إلى تغذية غير كافية أو انسداد/مرشح أو منظم أو تسرب. لا ترفع الضغط عشوائياً ولا تحرك الصمام دون تصريح.",
      caution:"كل السيناريوهات تدريبية. لا تنفذ اختباراً أو تغييراً على عملية حية دون تصريح وعزل وإشراف مؤهل."
    },
    en:{
      cal:"Calibration lab",wiringTitle:"Common wiring and signal paths",fourWire:"4-wire transmitter",fourWireNote:"Power is separate from the signal output in many designs; verify the exact terminal diagram and never assume output isolation or supply type.",rtd3:"3-wire RTD concept",rtd3Note:"This is a conceptual A/B/B arrangement only. Use the manufacturer drawing; wire colours are not universal.",tc:"Thermocouple loop",tcNote:"Maintain the correct extension-wire type and polarity. Cold-junction compensation may be in the transmitter or input card.",ioChain:"Field-to-control signal path",ioChainNote:"Terminal numbers, barriers, grounding and shield termination must come from the approved loop and termination drawings.",pneumatic:"Pneumatic control path",pneumaticNote:"An I/P may convert 4–20 mA to a typical pneumatic output; pressure, air quality and installation are model-specific. Never stroke a valve without operations approval.",principle:"Principle",use:"Typical use",checks:"Inspection points",limit:"Limitations / cautions",navCal:"Calibration lab",intro:"Educational five-point verification worksheet. Enter as-found readings and the approved tolerance from the instrument/site specification. This lab never adjusts an instrument.",
      lrv:"LRV",urv:"URV",tol:"Tolerance (% of span)",observed:"Observed reading",expected:"Expected value",ma:"Expected mA",error:"Error (% of span)",result:"Result",run:"Evaluate verification",need:"Enter all five readings and the approved tolerance first.",pass:"Within entered tolerance",fail:"Outside entered tolerance",notPass:"Undetermined — complete the data",worksheet:"Record as-found only. Do not change zero/span or trim based on this result alone.",
      loop:"4–20 mA loop voltage budget",supply:"Supply voltage (V)",current:"Current (mA)",load:"Total load (Ω)",minimum:"Minimum device terminal voltage (V)",calc:"Calculate",available:"Voltage available at device",drop:"Load voltage drop",margin:"Voltage margin",enough:"Calculated budget is sufficient",notEnough:"Calculated budget is insufficient",loopNote:"Simplified DC calculation. Include cable, barriers, AI/HART and all other loads, then compare with the exact model manual. Never disconnect live wiring.",
      diagram:"Simplified 2-wire loop diagram",diagramNote:"Conceptual training diagram only. Verify polarity, AI wiring and input resistance against project drawings and the instrument manual.",
      guides:"Field notes by instrument type",pt:"Pressure Transmitter",pt1:"Confirm tag, range, units and manual revision first.",pt2:"Record as-found before adjustment and select a suitable calibrated pressure reference.",pt3:"Apply test points and tolerance from the site procedure and exact model manual.",pt4:"Compare local PV, mA output and AI/DCS reading separately.",pt5:"Sensor trim and output trim are different operations; use only when justified and per the manual.",
      temp:"RTD / Thermocouple",temp1:"Confirm sensor type, wire count, extension cable and input configuration.",temp2:"Use a suitable calibrated dry-block/temperature source and reference.",temp3:"Account for thermocouple cold-junction compensation and RTD lead resistance.",temp4:"Do not confuse sensor verification with transmitter or PLC-channel verification.",temp5:"Follow model-specific immersion, stability and tolerance limits.",
      valve:"Control Valve / Positioner",valve1:"Compare control command with actual feedback; record action and fail state.",valve2:"Check supply air, regulator, tubing and leaks under the approved permit.",valve3:"Review positioner diagnostics and fault messages before adjustment.",valve4:"Separate signal, air, positioner, actuator and mechanical-friction causes.",valve5:"A stroke test can move the process. Never run it without operations approval and an approved test/isolation plan.",
      scenario:"Field troubleshooting simulator",choose:"Choose a case",check:"Check answer",reset:"Reset",answer:"Best first check",s1:"PLC indicates 25%, while the instrument display is 50% and output is 12 mA.",s2:"Loop output is steady near 3.6 mA.",s3:"Pressure reading fluctuates rapidly while the process is stable.",s4:"Control valve does not move despite a changing output command.",o1:["Change zero/span immediately","Verify AI scaling/range and measure at AI terminals","Replace the sensor immediately"],o2:["Treat as a possible fault indication; verify alarm configuration/manual, power and loop","Force the current upward","Disable the alarm"],o3:["Check wiring, grounding, impulse lines and process conditions before changing damping","Set damping to maximum","Trim immediately"],o4:["Check command/feedback, air supply and positioner diagnostics under motion authorization","Raise air pressure blindly","Bypass the interlock"],why1:"12 mA is 50% of a linear range. The mismatch may be AI scaling, input channel or signal path; measure and verify before adjusting the instrument.",
      why2:"3.6 mA can be a fault indication in some configurations, but it is not universal. Check NAMUR/configuration, exact manual, supply and loop safely.",
      why3:"Fluctuation may originate in wiring, grounding, impulse lines, process conditions or configuration. Gather evidence before changing damping.",
      why4:"Separate signal, air, positioner, actuator and friction causes. Never bypass interlocks or move a valve without authorization.",
      s5:"DP level transmitter on a closed tank now reads differently after a process-data change. What should be checked first?",s6:"An orifice DP flowmeter indicates excessive flow after PLC configuration was changed.",s7:"During a loop check, the transmitter output is 12 mA but the DCS shows 75% of range.",s8:"A control valve cannot reach the requested position and instrument-air pressure falls during movement.",
      o5:["Perform zero trim immediately","Verify liquid density, wet/dry-leg arrangement, LRV/URV and the approved DP installation design","Change the 4 mA output to a lower value"],
      o6:["Verify square root is applied only once, then check scaling and DP range","Replace the orifice without inspection","Increase damping immediately"],
      o7:["Verify AI signal type, range and scaling, then measure at the channel terminals","Perform sensor trim immediately","Replace the transmitter immediately"],
      o8:["Check instrument-air pressure/quality, filter, regulator and leaks under the approved permit and specification","Raise regulator pressure blindly","Disable limit switches"],
      why5:"Density, wet/dry-leg arrangement or LRV/URV configuration changes the DP-to-level relationship. Compare process data and installation design before any trim.",
      why6:"DP flow requires square-root extraction only once. Verify whether it is performed in the transmitter or PLC/DCS and check the DP range before changing hardware.",
      why7:"12 mA is 50% of a linear 4–20 mA range. Check AI channel type, scaling, wiring and terminal measurement before adjusting the transmitter.",
      why8:"Air pressure falling during movement can indicate inadequate supply, restriction, filter/regulator problems or leakage. Never increase pressure blindly or stroke a valve without authorisation.",
      caution:"All cases are educational. Never test or change a live process without permit, isolation and qualified supervision."
    }
  };
  const t=k=>copy[lang()][k]||k;
  function initCalibration(){
    const form=$("calLabForm"),out=$("calLabResult");
    if(!form||form.dataset.ready)return;form.dataset.ready="1";
    const updateExpectedPreview=()=>{try{const pts=core.calibrationPoints(Number($("labLrv").value),Number($("labUrv").value));document.querySelectorAll(".expected-value").forEach((el,i)=>el.textContent=pts[i].expectedValue.toFixed(4));}catch(_){document.querySelectorAll(".expected-value").forEach(el=>el.textContent="—")}};
    ["labLrv","labUrv"].forEach(id=>$(id).addEventListener("input",updateExpectedPreview));updateExpectedPreview();
    form.addEventListener("submit",e=>{
      e.preventDefault();
      try{
        const lrv=Number($("labLrv").value),urv=Number($("labUrv").value),tol=$("labTolerance").value;
        const observed=[...document.querySelectorAll("[data-observed]")].map(x=>x.value);
        if(tol===""||observed.some(x=>x==="")){out.textContent=t("need");out.className="lab-result warn";return}
        const result=core.evaluateCalibration(lrv,urv,observed.map(Number),Number(tol));
        const headers=["percent","expected","ma","observed","error","result"];
        const labels={percent:"%",expected:t("expected"),ma:t("ma"),observed:t("observed"),error:t("error"),result:t("result")};
        out.innerHTML='<div class="lab-result '+(result.pass?"good":"bad")+'">'+(result.pass?t("pass"):t("fail"))+'</div><div class="lab-table"><div class="lab-row lab-header">'+headers.map(h=>'<b>'+labels[h]+'</b>').join("")+'</div>'+result.rows.map(r=>'<div class="lab-row"><span>'+r.percent+'%</span><span>'+r.expectedValue.toFixed(4)+'</span><span>'+r.expectedMa.toFixed(2)+'</span><span>'+r.observedValue+'</span><span>'+r.errorPercentSpan.toFixed(3)+'%</span><b class="'+(r.pass?"good-text":"bad-text")+'">'+(r.pass?"PASS":"FAIL")+'</b></div>').join("")+'</div>';
      }catch(err){out.textContent=err.message;out.className="lab-result bad"}
    });
    $("calLabForm").addEventListener("reset",()=>{out.textContent="";out.className="lab-result"});
  }
  function initLoop(){
    const form=$("loopBudgetForm");if(!form||form.dataset.ready)return;form.dataset.ready="1";
    form.addEventListener("submit",e=>{
      e.preventDefault();
      try{const r=core.loopVoltageBudget({supplyV:Number($("labSupply").value),currentMa:Number($("labCurrent").value),totalLoadOhms:Number($("labLoad").value),minDeviceV:Number($("labMinV").value)});
        $("loopBudgetResult").innerHTML='<b class="'+(r.sufficient?"good-text":"bad-text")+'">'+(r.sufficient?t("enough"):t("notEnough"))+'</b><p>'+t("drop")+': '+r.loadDropV.toFixed(3)+' V</p><p>'+t("available")+': '+r.availableDeviceV.toFixed(3)+' V</p><p>'+t("margin")+': '+r.marginV.toFixed(3)+' V</p>';
      }catch(err){$("loopBudgetResult").textContent=err.message}
    });
  }
  const cases=[
    {q:"s1",opts:"o1",correct:1,why:"why1"},
    {q:"s2",opts:"o2",correct:0,why:"why2"},
    {q:"s3",opts:"o3",correct:0,why:"why3"},
    {q:"s4",opts:"o4",correct:0,why:"why4"},
    {q:"s5",opts:"o5",correct:1,why:"why5"},
    {q:"s6",opts:"o6",correct:0,why:"why6"},
    {q:"s7",opts:"o7",correct:0,why:"why7"},
    {q:"s8",opts:"o8",correct:0,why:"why8"}
  ];
  let caseIndex=0;
  function renderCase(){
    const c=cases[caseIndex],box=$("scenarioBox");
    if(!box)return;
    box.innerHTML='<h4>'+t(c.q)+'</h4><div class="scenario-options">'+copy[lang()][c.opts].map((o,i)=>'<button type="button" class="scenario-option" data-option="'+i+'">'+o+'</button>').join("")+'</div><div id="scenarioFeedback" class="muted"></div><div class="scenario-actions"><button type="button" class="primary" id="scenarioCheck">'+t("check")+'</button><button type="button" class="ghost" id="scenarioNext">'+t("reset")+'</button></div>';
    let selected=null;
    box.querySelectorAll("[data-option]").forEach(b=>b.addEventListener("click",()=>{selected=Number(b.dataset.option);box.querySelectorAll("[data-option]").forEach(x=>x.classList.toggle("selected",x===b));}));
    $("scenarioCheck").addEventListener("click",()=>{$("scenarioFeedback").textContent=(selected===c.correct?"✓ ":"✕ ")+t(c.why);});
    $("scenarioNext").addEventListener("click",()=>{caseIndex=(caseIndex+1)%cases.length;renderCase()});
  }

  function initCatalogue(){
    const search=$("extendedSearch"),list=$("extendedDeviceList");
    if(!search||!list)return;
    const render=()=>{
      const items=core.filterCatalogue(window.InstrumentationExtendedCatalogue||[],search.value);
      list.innerHTML=items.map(x=>'<article class="extended-instrument"><small>'+x.tag+'</small><h4>'+x[lang()]+'</h4><p><b>'+t("principle")+':</b> '+(lang()==="ar"?x.principleAr:x.principleEn)+'</p><p><b>'+t("use")+':</b> '+(lang()==="ar"?x.useAr:x.useEn)+'</p><p><b>'+t("checks")+':</b> '+(lang()==="ar"?x.checkAr:x.checkEn)+'</p><p class="warning"><b>'+t("limit")+':</b> '+(lang()==="ar"?x.limitAr:x.limitEn)+'</p></article>').join("")||'<p class="muted">—</p>';
    };
    if(!search.dataset.ready){search.addEventListener("input",render);search.dataset.ready="1";}
    render();
  }
  function refresh(){initCalibration();initLoop();renderCase();initCatalogue();document.querySelectorAll("[data-lab-text]").forEach(el=>el.textContent=t(el.dataset.labText));}
  document.addEventListener("DOMContentLoaded",refresh);
  $("langToggle")?.addEventListener("click",()=>setTimeout(refresh,0));
  refresh();
})();
