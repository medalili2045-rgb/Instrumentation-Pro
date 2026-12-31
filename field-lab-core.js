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
  function filterCatalogue(items,query){
    if(!Array.isArray(items)) return [];
    const q=String(query||"").trim().toLocaleLowerCase();
    if(!q) return items.slice();
    return items.filter(item=>[item.tag,item.en,item.ar,item.principleEn,item.principleAr].some(value=>String(value||"").toLocaleLowerCase().includes(q)));
  }
  function loopVoltageBudget({supplyV,currentMa,totalLoadOhms,minDeviceV}={}){
    if(![supplyV,currentMa,totalLoadOhms,minDeviceV].every(finite)||Number(supplyV)<0||Number(currentMa)<0||Number(totalLoadOhms)<0||Number(minDeviceV)<0)
      throw new RangeError("Loop values must be finite and non-negative");
    const loadDropV=Number(currentMa)/1000*Number(totalLoadOhms);
    const availableDeviceV=Number(supplyV)-loadDropV;
    return {loadDropV,availableDeviceV,marginV:availableDeviceV-Number(minDeviceV),sufficient:availableDeviceV>=Number(minDeviceV)};
  }

  function temperatureConvert(value,fromUnit,toUnit){
    if(!finite(value)) throw new TypeError("Temperature must be finite");
    const unit=unit=>String(unit||"").toUpperCase();
    const from=unit(fromUnit),to=unit(toUnit);
    if(!["C","F","K"].includes(from)||!["C","F","K"].includes(to))
      throw new TypeError("Temperature units must be C, F or K");
    let c=Number(value);
    if(from==="F") c=(Number(value)-32)*5/9;
    if(from==="K") c=Number(value)-273.15;
    if(c < -273.15) throw new RangeError("Temperature is below absolute zero");
    if(to==="C") return c;
    if(to==="F") return c*9/5+32;
    return c+273.15;
  }
  // IEC 60751 Callendar–Van Dusen form as published in WIKA technical information.
  // The equation is used here over -200 to +600 °C; sensor construction and accuracy limits remain model-specific.
  function ptResistance(tempC,r0=100){
    if(!finite(tempC)||!finite(r0)||Number(r0)<=0)
      throw new RangeError("Temperature and a positive R0 are required");
    const t=Number(tempC),R0=Number(r0);
    if(t < -200 || t > 600) throw new RangeError("CVD calculator range is -200 to 600 °C");
    const A=3.9083e-3,B=-5.775e-7,C=-4.183e-12;
    const factor=t<0
      ? 1+A*t+B*t*t+C*(t-100)*t*t*t
      : 1+A*t+B*t*t;
    return R0*factor;
  }
  function ptTemperature(resistanceOhms,r0=100,minTemp=-200,maxTemp=600){
    if(!finite(resistanceOhms)||!finite(r0)||Number(resistanceOhms)<=0||Number(r0)<=0)
      throw new RangeError("Resistance and R0 must be positive finite values");
    if(!finite(minTemp)||!finite(maxTemp)||Number(minTemp)>=Number(maxTemp))
      throw new RangeError("A valid temperature search range is required");
    const target=Number(resistanceOhms),R0=Number(r0),loLimit=Number(minTemp),hiLimit=Number(maxTemp);
    const lowR=ptResistance(loLimit,R0),highR=ptResistance(hiLimit,R0);
    if(target<lowR||target>highR) throw new RangeError("Resistance is outside the selected CVD temperature range");
    let lo=loLimit,hi=hiLimit;
    for(let i=0;i<100;i++){
      const mid=(lo+hi)/2,rm=ptResistance(mid,R0);
      if(rm<target) lo=mid; else hi=mid;
    }
    return (lo+hi)/2;
  }
  function instrumentRange(lrv,urv){
    validSpan(lrv,urv);
    const lower=Number(lrv),upper=Number(urv);
    return {lrv:lower,urv:upper,span:upper-lower,absoluteSpan:Math.abs(upper-lower)};
  }
  function analogSignalToValue(signalValue,lrv,urv,signalLow,signalHigh){
    validSpan(lrv,urv);
    if(![signalValue,signalLow,signalHigh].every(finite)||Number(signalLow)===Number(signalHigh))
      throw new RangeError("Signal and distinct finite signal limits are required");
    const percent=(Number(signalValue)-Number(signalLow))/(Number(signalHigh)-Number(signalLow))*100;
    return {pv:Number(lrv)+(percent/100)*(Number(urv)-Number(lrv)),percent};
  }
  function measurementError(referenceValue,indicatedValue,span){
    if(![referenceValue,indicatedValue,span].every(finite)||Number(span)===0)
      throw new RangeError("Reference, indication and a non-zero span are required");
    const error=Number(indicatedValue)-Number(referenceValue);
    const errorPercentSpan=error/Math.abs(Number(span))*100;
    const errorPercentReading=Number(referenceValue)===0?null:error/Math.abs(Number(referenceValue))*100;
    return {error,absoluteError:Math.abs(error),errorPercentSpan,errorPercentReading};
  }
  // Simplified single-phase, non-flashing, non-cavitating liquid relation. Not a full IEC/ISA sizing calculation.
  function valveLiquidCoefficient(flowM3h,deltaPBar,specificGravity){
    if(![flowM3h,deltaPBar,specificGravity].every(finite)||Number(flowM3h)<0||Number(deltaPBar)<=0||Number(specificGravity)<=0)
      throw new RangeError("Flow must be non-negative; pressure drop and specific gravity must be positive");
    const kv=Number(flowM3h)*Math.sqrt(Number(specificGravity)/Number(deltaPBar));
    return {kv,cvUS:kv*1.156099};
  }

  return {fromMilliamp,calibrationPoints,evaluateCalibration,dpLevelMeters,flowPercentFromDp,loopVoltageBudget,filterCatalogue,temperatureConvert,ptResistance,ptTemperature,instrumentRange,analogSignalToValue,measurementError,valveLiquidCoefficient};
});
