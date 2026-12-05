const $=id=>document.getElementById(id);
const paragraphs=["Imagine that a simple wooden board can make a person fly.","From the centuries-old Korean tradition of Neolttwigi to the spectacular world of contemporary circus.","Inspired by nearly 25 years of experience as a circus artist and coach, the creator of TEETER seeks to capture the essence of real acrobatic movements within the game.","With a focus on real timing, real technique, and the art of flying.","A tribute to the fellow artists he has met and worked with throughout his career, and an invitation for a new audience to discover the fascination of this extraordinary art form through a new medium.","Acrobatic movements normally performed with the entire body can now be recreated using just two thumbs.","TEETER.","From tradition to art form.","From reality to virtual reality."];
const intro=3,outro=3;
const clamp=v=>Math.min(1,Math.max(0,v)),smooth=v=>{v=clamp(v);return v*v*(3-2*v)};
const player=$('pvAudio'),logo=$('pvLogo'),text=$('pvText'),status=$('pvStatus'),seek=$('pvSeek');
let cues=[],ends=[],url,shots=[],duration=0,mode='idle',paused=true,lastTime=0,anchor=0,visualTime=0,lastText=-2,lastShot=-1,ready=false,generating=false;
const estimated=()=>{let t=intro;const starts=[],stops=[];for(let i=0;i<paragraphs.length;i++){starts.push(t);t+=Math.max(1.1,paragraphs[i].split(/\s+/).length/2.5+.55);stops.push(t);if(i<paragraphs.length-1)t+=i>=13?.65:.28;}return {starts,stops,length:t+outro};};

// Cues estimated from the uploaded 68.52501133786848 s mixed WAV's voice-band pauses;
// not forced alignment. Scale only for small duration variations.
const MASTER_DURATION=68.52501133786848;
const masterStarts=[3.26,7.50,16.14,29.08,34.64,48.00,56.42,58.84,62.40];
const masterStops=[7.14,15.08,27.94,33.52,47.12,55.46,57.78,61.46,65.10];
function approxMaster(length=MASTER_DURATION){return {starts:masterStarts,stops:masterStops,length:MASTER_DURATION};}
function plan(starts,stops,length){
 cues=starts;ends=stops;duration=length;shots=[];
 function span(kind,a,b,ordinal=0){shots.push({kind,start:a,end:b,ordinal});}
 span('board',0,7.50);
 span('origins-pair',7.50,15.32);
 span('bridge',15.32,21.86);
 span('academy',21.86,29.08,0);
 span('arena',29.08,34.64,2);
 span('tree',34.64,40.90);
 span('family-social',40.90,47.12);
 span('pirouette',47.12,51.25,4);
 span('arena',51.25,56.42,3);
 span('gather',56.42,length);
 seek.max=String(duration);lastText=-2;lastShot=-1;
}
const guess=approxMaster();plan(guess.starts,guess.stops,guess.length);
const clock=()=>mode==='audio'?player.currentTime:paused?visualTime:Math.min(duration,visualTime+(performance.now()-anchor)/1000);
const format=t=>Math.floor(t/60)+':'+String(Math.floor(t%60)).padStart(2,'0');
// Short readable clauses, timed provisionally from the actual mixed WAV pause envelope.
// Verify spoken alignment before approval; no synthesized replacement audio.
const captionCues=[
[3.26,5.74,"Imagine that a simple wooden board"],[5.74,7.14,"can make a person fly."],
[7.50,11.98,"From the centuries-old Korean tradition of Neolttwigi"],[11.98,15.08,"to the spectacular world of contemporary circus."],
[16.14,19.42,"Inspired by nearly 25 years of experience"],[19.42,21.86,"as a circus artist and coach,"],[21.86,25.24,"the creator of TEETER seeks to capture"],[25.24,27.94,"the essence of real acrobatic movements within the game."],
[29.08,32.32,"With a focus on real timing, real technique,"],[32.32,33.52,"and the art of flying."],
[34.64,37.10,"A tribute to the fellow artists he has met"],[37.10,40.00,"and worked with throughout his career,"],[40.00,42.80,"and an invitation for a new audience"],[42.80,45.10,"to discover the fascination of this extraordinary art form"],[45.10,47.12,"through a new medium."],
[48.00,51.25,"Acrobatic movements normally performed"],[51.25,53.35,"with the entire body can now be recreated"],[53.35,55.46,"using just two thumbs."],
[56.42,57.78,"TEETER."],[58.84,61.46,"From tradition to art form."],[62.40,65.10,"From reality to virtual reality."]];
function highlight(i){text.textContent=i<0?'':captionCues[i][2];}
function render(t){
 t=Math.max(0,Math.min(duration,t));lastTime=t;
 let i=-1;for(let j=0;j<captionCues.length;j++){if(t>=captionCues[j][0]&&t<captionCues[j][1])i=j;}
 if(i!==lastText){lastText=i;highlight(i);}
 let opacity=i<0?0:1;
 const endStart=65.10,closing=t>=endStart;
 text.style.opacity=String(closing?0:opacity);text.style.transform='none';
 let si=shots.findIndex(x=>t>=x.start&&t<x.end);if(si<0)si=shots.length-1;const shot=shots[si],d=shot.end-shot.start,u=clamp((t-shot.start)/Math.max(.01,d));
 window.teeterPreviewFrame={kind:shot.kind,ordinal:shot.ordinal,duration:d,u,t};
 const fade=Math.min(.27,d*.085),inFade=si===0?0:1-smooth((t-shot.start)/fade),outFade=si===shots.length-1?0:smooth((t-shot.end+fade)/fade);
 $('pvShade').style.opacity=String(.83*Math.max(inFade,outFade));
 if(mode!=='idle'&&t<intro){logo.hidden=false;logo.style.opacity=String(1-smooth((t-intro+.48)/.48));if(logo.readyState>=1&&Math.abs(logo.currentTime-t*2)>.4)logo.currentTime=Math.min(5.96,t*2);if(!paused&&logo.paused){logo.playbackRate=2;logo.play().catch(()=>{});}}else{logo.hidden=true;logo.pause();}
 $('pvEnd').hidden=!closing;$('pvEnd').style.opacity=String(closing?smooth((t-endStart)/.85):0);
 seek.value=String(t);$('pvTime').textContent=format(t)+' / '+format(duration);
 if(t>=duration-.02&&mode!=='idle'&&!paused){paused=true;visualTime=duration;player.pause();$('pvPause').textContent='Spela';}
 lastShot=si;
}
function step(){requestAnimationFrame(step);if(mode!=='idle'&&!window.teeterOfflineRender)render(clock());}
step();
function begin(which){if(!window.cinematicReport?.().ready){status.textContent='3D-miljön laddar fortfarande. Försök igen när artisterna är klara.';return false;}mode=which;paused=false;visualTime=0;anchor=performance.now();$('pvStart').hidden=true;$('pvControls').hidden=false;$('pvNotice').textContent=which==='audio'?'SHORT 001 · GEORGE':'SHORT 001 · UTAN LJUD';$('pvPause').textContent='Paus';render(0);if(which==='audio'){player.currentTime=0;player.play().catch(()=>{paused=true;$('pvPause').textContent='Spela';$('pvNotice').textContent='Tryck Spela för ljud';});}return true;}
$('pvSilent').onclick=()=>{if(generating)return;const g=approxMaster();plan(g.starts,g.stops,g.length);begin('visual');};
$('pvPause').onclick=()=>{if(mode==='idle')return;if(paused){if(lastTime>=duration-.02){visualTime=0;if(mode==='audio')player.currentTime=0;}anchor=performance.now();paused=false;if(mode==='audio')player.play().catch(()=>{paused=true;$('pvPause').textContent='Spela';});}else{visualTime=clock();paused=true;player.pause();logo.pause();}$('pvPause').textContent=paused?'Spela':'Paus';};
seek.oninput=()=>{const t=Number(seek.value);if(mode==='audio')player.currentTime=t;visualTime=t;anchor=performance.now();render(t);};
$('pvReplay').onclick=()=>{visualTime=0;anchor=performance.now();if(mode==='audio')player.currentTime=0;render(0);if(paused)$('pvPause').click();};
player.onended=()=>{paused=true;visualTime=duration;render(duration);$('pvPause').textContent='Spela';};

