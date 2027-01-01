# مراجعة تنافسية لتطبيقات Instrumentation على Google Play
**تاريخ المراجعة:** 2027-01-01  
**النطاق:** صفحات Google Play العامة ووصف المطورين، مع مقارنة مصدرية مع حالة Instrumentation Pro في فرع `main` عند المراجعة.  
**حدود المراجعة:** هذا تحليل للصفحات والميزات المعلنة ومصدر التطبيق؛ لم يتم تثبيت جميع التطبيقات على جهاز فعلي أو اختبارها عملياً. بعض الأعداد والتقييمات تتغير بمرور الوقت، وبعض تفاصيل الميزات ادعاءات وصف المطور وليست تحققاً مستقلاً.

## 1. الخلاصة التنفيذية

التطبيقات المرجعية لا تتنافس كلها على نفس المهمة. السوق مقسم تقريباً إلى أربع مجموعات:
1. **تعلم ومرجع:** دروس ومفاهيم وأجهزة وتصنيفات.
2. **حسابات هندسية:** تحويل الوحدات والمدى والإشارات ومعادلات القياس.
3. **توثيق ميداني ومعايرة:** Loop check، سجلات الأجهزة، As-found/As-left، تقارير PDF/CSV.
4. **تهيئة وتشغيل أجهزة فعلية:** HART وBluetooth وقراءة التشخيصات أو تغيير إعدادات موديلات متوافقة.

الفرصة الأفضل لـ **Instrumentation Pro** هي أن يجمع المرجع الفني الموثق والحسابات والتشخيص والتدريب والتوثيق الميداني في منظومة واحدة، دون الادعاء بأنه بديل عن برامج التهيئة المعتمدة أو أنه يتصل بأجهزة المصنع مباشرة.

## 2. التطبيقات والقدرات البارزة

