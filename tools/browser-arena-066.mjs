import assert from 'node:assert/strict';
import {chromium} from 'playwright';
const url='http://127.0.0.1:8765/arena-066-career-test.html';
const browser=await chromium.launch({args:['--enable-webgl','--use-angle=swiftshader','--enable-unsafe-swiftshader']});
const page=await browser.newPage({viewport:{width:390,height:844},hasTouch:true,isMobile:true});
const errors=[];page.on('pageerror',e=>{errors.push(String(e));console.log('PAGE ERROR',String(e))});
const state=()=>page.evaluate(()=>window.menuLab.state());
const waitMenu=()=>page.waitForFunction(()=>window.menuLab.state().ready&&!window.menuLab.state().busy&&window.menuLab.state().intro==='done',{}, {timeout:180000});
const waitGame=()=>page.waitForFunction(()=>{const g=window.menuLab.state().session?.game;return g?.playing&&!g.intro}, {}, {timeout:90000});
async function open(){await page.goto(url);await page.locator('#soundStart').tap();await waitMenu();}
async function select(i){await page.locator('#dots button').nth(i).tap();await page.waitForFunction(i=>window.menuLab.state().index===i&&!window.menuLab.state().busy,i,{timeout:180000});}
async function id(name){await page.locator('#settingsOpen').tap();await page.locator('#playerName').fill(name);await page.locator('#done').tap();await page.locator('#settings').waitFor({state:'hidden'});}
try{
 await page.addInitScript(()=>{if(window!==top||localStorage.getItem('teeter.test066.seed'))return;localStorage.setItem('teeter.test066.seed','1');localStorage.setItem('teeter.careerTest066.players',JSON.stringify({near:{xp:950,completed:8,pb:{}},advanced:{xp:3000,completed:30,pb:{}}}));});
 await open();
 assert.equal(await page.locator('#mode button').count(),2);
 assert.equal((await state()).preferences.mode,'career');
 assert.equal((await state()).career066.record.xp,0);
 assert.equal((await state()).audio.context,'running');
 await select(1);
 assert.equal((await state()).career066.locked,true);
 assert.equal(await page.locator('#enter').isDisabled(),true);
 assert.equal(await page.locator('#stage iframe').getAttribute('data-locked'),'true');
 await page.locator('#mode [data-mode=free]').tap();
 assert.equal(await page.locator('#enter').isDisabled(),true);
 await select(2);
 assert.equal((await state()).career066.locked,true);
 await id('advanced');
 assert.equal((await state()).career066.record.xp,3000);
 assert.equal(await page.locator('#enter').isEnabled(),true);
 await id('near');
 assert.equal(await page.locator('#enter').isDisabled(),true);
 await select(0);
 await page.locator('#mode [data-mode=career]').tap();
 await page.locator('#enter').tap();await waitGame();
 assert.equal((await state()).session.game.mode,'career');
 assert.equal(await page.locator('#xpHUD66').isVisible(),true);
 assert.equal((await state()).session.game.audio,'running');
 // Inject only the result feed in the isolated browser, not a physical 60-second run.
 const expected=await page.evaluate(()=>{
  const g=document.querySelector('#stage iframe').contentWindow.integratedGame,orig=g.hudState.bind(g);
  const events=Array.from({length:10},(_,i)=>({t:i+1,artist:i%2,f:i%2?0:1,p:'tuck',w:0,transfer:false,crash:false}));
  const r=window.teeterScoring.score(events,60),gain=window.teeterCareer.xp(r);
  g.hudState=()=>({...orig(-1),performance62:{elapsed:60,done:true,events,assisted:false}});
  return {gain,score:window.teeterCareer.visible(r.total)};
 });
 await page.locator('#result62').waitFor({state:'visible',timeout:30000});
 assert.equal(await page.locator('#resultScore66').textContent(),expected.score);
 assert.match(await page.locator('#careerResult').textContent(),/UNLOCKED: SHIBUYA/);
 const saved=(await state()).career066.record;
 assert.equal(saved.xp,950+expected.gain);
 await page.waitForTimeout(1400);
 assert.equal((await state()).career066.record.xp,saved.xp);
 await page.locator('#resultMenu').tap();await waitMenu();await select(1);
 assert.equal(await page.locator('#enter').isEnabled(),true);
 await page.waitForFunction(()=>document.querySelector('#stage iframe').dataset.locked==='false');
 await page.locator('#mode [data-mode=free]').tap();await page.locator('#enter').tap();await waitGame();
 assert.equal((await state()).session.game.mode,'free');
 assert.equal(await page.locator('#performanceHUD').isVisible(),false);
 await page.locator('#gameExit').tap();await waitMenu();
 assert.equal((await state()).career066.record.xp,saved.xp);
 await id('other');
 assert.equal((await state()).career066.record.xp,0);
 assert.equal(await page.locator('#enter').isDisabled(),true);
 await id('near');
 assert.equal((await state()).career066.record.xp,saved.xp);
 await open();
 assert.equal((await state()).career066.record.xp,saved.xp);
 assert.equal((await state()).preferences.playerName,'near');
 assert.deepEqual(errors,[]);
 console.log('PASS: actual 3D menu navigation, lock in both modes, separate local player IDs, actual Career and Free start, injected result XP/PB, one award, unlock, reload persistence. Physical 60-second play not tested.');
}finally{await browser.close();}
