"use strict";
/* Admin panel (password checked in the page: a light lock only) + MP3 Audio Library UI */
var ADMIN_PW="12345",armed=false,armedSort=false,admGm="timed";

function admClose(){
 if(typeof Mp3AudioStore!=="undefined")Mp3AudioStore.stopAll();
 $("#adm").classList.remove("on");
}

function setMp3Msg(text,type){
 var el=$("#mp3Msg");
 if(!el)return;
 el.className="mp3-msg"+(type?" "+type:"");
 el.textContent=text||"";
}

function syncAudioControls(){
 if(typeof Mp3AudioStore==="undefined")return;
 var st=Mp3AudioStore.getState();
 var volPct=Math.round(st.settings.volume*100);

 // Sync Admin Panel controls
 var aOn=$("#admSoundOn"),aVol=$("#admVol"),aVal=$("#admVolVal"),aShuf=$("#admShuffleWin");
 if(aOn)aOn.checked=st.settings.soundEnabled;
 if(aVol)aVol.value=volPct;
 if(aVal)aVal.textContent=volPct+"%";
 if(aShuf)aShuf.checked=st.settings.shuffleWin;

 // Sync Settings Modal controls
 var sOn=$("#setSoundOn"),sVol=$("#setVol"),sVal=$("#setVolVal"),sShuf=$("#setShuffleWin");
 if(sOn)sOn.checked=st.settings.soundEnabled;
 if(sVol)sVol.value=volPct;
 if(sVal)sVal.textContent=volPct+"%";
 if(sShuf)sShuf.checked=st.settings.shuffleWin;

 // Sync top-right audio icon button
 var topBtn=$("#settingsBtn");
 if(topBtn){
  topBtn.textContent=st.settings.soundEnabled?"🔊":"🔇";
  topBtn.classList.toggle("muted",!st.settings.soundEnabled);
 }
}

function renderMp3List(){
 if(typeof Mp3AudioStore==="undefined")return;
 syncAudioControls();
 var box=$("#mp3TrackList");
 if(!box)return;
 var st=Mp3AudioStore.getState();
 box.innerHTML="";
 if(!st.tracks.length){
  box.innerHTML=tSpan("audio.empty","cap");
  return;
 }
 st.tracks.forEach(function(tr){
  var row=document.createElement("div");
  row.className="mp3-row"+(tr.enabled?"":" disabled");

  var playBtn=document.createElement("button");
  playBtn.type="button";
  playBtn.className="btn sm "+(st.playingId===tr.id?"or":"alt")+" mp3-play";
  playBtn.textContent=st.playingId===tr.id?"■":"▶";
  playBtn.title=st.playingId===tr.id?t("audio.stop"):t("audio.preview");
  playBtn.setAttribute("aria-label",playBtn.title);
  playBtn.onclick=function(){
   setMp3Msg("","");
   Mp3AudioStore.togglePreview(tr.id,function(status){
    if(status==="corrupt")setMp3Msg(t("audio.errCorrupt"),"err");
    else if(status==="blocked")setMp3Msg(t("audio.errBlocked"),"err");
    else if(status==="missing")setMp3Msg(t("audio.errMissing"),"err");
   });
  };

  var main=document.createElement("div");
  main.className="mp3-main";

  var nameIn=document.createElement("input");
  nameIn.type="text";
  nameIn.className="mp3-name";
  nameIn.maxLength=60;
  nameIn.value=tr.name;
  nameIn.setAttribute("aria-label",t("audio.trackName"));
  nameIn.onchange=function(){Mp3AudioStore.updateTrack(tr.id,{name:nameIn.value})};

  var sub=document.createElement("div");
  sub.className="mp3-sub";

  var sel=document.createElement("select");
  sel.className="mp3-sel";
  sel.setAttribute("aria-label",t("audio.eventAria"));
  [
   {v:"win",k:"audio.evWin"},
   {v:"correct",k:"audio.evCorrect"},
   {v:"wrong",k:"audio.evWrong"}
  ].forEach(function(opt){
   var o=document.createElement("option");
   o.value=opt.v;
   o.textContent=t(opt.k);
   if(tr.event===opt.v)o.selected=true;
   sel.appendChild(o);
  });
  sel.onchange=function(){Mp3AudioStore.updateTrack(tr.id,{event:sel.value})};

  var enLab=document.createElement("label");
  enLab.className="mp3-en";
  var sw=document.createElement("span");
  sw.className="sw";
  var chk=document.createElement("input");
  chk.type="checkbox";
  chk.checked=!!tr.enabled;
  chk.onchange=function(){Mp3AudioStore.updateTrack(tr.id,{enabled:chk.checked})};
  var trk=document.createElement("i");
  trk.className="sw-track";
  sw.appendChild(chk);sw.appendChild(trk);
  var enTxt=document.createElement("span");
  enTxt.textContent=t("audio.enabled");
  enLab.appendChild(sw);enLab.appendChild(enTxt);

  sub.appendChild(sel);
  sub.appendChild(enLab);
  main.appendChild(nameIn);
  main.appendChild(sub);

  row.appendChild(playBtn);
  row.appendChild(main);
  if(tr.source==="repo"){
   var badge=document.createElement("span");
   badge.className="mp3-badge";
   badge.textContent="REPO";
   badge.title="Loaded from assets/audio/tracks.js";
   row.appendChild(badge);
  }else{
   var delBtn=document.createElement("button");
   delBtn.type="button";
   delBtn.className="btn sm red mp3-del";
   delBtn.textContent="🗑";
   delBtn.title=t("adm.del");
   delBtn.setAttribute("aria-label",t("adm.del"));
   delBtn.onclick=function(){Mp3AudioStore.deleteTrack(tr.id)};
   row.appendChild(delBtn);
  }
  box.appendChild(row);
 });
}

async function handleMp3Upload(fileList){
 if(!fileList||!fileList.length||typeof Mp3AudioStore==="undefined")return;
 var res=await Mp3AudioStore.addFiles(fileList);
 if(res.rejected.length&&res.added.length){
  setMp3Msg(t("audio.partial",{ok:res.added.length,bad:res.rejected.length}),"err");
 }else if(res.rejected.length){
  setMp3Msg(t("audio.errType"),"err");
 }else if(res.added.length){
  setMp3Msg(t("audio.added",{n:res.added.length}),"ok");
 }
}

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
 renderMp3List();
}
function admTry(){
 if($("#admPw").value===ADMIN_PW){$("#admLogin").style.display="none";$("#admPanel").style.display="block";setMp3Msg("","");admList()}
 else setT($("#admErr"),"adm.wrong");
}

if(typeof Mp3AudioStore!=="undefined"){
 Mp3AudioStore.onChange(function(){renderMp3List()});
}
