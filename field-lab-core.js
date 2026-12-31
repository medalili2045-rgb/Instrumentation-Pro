"use strict";
(function(root,factory){
  const api=factory();
  if(typeof module!=="undefined"&&module.exports) module.exports=api;
  if(root) root.InstrumentationFieldCore=api;
})(typeof globalThis!=="undefined"?globalThis:this,function(){
  const finite=(n)=>n!==null&&n!==""&&n!==undefined&&Number.isFinite(Number(n));
  function validSpan(lrv,urv){
    if(!finite(lrv)||!finite(urv)||Number(urv)===Number(lrv)) throw new RangeError("A finite, non-zero span is required");
  }
  function fromMilliamp(currentMa,lrv,urv){
    validSpan(lrv,urv);
    if(!finite(currentMa)) throw new TypeError("Current must be finite");
    const percent=(Number(currentMa)-4)/16*100;
    return {pv:Number(lrv)+(percent/100)*(Number(urv)-Number(lrv)),percent};
  }
  function calibrationPoints(lrv,urv){
    validSpan(lrv,urv);
    return [0,25,50,75,100].map(percent=>({
      percent,
      expectedMa:4+percent/100*16,
      expectedValue:Number(lrv)+(Number(urv)-Number(lrv))*percent/100
    }));
  }
  function evaluateCalibration(lrv,urv,observedValues,tolerancePercent){
    const points=calibrationPoints(lrv,urv);
    if(!Array.isArray(observedValues)||observedValues.length!==5||!observedValues.every(finite))
      throw new TypeError("Exactly five finite observed values are required");
    if(!finite(tolerancePercent)||Number(tolerancePercent)<0)
      throw new RangeError("Tolerance must be a non-negative percent of span");
    const span=Math.abs(Number(urv)-Number(lrv));
    const rows=points.map((point,index)=>{
      const observedValue=Number(observedValues[index]);
      const error=observedValue-point.expectedValue;
      const errorPercentSpan=Number((error/span*100).toFixed(6));
      return {...point,observedValue,error,errorPercentSpan,pass:Math.abs(errorPercentSpan)<=Number(tolerancePercent)};
    });
    return {pass:rows.every(row=>row.pass),tolerancePercent:Number(tolerancePercent),rows};
  }
  function dpLevelMeters(dpKpa,density){
    if(!finite(dpKpa)||!finite(density)||Number(density)<=0) throw new RangeError("DP must be finite and density must be greater than zero");
    return Number(dpKpa)*1000/(Number(density)*9.80665);
  }
  function flowPercentFromDp(dpPercent){
    if(!finite(dpPercent)||Number(dpPercent)<0||Number(dpPercent)>100) throw new RangeError("DP percent must be between 0 and 100");
    return Math.sqrt(Number(dpPercent)/100)*100;
  }
  function filterCatalogue(items,query){\n    if(!Array.isArray(items)) return [];\n    const q=String(query||"").trim().toLocaleLowerCase();\n    if(!q) return items.slice();\n    return items.filter(item=>[item.tag,item.en,item.ar,item.principleEn,item.principleAr].some(value=>String(value||"").toLocaleLowerCase().includes(q)));\n  }\n  function loopVoltageBudget({supplyV,currentMa,totalLoadOhms,minDeviceV}={}){
    if(![supplyV,currentMa,totalLoadOhms,minDeviceV].every(finite)||Number(supplyV)<0||Number(currentMa)<0||Number(totalLoadOhms)<0||Number(minDeviceV)<0)
      throw new RangeError("Loop values must be finite and non-negative");
    const loadDropV=Number(currentMa)/1000*Number(totalLoadOhms);
    const availableDeviceV=Number(supplyV)-loadDropV;
    return {loadDropV,availableDeviceV,marginV:availableDeviceV-Number(minDeviceV),sufficient:availableDeviceV>=Number(minDeviceV)};
  }
  return {fromMilliamp,calibrationPoints,evaluateCalibration,dpLevelMeters,flowPercentFromDp,loopVoltageBudget,filterCatalogue};
});
