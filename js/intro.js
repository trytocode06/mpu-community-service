"use strict";
/* Loading drop animation: runs on first load AND whenever playDrop(container) is called on button presses.
   ---- Tweak these ---- */
var INTRO_DURATION=720;  // ms each layer takes to drop in and fade in on first load
var DROP_DURATION=520;   // ms each layer takes on subsequent button presses
var INTRO_STAGGER=210;   // ms between layers on first load
var DROP_STAGGER=110;    // ms between layers on button presses
var INTRO_DROP=26;       // px each layer starts above its resting spot
var INTRO_EASE="cubic-bezier(0.33, 1, 0.68, 1)"; // ease-out cubic: fast start, gentle stop, no bounce

var _dropAnims=[];
var _lastDropAt=0;

function playDrop(container,isFirstLoad){
 if(!container||!container.animate||matchMedia("(prefers-reduced-motion: reduce)").matches)return [];
 // Finish any previous drop animations so rapid clicks stay clean and never get stuck invisible
 _dropAnims.forEach(function(a){try{a.finish()}catch(e){}});
 _dropAnims=[];
 _lastDropAt=performance.now();

 var els=[].slice.call(container.querySelectorAll("[data-intro]"))
  .sort(function(a,b){return a.getAttribute("data-intro")-b.getAttribute("data-intro")});
 if(!els.length){
  els=[].slice.call(container.children).filter(function(el){
   return el.offsetParent!==null&&el.tagName!=="SCRIPT";
  });
 }
 if(!els.length)els=[container];

 var dur=isFirstLoad?INTRO_DURATION:DROP_DURATION;
 var stagger=isFirstLoad?INTRO_STAGGER:DROP_STAGGER;
 _dropAnims=els.map(function(el,i){
  return el.animate(
   [{opacity:0,transform:"translateY(-"+INTRO_DROP+"px)"},{opacity:1,transform:"translateY(0)"}],
   {duration:dur,delay:i*stagger,easing:INTRO_EASE,fill:"backwards"}
  );
 });
 return _dropAnims;
}

(function(){
 var root=document.documentElement;
 // First-load intro animation
 if(root.classList.contains("intro")){
  var anims=playDrop(document.getElementById("s-menu"),true);
  root.classList.remove("intro");

  var playing=true,swallow=false;
  function finish(){if(!playing)return;playing=false;anims.forEach(function(a){a.finish()});
   ["pointerdown","keydown"].forEach(function(t){window.removeEventListener(t,skip,true)})}
  function skip(e){if(!playing)return;e.preventDefault();e.stopPropagation();swallow=true;
   setTimeout(function(){swallow=false},700);
   finish()}
  function eat(e){if(swallow){e.preventDefault();e.stopPropagation()}}
  function release(e){if(swallow&&(e.type==="click"||e.type==="keyup"))setTimeout(function(){swallow=false},0)}
  window.addEventListener("pointerdown",skip,true);
  window.addEventListener("keydown",skip,true);
  ["click","keyup"].forEach(function(t){window.addEventListener(t,function(e){eat(e);release(e)},true)});
  Promise.all(anims.map(function(a){return a.finished})).then(finish,finish);
 }

 // Trigger the loading drop animation whenever any button is pressed (if not already triggered by show/openModal)
 document.addEventListener("click",function(e){
  var btn=e.target&&e.target.closest?e.target.closest("button, a.btn"):null;
  if(!btn||btn.classList.contains("lock"))return;
  setTimeout(function(){
   if(performance.now()-_lastDropAt<80)return;
   var modal=document.querySelector(".modal.on .panel");
   if(modal){playDrop(modal,false);return}
   var scr=document.querySelector(".screen.on");
   if(scr)playDrop(scr,false);
  },0);
 });
})();
