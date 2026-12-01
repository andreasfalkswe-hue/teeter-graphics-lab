import assert from 'node:assert/strict';
import {chromium,webkit} from 'playwright';
const url='http://127.0.0.1:8765/arena-064-defaults.html';
const waitMenu=page=>page.waitForFunction(()=>window.menuLab.state().ready&&!window.menuLab.state().busy&&window.menuLab.state().intro==='done',{}, {timeout:180000});
const waitGame=page=>page.waitForFunction(()=>{const g=window.menuLab.state().session?.game;return g?.playing&&!g.intro}, {}, {timeout:90000});
const state=page=>page.evaluate(()=>window.menuLab.state());
const defaults=p=>{assert.equal(p.quality,25);assert.equal(p.gameplayCamera,'dynamic');assert.equal(p.music,true);assert.equal(p.sfx,true);assert.equal(p.musicVolume,75);assert.equal(p.sfxVolume,75);assert.equal(p.artists[0].body,50);assert.equal(p.artists[0].height,60);assert.equal(p.artists[1].height,40);assert.equal(p.artists[0].level,0);assert.equal(p.environments.city.weather,'storm');assert.equal(p.environments.island.weather,'clear');assert.equal(p.environments.island.time,'day');};
async function tapStart(page){await page.goto(url);await page.locator('#soundStart').tap();await page.waitForFunction(()=>{const a=window.teeterMenuAudio.state();return a.started&&a.context==='running'&&a.beat>=2&&a.musicGain>0}, {}, {timeout:30000});assert.equal(await page.locator('#audioBContinue').count(),0);assert.equal((await state(page)).audio.startCount,1);}
async function settings(page){await page.locator('#settingsOpen').tap();await page.locator('#settings').waitFor({state:'visible'});}
async function done(page){await page.locator('#done').tap();await page.locator('#settings').waitFor({state:'hidden'});}
for(const [name,engine] of [['WebKit',webkit],['Chromium',chromium]]){
 const browser=await engine.launch(name==='Chromium'?{args:['--enable-webgl','--use-angle=swiftshader','--enable-unsafe-swiftshader']}:{}); 
 try{
  const page=await browser.newPage({viewport:{width:390,height:844},hasTouch:true,isMobile:true});
  await page.addInitScript(()=>{if(localStorage.getItem('teeter.test.seed'))return;localStorage.setItem('teeter.test.seed','1');localStorage.setItem('teeter.arena.063.opt',JSON.stringify({playerName:'Legacy Tester',quality:99,gameplayCamera:'orbit',music:false,artists:[{body:90}],environments:{city:{weather:'clear',time:'night'}}}));localStorage.setItem('teeter.pb.063.opt',JSON.stringify({'["Legacy Tester","arena","competition"]':123}));localStorage.setItem('teeter.career.063.opt',JSON.stringify({'["Legacy Tester"]':{completed:2}}));});
  const errors=[];page.on('pageerror',e=>errors.push(String(e)));
  await tapStart(page);defaults((await state(page)).preferences);assert.equal((await state(page)).preferences.playerName,'Legacy Tester');assert.equal(await page.evaluate(()=>JSON.parse(localStorage.getItem('teeter.pb.v1'))['["Legacy Tester","arena","competition"]']),123);
  console.log(name,'one-tap audio and defaults passed');
  if(name==='WebKit'){await page.close();continue;}
  await waitMenu(page);
  await settings(page);await page.locator('#playerName').fill('64 Tester');await page.locator('#quality').evaluate(el=>{el.value='40';el.dispatchEvent(new Event('input',{bubbles:true}));});await page.locator('#gameplayCamera [data-camera=orbit]').tap();await done(page);
  assert.equal((await state(page)).preferences.quality,40);assert.equal((await state(page)).preferences.gameplayCamera,'orbit');
  await tapStart(page);await waitMenu(page);defaults((await state(page)).preferences);assert.equal((await state(page)).preferences.playerName,'64 Tester');assert.deepEqual(await page.evaluate(()=>JSON.parse(localStorage.getItem('teeter.profile.v1'))),{playerName:'64 Tester'});
  for(let i=0;i<3;i++){
   if(i){await page.locator('#next').tap();await page.waitForFunction(i=>window.menuLab.state().index===i&&!window.menuLab.state().busy,i,{timeout:180000});}
   if(i===1){await settings(page);await page.locator('#weather [data-value=clear]').tap();await page.locator('#timeOfDay [data-time=night]').tap();await done(page);await page.waitForFunction(()=>{const c=window.menuLab.state().scene.climate;return c.weatherMode==='clear'&&c.timeMode==='night';},{},{timeout:30000});}
   await page.locator('#enter').tap();await waitGame(page);
   let g=(await state(page)).session.game;assert.equal(g.gameplayCamera,'dynamic');assert.equal(g.audio,'running');
   if(i===1){assert.equal(g.climate.weatherMode,'clear');assert.equal(g.climate.timeMode,'night');}
   const beat=(await state(page)).audio.beat;
   await page.locator('#audioUnlock').tap();await page.waitForFunction(()=>{const s=window.menuLab.state();return s.masterMuted&&s.audio.musicGain===0&&s.audio.sfxGain===0&&!s.session.game.sfx;},{},{timeout:15000});
   await page.waitForTimeout(600);
   await page.locator('#audioUnlock').tap();await page.waitForFunction(()=>{const s=window.menuLab.state();return !s.masterMuted&&s.audio.musicGain>0&&s.session.game.sfx&&s.session.game.sfxGain>0;},{},{timeout:15000});
   const audio=(await state(page)).audio;assert.equal(audio.startCount,1);assert.ok(audio.beat>=beat);assert.equal(audio.musicVolume,75);assert.equal(audio.sfxVolume,75);
   await page.locator('#gameRetry').tap();await waitGame(page);
   await page.locator('#gameExit').tap();await waitMenu(page);
   console.log('Chromium environment',i,'dynamic, climate, mute/unmute and retry passed');
  }
  await tapStart(page);await waitMenu(page);defaults((await state(page)).preferences);assert.equal((await state(page)).preferences.playerName,'64 Tester');assert.deepEqual(errors,[]);
  await page.close();
 }finally{await browser.close();}
}
