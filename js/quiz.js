"use strict";
/* Quiz It Right: Normal Quiz Mode (10 items, no name/phone, no leaderboard) and 60-Second Timed Mode (name+phone + leaderboard) */
/* gm = game mode: "quiz" (10 items) or "timed" (60-second countdown) */
var TIMED_SECONDS=60;
var S={gm:"quiz",playerName:"",playerPhone:"",score:0,streak:0,best:0,mistakes:0,correct:0,idx:0,t0:0,timeLeft:TIMED_SECONDS,tick:null,sel:false,queue:[],deck:[],cur:null,nxt:null,last:null,over:false,runId:0};
var lbShowPhones=false;

/* ---- Full state reset: guarantees zero leftover gameplay state between runs ---- */
function resetQuizState(){
 clearInterval(S.tick);S.tick=null;
 S.score=0;S.streak=0;S.best=0;S.mistakes=0;S.correct=0;S.idx=0;
 S.t0=0;S.timeLeft=TIMED_SECONDS;S.sel=false;S.over=false;
 S.queue=[];S.deck=[];S.cur=null;S.nxt=null;S.last=null;
 document.querySelectorAll(".item.ghost,.pop").forEach(function(el){el.remove()});
 document.querySelectorAll(".bin.over").forEach(function(el){el.classList.remove("over")});
 var curEl=$("#cur");if(curEl)curEl.classList.remove("sel","drag");
 var hintEl=$("#hint");if(hintEl){hintEl.classList.remove("show");hintEl.innerHTML=""}
 var xpEl=$("#xpbar");if(xpEl)xpEl.style.width="0";
 var tp=$("#timerPill");if(tp)tp.classList.remove("urgent");
}

function clearPlayerInfo(){
 S.playerName="";S.playerPhone="";
}

/* ---- 60-Second Mode Player Registration (name + phone number) ---- */
function openTimedReg(){
 S.gm="timed";
 $("#regName").value="";
 $("#regPhone").value="";
 setT($("#regErr"),null);
 show("s-reg");
 $("#regName").focus();
}

function submitTimedReg(){
 var name=$("#regName").value.trim();
 var phone=$("#regPhone").value.trim();
 var digits=phone.replace(/\D/g,"");
 if(name.length<2||name.length>24){
  setT($("#regErr"),"reg.errName");$("#regName").focus();return;
 }
 if(!/^[+\d\s\-()]+$/.test(phone)||digits.length<7||digits.length>15){
  setT($("#regErr"),"reg.errPhone");$("#regPhone").focus();return;
 }
 setT($("#regErr"),null);
 S.playerName=name;
 S.playerPhone=phone;
 newRound();
}

/* Shuffled deck picker for 60-Second Mode: cycles through all TIMED_ITEMS and never repeats back-to-back */
function pickTimed(){
 if(!S.deck.length){
  S.deck=shuffle(TIMED_ITEMS.slice());
  if(S.last&&S.deck.length>1&&S.deck[0]===S.last){
   var swapIdx=1+Math.floor(Math.random()*(S.deck.length-1));
   var tmp=S.deck[0];S.deck[0]=S.deck[swapIdx];S.deck[swapIdx]=tmp;
  }
 }
 var it=S.deck.shift();
 S.last=it;
 return it;
}

/* ---- flow: hub -> (reg if timed) -> game -> results ---- */
function newRound(){
 if(typeof Mp3AudioStore!=="undefined")Mp3AudioStore.stopAll();
 resetQuizState();
 S.runId++;
 if(S.gm==="quiz"){
  S.queue=shuffle(ITEMS.slice());
  S.cur=S.queue.shift();
  S.nxt=S.queue.shift();
 }else{
  S.cur=pickTimed();
  S.nxt=pickTimed();
 }
 $("#lifeBox").style.display=S.gm==="timed"?"block":"none";
 // Leaderboard is for 60-Second Mode only
 var mini=$("#miniBox");
 if(mini)mini.style.display=S.gm==="timed"?"":"none";
 $("#xpbar").style.width=S.gm==="timed"?"100%":"0";
 draw();hud();show("s-game");
 S.t0=performance.now();
 if(S.gm==="timed"){
  S.timeLeft=TIMED_SECONDS;
  $("#timer").textContent=TIMED_SECONDS.toFixed(1);
  S.tick=setInterval(function(){
   if(S.over)return;
   var elapsed=(performance.now()-S.t0)/1000;
   S.timeLeft=Math.max(0,TIMED_SECONDS-elapsed);
   $("#timer").textContent=S.timeLeft.toFixed(1);
   $("#xpbar").style.width=((S.timeLeft/TIMED_SECONDS)*100)+"%";
   $("#timerPill").classList.toggle("urgent",S.timeLeft<=10&&S.timeLeft>0);
   if(S.timeLeft<=0){
    $("#timer").textContent="0.0";
    $("#xpbar").style.width="0";
    onRoundComplete();
   }
  },100);
  load("timed").then(function(d){renderRows($("#miniList"),sortBoard(d).slice(0,10),"",true,false)});
 }else{
  $("#timer").textContent="0.0";
  S.tick=setInterval(function(){
   if(S.over)return;
   $("#timer").textContent=((performance.now()-S.t0)/1000).toFixed(1);
  },100);
 }
}

