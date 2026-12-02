"use strict";
/* Language system + the top-right language dropdown. Needs translations.js loaded first.
   - Static text in index.html is tagged with data-i18n (text), data-i18n-placeholder and data-i18n-aria.
   - Text the game writes at runtime goes through setT()/setAria(), which tag the element the same way,
     so switching language re-translates everything already on screen. */
var LANG_KEY="site_lang";
var LANG=(function(){
 var saved=null;try{saved=localStorage.getItem(LANG_KEY)}catch(e){}
 return LANGS.some(function(l){return l.code===saved})?saved:"ENG";
})();

/* t("sort.stage",{n:2}) -> "STAGE 2". Falls back to ENG, then to the key itself. */
function t(key,vars){
 var s=(I18N[LANG]||{})[key];
 if(s==null)s=I18N.ENG[key];
 if(s==null)s=key;
 if(vars)s=s.replace(/\{(\w+)\}/g,function(m,k){return vars[k]!=null?vars[k]:m});
 return s;
}
/* Put translated text in an element and remember the key; setT(el,null) clears it. */
function setT(el,key,vars){
 if(!key){el.removeAttribute("data-i18n");el.removeAttribute("data-i18n-vars");el.textContent="";return}
 el.setAttribute("data-i18n",key);
 if(vars)el.setAttribute("data-i18n-vars",JSON.stringify(vars));else el.removeAttribute("data-i18n-vars");
 el.textContent=t(key,vars);
}
function setAria(el,key,vars){
 el.setAttribute("data-i18n-aria",key);
 if(vars)el.setAttribute("data-i18n-vars",JSON.stringify(vars));
 el.setAttribute("aria-label",t(key,vars));
}
/* HTML snippet for runtime markup, e.g. tSpan("bin.blue") -> <span data-i18n="bin.blue">Paper</span> */
function tSpan(key,cls){
 var s=document.createElement("span");if(cls)s.className=cls;setT(s,key);return s.outerHTML;
}

function applyI18n(){
 function vars(el){try{return JSON.parse(el.getAttribute("data-i18n-vars")||"null")}catch(e){return null}}
 document.querySelectorAll("[data-i18n]").forEach(function(el){el.textContent=t(el.getAttribute("data-i18n"),vars(el))});
 document.querySelectorAll("[data-i18n-placeholder]").forEach(function(el){el.placeholder=t(el.getAttribute("data-i18n-placeholder"))});
 document.querySelectorAll("[data-i18n-aria]").forEach(function(el){el.setAttribute("aria-label",t(el.getAttribute("data-i18n-aria"),vars(el)))});
 var meta=LANGS.filter(function(l){return l.code===LANG})[0];
 document.documentElement.lang=meta.html;
 document.documentElement.dir=meta.dir; // all current languages are ltr; an rtl language (e.g. Jawi) would set "rtl" in LANGS
}
function setLang(code){
 if(!I18N[code])code="ENG";
 LANG=code;try{localStorage.setItem(LANG_KEY,code)}catch(e){}
 applyI18n();renderLangMenu();
}

/* ---- dropdown: button (aria-haspopup="listbox") + listbox of options ---- */
var langBtn=document.getElementById("langBtn"),langList=document.getElementById("langList"),langActive=0;
function renderLangMenu(){
 document.getElementById("langCode").textContent=LANG;
 langList.innerHTML="";
 LANGS.forEach(function(l,i){
  var o=document.createElement("li");o.id="lang-opt-"+i;o.setAttribute("role","option");o.className="lang-opt";
  o.setAttribute("lang",l.html);o.setAttribute("aria-selected",l.code===LANG?"true":"false");
  o.innerHTML='<b></b><em>—</em><span></span><i aria-hidden="true">✓</i>';o.querySelector("b").textContent=l.code;o.querySelector("span").textContent=l.name;
  o.addEventListener("click",function(){setLang(l.code);closeLang(true)});
  o.addEventListener("mousemove",function(){markActive(i)});
  langList.appendChild(o);
 });
}
function markActive(i){
 langActive=(i+LANGS.length)%LANGS.length;
 langList.querySelectorAll(".lang-opt").forEach(function(o,j){o.classList.toggle("active",j===langActive)});
 var a=document.getElementById("lang-opt-"+langActive);langList.setAttribute("aria-activedescendant",a.id);
 a.scrollIntoView({block:"nearest"});
}
function openLang(){
 langList.hidden=false;langBtn.setAttribute("aria-expanded","true");document.getElementById("lang").classList.add("open");
 markActive(Math.max(0,LANGS.map(function(l){return l.code}).indexOf(LANG)));langList.focus();
}
function closeLang(focusBtn){
 if(langList.hidden)return;
 langList.hidden=true;langBtn.setAttribute("aria-expanded","false");document.getElementById("lang").classList.remove("open");
 if(focusBtn)langBtn.focus();
}
langBtn.addEventListener("click",function(){langList.hidden?openLang():closeLang(true)});
langBtn.addEventListener("keydown",function(e){
 if(e.key==="ArrowDown"||e.key==="ArrowUp"){e.preventDefault();openLang();if(e.key==="ArrowUp")markActive(LANGS.length-1)}
});
langList.addEventListener("keydown",function(e){
 if(e.key==="ArrowDown"){e.preventDefault();markActive(langActive+1)}
 else if(e.key==="ArrowUp"){e.preventDefault();markActive(langActive-1)}
 else if(e.key==="Home"){e.preventDefault();markActive(0)}
 else if(e.key==="End"){e.preventDefault();markActive(LANGS.length-1)}
 else if(e.key==="Enter"||e.key===" "){e.preventDefault();setLang(LANGS[langActive].code);closeLang(true)}
 else if(e.key==="Escape"){e.preventDefault();closeLang(true)}
 else if(e.key==="Tab")closeLang(false);
});
document.addEventListener("pointerdown",function(e){if(!document.getElementById("lang").contains(e.target))closeLang(false)});

renderLangMenu();applyI18n();
