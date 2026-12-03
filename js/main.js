"use strict";
/* Button wiring for every screen */
$("#mainPlay").onclick=function(){show("s-modes")};
$("#cardQuiz").onclick=function(){show("s-home")};
$("#cardSort").onclick=openMap;
$("#modesBack").onclick=function(){show("s-menu")};
$("#hubBack").onclick=function(){clearPlayerInfo();show("s-modes")};
$("#mapBack").onclick=function(){show("s-modes")};
$("#mapBtn").onclick=openMap;
$("#popNext").onclick=function(){$("#pop").classList.remove("on");openMap()};
$("#retry").onclick=function(){ST.lives=MAX_LIVES;startStage(ST.stage)}; // retry the stage you lost, progress kept
$("#overMap").onclick=function(){ST.lives=MAX_LIVES;openMap()}; // back to the Sort It Right map, lives refilled
$("#overMenu").onclick=function(){ST.lives=MAX_LIVES;show("s-menu")}; // progress kept, lives refilled
$("#winAgain").onclick=function(){resetRun();openMap()};
$("#winMenu").onclick=function(){ST.lives=MAX_LIVES;show("s-menu")};

/* ---- Sort It Right top-right Reset button (next to ENG) ---- */
$("#sortResetBtn").onclick=function(){
 if(!sortResetArmed){
  sortResetArmed=true;
  this.classList.add("armed");
  setT(this,"sort.resetConfirm");
  sortResetTimer=setTimeout(disarmSortReset,3000);
  return;
 }
 disarmSortReset();
 resetRun();
 openMap();
};

/* ---- Quiz It Right & 60-Second Mode wiring ---- */
$("#playQuiz").onclick=function(){clearPlayerInfo();S.gm="quiz";newRound()};
$("#playTimed").onclick=openTimedReg;
$("#regStart").onclick=submitTimedReg;
$("#regBack").onclick=function(){clearPlayerInfo();show("s-home")};
$("#regName").addEventListener("keydown",function(e){if(e.key==="Enter")$("#regPhone").focus()});
$("#regPhone").addEventListener("keydown",function(e){if(e.key==="Enter")submitTimedReg()});
$("#restartBtn").onclick=newRound;
$("#quitBtn").onclick=quitRound;
$("#again").onclick=function(){if(typeof Mp3AudioStore!=="undefined")Mp3AudioStore.stopAll();newRound()};
$("#newPlayer").onclick=function(){if(typeof Mp3AudioStore!=="undefined")Mp3AudioStore.stopAll();openTimedReg()};
$("#home").onclick=function(){if(typeof Mp3AudioStore!=="undefined")Mp3AudioStore.stopAll();resetQuizState();clearPlayerInfo();show("s-home")};

/* ---- Leaderboard Modal (60-Second Mode only) ---- */
$("#menuLbBtn").onclick=openLeaderboard;
$("#lbHome").onclick=openLeaderboard;
$("#lb2").onclick=openLeaderboard;
$("#lbGearBtn").onclick=toggleLeaderboardPhones;
$("#lbCloseBtn").onclick=closeLeaderboard;
$("#lbModal").onclick=function(e){if(e.target===this)closeLeaderboard()};

/* ---- Admin ---- */
$("#adminBtn").onclick=function(){$("#admLogin").style.display="block";$("#admPanel").style.display="none";$("#admPw").value="";setT($("#admErr"),null);$("#adm").classList.add("on");if(typeof playDrop==="function")playDrop($("#adm .panel"),false);$("#admPw").focus()};
$("#admGo").onclick=admTry;
$("#admPw").addEventListener("keydown",function(e){if(e.key==="Enter")admTry()});
$("#admX1").onclick=admClose;$("#admX2").onclick=admClose;
$("#admSortReset").onclick=function(){ // two taps to confirm, then wipe saved Sort It Right progress
 if(!armedSort){armedSort=true;setT(this,"adm.confirm");return}
 resetRun();admSortInfo();
};
$("#admClear").onclick=async function(){
 if(!armed){armed=true;setT(this,"adm.confirm");return}
 await save(admGm,[]);admList();
};