function draw(){
 if(!S.cur)return;
 setT($("#curName"),"item."+S.cur.n);
 $("#cur").innerHTML="<b>"+S.cur.e+"</b>";
 anim($("#cur"),"pin");
 $("#nextc").innerHTML="<b>"+(S.nxt?S.nxt.e:"🏁")+"</b>";
 select(false);
}
function advance(){
 S.idx++;
 S.cur=S.nxt;
 S.nxt=S.gm==="timed"?pickTimed():(S.queue.shift()||null);
 draw();
}
function mult(){return Math.min(1+Math.floor(S.streak/3),5)} // timed: x2 after 3 in a row, x3 after 6... max x5
function hud(){
 $("#score").textContent=fmt(S.score);
 if(S.gm==="timed")$("#lifeBox").textContent="🔥 x"+mult();
}
function select(v){S.sel=v;$("#cur").classList.toggle("sel",v)}

/* BACK during a round: stop the clock, wipe all round state, and return to the Quiz It Right hub. */
function quitRound(){
 if(typeof Mp3AudioStore!=="undefined")Mp3AudioStore.stopAll();
 resetQuizState();
 clearPlayerInfo();
 S.over=true;
 show("s-home");
}

/* Called once per drop (drag or tap).
   Quiz: 10/15/20/25 streak ladder, -5 wrong (item stays so player can retry the missed question, or press RESTART).
   60-Second Timed: 10 x multiplier, -5 wrong + streak reset (game ends only when timer reaches 0). */
function onItemDropped(item,bin){
 if(S.over||!item)return;
 var binEl=document.querySelector('.bin[data-bin="'+bin+'"]'),hint=$("#hint");
 if(item.b===bin){
  var pts,m=mult();
  if(S.gm==="quiz"){S.streak++;pts=Math.min(10+(S.streak-1)*5,25)}else{pts=10*m;S.streak++}
  S.best=Math.max(S.best,S.streak);S.score+=pts;S.correct++;
  anim(binEl,"bounce");pop(binEl,"+"+pts+(S.gm==="timed"?(m>1?" x"+m:""):(S.streak>1?" 🔥":" 🪙")));
  if(S.gm==="timed"&&typeof Mp3AudioStore!=="undefined")Mp3AudioStore.playEvent("correct");
  hint.classList.remove("show");
  if(S.gm==="quiz"){
   $("#xpbar").style.width=(S.correct*10)+"%";
   if(S.correct===10){hud();return onRoundComplete()}
  }
  advance();
 }else{
  S.score=Math.max(0,S.score-5);S.streak=0;S.mistakes++;
  anim(binEl,"shake");pop(binEl,"-5","#ff8a8a");
  if(S.gm==="timed"&&typeof Mp3AudioStore!=="undefined")Mp3AudioStore.playEvent("wrong");
  hint.innerHTML="💡 "+tSpan("hint."+item.n)+(S.gm==="quiz"?" — "+tSpan("game.tryAgain"):"");
  hint.classList.add("show");
  select(false);
 }
 hud();
}

/* Save 60-Second Mode run (with name + phone) to leaderboard, show results, and reset gameplay state. */
async function onRoundComplete(){
 if(S.over)return;
 S.over=true;
 clearInterval(S.tick);S.tick=null;
 document.querySelectorAll(".item.ghost").forEach(function(el){el.remove()});
 document.querySelectorAll(".bin.over").forEach(function(el){el.classList.remove("over")});
 $("#cur").classList.remove("sel","drag");
 $("#timerPill").classList.remove("urgent");

 var quiz=S.gm==="quiz";
 var ms=quiz?(performance.now()-S.t0):(TIMED_SECONDS*1000);
 var bonus=0;
 if(quiz&&S.mistakes===0){bonus=50;S.score+=bonus}
 var finalScore=S.score,finalCorrect=S.correct,finalBest=S.best;

 setT($("#rTitle"),quiz?"res.done":"res.timeUp");
 $("#rScore").textContent=finalScore;
 $("#rCorrect").textContent=quiz?(finalCorrect+"/10"):finalCorrect;
 $("#rTime").textContent=(ms/1000).toFixed(1)+"s";
 setT($("#rL4"),quiz?"res.bonus":"res.streak");
 $("#rX").textContent=quiz?("+"+bonus):("🔥 "+finalBest);

 // Leaderboard & Next Player controls apply to 60-Second Mode only
 $("#lb2").style.display=quiz?"none":"";
 $("#newPlayer").style.display=quiz?"none":"";

 if(!quiz){
  var pName=S.playerName||t("board.player");
  var pPhone=S.playerPhone||"";
  var boardData=await load("timed");
  var normName=pName.toLowerCase(),normPhone=pPhone.replace(/\D/g,"");
  var existing=boardData.filter(function(e){
   return (e.name||"").toLowerCase()===normName&&((e.phone||"").replace(/\D/g,"")===normPhone);
  })[0];
  var target;
  if(!existing){
   target={name:pName,phone:pPhone,score:finalScore,time:ms};
   boardData.push(target);
  }else{
   if(finalScore>existing.score||(finalScore===existing.score&&ms<existing.time)){
    existing.score=finalScore;existing.time=ms;
   }
   existing.name=pName;existing.phone=pPhone;
   target=existing;
  }
  sortBoard(boardData);
  await save("timed",boardData);
  var pos=boardData.indexOf(target);
  if(pos>=0)setT($("#rRank"),"res.rank",{n:pos+1});else setT($("#rRank"),null);
 }else{
  setT($("#rRank"),null);
 }

 // Reset all in-round state so zero leftover data remains for the next session
 resetQuizState();
 S.over=true;

 show("s-result");confetti();
 if(!quiz&&typeof Mp3AudioStore!=="undefined")Mp3AudioStore.playEvent("win");
}

