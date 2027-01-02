"use strict";
(() => {
  const config=window.InstrumentationHomeSettingsConfig;
  if(!config||window.InstrumentationHomeSettingsReady)return;
  window.InstrumentationHomeSettingsReady=true;
  const $=id=>document.getElementById(id);
  const PREF_KEY="ip.home-settings.v1";
  const RECENT_KEY="ip.recent-records.v1";
  const SEARCH_KEY="ip.recent-searches.v1";
  let prefs=config.normalizePreferences(config.defaults);
  try{prefs=config.normalizePreferences(JSON.parse(localStorage.getItem(PREF_KEY)||"{}"));}catch(_){}
  const lang=()=>document.documentElement.lang==="en"?"en":"ar";
  const pick=(ar,en)=>lang()==="ar"?ar:en;
  const esc=value=>String(value??"").replace(/[&<>"']/g,c=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"}[c]));
  const navButton=tab=>document.querySelector('#nav [data-tab="'+tab+'"]');
  function navigate(tab){navButton(tab)?.click();}
  function persist(){try{localStorage.setItem(PREF_KEY,JSON.stringify(prefs));}catch(_){}}
  function applyTheme(){document.documentElement.setAttribute("data-ip-theme",prefs.theme);}
  function applyLabels(root=document){root.querySelectorAll("[data-ip-ar][data-ip-en]").forEach(el=>{el.textContent=el.getAttribute("data-ip-"+lang());});root.querySelectorAll("[data-ip-placeholder-ar][data-ip-placeholder-en]").forEach(el=>{el.placeholder=el.getAttribute("data-ip-placeholder-"+lang());});}
  function categoryMarkup(){return config.categories.map(c=>'<button type="button" class="ip-category-card" data-ip-category="'+c.id+'"><span class="ip-category-icon" aria-hidden="true">'+c.icon+'</span><span class="ip-category-copy"><strong data-ip-ar="'+esc(c.ar)+'" data-ip-en="'+esc(c.en)+'">'+esc(c.ar)+'</strong><small data-ip-ar="'+esc(c.descAr)+'" data-ip-en="'+esc(c.descEn)+'">'+esc(c.descAr)+'</small></span><span class="ip-category-arrow" aria-hidden="true">›</span></button>').join("");}
  function ensureHome(){
    const home=$("home");if(!home||home.querySelector(".ip-home-categories"))return;
    const heading=home.querySelector(".section-head h2");if(heading){heading.dataset.ipAr="استكشف المجالات الصناعية";heading.dataset.ipEn="Explore industrial domains";heading.textContent=heading.dataset.ipAr;}
    const oldTiles=home.querySelector(".tiles");if(oldTiles)oldTiles.classList.add("ip-home-legacy-tiles");
    const section=document.createElement("section");section.className="ip-home-categories";
    section.innerHTML='<div class="ip-home-section-heading"><div><small>TECHNICAL ENCYCLOPEDIA</small><h3 data-ip-ar="الموسوعة الشاملة" data-ip-en="Complete technical encyclopedia">الموسوعة الشاملة</h3><p data-ip-ar="اختر المجال، ثم العائلة والشركة والموديل الدقيق." data-ip-en="Choose a domain, then the family, manufacturer and exact model.">اختر المجال، ثم العائلة والشركة والموديل الدقيق.</p></div><span class="ip-home-count">12 مجالاً</span></div><div class="ip-category-grid">'+categoryMarkup()+'</div><div class="ip-quick-actions"><button type="button" data-ip-action="calculators"><b>∑</b><span data-ip-ar="الحاسبات الهندسية" data-ip-en="Engineering calculators">الحاسبات الهندسية</span></button><button type="button" data-ip-action="photo"><b>▧</b><span data-ip-ar="قراءة لوحة البيانات بالصورة" data-ip-en="Photo-assisted nameplate lookup">قراءة لوحة البيانات بالصورة</span></button><button type="button" data-ip-action="training"><b>✓</b><span data-ip-ar="التعلم والمحاكاة" data-ip-en="Learning & simulation">التعلم والمحاكاة</span></button><button type="button" data-ip-action="references"><b>▤</b><span data-ip-ar="الأدلة والمراجع" data-ip-en="Manuals & references">الأدلة والمراجع</span></button><button type="button" data-ip-action="saved"><b>☆</b><span data-ip-ar="المحفوظات" data-ip-en="Saved items">المحفوظات</span></button><button type="button" data-ip-action="recent"><b>↻</b><span data-ip-ar="آخر ما فُتح" data-ip-en="Recently viewed">آخر ما فُتح</span></button></div><div class="ip-recent-block"><div class="ip-home-section-heading"><div><small>YOUR WORKSPACE</small><h3 data-ip-ar="آخر ما فتحته" data-ip-en="Recently viewed">آخر ما فتحته</h3></div><button type="button" class="ip-text-action" data-ip-action="saved" data-ip-ar="المفضلة" data-ip-en="Saved">المفضلة</button></div><div id="ipRecentRecords" class="ip-recent-list"></div><div id="ipRecentSearches" class="ip-recent-searches"></div></div><button type="button" class="ip-more-tools" data-ip-action="more"><span data-ip-ar="أدوات الميدان والمهام" data-ip-en="Field tools & work tasks">أدوات الميدان والمهام</span><span>＋</span></button>';
    const notice=home.querySelector(".notice");home.insertBefore(section,notice||oldTiles||null);
    const toolsDialog=document.createElement("dialog");toolsDialog.id="ipToolsDialog";toolsDialog.className="ip-dialog";
    toolsDialog.innerHTML='<div class="ip-dialog-head"><strong data-ip-ar="أدوات الميدان" data-ip-en="Field tools">أدوات الميدان</strong><button type="button" data-ip-close-dialog aria-label="Close">×</button></div><div class="ip-tools-grid">'+[
      ["transmitters","مركز أجهزة الإرسال","Transmitter centre"],["fieldlab","المعايرة والتحقق","Calibration & verification"],["pid","رموز P&ID","P&ID symbols"],["workpack","ملف المشروع الميداني","Field workpack"],["checklist","قائمة الفحص","Field checklist"],["visuals","الصور والمخططات","Images & diagrams"],["fieldguides","الأدلة الميدانية","Field guides"]
    ].map(x=>'<button type="button" data-ip-tool="'+x[0]+'"><span>'+x[1]+'</span><small>'+x[2]+'</small></button>').join("")+'</div>';
    document.body.appendChild(toolsDialog);
    const categoryDialog=document.createElement("dialog");categoryDialog.id="ipCategoryDialog";categoryDialog.className="ip-dialog";
    categoryDialog.innerHTML='<div class="ip-dialog-head"><strong id="ipCategoryDialogTitle"></strong><button type="button" data-ip-close-dialog aria-label="Close">×</button></div><p class="ip-dialog-hint" data-ip-ar="اختر نوع الجهاز أو المجموعة التي تريد تصفحها." data-ip-en="Choose the instrument type or group to browse.">اختر نوع الجهاز أو المجموعة التي تريد تصفحها.</p><div id="ipSubcategoryChoices" class="ip-subcategory-list"></div>';
    document.body.appendChild(categoryDialog);
    const bottom=document.createElement("nav");bottom.className="ip-bottom-nav";bottom.setAttribute("aria-label","Primary navigation");
    bottom.innerHTML='<button type="button" data-ip-bottom="home" class="is-active"><b>⌂</b><span data-ip-ar="الرئيسية" data-ip-en="Home">الرئيسية</span></button><button type="button" data-ip-bottom="catalogue"><b>▦</b><span data-ip-ar="الموسوعة" data-ip-en="Encyclopedia">الموسوعة</span></button><button type="button" data-ip-bottom="calculators"><b>∑</b><span data-ip-ar="الأدوات" data-ip-en="Tools">الأدوات</span></button><button type="button" data-ip-bottom="saved"><b>☆</b><span data-ip-ar="المحفوظات" data-ip-en="Saved">المحفوظات</span></button>';
    document.body.appendChild(bottom);
    const headActions=document.querySelector("header .head-actions");
    if(headActions&&!$("ipSettingsButton")){const b=document.createElement("button");b.id="ipSettingsButton";b.type="button";b.className="ip-settings-button";b.setAttribute("aria-label","Settings");b.innerHTML="⚙";b.addEventListener("click",()=>navigate("settings"));headActions.insertBefore(b,headActions.firstChild);}
    applyLabels(home);applyLabels(toolsDialog);applyLabels(categoryDialog);applyLabels(bottom);
    renderRecent();
  }
  function openCategory(id,subId){
    const category=config.categories.find(c=>c.id===id);if(!category)return;
    const options=category.subcategories||[];
    if(!subId&&options.length>1){
      $("ipCategoryDialogTitle").textContent=lang()==="ar"?category.ar:category.en;
      $("ipSubcategoryChoices").innerHTML=options.map(x=>'<button type="button" data-ip-subcategory="'+x[0]+'"><b>'+x[1]+'</b><small>'+x[2]+'</small></button>').join("");
      $("ipCategoryDialog").showModal();return;
    }
    const selected=options.find(x=>x[0]===(subId||options[0]?.[0]));
    navigate("catalogue");
    const select=$("professionalCategory");const search=$("professionalSearch");
    if(select)select.value=selected?selected[0]:"all";
    if(search)search.value="";
    select?.dispatchEvent(new Event("change",{bubbles:true}));
    $("ipCategoryDialog")?.close();
    search?.focus({preventScroll:true});
  }
  function recentRecords(){try{return JSON.parse(localStorage.getItem(RECENT_KEY)||"[]").slice(0,6);}catch(_){return [];}}
  function recentSearches(){try{return JSON.parse(localStorage.getItem(SEARCH_KEY)||"[]").slice(0,6);}catch(_){return [];}}
  function renderRecent(){
    const host=$("ipRecentRecords");if(host){const rows=recentRecords();host.innerHTML=rows.length?rows.map(r=>'<button type="button" data-ip-recent-record="'+esc(r.id)+'"><b>'+esc(r.tag||"")+'</b><span>'+esc(r.name||r.id)+'</span></button>').join(""):'<p class="ip-empty-note" data-ip-ar="ستظهر هنا الأجهزة التي فتحتها مؤخراً." data-ip-en="Equipment you open will appear here.">ستظهر هنا الأجهزة التي فتحتها مؤخراً.</p>';}
    const searches=$("ipRecentSearches");if(searches){const rows=prefs.rememberSearches?recentSearches():[];searches.innerHTML=rows.map(q=>'<button type="button" data-ip-recent-search="'+esc(q)+'">'+esc(q)+'</button>').join("");}
    applyLabels(host||document);if(searches)applyLabels(searches);
  }
  function rememberSearch(value){const q=String(value||"").trim();if(!prefs.rememberSearches||q.length<2)return;const rows=recentSearches().filter(x=>x.toLowerCase()!==q.toLowerCase());rows.unshift(q);try{localStorage.setItem(SEARCH_KEY,JSON.stringify(rows.slice(0,6)));}catch(_){}renderRecent();}
  function recordRecent(button){const id=button?.dataset.proRecord;if(!id)return;const name=button.querySelector("strong")?.textContent||id;const tag=button.querySelector(".pro-result-top b")?.textContent||"";const rows=recentRecords().filter(x=>x.id!==id);rows.unshift({id,name,tag});try{localStorage.setItem(RECENT_KEY,JSON.stringify(rows.slice(0,6)));}catch(_){}renderRecent();}
  function openRecent(id){navigate("catalogue");window.InstrumentationProfessionalCatalogueUI?.openRecord(id);}
  function settingsExtraMarkup(){
    const ar=lang()==="ar";
    return '<section class="ip-settings-extra"><div class="ip-settings-group"><div class="ip-settings-group-title"><b>'+(ar?"اللغة والمظهر":"Language & appearance")+'</b><small>'+(ar?"تفضيلات العرض على هذا الجهاز":"Display preferences on this device")+'</small></div><div class="ip-settings-fields"><label><span>'+(ar?"لغة التطبيق":"App language")+'</span><select id="ipSettingLanguage"><option value="ar">العربية</option><option value="en">English</option></select></label><label><span>'+(ar?"المظهر":"Appearance")+'</span><select id="ipSettingTheme"><option value="dark">'+(ar?"داكن صناعي":"Dark industrial")+'</option><option value="light">'+(ar?"فاتح هندسي":"Light engineering")+'</option><option value="field">'+(ar?"وضع الميدان عالي التباين":"High-contrast field mode")+'</option></select></label></div></div><div class="ip-settings-group"><div class="ip-settings-group-title"><b>'+(ar?"تجربة العمل الميداني":"Field experience")+'</b><small>'+(ar?"خيارات مساعدة لا تغيّر إعدادات الأجهزة الصناعية":"Assistance preferences; these do not change industrial device settings")+'</small></div><label class="ip-setting-row"><span><b>'+(ar?"الاهتزاز عند اللمس":"Haptic feedback")+'</b><small>'+(ar?"يعمل فقط إذا كان الهاتف والمتصفح يدعمان الاهتزاز":"Only works when supported by the phone and browser")+'</small></span><input id="ipSettingHaptics" type="checkbox"></label></div><div class="ip-settings-group"><div class="ip-settings-group-title"><b>'+(ar?"البحث والخصوصية":"Search & privacy")+'</b><small>'+(ar?"البيانات تبقى محلياً في هذا الجهاز":"Data stays locally on this device")+'</small></div><label class="ip-setting-row"><span><b>'+(ar?"حفظ آخر عمليات البحث":"Remember recent searches")+'</b><small>'+(ar?"يحفظ العبارات الأخيرة محلياً لتسهيل الرجوع إليها":"Keeps recent queries locally for quick reuse")+'</small></span><input id="ipSettingRememberSearches" type="checkbox"></label><label class="ip-setting-row"><span><b>'+(ar?"أولوية نتائج البحث":"Search result priority")+'</b><small>'+(ar?"الوسوم أولاً أو أسماء الأجهزة أولاً":"Show tags first or equipment names first")+'</small></span><select id="ipSettingSearchPriority"><option value="tags">'+(ar?"الوسوم أولاً":"Tags first")+'</option><option value="names">'+(ar?"الأسماء أولاً":"Names first")+'</option></select></label><p class="ip-settings-note">'+(ar?"الصور والإعدادات والمفضلة وسجل البحث تبقى على الجهاز؛ لا يوجد رفع تلقائي للصور أو مشاركة تلقائية للبيانات.":"Photos, preferences, favourites and search history remain on-device; there is no automatic photo upload or automatic data sharing.")+'</p></div><div class="ip-settings-group"><div class="ip-settings-group-title"><b>'+(ar?"العمل دون اتصال":"Offline use")+'</b><small>'+(ar?"حالة التخزين المحلي وملفات التطبيق":"Local cache and app asset status")+'</small></div><p id="ipOfflineStatus" class="ip-offline-status">'+(navigator.onLine?(ar?"متصل بالإنترنت":"Online"):(ar?"دون اتصال":"Offline"))+'</p><button type="button" id="ipManageOffline" class="ip-secondary-action">'+(ar?"فتح الأدلة والمراجع":"Open manuals & references")+'</button> <button type="button" id="ipCheckStorage" class="ip-secondary-action">'+(ar?"فحص مساحة التخزين":"Check storage usage")+'</button><p id="ipStorageInfo" class="ip-settings-note">'+(ar?"يخزن التطبيق ملفات الواجهة الأساسية للعمل دون اتصال؛ أما ملفات PDF الخارجية فتحتاج اتصالاً ما لم تحفظها بنفسك من المتصفح.":"Core app assets are cached for offline use; external PDF manuals still need a connection unless you save them separately in your browser.")+'</p></div><div class="ip-settings-footer"><span>Instrumentation Pro · v1.8.0</span><button type="button" id="ipResetSettings">'+(ar?"إعادة إعدادات هذه الصفحة":"Reset these preferences")+'</button></div></section>';
  }
  function renderSettingsExtra(){
    const host=$("txSettingsRoot");if(!host||host.querySelector(".ip-settings-extra"))return;
    host.insertAdjacentHTML("beforeend",settingsExtraMarkup());
    const language=$("ipSettingLanguage"),theme=$("ipSettingTheme"),haptics=$("ipSettingHaptics"),remember=$("ipSettingRememberSearches"),priority=$("ipSettingSearchPriority");
    if(language)language.value=lang();
    if(theme)theme.value=prefs.theme;
    if(haptics)haptics.checked=prefs.haptics;
    if(remember)remember.checked=prefs.rememberSearches;if(priority)priority.value=prefs.searchPriority;
  }
  function refreshSettingsExtra(){const host=$("txSettingsRoot");host?.querySelector(".ip-settings-extra")?.remove();renderSettingsExtra();}
  async function checkStorage(){
    const out=$("ipStorageInfo");if(!out)return;
    try{
      const estimate=await navigator.storage?.estimate?.();
      const used=Number(estimate?.usage||0),quota=Number(estimate?.quota||0);
      const mb=n=>(n/1048576).toFixed(1)+" MB";
      out.textContent=quota?pick("المستخدم: "+mb(used)+" من "+mb(quota),"Used: "+mb(used)+" of "+mb(quota)):pick("المتصفح لا يعرض تقدير مساحة التخزين.","Storage estimate is unavailable in this browser.");
    }catch(_){out.textContent=pick("تعذر قراءة مساحة التخزين في هذا المتصفح.","Could not read storage usage in this browser.");}
  }
  function updateActiveView(){
    const active=document.querySelector(".view.active");const id=active?.id||"home";
    document.body.dataset.ipActiveView=id;
    document.querySelectorAll(".ip-bottom-nav [data-ip-bottom]").forEach(b=>b.classList.toggle("is-active",b.dataset.ipBottom===(id==="home"?"home":id==="catalogue"?"catalogue":id==="calculators"?"calculators":id==="devices"?"saved":"")));
    if(id==="settings")renderSettingsExtra();
  }
  function bind(){
    document.addEventListener("click",event=>{
      const cat=event.target.closest("[data-ip-category]");if(cat){openCategory(cat.dataset.ipCategory);return;}
      const sub=event.target.closest("[data-ip-subcategory]");if(sub){const id=$("ipCategoryDialogTitle")?.textContent;const catObj=config.categories.find(c=>(lang()==="ar"?c.ar:c.en)===id);if(catObj)openCategory(catObj.id,sub.dataset.ipSubcategory);return;}
      const action=event.target.closest("[data-ip-action]");if(action){const a=action.dataset.ipAction;if(a==="more")$("ipToolsDialog")?.showModal();else if(a==="calculators")navigate("calculators");else if(a==="training")navigate("training");else if(a==="references")navigate("references");else if(a==="photo"){navigate("catalogue");$("devicePhoto")?.scrollIntoView({behavior:"smooth",block:"center"});}else if(a==="saved"){navigate("devices");document.querySelector('[data-filter="favorites"]')?.click();}else if(a==="recent"){$("ipRecentRecords")?.scrollIntoView({behavior:"smooth",block:"center"});}return;}
      const tool=event.target.closest("[data-ip-tool]");if(tool){navigate(tool.dataset.ipTool);$("ipToolsDialog")?.close();return;}
      const bottom=event.target.closest("[data-ip-bottom]");if(bottom){const tab=bottom.dataset.ipBottom;if(tab==="saved"){navigate("devices");document.querySelector('[data-filter="favorites"]')?.click();}else navigate(tab);return;}
      const recent=event.target.closest("[data-ip-recent-record]");if(recent){openRecent(recent.dataset.ipRecentRecord);return;}
      const recentSearch=event.target.closest("[data-ip-recent-search]");if(recentSearch){const input=$("search");if(input){input.value=recentSearch.dataset.ipRecentSearch;input.dispatchEvent(new Event("input",{bubbles:true}));input.focus();}return;}
      if(event.target.closest("[data-ip-close-dialog]")){event.target.closest("dialog")?.close();return;}
    });
    document.addEventListener("click",event=>{const result=event.target.closest(".pro-result-card");if(result)recordRecent(result);});
    document.addEventListener("keydown",event=>{if(event.key==="Enter"&&event.target.matches("#search,#professionalSearch"))rememberSearch(event.target.value);});
    document.addEventListener("change",event=>{
      if(event.target.id==="ipSettingLanguage"){prefs.language=event.target.value;persist();if(event.target.value!==lang())$("langToggle")?.click();return;}
      if(event.target.id==="ipSettingTheme"){prefs.theme=event.target.value;persist();applyTheme();return;}
      if(event.target.id==="ipSettingHaptics"){prefs.haptics=event.target.checked;persist();if(prefs.haptics)navigator.vibrate?.(12);return;}
      if(event.target.id==="ipSettingRememberSearches"){prefs.rememberSearches=event.target.checked;if(!prefs.rememberSearches){try{localStorage.removeItem(SEARCH_KEY);}catch(_){}}persist();renderRecent();return;}if(event.target.id==="ipSettingSearchPriority"){prefs.searchPriority=event.target.value;persist();return;}
    });
    document.addEventListener("click",event=>{if(prefs.haptics&&event.target.closest("button"))navigator.vibrate?.(8);});
    document.addEventListener("click",event=>{if(event.target.closest("#ipManageOffline"))navigate("references");if(event.target.closest("#ipCheckStorage"))checkStorage();if(event.target.closest("#ipResetSettings")){if(window.confirm(pick("إعادة إعدادات الصفحة إلى الوضع الافتراضي؟","Reset this page's preferences to defaults?"))){prefs=config.normalizePreferences(config.defaults);persist();applyTheme();refreshSettingsExtra();}}});
    $("langToggle")?.addEventListener("click",()=>{setTimeout(()=>{prefs.language=lang();persist();applyLabels();renderRecent();refreshSettingsExtra();},0);});
    const viewObserver=new MutationObserver(updateActiveView);document.querySelectorAll(".view").forEach(v=>viewObserver.observe(v,{attributes:true,attributeFilter:["class"]}));
    const settingsHost=$("txSettingsRoot");if(settingsHost){const settingsObserver=new MutationObserver(()=>{if(!settingsHost.querySelector(".ip-settings-extra"))renderSettingsExtra();});settingsObserver.observe(settingsHost,{childList:true});}
    window.addEventListener("online",()=>{const out=$("ipOfflineStatus");if(out)out.textContent=pick("متصل بالإنترنت","Online");});
    window.addEventListener("offline",()=>{const out=$("ipOfflineStatus");if(out)out.textContent=pick("دون اتصال","Offline");});
  }
  function init(){ensureHome();bind();applyTheme();applyLabels();updateActiveView();}
  if(document.readyState==="loading")document.addEventListener("DOMContentLoaded",init,{once:true});else init();
})();
