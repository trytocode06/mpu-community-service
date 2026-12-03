"use strict";
/* Admin panel (password checked in the page: a light lock only) */
var ADMIN_PW="12345",armed=false,armedSort=false,admGm="timed";
function admClose(){$("#adm").classList.remove("on")}
async function admSortInfo(){
 await sortReady;armedSort=false;setT($("#admSortReset"),"adm.resetSort");
 var s=ST.stars.reduce(function(a,b){return a+b},0);
 setT($("#admSort"),"adm.sortInfo",{stage:ST.unlocked,stars:s});
}
async function admList(){
 var data=sortBoard(await load(admGm)),box=$("#admList");box.innerHTML="";armed=false;setT($("#admClear"),"adm.clear");admSortInfo();
 if(!data.length)box.innerHTML=tSpan("adm.empty","cap");
 data.forEach(function(e,idx){
  var r=document.createElement("div");r.className="arow";
  var nm=document.createElement("input"),ph=document.createElement("input"),sc=document.createElement("input"),sv=document.createElement("button"),del=document.createElement("button");
  nm.value=e.name||"";nm.maxLength=24;nm.className="ain";setAria(nm,"adm.name");
  ph.value=e.phone||"";ph.maxLength=20;ph.className="ain";ph.placeholder="Phone";setAria(ph,"reg.phoneAria");
  sc.type="number";sc.min=0;sc.value=e.score;sc.className="ain sc";setAria(sc,"adm.score");
  sv.className="btn sm";setT(sv,"adm.save");del.className="btn sm red";setT(del,"adm.del");
  sv.onclick=async function(){
   var n=nm.value.trim(),p=ph.value.trim(),s=Math.floor(Number(sc.value));
   if(n.length<2||n.length>24){setT($("#admCap"),"reg.errName");return}
   if(!isFinite(s)||s<0){setT($("#admCap"),"adm.errScore");return}
   var all=sortBoard(await load(admGm));
   if(all[idx]){all[idx].name=n;all[idx].phone=p;all[idx].score=s}
   await save(admGm,sortBoard(all));admList();
  };
  del.onclick=async function(){
   var all=sortBoard(await load(admGm));
   all.splice(idx,1);
   await save(admGm,all);admList();
  };
  r.appendChild(nm);r.appendChild(ph);r.appendChild(sc);r.appendChild(sv);r.appendChild(del);box.appendChild(r);
 });
 setT($("#admCap"),store()==="shared"?"adm.shared":"adm.local");
}
function admTry(){
 if($("#admPw").value===ADMIN_PW){$("#admLogin").style.display="none";$("#admPanel").style.display="block";admList()}
 else setT($("#admErr"),"adm.wrong");
}
