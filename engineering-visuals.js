"use strict";
(function() {
  const byId = id => document.getElementById(id);
  const models = [
    {
      id:"pressure-cutaway", title:{ar:"مرسل ضغط — مقطع داخلي توضيحي",en:"Pressure transmitter — conceptual cutaway"},
      concept:{ar:"مسار الضغط: Process connection → diaphragm → fill fluid / sensing cell → electronics → 4–20 mA / HART.",en:"Pressure path: process connection → isolation diaphragm → fill fluid / sensing cell → electronics → 4–20 mA / HART."},
      svg:'<svg viewBox="0 0 640 320" role="img" aria-label="Pressure transmitter cutaway"><defs><linearGradient id="pMetal" x2="1" y2="1"><stop stop-color="#d4e2e9"/><stop offset=".45" stop-color="#657e8d"/><stop offset="1" stop-color="#253c4b"/></linearGradient><linearGradient id="pBlue" x2="0" y2="1"><stop stop-color="#45d6df"/><stop offset="1" stop-color="#15738e"/></linearGradient></defs><ellipse cx="320" cy="282" rx="226" ry="19" fill="#000" opacity=".3"/><path d="M220 75Q220 48 250 48H390Q420 48 420 75V173H220Z" fill="url(#pMetal)" stroke="#c5d5de" stroke-width="3"/><path d="M240 75H400V165H240Z" fill="#162b3b" stroke="#7793a2" stroke-width="2"/><rect x="270" y="88" width="100" height="53" rx="9" fill="url(#pBlue)" stroke="#a8f6f5" stroke-width="2"/><path d="M287 145L305 160H335L353 145" fill="#d4a65a" stroke="#f4d68c" stroke-width="3"/><path d="M290 160V188H350V160" fill="#9db6c2" stroke="#e4f2f6" stroke-width="3"/><path d="M305 188V225H335V188" fill="#bdcbd0" stroke="#f2f7f8" stroke-width="2"/><path d="M278 225H362L350 250H290Z" fill="url(#pMetal)" stroke="#d6e3e8" stroke-width="3"/><path d="M295 250V273H345V250" fill="#c58d48" stroke="#f2d18e" stroke-width="3"/><path d="M250 100H188L160 80M370 113H470L500 91M350 202H470L500 218" stroke="#59d4df" stroke-width="2.5" fill="none"/><g fill="#e5f1f6" font-size="14"><text x="28" y="73">Electronics / HART</text><text x="475" y="82">Sensor cell</text><text x="475" y="210">Pressure diaphragm</text><text x="270" y="300">Process connection</text></g><g fill="#f2c36b"><circle cx="160" cy="80" r="5"/><circle cx="500" cy="91" r="5"/><circle cx="500" cy="218" r="5"/></g></svg>'
    },
    {
      id:"control-valve-cutaway", title:{ar:"صمام تحكم هوائي — مقطع المشغّل والـ Trim",en:"Pneumatic control valve — actuator and trim cutaway"},
      concept:{ar:"الإشارة إلى I/P أو Positioner، ضغط الهواء على Diaphragm، حركة Stem، ثم Plug/Seat تغيّر مساحة الجريان. اتجاه الفشل يعتمد على التصميم.",en:"Signal to I/P or positioner, air pressure on diaphragm, stem travel, and plug/seat throttling area. Fail action depends on the design."},
      svg:'<svg viewBox="0 0 640 320" role="img" aria-label="Control valve cutaway"><defs><linearGradient id="vBody" x2="1" y2="1"><stop stop-color="#d3e1e6"/><stop offset=".55" stop-color="#667e8a"/><stop offset="1" stop-color="#263e4c"/></linearGradient><linearGradient id="vAir" x2="0" y2="1"><stop stop-color="#51dce1"/><stop offset="1" stop-color="#13748f"/></linearGradient></defs><ellipse cx="320" cy="285" rx="220" ry="17" fill="#000" opacity=".3"/><path d="M195 72Q195 35 235 35H405Q445 35 445 72V113H195Z" fill="url(#vAir)" stroke="#b5f8f4" stroke-width="3"/><path d="M210 112H430" stroke="#e8f6f6" stroke-width="5"/><path d="M312 112V215" stroke="#e8eef0" stroke-width="9"/><path d="M265 120H375L360 145H280Z" fill="#d3dfe3" stroke="#fff" stroke-width="2"/><path d="M300 215L280 246H360L340 215Z" fill="#e4b65d" stroke="#ffdb91" stroke-width="3"/><path d="M205 215Q160 215 160 248L210 280H430L480 248Q480 215 435 215L410 175H230Z" fill="url(#vBody)" stroke="#d4e3e7" stroke-width="3"/><path d="M235 250H405L385 270H255Z" fill="#173448" stroke="#83dce2" stroke-width="2"/><path d="M270 246Q320 222 370 246" fill="none" stroke="#f2c36b" stroke-width="5"/><path d="M445 70H520L540 52M370 140H520L540 152M280 244H115L85 260" stroke="#54d6df" stroke-width="2.5" fill="none"/><g fill="#e5f1f6" font-size="14"><text x="20" y="48">Air / Positioner</text><text x="526" y="45">Diaphragm</text><text x="533" y="148">Stem</text><text x="18" y="282">Plug + seat / flow trim</text><text x="280" y="308">Valve body</text></g><g fill="#f2c36b"><circle cx="540" cy="52" r="5"/><circle cx="540" cy="152" r="5"/><circle cx="85" cy="260" r="5"/></g></svg>'
    },
    {
      id:"mag-flowmeter", title:{ar:"Magnetic Flowmeter — مقطع الأنبوب",en:"Magnetic flowmeter — pipe cross-section"},
      concept:{ar:"ملفّان يصنعان مجالاً مغناطيسياً B، والسائل الموصل يتحرك بسرعة v، فتقيس الأقطاب الجهد المستحث المتناسب مع سرعة الجريان وفق شروط المبدأ.",en:"Coils create magnetic flux B; conductive fluid moves at velocity v; electrodes sense induced voltage related to flow velocity, subject to the meter's operating limits."},
      svg:'<svg viewBox="0 0 640 320" role="img" aria-label="Magnetic flowmeter cutaway"><defs><linearGradient id="mPipe" x2="0" y2="1"><stop stop-color="#d5e2e7"/><stop offset=".5" stop-color="#627b89"/><stop offset="1" stop-color="#1e3b4d"/></linearGradient><linearGradient id="mFluid" x2="0" y2="1"><stop stop-color="#39d6e0"/><stop offset="1" stop-color="#11658c"/></linearGradient></defs><ellipse cx="320" cy="278" rx="235" ry="22" fill="#000" opacity=".28"/><path d="M95 126H545V210H95Z" fill="url(#mPipe)" stroke="#d9e7eb" stroke-width="3"/><path d="M100 144H540V192H100Z" fill="url(#mFluid)" stroke="#8df3ed" stroke-width="2"/><path d="M245 70V130Q245 145 260 145H285V110Q285 90 265 90H245ZM395 70V130Q395 145 380 145H355V110Q355 90 375 90H395Z" fill="#d59e50" stroke="#f9d48d" stroke-width="3"/><path d="M315 42V110M325 42V110" stroke="#eaf1f2" stroke-width="5"/><rect x="303" y="28" width="34" height="35" rx="7" fill="#52d8df" stroke="#d8ffff" stroke-width="2"/><path d="M200 140L200 106M440 140V106" stroke="#f3c36a" stroke-width="7"/><path d="M200 102L250 70M440 102L390 70" stroke="#f3c36a" stroke-width="2"/><path d="M180 169H465" stroke="#b7fff8" stroke-width="3" stroke-dasharray="10 9"/><path d="M460 161L478 169L460 177" fill="none" stroke="#b7fff8" stroke-width="3"/><g fill="#e5f1f6" font-size="14"><text x="278" y="18">Converter / signal</text><text x="25" y="85">Coil</text><text x="510" y="84">Coil</text><text x="20" y="238">Liner + conductive fluid</text><text x="415" y="238">Electrodes</text><text x="278" y="304">Flow direction</text></g><path d="M90 82H175L200 100M540 82H465L440 100" stroke="#5dd7de" stroke-width="2.5" fill="none"/></svg>'
    },
    {
      id:"radar-level-tank", title:{ar:"Radar Level — مسار النبضة والصدى",en:"Radar level — pulse and echo path"},
      concept:{ar:"هوائي يرسل موجة كهرومغناطيسية إلى سطح المنتج ويستقبل الصدى؛ يحسب الجهاز المسافة ثم المستوى باستخدام مرجع الخزان والـ Empty/Full configuration.",en:"An antenna emits an electromagnetic wave toward the product surface and receives the echo; the instrument derives distance and level using tank reference and configuration."},
      svg:'<svg viewBox="0 0 640 320" role="img" aria-label="Radar level tank"><defs><linearGradient id="rTank" x2="1" y2="0"><stop stop-color="#1d4358"/><stop offset=".5" stop-color="#527184"/><stop offset="1" stop-color="#1d4358"/></linearGradient><linearGradient id="rLiquid" x2="0" y2="1"><stop stop-color="#41d1df"/><stop offset="1" stop-color="#145d83"/></linearGradient></defs><ellipse cx="325" cy="290" rx="180" ry="14" fill="#000" opacity=".3"/><path d="M165 85Q165 45 205 45H435Q475 45 475 85V270H165Z" fill="url(#rTank)" stroke="#d3e4e8" stroke-width="3"/><path d="M169 190H471V268H169Z" fill="url(#rLiquid)" opacity=".93"/><path d="M295 38H345V71H295Z" fill="#d6e1e6" stroke="#fff" stroke-width="2"/><path d="M305 71L320 91L335 71Z" fill="#f1c36c"/><path d="M320 94L220 188L420 188Z" fill="#44e1e4" opacity=".09" stroke="#70f3f0" stroke-width="2" stroke-dasharray="7 6"/><path d="M320 96L320 177" stroke="#6bf0ee" stroke-width="4" stroke-dasharray="7 8"/><path d="M320 179Q300 162 280 179T240 179M320 179Q340 162 360 179T400 179" stroke="#f1d081" fill="none" stroke-width="3"/><path d="M430 115H520L540 92M420 220H520L540 235M345 50H525" stroke="#5dd9e0" stroke-width="2.5" fill="none"/><g fill="#e5f1f6" font-size="14"><text x="20" y="88">Radar sensor</text><text x="525" y="84">Nozzle / reference</text><text x="525" y="229">Product surface</text><text x="22" y="246">Level = reference - distance*</text><text x="300" y="312">*Conceptual relation</text></g><circle cx="540" cy="92" r="5" fill="#f1c36c"/><circle cx="540" cy="235" r="5" fill="#f1c36c"/></svg>'
    }
  ];
  // Expose original cutaway models so matching catalogue records can reuse the detailed drawings.
  window.InstrumentationEngineeringModels = models;
  function text(value){const lang=document.documentElement.lang==="en"?"en":"ar";return value[lang]||value.en;}
  function build() {
    const host=byId("visualLibrary");
    if(!host || byId("engineeringModels")) return;
    const lang=document.documentElement.lang==="en"?"en":"ar";
    const reduceMotion = !!(window.matchMedia && window.matchMedia("(prefers-reduced-motion: reduce)").matches);
    const block=document.createElement("section");
    block.id="engineeringModels";
    if (reduceMotion) block.classList.add("reduced-motion"); block.className="engineering-model-library";
    block.innerHTML='<div class="visual-block"><h3>'+ (lang==="ar"?"نماذج ثلاثية الأبعاد تعليمية — Exploded / Cutaway":"3D-style educational models — Exploded / Cutaway") +'</h3><p class="model-disclaimer">'+(lang==="ar"?"رسومات هندسية أصلية بمنظور شبه ثلاثي الأبعاد. ليست ملفات CAD أو رسومات تصنيع، وليست خاصة بمصنّع أو موديل محدد، ولا تُستخدم للتوصيل أو المعايرة أو التشغيل.":"Original pseudo-3D engineering schematics. Not CAD/manufacturing drawings, not manufacturer/model-specific, and not for wiring, calibration or operation.")+'</p><div class="engineering-grid">'+models.map(m=>'<article class="engineering-model" data-model="'+m.id+'"><h4>'+m.title[lang]+'</h4><div class="engineering-model-stage">'+m.svg+'</div><p>'+m.concept[lang]+'</p><button type="button" class="model-open-button" data-open-model="'+m.id+'">'+(lang==="ar"?"فتح النموذج بتفاصيله":"Open model details")+'</button><button type="button" class="model-toggle" data-model-toggle="'+m.id+'" aria-pressed="true">'+(lang==="ar"?"إيقاف الحركة التوضيحية":"Pause visual motion")+'</button></article>').join("")+'</div></div>';
    host.appendChild(block);
    block.querySelectorAll("[data-open-model]").forEach(button=>{
      button.addEventListener("click",()=>{
        const model=models.find(item=>item.id===button.dataset.openModel);
        const dialog=byId("recordDialog"),content=byId("recordDialogContent"),title=byId("recordDialogTitle");
        if(!model||!dialog||!content)return;
        content.dataset.contentType="engineering-model";delete content.dataset.tag;
        content.innerHTML='<article class="engineering-dialog-record"><div class="engineering-model-stage">'+model.svg+'</div><p>'+model.concept[lang]+'</p><p class="model-disclaimer">'+(lang==="ar"?"رسم تعليمي تقريبي، وليس رسماً تنفيذياً أو تعليمات توصيل أو معايرة أو تشغيل.":"Conceptual educational drawing, not an installation, wiring, calibration or operating instruction.")+'</p></article>';
        if(title)title.textContent=model.title[lang];if(!dialog.open)dialog.showModal();
      });
    });
    block.querySelectorAll("[data-model-toggle]").forEach(button=>{
      button.addEventListener("click",()=>{
        const card=button.closest(".engineering-model");
        const paused=card.classList.toggle("model-paused");
        button.setAttribute("aria-pressed", String(!paused));
        button.textContent=document.documentElement.lang==="en"?(paused?"Play visual motion":"Pause visual motion"):(paused?"تشغيل الحركة التوضيحية":"إيقاف الحركة التوضيحية");
      });
    });
  }
  function boot() {
    const host=byId("visualLibrary");
    if(!host) return;
    const mo=new MutationObserver(()=>{ if(!byId("engineeringModels")) build(); });
    mo.observe(host,{childList:true});
    build();
    const langButton=byId("langToggle");
    langButton && langButton.addEventListener("click",()=>setTimeout(()=>{const block=byId("engineeringModels");if(block)block.remove();build();},0));
    document.querySelectorAll('#nav [data-tab="visuals"]').forEach(button=>button.addEventListener("click",()=>setTimeout(build,0)));
  }
  if(document.readyState==="loading") document.addEventListener("DOMContentLoaded",boot); else boot();
})();