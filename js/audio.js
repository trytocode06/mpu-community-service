"use strict";
/* Mp3AudioStore: Supports BOTH:
   1) Built-in GitHub repo tracks listed in assets/audio/tracks.js (window.BUILTIN_MP3_TRACKS)
   2) Optional browser-uploaded .mp3 Blobs stored in native IndexedDB
   Metadata, admin overrides, volume, mute, and non-repeating shuffle state persist in localStorage. */
var Mp3AudioStore=(function(){
 var DB_NAME="binItRightAudioDB";
 var DB_VER=1;
 var STORE_NAME="tracks";
 var META_KEY="rr:audio:meta:v2";
 var LEGACY_META_KEY="rr:audio:meta:v1";

 var dbPromise=null;
 var objectUrls={};
 var currentAudio=null;
 var currentPlayingId=null;
 var listeners=[];

 var state={
  repoTracks:[],    // loaded from window.BUILTIN_MP3_TRACKS
  repoOverrides:{}, // { [id]: { name?, enabled?, event? } }
  uploadedTracks:[],// { id, name, fileName, enabled, event, size, addedAt, source:"upload" }
  settings:{
   soundEnabled:true,
   volume:0.85,
   shuffleWin:true,
   lastPlayedWinTrackId:null
  }
 };

 function stripExt(filename){
  return (filename||"Track").replace(/\.mp3$/i,"").trim()||"Track";
 }

 function normalizeRepoTracks(){
  var rawList=(typeof window!=="undefined"&&Array.isArray(window.BUILTIN_MP3_TRACKS))?window.BUILTIN_MP3_TRACKS:[];
  var seen={};
  var out=[];
  rawList.forEach(function(item){
   var file="",name="",event="win",enabled=true;
   if(typeof item==="string"){
    file=item.trim();
   }else if(item&&typeof item==="object"&&typeof item.file==="string"){
    file=item.file.trim();
    if(typeof item.name==="string"&&item.name.trim())name=item.name.trim();
    if(item.event==="win"||item.event==="correct"||item.event==="wrong")event=item.event;
    if(typeof item.enabled==="boolean")enabled=item.enabled;
   }
   if(!file)return;
   // Allow either "win1.mp3" or "assets/audio/win1.mp3"
   var url=file.indexOf("/")!==-1?file:("assets/audio/"+encodeURIComponent(file));
   var id="repo:"+file.toLowerCase();
   if(seen[id])return;
   seen[id]=true;
   var ov=state.repoOverrides[id]||{};
   out.push({
    id:id,
    source:"repo",
    fileName:file,
    url:url,
    name:typeof ov.name==="string"?ov.name:(name||stripExt(file.split("/").pop())),
    enabled:typeof ov.enabled==="boolean"?ov.enabled:enabled,
    event:typeof ov.event==="string"?ov.event:event
   });
  });
  state.repoTracks=out;
 }

 function getAllTracks(){
  return state.repoTracks.concat(state.uploadedTracks);
 }

 function loadMeta(){
  try{
   var raw=localStorage.getItem(META_KEY)||localStorage.getItem(LEGACY_META_KEY);
   if(raw){
    var parsed=JSON.parse(raw);
    if(parsed&&Array.isArray(parsed.uploadedTracks)){
     state.uploadedTracks=parsed.uploadedTracks;
    }else if(parsed&&Array.isArray(parsed.tracks)){
     state.uploadedTracks=parsed.tracks.map(function(t){t.source="upload";return t});
    }
    if(parsed&&parsed.repoOverrides&&typeof parsed.repoOverrides==="object"){
     state.repoOverrides=parsed.repoOverrides;
    }
    if(parsed&&parsed.settings){
     state.settings.soundEnabled=parsed.settings.soundEnabled!==false;
     state.settings.volume=typeof parsed.settings.volume==="number"?Math.min(1,Math.max(0,parsed.settings.volume)):0.85;
     state.settings.shuffleWin=parsed.settings.shuffleWin!==false;
     state.settings.lastPlayedWinTrackId=parsed.settings.lastPlayedWinTrackId||null;
    }
   }
  }catch(e){}
  normalizeRepoTracks();
 }

 function saveMeta(){
  try{
   localStorage.setItem(META_KEY,JSON.stringify({
    uploadedTracks:state.uploadedTracks,
    repoOverrides:state.repoOverrides,
    settings:state.settings
   }));
  }catch(e){}
  notify();
 }

 function notify(){
  listeners.forEach(function(fn){try{fn(getState())}catch(e){}});
 }

 function onChange(fn){
  if(typeof fn==="function")listeners.push(fn);
 }

 function openDB(){
  if(dbPromise)return dbPromise;
  dbPromise=new Promise(function(resolve,reject){
   if(!window.indexedDB){reject(new Error("IndexedDB not supported"));return}
   var req=indexedDB.open(DB_NAME,DB_VER);
   req.onupgradeneeded=function(ev){
    var db=ev.target.result;
    if(!db.objectStoreNames.contains(STORE_NAME)){
     db.createObjectStore(STORE_NAME,{keyPath:"id"});
    }
   };
   req.onsuccess=function(ev){resolve(ev.target.result)};
   req.onerror=function(ev){reject(ev.target.error||new Error("IndexedDB open error"))};
  });
  return dbPromise;
 }

 function idbPut(id,blob){
  return openDB().then(function(db){
   return new Promise(function(resolve,reject){
    var tx=db.transaction(STORE_NAME,"readwrite");
    tx.objectStore(STORE_NAME).put({id:id,blob:blob});
    tx.oncomplete=function(){resolve()};
    tx.onerror=function(ev){reject(ev.target.error||new Error("IndexedDB write error"))};
   });
  });
 }

 function idbGet(id){
  return openDB().then(function(db){
   return new Promise(function(resolve,reject){
    var tx=db.transaction(STORE_NAME,"readonly");
    var req=tx.objectStore(STORE_NAME).get(id);
    req.onsuccess=function(){resolve(req.result?req.result.blob:null)};
    req.onerror=function(ev){reject(ev.target.error||new Error("IndexedDB read error"))};
   });
  });
 }

 function idbDelete(id){
  return openDB().then(function(db){
   return new Promise(function(resolve,reject){
    var tx=db.transaction(STORE_NAME,"readwrite");
    tx.objectStore(STORE_NAME).delete(id);
    tx.oncomplete=function(){resolve()};
    tx.onerror=function(ev){reject(ev.target.error||new Error("IndexedDB delete error"))};
   });
  });
 }

 function isValidMp3(file){
  if(!file)return false;
  var name=(file.name||"").toLowerCase();
  var type=(file.type||"").toLowerCase();
  var extOk=name.slice(-4)===".mp3";
  var mimeOk=type==="audio/mpeg"||type==="audio/mp3"||type==="audio/x-mpeg";
  return extOk||mimeOk;
 }

 function makeId(){
  return "mp3_"+Date.now().toString(36)+"_"+Math.random().toString(36).slice(2,8);
 }

 async function addFiles(fileList){
  var files=[].slice.call(fileList||[]);
  var added=[],rejected=[];
  for(var i=0;i<files.length;i++){
   var f=files[i];
   if(!isValidMp3(f)){rejected.push(f.name||"Unknown file");continue}
   var id=makeId();
   try{
    await idbPut(id,f);
    var url=URL.createObjectURL(f);
    objectUrls[id]=url;
    var track={
     id:id,
     source:"upload",
     name:stripExt(f.name),
     fileName:f.name,
     enabled:true,
     event:"win",
     size:f.size||0,
     addedAt:Date.now()
    };
    state.uploadedTracks.push(track);
    added.push(track);
   }catch(e){
    rejected.push((f.name||"File")+" (storage error)");
   }
  }
  if(added.length)saveMeta();
  return{added:added,rejected:rejected};
 }

 async function getTrackUrl(id){
  // Built-in GitHub repo track
  for(var i=0;i<state.repoTracks.length;i++){
   if(state.repoTracks[i].id===id)return state.repoTracks[i].url;
  }
  // Browser-uploaded IndexedDB track
  if(objectUrls[id])return objectUrls[id];
  try{
   var blob=await idbGet(id);
   if(!blob)return null;
   var url=URL.createObjectURL(blob);
   objectUrls[id]=url;
   return url;
  }catch(e){
   return null;
  }
 }

 function stopAll(){
  if(currentAudio){
   try{currentAudio.pause();currentAudio.currentTime=0}catch(e){}
   currentAudio=null;
  }
  var changed=currentPlayingId!==null;
  currentPlayingId=null;
  if(changed)notify();
 }

 async function playTrackById(id,onStatus){
  stopAll();
  var url=await getTrackUrl(id);
  if(!url){
   if(onStatus)onStatus("missing");
   return false;
  }
  try{
   var audio=new Audio(url);
   audio.volume=state.settings.volume;
   currentAudio=audio;
   currentPlayingId=id;
   notify();

   audio.addEventListener("ended",function(){
    if(currentAudio===audio){
     currentAudio=null;
     currentPlayingId=null;
     notify();
    }
   });
   audio.addEventListener("error",function(){
    if(currentAudio===audio){
     currentAudio=null;
     currentPlayingId=null;
     notify();
    }
    if(onStatus)onStatus("corrupt");
   });

   var p=audio.play();
   if(p&&typeof p.then==="function"){
    await p;
   }
   return true;
  }catch(err){
   if(currentAudio){try{currentAudio.pause()}catch(e){}}
   currentAudio=null;
   currentPlayingId=null;
   notify();
   if(onStatus){
    var isBlocked=err&&err.name==="NotAllowedError";
    onStatus(isBlocked?"blocked":"corrupt");
   }
   return false;
  }
 }

 async function togglePreview(id,onStatus){
  if(currentPlayingId===id){
   stopAll();
   return;
  }
  await playTrackById(id,onStatus);
 }

 /* Non-repeating shuffle for Win / 60s Finish, and random playback for other events */
 async function playEvent(eventName,onStatus){
  if(!state.settings.soundEnabled)return false;
  var pool=getAllTracks().filter(function(t){return t.enabled&&t.event===eventName});
  if(!pool.length)return false;

  var chosen=null;
  if(eventName==="win"){
   if(pool.length===1){
    chosen=pool[0];
   }else if(state.settings.shuffleWin){
    var candidates=pool.filter(function(t){return t.id!==state.settings.lastPlayedWinTrackId});
    if(!candidates.length)candidates=pool;
    chosen=candidates[Math.floor(Math.random()*candidates.length)];
   }else{
    chosen=pool[0];
   }
   state.settings.lastPlayedWinTrackId=chosen.id;
   saveMeta();
  }else{
   chosen=pool[Math.floor(Math.random()*pool.length)];
  }
  return await playTrackById(chosen.id,onStatus);
 }

 function updateTrack(id,patch){
  var changed=false;
  // Built-in repo track override
  state.repoTracks.forEach(function(t){
   if(t.id===id){
    if(!state.repoOverrides[id])state.repoOverrides[id]={};
    if(typeof patch.name==="string"){
     var nm=patch.name.trim()||stripExt(t.fileName);
     t.name=nm;state.repoOverrides[id].name=nm;
    }
    if(typeof patch.enabled==="boolean"){
     t.enabled=patch.enabled;state.repoOverrides[id].enabled=patch.enabled;
    }
    if(typeof patch.event==="string"){
     t.event=patch.event;state.repoOverrides[id].event=patch.event;
    }
    changed=true;
   }
  });
  // Uploaded track
  state.uploadedTracks.forEach(function(t){
   if(t.id===id){
    if(typeof patch.name==="string")t.name=patch.name.trim()||stripExt(t.fileName);
    if(typeof patch.enabled==="boolean")t.enabled=patch.enabled;
    if(typeof patch.event==="string")t.event=patch.event;
    changed=true;
   }
  });
  if(changed)saveMeta();
 }

 async function deleteTrack(id){
  // Repo tracks live in GitHub; only uploaded tracks can be deleted from IndexedDB
  if(id.indexOf("repo:")===0)return;
  if(currentPlayingId===id)stopAll();
  if(objectUrls[id]){
   try{URL.revokeObjectURL(objectUrls[id])}catch(e){}
   delete objectUrls[id];
  }
  try{await idbDelete(id)}catch(e){}
  state.uploadedTracks=state.uploadedTracks.filter(function(t){return t.id!==id});
  if(state.settings.lastPlayedWinTrackId===id){
   state.settings.lastPlayedWinTrackId=null;
  }
  saveMeta();
 }

 function updateSettings(patch){
  if(typeof patch.soundEnabled==="boolean"){
   state.settings.soundEnabled=patch.soundEnabled;
   if(!patch.soundEnabled)stopAll();
  }
  if(typeof patch.volume==="number"){
   state.settings.volume=Math.min(1,Math.max(0,patch.volume));
   if(currentAudio)currentAudio.volume=state.settings.volume;
  }
  if(typeof patch.shuffleWin==="boolean"){
   state.settings.shuffleWin=patch.shuffleWin;
  }
  saveMeta();
 }

 function getState(){
  return{
   tracks:getAllTracks(),
   settings:{
    soundEnabled:state.settings.soundEnabled,
    volume:state.settings.volume,
    shuffleWin:state.settings.shuffleWin,
    lastPlayedWinTrackId:state.settings.lastPlayedWinTrackId
   },
   playingId:currentPlayingId
  };
 }

 loadMeta();

 return{
  addFiles:addFiles,
  updateTrack:updateTrack,
  deleteTrack:deleteTrack,
  updateSettings:updateSettings,
  togglePreview:togglePreview,
  playEvent:playEvent,
  stopAll:stopAll,
  getState:getState,
  onChange:onChange
 };
})();
