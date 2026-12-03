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
$("#again").onclick=newRound;
$("#newPlayer").onclick=openTimedReg;
$("#home").onclick=function(){resetQuizState();clearPlayerInfo();show("s-home")};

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

/* ---- Info box & Canva slides (?) modals ---- */
function openModal(id){
 var m=$(id);
 m.classList.add("on");
 if(typeof playDrop==="function")playDrop(m.querySelector(".panel"),false);
}
function closeModal(id){
 $(id).classList.remove("on");
}

$("#infoBtn").onclick=function(){openModal("#infoModal")};
$("#infoClose").onclick=function(){closeModal("#infoModal")};
$("#infoModal").onclick=function(e){if(e.target===this)closeModal("#infoModal")};

$("#slidesBtn").onclick=function(){openModal("#slidesModal")};
$("#slidesClose").onclick=function(){closeModal("#slidesModal")};
$("#slidesModal").onclick=function(e){if(e.target===this)closeModal("#slidesModal")};

document.addEventListener("keydown",function(e){
 if(e.key==="Escape"){closeModal("#infoModal");closeModal("#slidesModal");closeLeaderboard()}
});
