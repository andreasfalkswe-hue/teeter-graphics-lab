import assert from 'node:assert/strict';
import fs from 'node:fs';
import vm from 'node:vm';
const h=fs.readFileSync('arena-065-audio.html','utf8');
for(const m of h.matchAll(/<script(?![^>]*src=)[^>]*>([\s\S]*?)<\/script>/g))new vm.Script(m[1]);
const extract=(a,b)=>{const i=h.indexOf(a),j=h.indexOf(b,i);assert(i>=0&&j>i);return h.slice(i,j);};
const snippet=extract('const defaultArtist=', 'function menuAtmosphereReady')+extract('function loadPlayerName64(', '\nconst qualityName=') ;
const storage=new Map([['teeter.arena.063.opt',JSON.stringify({playerName:'Tester',quality:100,gameplayCamera:'orbit',music:false,artists:[{body:99}],environments:{city:{weather:'clear',time:'night'}}})],['teeter.career.v1',JSON.stringify({'["Tester"]':{artistLevel:35,completed:3}})]]);
const localStorage={getItem:k=>storage.get(k)??null,setItem:(k,v)=>storage.set(k,v)};
const ctx=vm.createContext({localStorage,structuredClone,storageKey:'teeter.profile.v1',clamp:(v,m)=>Math.max(0,Math.min(m,v)),local62:k=>JSON.parse(localStorage.getItem(k)||'{}')});
vm.runInContext(snippet,ctx);
const state=()=>JSON.parse(vm.runInContext('JSON.stringify(prefs)',ctx));
let p=state();assert.equal(p.playerName,'Tester');assert.equal(p.quality,25);assert.equal(p.gameplayCamera,'dynamic');assert.equal(p.artists[0].body,50);assert.equal(p.artists[0].level,0);assert.equal(p.music,true);assert.equal(p.environments.city.weather,'storm');
vm.runInContext("prefs.environments.city.weather='clear';prefs.mode='career';prefs.quality=99;prefs.playerName='Tester';save()",ctx);
const city=JSON.parse(vm.runInContext('JSON.stringify(scenePrefs(1))',ctx));assert.equal(city.environment.weather,'clear');assert.equal(city.artists[0].level,35);assert.deepEqual(JSON.parse(storage.get('teeter.profile.v1')),{playerName:'Tester'});
assert.equal(state().artists[0].level,0);
assert(h.includes('teeter.pb.v1'));assert(h.includes('teeter.career.v1'));assert(!h.includes('audioBContinue'));assert(h.includes('>START GAME</button>'));assert(!h.includes('AUDIO B · SOUND FIRST'));
console.log('0.64 defaults/profile/scene configuration checks passed');

const audioSrc=extract('function audioPrefs64(', '\nfunction syncSoundControls(');
const c2=vm.createContext({masterMuted64:false,interrupted65:false,window:{teeterMenuAudio:{prefs:p=>c2.last=p}}});vm.runInContext(audioSrc,c2);
vm.runInContext('audioPrefs64({music:true,sfx:true,musicVolume:41,sfxVolume:62})',c2);assert.equal(c2.last.music,true);
vm.runInContext('masterMuted64=true;audioPrefs64({music:true,sfx:true,musicVolume:41,sfxVolume:62})',c2);assert.equal(c2.last.music,false);assert.equal(c2.last.sfx,false);assert.equal(c2.last.musicVolume,41);assert.equal(c2.last.sfxVolume,62);
vm.runInContext('masterMuted64=false;audioPrefs64({music:true,sfx:false,musicVolume:41,sfxVolume:62})',c2);assert.equal(c2.last.music,true);assert.equal(c2.last.sfx,false);
assert(!h.includes('onclick=enableSound'));console.log('master mute preserves individual channel preferences and volume');

const audio64=fs.readFileSync('audio-065.js','utf8');new vm.Script(audio64);assert(h.includes('src="../audio-065.js"'));assert(audio64.includes('bus.gain.cancelScheduledValues(t);bus.gain.value=value;'));assert(audio64.includes("if(!enabled.sfx||!audio||audio.state!=='running')return;"));

vm.runInContext('interrupted65=true;audioPrefs64({music:true,sfx:true,musicVolume:41,sfxVolume:62})',c2);assert.equal(c2.last.music,false);assert.equal(c2.last.sfx,false);assert(h.includes('g.restoreAudio(prefs.sfxVolume)'));assert(h.includes('forceNext65=true;interrupted65=!masterMuted64'));assert(h.includes("window.addEventListener('pagehide',leaveSound65)"));for(const path of ['arena-play-065-audio.html','environment-lab/shibuya-play-065-audio.html','environment-lab/island-play-065-audio.html']){const s=fs.readFileSync(path,'utf8');assert(s.includes('async restoreAudio('));assert(s.includes('gameSfxBus.gain.value=0;'));}