| التطبيق | المجال الأقوى حسب صفحة المتجر | ما يجب أن نتعلمه منه |
|---|---|---|
| [Instrumentation Engineering — Softecks](https://play.google.com/store/apps/details?id=in.softecks.instrumentationengineering) | محتوى تعليمي واسع؛ صفحة المتجر تصف مئات الدروس عبر موضوعات قياس وتحكم وأجهزة وPLC/DCS/SCADA وصمامات وحسابات | تغطية منهجية متدرجة، وليس مجرد تعريف مختصر لكل جهاز |
| [Instrumentation & Automation — Igor V. Brovin](https://play.google.com/store/apps/details?id=com.axsoft.kip) | تحويل وحدات ومقاييس وقياسات وتحويل إشارات وحسابات مرتبطة بالقياس والأتمتة | حاسبة سريعة موجهة للمهمة، مع إدخال وحدات واضح ونتيجة قابلة للتحقق |
| [Process Control Instrumentation — Edward Brand](https://play.google.com/store/apps/details?id=com.edrbrandgmail.processcontrolinstrumentation) | مقدمة عن أجهزة التحكم والأنواع والمزايا والمصنعين والتطبيقات | ربط نوع الجهاز بالتطبيق الصناعي، مع توضيح أن الملخص ليس بديلاً عن الدليل الكامل |
| [LoopTx — InstrumenTool](https://play.google.com/store/apps/details?id=com.instrumentool.loop_free) | توثيق Loop Check وبيانات الجهاز/الحلقة، حالات Pass/Fail/Hold، تحرير السجلات وتصديرها وتقاريرها حسب وصف المطور | يجب أن يكون Workpack قابلاً للتحرير والاسترجاع، لا مجرد إضافة سجلات ثم تصديرها |
| [InstruCal Pro Calibration](https://play.google.com/store/apps/details?id=com.instrucalpro.app) | سجلات معايرة وشهادات PDF، بيانات المرجع والجهاز والعميل، أخطاء وسماحية وتوقيع وصور بحسب وصف المطور | بناء سجل معايرة قابل للتتبع، مع فصل القياسات عن الملاحظات وعن الشهادة المعتمدة |
| [My LoopCal](https://play.google.com/store/apps/details?id=com.neobile.loopcal) | معايرة متعددة النقاط، As-found وAs-left، اتجاه صاعد/هابط وهسترة وتقرير PDF/CSV حسب الوصف | دعم عدد نقاط مرن، حساب worst point، hysteresis، وإظهار النتيجة ومنهج الحساب |
| [Instrumentation Toolkit Pro](https://play.google.com/store/apps/details?id=com.jacquesmartinvaso.instrumentationtoolkitpro) | حاسبات 4–20 mA والوحدات وDP والتيرموكبل وRTD، مع وظائف ميدانية مدفوعة بحسب الوصف | جعل الأدوات الحسابية مدمجة في ملفات الأجهزة، لا أدوات معزولة لا ترتبط بالسجل |
| [Aplisens Mobile Configurator](https://play.google.com/store/apps/details?id=com.aplisens.hart.configurator) | اتصال Bluetooth/HART، اكتشاف وقراءة بيانات وتشخيصات وتكوين موديلات متوافقة؛ وصف الشركة يبين حدود الدعم والتوافق | توثيق البروتوكول والموديل والإصدار والحدود؛ لا نضيف تكويناً حياً عاماً أو غير مصرح |
| [P&ID CAD](https://play.google.com/store/apps/details?id=com.doh1studio.cadpid) | إنشاء مخططات P&ID/PFD ومكتبة رموز وتصدير رسومات | الانتقال من شرح الرمز إلى فهم الرسم والربط بين العنصر والـ Tag والحلقة |
| [Checksheets – ITR Generator](https://play.google.com/store/apps/details?id=com.checksheets.app) | نماذج تفتيش واختبارات ومجموعات ITR/Commissioning بحسب وصف الخدمة | دعم سجلات المشروع والاختبارات والتسليم وتتبّع حالة النواقص |

**مصادر إضافية للمقارنة:** [LoopTx Pro](https://play.google.com/store/apps/details?id=com.instrumentool.loop)، [Vivace Instruments](https://play.google.com/store/apps/details?id=br.com.vivaceinstruments.app).  
هذه التطبيقات تساعد على فهم أن بعض الخصائص متاحة مجاناً وبعضها مدفوع أو مرتبط بأجهزة/موديلات معينة. لا نحتاج تقليد نموذج الاشتراك أو الشراء داخل التطبيق.

## 3. المقارنة مع الحالة الحالية لـ Instrumentation Pro

المراجعة المصدرية لنسخة `main` عند commit `382bf3a747ad2ae2872f8861d370ce597978589d` سجلت:
- كتالوجاً يضم 127 سجلاً ضمن 11 فئة، مع حقول تقنية عربية أساسية واختصارات ومكونات ورسوم SVG.
- أدلة ميدانية ثنائية اللغة، قائمة أعطال، رموز P&ID، تدريب، حاسبات، مكتبة صور/مخططات، ومراجع.
- Workpack محلي يسجل الأصول والحلقات والتحقق من المعايرة وPunch List ويصدّر JSON/CSV ويطبع.
- بحثاً علوياً غير موحد فعلياً: مستمعان يتنافسان على نفس حقل البحث، بينما البحث لا يفهرس كل الأدلة والحاسبات والمراجع والسجلات.
- سجل المعايرة الحالي يحوي خمس نقاط As-found وملاحظة As-left نصية، وليس مجموعة قراءات As-left كاملة مع traceability لمعدات الاختبار.
- Workpack يفتقد حالياً تحرير السجلات واستيراد/استعادة JSON ومرفقات الملفات ومشاريع متعددة وسجل تدقيق كامل.
- لا توجد قاعدة موثوقة مكتملة لأرقام Part Number وOrder Code؛ لذلك يجب عدم اختلاق الأكواد أو استنتاجها من اسم العائلة.

## 4. الفجوات التي ينبغي إغلاقها

### أ. الملف الفني لكل جهاز/موديل
كل ملف جهاز ينبغي أن يميز بين:
- المبدأ الفيزيائي وحدود التقنية.
- صورة حقيقية موثقة مقابل رسم تعليمي أو صورة عائلة منتج.
- المكونات المسماة ووظائفها وأشكالها الشائعة.
- خيارات الحساس والمجس والمواد والعملية والوصلات والملحقات.
- توصيلات كل موديل، التغذية، البروتوكول، الخرج، إعدادات المدى والتشخيص.
- دليل المصنع ورقم الوثيقة والإصدار وتاريخ الوثيقة ونطاق الموديل.
- الأخطاء المتكررة واختبارات التحقق الآمنة.
- بيان جودة الملف: مكتمل، جزئي، عائلة فقط، أو يحتاج تحققاً من لوحة البيانات.

لا يجوز أن تظهر صورة عامة على أنها صورة مؤكدة لموديل بعينه، ولا أن توضع قيم تغذية أو أطراف أو أكواد طلب عامة لكل أجهزة العائلة.

### ب. المعايرة والاختبارات
المرحلة التالية من Workpack يجب أن تشمل:
- تحرير وحذف باستيثاق، واستيراد نسخة JSON بعد فحص schema وتقديم معاينة قبل الاستبدال.
- سجلات مشروع مفصولة، وربط السجل بـ Tag وLoop ID.
- As-found وAs-left لكل نقطة، مع نقاط قابلة للتخصيص (2 إلى 21 أو أكثر عند الحاجة).
- اتجاه صاعد/هابط، hysteresis، خطأ كنسبة من span أو reading، worst point، وقرار السماحية الموثقة.
- هوية جهاز الاختبار، الموديل والرقم التسلسلي وشهادة المعايرة وتاريخ الانتهاء والمرجع المترولوجي.
- تقرير PDF/CSV قابل للمراجعة مع سجل منفذ/مراجع وتوقيع وتاريخ؛ مع توضيح أنه سجل توثيق وليس شهادة اعتماد قانونية تلقائياً.

### ج. Loop Check وCommissioning
توسيع السجل ليشمل مسار Field → Cable → JB → Marshalling → Barrier/Isolator → I/O → PLC/DCS → HMI/Alarm، وتوثيق القياسات والنتيجة وإعادة الاختبار وPunch/close-out. يجب أن تبقى SIS/ESD/Fire & Gas ضمن إجراءات اختبار معتمدة وحدود تصريح واضحة.

### د. البحث والتنقل
يجب أن يبحث الحقل الرئيسي الواحد في الأجهزة والموديلات والمكونات والأعطال والأدلة وP&ID والحاسبات والتدريب والمراجع وسجلات المشروع المحلية. النتائج مقسمة حسب النوع، وتفتح داخل مساحة تفاصيل واحدة. كما يلزم دعم المصطلحات العربية والإنجليزية والاختصارات والأسماء البديلة وتطبيع التشكيل العربي.

### هـ. الصور والرسومات
كل عنصر مرئي يجب أن يحمل نوعه ومصدره ونطاق مطابقته: Exact model أو product family أو application example أو training schematic. المطلوب رسومات تفصيلية خاصة بالجهاز عندما تتوفر مصادر كافية، مع عدم الإيحاء أن SVG تعليمي هو مخطط توصيل مصنع حقيقي.

## 5. ترتيب التنفيذ المقترح

1. **توحيد البحث** عبر كل مجالات المحتوى وإيقاف ازدواجية البحث الحالي.
2. **تحسين بيانات الأجهزة**: نقل تفاصيل PR #17 إلى أساس main الحالي بعد مراجعة وتحديث التوافق والاختبارات.
3. **مؤشر اكتمال وموثوقية** ظاهر في كل ملف جهاز مع مصدر كل معلومة ونطاقها.
4. **تطوير Workpack**: تحرير واستيراد واستعادة، عدة مشاريع، مرفقات، As-left متعدد النقاط، traceability لأجهزة الاختبار، إعادة الاختبار والتوقيع.
5. **مكتبة رسومات وصور** ذات تصنيف مصدر ودقة مطابقة واضح.
6. **اختبارات آلية ومرئية**: وحدة، تكامل، E2E على شاشة هاتف ومحاكاة offline، ثم اختبار فعلي على هاتف عند توفره.

## 6. ضوابط السلامة والمنتج

- لا يوجد اتصال حي أو كتابة إعدادات إلى PLC/DCS/HART/SIS ضمن هذه المرحلة.
- أي تهيئة جهاز فعلية يجب أن تكون محصورة في موديلات وبروتوكولات موثقة، مع صلاحيات وتصريح ومراجعة مخاطر وإمكانية استرجاع.
- المعادلات الحسابية تعرض الفرضيات والوحدات وحدود صلاحية الحساب.
- لا تنسخ نصوص المعايير المحمية؛ اربط بالمصدر الرسمي وبيّن رقم الإصدار.
- لا تستخدم الاشتراكات أو الفوترة التلقائية لبناء وظائف مجانية يمكن تنفيذها بأدوات مفتوحة أو وظائف محلية.

## 7. المصادر

- [Softecks — Instrumentation Engineering](https://play.google.com/store/apps/details?id=in.softecks.instrumentationengineering)
- [Igor V. Brovin — Instrumentation & Automation](https://play.google.com/store/apps/details?id=com.axsoft.kip)
- [Edward Brand — Process Control Instrumentation](https://play.google.com/store/apps/details?id=com.edrbrandgmail.processcontrolinstrumentation)
- [InstrumenTool — LoopTx](https://play.google.com/store/apps/details?id=com.instrumentool.loop_free)
- [Tataz tech — InstruCal Pro](https://play.google.com/store/apps/details?id=com.instrucalpro.app)
- [Kitebloom Studio — My LoopCal](https://play.google.com/store/apps/details?id=com.neobile.loopcal)
- [Jacques Martin Vaso — Instrumentation Toolkit Pro](https://play.google.com/store/apps/details?id=com.jacquesmartinvaso.instrumentationtoolkitpro)
- [Aplisens — Mobile Configurator](https://play.google.com/store/apps/details?id=com.aplisens.hart.configurator)
- [Doh1 Studio — P&ID CAD](https://play.google.com/store/apps/details?id=com.doh1studio.cadpid)
- [Checksheets — ITR Generator](https://play.google.com/store/apps/details?id=com.checksheets.app)
- [Vivace Instruments](https://play.google.com/store/apps/details?id=br.com.vivaceinstruments.app)
- [LoopTx Pro](https://play.google.com/store/apps/details?id=com.instrumentool.loop)