/* ---- MP3 Audio Library & Synchronized Settings Wiring ---- */
function bindAudioControl(soundId,volId,shufId){
 var sEl=$(soundId),vEl=$(volId),shEl=$(shufId);
 if(sEl)sEl.onchange=function(){Mp3AudioStore.updateSettings({soundEnabled:sEl.checked})};
 if(vEl)vEl.oninput=function(){Mp3AudioStore.updateSettings({volume:Number(vEl.value)/100})};
 if(shEl)shEl.onchange=function(){Mp3AudioStore.updateSettings({shuffleWin:shEl.checked})};
}
bindAudioControl("#admSoundOn","#admVol","#admShuffleWin");
bindAudioControl("#setSoundOn","#setVol","#setShuffleWin");

var mp3Input=$("#mp3FileInput"),mp3Drop=$("#mp3Dropzone"),mp3Btn=$("#mp3UploadBtn");
if(mp3Btn&&mp3Input){
 mp3Btn.onclick=function(e){e.stopPropagation();mp3Input.click()};
}
if(mp3Drop&&mp3Input){
 mp3Drop.onclick=function(){mp3Input.click()};
 mp3Drop.addEventListener("keydown",function(e){if(e.key==="Enter"||e.key===" "){e.preventDefault();mp3Input.click()}});
 mp3Drop.addEventListener("dragover",function(e){e.preventDefault();mp3Drop.classList.add("over")});
 mp3Drop.addEventListener("dragleave",function(){mp3Drop.classList.remove("over")});
 mp3Drop.addEventListener("drop",function(e){
  e.preventDefault();
  mp3Drop.classList.remove("over");
  if(e.dataTransfer&&e.dataTransfer.files)handleMp3Upload(e.dataTransfer.files);
 });
}
if(mp3Input){
 mp3Input.onchange=function(){
  if(mp3Input.files&&mp3Input.files.length)handleMp3Upload(mp3Input.files);
  mp3Input.value="";
 };
}

/* ---- Settings, Info box & Canva slides (?) modals ---- */
function openModal(id){
 var m=$(id);
 m.classList.add("on");
 if(typeof playDrop==="function")playDrop(m.querySelector(".panel"),false);
}
function closeModal(id){
 $(id).classList.remove("on");
}

$("#settingsBtn").onclick=function(){syncAudioControls();openModal("#settingsModal")};
$("#settingsClose").onclick=function(){closeModal("#settingsModal")};
$("#settingsModal").onclick=function(e){if(e.target===this)closeModal("#settingsModal")};

$("#infoBtn").onclick=function(){openModal("#infoModal")};
$("#infoClose").onclick=function(){closeModal("#infoModal")};
$("#infoModal").onclick=function(e){if(e.target===this)closeModal("#infoModal")};

$("#slidesBtn").onclick=function(){openModal("#slidesModal")};
$("#slidesClose").onclick=function(){closeModal("#slidesModal")};
$("#slidesModal").onclick=function(e){if(e.target===this)closeModal("#slidesModal")};

document.addEventListener("keydown",function(e){
 if(e.key==="Escape"){closeModal("#infoModal");closeModal("#slidesModal");closeModal("#settingsModal");closeLeaderboard();admClose()}
});

syncAudioControls();

/* ---- Night City Dark Mode (persisted in localStorage, synced across header & settings) ---- */
function applyDarkMode(isDark){
 document.documentElement.classList.toggle("dark",!!isDark);
 try{localStorage.setItem("rr:darkMode",isDark?"1":"0")}catch(e){}
 var tb=$("#themeBtn");
 if(tb){
  tb.textContent=isDark?"☀️":"🌙";
  tb.setAttribute("aria-pressed",isDark?"true":"false");
 }
 var sd=$("#setDarkMode");
 if(sd)sd.checked=!!isDark;
}
var themeBtn=$("#themeBtn");
if(themeBtn){
 themeBtn.onclick=function(){applyDarkMode(!document.documentElement.classList.contains("dark"))};
}
var setDarkChk=$("#setDarkMode");
if(setDarkChk){
 setDarkChk.onchange=function(){applyDarkMode(setDarkChk.checked)};
}
applyDarkMode(document.documentElement.classList.contains("dark"));
