"use strict";
(() => {
const $=id=>document.getElementById(id), t=(ar,en)=>({ar,en});
const photos=[
{id:"pressure-vessel",title:t("أجهزة قياس الضغط على وعاء صناعي","Pressure instruments on a process vessel"),src:"https://commons.wikimedia.org/wiki/Special:FilePath/Vessel_pressure_instrumentation.jpg",page:"https://commons.wikimedia.org/wiki/File:Vessel_pressure_instrumentation.jpg",credit:"Alnitak3 · CC BY-SA 4.0",alt:"Pressure instrumentation on process vessel"},
{id:"control-valve",title:t("صمام تحكم مع Positioner","Control valve with positioner"),src:"https://commons.wikimedia.org/wiki/Special:FilePath/Control_valve_with_positioner.jpg",page:"https://commons.wikimedia.org/wiki/File:Control_valve_with_positioner.jpg",credit:"Bitjungle · CC BY-SA 4.0",alt:"Fisher control valve with positioner"},
{id:"dp-flow",title:t("قياس التدفق باستخدام DP وOrifice Plate","DP flow measurement with orifice plate"),src:"https://commons.wikimedia.org/wiki/Special:FilePath/Flow_measurement_with_dP_cell.jpg",page:"https://commons.wikimedia.org/wiki/File:Flow_measurement_with_dP_cell.jpg",credit:"Bitjungle · CC BY-SA 4.0",alt:"Differential pressure flow measurement"},
{id:"level-vessel",title:t("أجهزة قياس المستوى على وعاء","Vessel level instrumentation"),src:"https://commons.wikimedia.org/wiki/Special:FilePath/Vessel_level_instrumentation.jpg",page:"https://commons.wikimedia.org/wiki/File:Vessel_level_instrumentation.jpg",credit:"Alnitak3 · CC BY-SA 4.0",alt:"Vessel level instrumentation schematic"}
];
const sources=[
["Siemens SITRANS P320/P420","Manual · Pressure transmitter","https://support.industry.siemens.com/cs/attachments/109778838/A5E44852162-ACen_P320P420_HART_OI_en-US.pdf","Installation, wiring, commissioning, diagnostics and dimension drawings."],
["Siemens SIPART PS2","Manual · Valve positioner","https://sieportal.siemens.com/en-sa/products-services/10516524","Positioner components, pneumatic block, wiring and feedback."],
["FieldComm Group — HART","Protocol · HART","https://www.fieldcommgroup.org/technologies/hart/hart-technology-explained","Digital communication coexists with the 4–20 mA signal."],
["IEC 60079-14:2024","Standard · Ex electrical installation","https://webstore.iec.ch/en/publication/66049","Design, selection, installation and initial inspection of electrical installations in explosive atmospheres."],
["IEC 60079-11:2023","Standard · Intrinsic safety","https://webstore.iec.ch/en/publication/60654","Construction and assessment of intrinsically safe apparatus and associated circuits; verify current corrigenda and certificates."],
["ISO 8573-1:2010","Standard · Compressed-air purity","https://www.iso.org/standard/46418.html","Purity classes for particles, water and oil. ISO lists the 2010 edition as current but also shows a revision underway."],
["Siemens S7-1200 System Manual","Manual · PLC analog I/O","https://cache.industry.siemens.com/dl/files/302/109977302/att_1307432/v1/s71200_system_manual_en-US.pdf","Analog input ranges, wiring and diagnostics."],
["Endress+Hauser Flow Measurement","Technical library · Flow","https://www.endress.com/en/field-instruments-overview/flow-measurement-product-overview","Coriolis, electromagnetic, vortex and DP principles."],
["Endress+Hauser Level Measurement","Technical library · Level","https://www.endress.com/en/field-instruments-overview/level-measurement","Radar, guided radar, hydrostatic and ultrasonic technologies."]
,["ANSI/ISA-5.1-2024","Standard · Instrument symbols and identification","https://www.isa.org/standard/isa-5-1","Standardized symbols and letter codes for instruments, functions, P&IDs, functional diagrams and loop drawings."],
["IEC 60534-2-1:2011","Standard · Control valve flow capacity","https://webstore.iec.ch/en/publication/2461","Sizing equations for compressible and incompressible flow under installed conditions; not a substitute for model data or specialist sizing."],
["IEC 61511 series","Standard · Functional safety / SIS","https://webstore.iec.ch/en/publication/5527","Process-industry safety lifecycle framework covering SIF specification, design, installation, operation, maintenance and modification. Check the exact part and edition."],

];
const diagrams=[
{id:"loop-4-20",title:t("مخطط حلقة 4–20 mA ثنائية الأسلاك","Two-wire 4–20 mA loop"),desc:t("المسار المفاهيمي من التغذية إلى المرسل ثم مدخل AI. تحقق دائماً من أطراف الموديل الفعلي.","Conceptual path from supply through transmitter to AI input. Verify exact model terminals."),svg:'<svg viewBox="0 0 720 210" role="img"><defs><marker id="a" markerWidth="8" markerHeight="8" refX="6" refY="3" orient="auto"><path d="M0 0L6 3L0 6" fill="#4bd1df"/></marker></defs><g fill="#142638" stroke="#4bd1df" stroke-width="2"><rect x="20" y="66" width="120" height="72" rx="10"/><rect x="240" y="66" width="150" height="72" rx="10"/><rect x="500" y="66" width="190" height="72" rx="10"/></g><g fill="#eaf2f7" font-size="17" text-anchor="middle"><text x="80" y="96">24 VDC</text><text x="80" y="119">Supply</text><text x="315" y="96">2-wire</text><text x="315" y="119">Transmitter</text><text x="595" y="96">PLC / DCS</text><text x="595" y="119">AI 4–20 mA</text></g><g stroke="#4bd1df" stroke-width="3" fill="none" marker-end="url(#a)"><path d="M140 84H240"/><path d="M390 84H500"/><path d="M595 138V176H80V138"/></g><text x="360" y="199" fill="#e0b66c" font-size="14" text-anchor="middle">Return / 0 V (conceptual)</text></svg>'},
{id:"io-wiring",title:t("تمييز Active وPassive AI","Active vs passive analog input"),desc:t("مفهوم توصيل عام؛ بعض البطاقات توفر Loop Power وبعضها يتطلب تغذية خارجية. راجع كتالوج البطاقة قبل التوصيل.","General concept: some cards provide loop power, others require external supply. Check the exact module manual."),svg:'<svg viewBox="0 0 720 220"><g fill="#142638" stroke="#4bd1df" stroke-width="2"><rect x="15" y="20" width="320" height="180" rx="12"/><rect x="385" y="20" width="320" height="180" rx="12"/></g><g fill="#eaf2f7" font-size="19" text-anchor="middle"><text x="175" y="55">ACTIVE AI</text><text x="545" y="55">PASSIVE AI</text></g><g fill="none" stroke="#e0b66c" stroke-width="3"><path d="M65 100H135V145H255V100H295"/><path d="M435 100H500V145H620V100H665"/></g><g fill="#eaf2f7" font-size="14" text-anchor="middle"><text x="175" y="88">AI loop supply</text><text x="175" y="175">2-wire transmitter</text><text x="545" y="88">External loop supply</text><text x="545" y="175">2-wire transmitter</text></g></svg>'},
{id:"dp-manifold",title:t("مبدأ DP Manifold ثلاثي الصمامات","Three-valve DP manifold concept"),desc:t("يوضح HP/LP وEqualize كمكونات فقط، وليس ترتيب تشغيل. اتبع إجراء الموقع ودليل الموديل.","Shows HP/LP and equalize components only, not valve sequencing. Follow approved site procedure."),svg:'<svg viewBox="0 0 720 220"><g fill="#142638" stroke="#4bd1df" stroke-width="2"><rect x="280" y="60" width="160" height="100" rx="12"/><rect x="40" y="85" width="105" height="55" rx="8"/><rect x="575" y="85" width="105" height="55" rx="8"/></g><g stroke="#e0b66c" stroke-width="4" fill="none"><path d="M145 112H280M440 112H575M360 60V25M195 112V70M525 112V70M360 160V195"/></g><g fill="#eaf2f7" font-size="17" text-anchor="middle"><text x="92" y="119">HP</text><text x="627" y="119">LP</text><text x="360" y="100">DP</text><text x="360" y="125">Transmitter</text><text x="195" y="58" font-size="13">Block</text><text x="525" y="58" font-size="13">Block</text><text x="360" y="216" font-size="13">Equalize</text></g></svg>'}
];
window.InstrumentationVisualSearchIndex = { photos, sources, diagrams };
function lang(){return document.documentElement.lang==="en"?"en":"ar"}
function escapeVisual(value){return String(value??"").replace(/[&<>"']/g,c=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"}[c]))}
function openVisual(type,id){
 const dialog=$("recordDialog"),content=$("recordDialogContent"),title=$("recordDialogTitle");if(!dialog||!content)return;
 const l=lang();let html="",heading="";
 if(type==="diagram"){
  const d=diagrams.find(x=>x.id===id);if(!d)return;heading=d.title[l];
  html='<article class="visual-dialog-record"><div class="visual-dialog-stage">'+d.svg+'</div><p>'+escapeVisual(d.desc[l])+'</p><p class="micro">'+(l==="ar"?"رسم تعليمي مفاهيمي، وليس مخطط توصيل أو تركيب خاصاً بموديل.":"Conceptual educational diagram, not a model-specific wiring or installation drawing.")+'</p></article>';
 }else if(type==="photo"){
  const p=photos.find(x=>x.id===id);if(!p)return;heading=p.title[l];
  html='<article class="visual-dialog-record"><img class="visual-dialog-photo" src="'+escapeVisual(p.src)+'" alt="'+escapeVisual(p.alt)+'"><p>'+escapeVisual(p.credit)+' · CC BY-SA 4.0</p><a href="'+escapeVisual(p.page)+'" target="_blank" rel="noopener noreferrer">'+(l==="ar"?"صفحة الصورة والترخيص":"Image and licence page")+' ↗</a></article>';
 }else if(type==="source"){
  const s=sources[Number(id)];if(!s)return;heading=s[0];
  html='<article class="visual-dialog-record"><small>'+escapeVisual(s[1])+'</small><p>'+escapeVisual(s[3])+'</p><a href="'+escapeVisual(s[2])+'" target="_blank" rel="noopener noreferrer">'+(l==="ar"?"فتح المرجع الأصلي":"Open original reference")+' ↗</a></article>';
 }else return;
 content.dataset.contentType="visual";
 delete content.dataset.tag;
 content.innerHTML=html;if(title)title.textContent=heading;if(!dialog.open)dialog.showModal();
}
function render(){
 const l=lang(),host=$("visualLibrary");if(!host)return;
 $("networkStatus").textContent=navigator.onLine?(l==="ar"?"متصل بالشبكة — الصور والمراجع الخارجية متاحة":"Online — external images and references available"):(l==="ar"?"غير متصل — الرسومات المحلية متاحة":"Offline — local diagrams remain available");
 const openLabel=l==="ar"?"افتح العرض الكامل":"Open full view";
 host.innerHTML='<div class="visual-block"><h3>'+(l==="ar"?"مخططات تعليمية":"Technical diagrams")+'</h3><div class="visual-grid">'+diagrams.map(d=>'<article class="visual-card"><h4>'+d.title[l]+'</h4><button type="button" class="visual-open-button" data-open-visual="diagram|'+d.id+'" aria-label="'+openLabel+' '+d.title[l]+'"><div class="diagram">'+d.svg+'</div><span>'+openLabel+' ↗</span></button><p>'+d.desc[l]+'</p></article>').join("")+'</div></div><div class="visual-block"><h3>'+(l==="ar"?"صور معدات حقيقية":"Real equipment photographs")+'</h3><div class="photo-grid">'+photos.map(p=>'<article class="visual-card photo-card"><button type="button" class="visual-open-button" data-open-visual="photo|'+p.id+'" aria-label="'+openLabel+' '+p.title[l]+'"><img loading="lazy" src="'+p.src+'" alt="'+p.alt+'"><span>'+openLabel+' ↗</span></button><h4>'+p.title[l]+'</h4><p><a href="'+p.page+'" target="_blank" rel="noopener noreferrer">'+p.credit+'</a> · <a href="https://creativecommons.org/licenses/by-sa/4.0/" target="_blank" rel="noopener noreferrer">CC BY-SA 4.0</a></p></article>').join("")+'</div></div><div class="visual-block"><h3>'+(l==="ar"?"مكتبة المراجع العالمية":"Global technical reference library")+'</h3><div class="source-grid">'+sources.map((s,i)=>'<article class="reference"><small>'+s[1]+'</small><h4>'+s[0]+'</h4><p>'+s[3]+'</p><button type="button" class="visual-open-button" data-open-visual="source|'+i+'">'+(l==="ar"?"تفاصيل المرجع":"Reference details")+' ↗</button></article>').join("")+'</div></div>';
 host.querySelectorAll("[data-open-visual]").forEach(button=>button.addEventListener("click",()=>{const [type,id]=button.dataset.openVisual.split("|");openVisual(type,id)}));
}
function searchOnline(){const q=$("onlineSearch").value.trim();if(!q)return;window.open("https://www.google.com/search?q="+encodeURIComponent(q+" instrumentation datasheet manual wiring diagram calibration"),"_blank","noopener");}
document.addEventListener("DOMContentLoaded",()=>{
$("onlineSearchBtn")?.addEventListener("click",searchOnline);
$("onlineSearch")?.addEventListener("keydown",e=>{if(e.key==="Enter")searchOnline()});
window.addEventListener("online",render);window.addEventListener("offline",render);
document.querySelectorAll("#nav button,[data-go]").forEach(b=>b.addEventListener("click",()=>{if((b.dataset.tab||b.dataset.go)==="visuals")render()}));
$("langToggle")?.addEventListener("click",()=>setTimeout(render,0));render();
});
})();