const file=$('pvFile');
function openDB(){return new Promise((ok,no)=>{const r=indexedDB.open('teeter-trailer-audio',1);r.onupgradeneeded=()=>r.result.createObjectStore('masters');r.onsuccess=()=>ok(r.result);r.onerror=()=>no(r.error);});}
async function loadCached(){try{const db=await openDB();const req=db.transaction('masters').objectStore('masters').get('george005i');const blob=await new Promise((ok,no)=>{req.onsuccess=()=>ok(req.result);req.onerror=()=>no(req.error);});db.close();if(blob)loadMaster(blob,false);}catch(e){}}
async function cacheMaster(blob){try{const db=await openDB();const tx=db.transaction('masters','readwrite');tx.objectStore('masters').put(blob,'george005i');tx.oncomplete=()=>db.close();}catch(e){}}
function loadMaster(blob,cache=true){if(url)URL.revokeObjectURL(url);url=URL.createObjectURL(blob);player.src=url;status.textContent='Läser sparat ljudmaster…';$('pvGenerate').disabled=true;
 player.onloadedmetadata=()=>{const length=player.duration;if(!Number.isFinite(length)||Math.abs(length-68.52501133786848)>.025){status.textContent='Fel ljudlängd. Välj George 005I Short Tribute WAV (1:08).';URL.revokeObjectURL(url);url=null;player.removeAttribute('src');$('pvGenerate').disabled=false;return;}
 const g=approxMaster(length);plan(g.starts,g.stops,g.length);$('pvProgress').value=1;status.textContent='George 005I laddad. Tryck Spela trailer. Ingen generering.';$('pvGenerate').textContent='Spela trailer';$('pvGenerate').disabled=false;if(cache)cacheMaster(blob);};
 player.onerror=()=>{status.textContent='Ljudet kunde inte läsas. Välj WAV-filen igen.';url=null;$('pvGenerate').disabled=false;};
}
$('pvGenerate').onclick=()=>{if(url&&Number.isFinite(player.duration)){begin('audio');}else file.click();};
file.onchange=()=>{if(file.files[0])loadMaster(file.files[0]);};
loadCached();
window.previewReport=()=>({mode,paused,t:lastTime,duration,paragraph:lastText,shot:lastShot,shots:shots.map(x=>({...x})),cues:[...cues],ends:[...ends],audioReady:!!url,voiceSettings:{master:'George 005I WAV',approximateCues:true,intro,outro},cinematic:window.cinematicReport?.()});

// Fixed-frame export API; renderer and captions share the same master timeline.
window.teeterRenderFrame=async t=>{window.teeterOfflineRender=true;document.body.classList.add('teeter-offline');mode='visual';paused=true;visualTime=t;$('pvStart').hidden=true;$('pvControls').hidden=true;render(t);if(t<intro&&logo.readyState>=1){const target=Math.min(5.96,t*2);if(Math.abs(logo.currentTime-target)>.025){await new Promise(ok=>{const done=()=>{logo.removeEventListener('seeked',done);ok();};logo.addEventListener('seeked',done,{once:true});logo.currentTime=target;setTimeout(done,500);});}}window.teeterRenderStill();return window.cinematicReport();};
