"use strict";
(function(){
  const core=window.InstrumentationFieldCore;
  if(!core)return;
  const $=id=>document.getElementById(id);
  const copy={
    temperatureTitle:{ar:"تحويل درجات الحرارة",en:"Temperature conversion"},
    temperatureValue:{ar:"درجة الحرارة",en:"Temperature"},
    fromUnit:{ar:"من",en:"From"},
    toUnit:{ar:"إلى",en:"To"},
    convertedTemperature:{ar:"النتيجة المحولة",en:"Converted temperature"},
    rtdTitle:{ar:"حاسبة RTD Pt100 / Pt1000",en:"Pt100 / Pt1000 RTD calculator"},
    rtdIntro:{ar:"حساب Callendar–Van Dusen وفق بيانات WIKA التقنية؛ حدود التشغيل حسب نوع الحساس وفئته ودليل المصنع.",en:"Callendar–Van Dusen calculation based on WIKA technical information; operating limits depend on sensor construction, class and manufacturer documentation."},
    r0:{ar:"المقاومة الاسمية R₀ عند 0°C",en:"Nominal resistance R₀ at 0°C"},
    temperatureC:{ar:"درجة الحرارة (°C)",en:"Temperature (°C)"},
    resistanceOhms:{ar:"المقاومة المقاسة (Ω)",en:"Measured resistance (Ω)"},
    calculatedResistance:{ar:"المقاومة النظرية عند درجة الحرارة",en:"Calculated resistance at temperature"},
    signalTitle:{ar:"حاسبة الإشارة والمجال (4–20 mA / 0–10 V)",en:"Signal and range calculator (4–20 mA / 0–10 V)"},
    signalSpan:{ar:"Span",en:"Span"},
    lrv:{ar:"LRV — الحد الأدنى للمجال",en:"LRV — lower range value"},
    urv:{ar:"URV — الحد الأعلى للمجال",en:"URV — upper range value"},
    signalLow:{ar:"الحد الأدنى للإشارة",en:"Signal lower limit"},
    signalHigh:{ar:"الحد الأعلى للإشارة",en:"Signal upper limit"},
    measuredSignal:{ar:"الإشارة المقاسة",en:"Measured signal"},
    processValue:{ar:"القيمة الهندسية PV",en:"Engineering value PV"},
    errorTitle:{ar:"حساب الخطأ بالنسبة إلى المجال والقراءة",en:"Measurement error as % span and % reading"},
    referenceValue:{ar:"القيمة المرجعية",en:"Reference value"},
    indicatedValue:{ar:"قراءة الجهاز",en:"Instrument indication"},
    signedError:{ar:"الخطأ (Indicated − Reference)",en:"Error (Indicated − Reference)"},
    valveTitle:{ar:"حاسبة Control Valve — Kv / Cv للسوائل",en:"Control valve liquid coefficient — Kv / Cv"},
    flowRate:{ar:"معدل التدفق (m³/h)",en:"Flow rate (m³/h)"},
    deltaP:{ar:"فرق الضغط عبر الصمام (bar)",en:"Valve differential pressure (bar)"},
    specificGravity:{ar:"الكثافة النوعية SG",en:"Specific gravity SG"},
    requiredCoefficient:{ar:"معامل التدفق المحسوب",en:"Calculated flow coefficient"},
    valveNote:{ar:"تقدير مبسط لسائل أحادي الطور فقط؛ ليس تحجيماً كاملاً وفق ISA/IEC. لا يستخدم للغاز أو البخار أو الوميض أو التجويف أو الاختيار النهائي للصمام.",en:"Simplified estimate for single-phase liquid only; not a full ISA/IEC sizing calculation. Not for gas, steam, flashing, cavitation or final valve selection."},
    invalid:{ar:"تحقق من القيم والوحدات والمدى المدخل.",en:"Check the entered values, units and range."},
    zeroRef:{ar:"لا يمكن حساب الخطأ كنسبة من قراءة مرجعية تساوي صفراً؛ تم عرض %FS فقط.",en:"Percentage of reading is undefined for a zero reference; %FS is shown instead."},
    noReading:{ar:"—",en:"—"},
    formulaNote:{ar:"الحساب لا يثبت معايرة الجهاز أو سلامة الحلقة. قارن بدليل الجهاز ومخطط المشروع.",en:"The calculation does not prove calibration or loop integrity. Verify against the device manual and project drawings."}
  };
  const lang=()=>document.documentElement.lang==="en"?"en":"ar";
  const t=k=>copy[k]?.[lang()]??k;
  const value=id=>{const s=$(id)?.value;if(s===undefined||String(s).trim()==="")return null;const n=Number(s);return Number.isFinite(n)?n:null};
  const show=(id,v)=>{const el=$(id);if(el)el.textContent=v};
  const fmt=(n,d=3)=>Number(n).toFixed(d);
  function updateTemperature(){
    try{
      const n=value("advTempValue");
      if(n===null)throw new TypeError();
      const unit=$("advTempTo").value;
      const result=core.temperatureConvert(n,$("advTempFrom").value,unit);
      show("advTempResult",fmt(result,2)+" "+(unit==="K"?"K":"°"+unit));
      show("advTempError","");
    }catch{show("advTempResult","—");show("advTempError",t("invalid"))}
  }
  function updateRtd(){
    const r0=value("advR0");
    try{
      const temp=value("advRtdTemp");
      if(temp===null||r0===null)throw new TypeError();
      show("advRtdResistance",fmt(core.ptResistance(temp,r0),4)+" Ω");
      $("advRtdError").textContent="";
    }catch{show("advRtdResistance","—");$("advRtdError").textContent=t("invalid")}
    try{
      const resistance=value("advRtdOhms");
      if(resistance===null||r0===null)throw new TypeError();
      show("advRtdTempResult",fmt(core.ptTemperature(resistance,r0),3)+" °C");
    }catch{show("advRtdTempResult","—");if(!$("advRtdError").textContent)$("advRtdError").textContent=t("invalid")}
  }
  function updateSignal(){
    try{
      const lrv=value("advSignalLrv"),urv=value("advSignalUrv"),low=value("advSignalLow"),high=value("advSignalHigh"),signal=value("advSignalValue");
      if([lrv,urv,low,high,signal].some(x=>x===null))throw new TypeError();
      const result=core.analogSignalToValue(signal,lrv,urv,low,high);
      const range=core.instrumentRange(lrv,urv);
      show("advSignalResult",fmt(result.pv,3));
      show("advSignalPercent",fmt(result.percent,2)+"%");
      show("advSignalSpan",t("signalSpan")+" = "+fmt(range.span,3));
      show("advSignalError","");
    }catch{show("advSignalResult","—");show("advSignalPercent","—");show("advSignalSpan","—");show("advSignalError",t("invalid"))}
  }
  function updateError(){
    try{
      const reference=value("advReference"),indicated=value("advIndicated"),lrv=value("advErrorLrv"),urv=value("advErrorUrv");
      if([reference,indicated,lrv,urv].some(x=>x===null))throw new TypeError();
      const range=core.instrumentRange(lrv,urv);
      const r=core.measurementError(reference,indicated,range.span);
      show("advErrorValue",(r.error>=0?"+":"")+fmt(r.error,3));
      show("advErrorPercentSpan",(r.errorPercentSpan>=0?"+":"")+fmt(r.errorPercentSpan,2)+"% FS");
      show("advErrorPercentReading",r.errorPercentReading===null?t("noReading"):(r.errorPercentReading>=0?"+":"")+fmt(r.errorPercentReading,2)+"% reading");
      show("advErrorNote",r.errorPercentReading===null?t("zeroRef"):t("formulaNote"));
    }catch{show("advErrorValue","—");show("advErrorPercentSpan","—");show("advErrorPercentReading","—");show("advErrorNote",t("invalid"))}
  }
  function updateValve(){
    try{
      const q=value("advValveFlow"),dp=value("advValveDp"),sg=value("advValveSg");
      if([q,dp,sg].some(x=>x===null))throw new TypeError();
      const r=core.valveLiquidCoefficient(q,dp,sg);
      show("advValveKv","Kv = "+fmt(r.kv,3));
      show("advValveCv","Cv (US) = "+fmt(r.cvUS,3));
      show("advValveError","");
    }catch{show("advValveKv","Kv = —");show("advValveCv","Cv (US) = —");show("advValveError",t("invalid"))}
  }
  function updateLanguage(){
    document.querySelectorAll("[data-adv-i18n]").forEach(el=>{const k=el.getAttribute("data-adv-i18n");if(copy[k])el.textContent=t(k)});
    updateAll();
  }
  function updateAll(){updateTemperature();updateRtd();updateSignal();updateError();updateValve()}
  const bindings={
    advTempValue:updateTemperature,advTempFrom:updateTemperature,advTempTo:updateTemperature,
    advR0:updateRtd,advRtdTemp:updateRtd,advRtdOhms:updateRtd,
    advSignalLrv:updateSignal,advSignalUrv:updateSignal,advSignalLow:updateSignal,advSignalHigh:updateSignal,advSignalValue:updateSignal,
    advReference:updateError,advIndicated:updateError,advErrorLrv:updateError,advErrorUrv:updateError,
    advValveFlow:updateValve,advValveDp:updateValve,advValveSg:updateValve
  };
  Object.entries(bindings).forEach(([id,fn])=>{const el=$(id);if(el){el.addEventListener("input",fn);el.addEventListener("change",fn)}});
  if(typeof MutationObserver!=="undefined"){
    new MutationObserver(updateLanguage).observe(document.documentElement,{attributes:true,attributeFilter:["lang"]});
  }
  updateLanguage();
})();
