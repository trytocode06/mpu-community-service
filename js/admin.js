"use strict";
/* Admin panel (password checked in the page: a light lock only) */
var ADMIN_PW="12345",armed=false,armedSort=false,admGm="quiz";
function admClose(){$("#adm").classList.remove("on")}
async function admSortInfo(){
 await sortReady;armedSort=false;setT($("#admSortReset"),"adm.resetSort");
 var s=ST.stars.reduce(function(a,b){return a+b},0);
 setT($("#admSort"),"adm.sortInfo",{stage:ST.unlocked,stars:s});
}
async function admList(){
 var data=sortBoard(await load(admGm)),box=$("#admList");box.innerHTML="";armed=false;setT($("#admClear"),"adm.clear");admSortInfo();
 $("#admTQ").className="btn sm"+(admGm==="quiz"?"":" alt");$("#admTU").className="btn sm"+(admGm==="unl"?"":" alt");
 if(!data.length)box.innerHTML=tSpan("adm.empty","cap");
 data.forEach(function(e){
  var r=document.createElement("div");r.className="arow";
  var nm=document.createElement("input"),sc=document.createElement("input"),sv=document.createElement("button"),del=document.createElement("button");
  nm.value=e.name;nm.maxLength=16;nm.className="ain";setAria(nm,"adm.name");
  sc.type="number";sc.min=0;sc.value=e.score;sc.className="ain sc";setAria(sc,"adm.score");
  sv.className="btn sm";setT(sv,"adm.save");del.className="btn sm red";setT(del,"adm.del");
  sv.onclick=async function(){ // edit a player's name and/or score
   var n=nm.value.trim(),s=Math.floor(Number(sc.value));
   if(!/^\w{3,16}$/.test(n)){setT($("#admCap"),"adm.errName");return}
   if(!isFinite(s)||s<0){setT($("#admCap"),"adm.errScore");return}
   var all=await load(admGm);
   if(all.some(function(x){return x.name!==e.name&&x.name.toLowerCase()===n.toLowerCase()})){setT($("#admCap"),"adm.errDup");return}
   all.forEach(function(x){if(x.name===e.name){x.name=n;x.score=s}});
   await save(admGm,sortBoard(all).slice(0,10));admList();
  };
  del.onclick=async function(){var all=await load(admGm);await save(admGm,all.filter(function(x){return x.name!==e.name}));admList()};
  r.appendChild(nm);r.appendChild(sc);r.appendChild(sv);r.appendChild(del);box.appendChild(r);
 });
 setT($("#admCap"),store()==="shared"?"adm.shared":"adm.local");
}
function admTry(){
 if($("#admPw").value===ADMIN_PW){$("#admLogin").style.display="none";$("#admPanel").style.display="block";admList()}
 else setT($("#admErr"),"adm.wrong");
}