/* ---- drag (mouse + touch) and tap-then-tap-bin on the current item ---- */
(function(){
 var el=$("#cur");
 el.addEventListener("keydown",function(e){if(e.key==="Enter"||e.key===" "){e.preventDefault();if(!S.over)select(!S.sel)}});
 el.addEventListener("pointerdown",function(e){
  e.preventDefault();if(S.over||!S.cur)return;
  var sx=e.clientX,sy=e.clientY,ghost=null,moved=false;
  try{el.setPointerCapture(e.pointerId)}catch(_){}
  function binAt(x,y){var t=document.elementFromPoint(x,y);return t&&t.closest?t.closest(".bin"):null}
  function mv(ev){
   if(S.over){if(ghost){ghost.remove();ghost=null}el.classList.remove("drag");return}
   if(!moved&&Math.hypot(ev.clientX-sx,ev.clientY-sy)<8)return;
   if(!moved){moved=true;ghost=el.cloneNode(true);ghost.removeAttribute("id");ghost.className="item ghost";document.body.appendChild(ghost);el.classList.add("drag")}
   ghost.style.left=ev.clientX+"px";ghost.style.top=ev.clientY+"px";
   var b=binAt(ev.clientX,ev.clientY);document.querySelectorAll(".bin").forEach(function(x){x.classList.toggle("over",x===b)});
  }
  function up(ev){
   el.removeEventListener("pointermove",mv);el.removeEventListener("pointerup",up);el.removeEventListener("pointercancel",up);
   document.querySelectorAll(".bin").forEach(function(x){x.classList.remove("over")});
   if(ghost){ghost.remove();ghost=null}
   el.classList.remove("drag");
   if(S.over)return;
   if(!moved){select(!S.sel);return}
   var b=binAt(ev.clientX,ev.clientY);
   if(b&&ev.type==="pointerup")onItemDropped(S.cur,b.dataset.bin);
  }
  el.addEventListener("pointermove",mv);el.addEventListener("pointerup",up);el.addEventListener("pointercancel",up);
 });
 Object.keys(BINS).forEach(function(k){
  var d=document.createElement("div");d.className="bin";d.dataset.bin=k;d.setAttribute("role","button");d.tabIndex=0;
  d.innerHTML=binSVG(k)+tSpan("bin."+k);
  d.addEventListener("click",function(){if(S.sel&&!S.over)onItemDropped(S.cur,k)});
  d.addEventListener("keydown",function(e){if((e.key==="Enter"||e.key===" ")&&S.sel&&!S.over){e.preventDefault();onItemDropped(S.cur,k)}});
  $("#bins").appendChild(d);
 });
})();

/* ---- Leaderboard Modal (60-Second Mode only, privacy-first with gear toggle) ---- */
async function renderLeaderboardModal(){
 var data=sortBoard(await load("timed"));
 var meKey=S.playerName?(S.playerName.toLowerCase()+"|"+(S.playerPhone||"")):"";
 renderRows($("#lbList"),data,meKey,false,lbShowPhones);
 $("#lbGearBtn").classList.toggle("active",lbShowPhones);
 $("#lbGearBtn").setAttribute("aria-pressed",lbShowPhones?"true":"false");
 $("#lbPhoneBadge").style.display=lbShowPhones?"inline-block":"none";
 setT($("#bcap"),store()==="shared"?"board.shared":"board.local");
}

async function openLeaderboard(){
 lbShowPhones=false; // default privacy: phone numbers always hidden on open
 await renderLeaderboardModal();
 var m=$("#lbModal");
 m.classList.add("on");
 if(typeof playDrop==="function")playDrop(m.querySelector(".panel"),false);
}

function closeLeaderboard(){
 lbShowPhones=false;
 $("#lbModal").classList.remove("on");
}

async function toggleLeaderboardPhones(){
 lbShowPhones=!lbShowPhones;
 await renderLeaderboardModal();
}
