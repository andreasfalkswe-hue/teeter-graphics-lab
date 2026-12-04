import assert from 'node:assert/strict';
import {chromium,webkit} from 'playwright';
const engine=process.argv[2]==='webkit'?webkit:chromium;
const browser=await engine.launch({headless:true,args:engine===chromium?['--use-gl=angle','--use-angle=swiftshader','--enable-unsafe-swiftshader']:[]});
const p=await browser.newPage({viewport:{width:402,height:874},deviceScaleFactor:2,hasTouch:true,reducedMotion:'reduce'});
const errs=[];p.on('pageerror',e=>errs.push(String(e)));
try{
 await p.goto('http://127.0.0.1:8765/arena-orientation-003.html');
 await p.locator('[data-orientation001=landscape]').click();assert(await p.locator('#soundStart').isEnabled());assert.match(await p.locator('#soundStart').innerText(),/PORTRAIT/);
 await p.setViewportSize({width:874,height:402});await p.waitForFunction(()=>document.querySelector('#soundStart').textContent==='START GAME');
 await p.setViewportSize({width:402,height:874});await p.waitForFunction(()=>document.querySelector('#soundStart').textContent==='START IN PORTRAIT');await p.locator('#soundStart').click();
 await p.waitForFunction(()=>window.menuLab?.state().intro==='done'&&window.menuLab?.state().ready&&!window.menuLab?.state().busy,{},{timeout:90000});
 await p.setViewportSize({width:874,height:402});await p.locator('#enter').click();
 await p.waitForFunction(()=>window.menuLab.state().launchPhase==='playing',{},{timeout:90000});
 const frame=p.frames().find(f=>f.url().includes('arena-play-orientation-003.html'));assert(frame);
 await frame.waitForFunction(()=>window.integratedGame.hudState().playing&&!window.integratedGame.hudState().intro,{},{timeout:90000});
 await frame.waitForFunction(()=>{const s=window.orientationScene001.state();return s.viewDistance<9.2&&s.cameraPosition.every(Number.isFinite)},{},{timeout:15000});
 const hud=await p.evaluate(()=>{const r=document.querySelector('#performanceHUD').getBoundingClientRect();return {right:r.right,visible:r.height>0,xp:getComputedStyle(document.querySelector('#xpHUD66')).display,clock:getComputedStyle(document.querySelector('#perfClock')).display};});
 assert(hud.visible&&hud.right<874*.30&&hud.xp==='none'&&hud.clock!=='none',JSON.stringify(hud));
 await p.screenshot({path:'orientation003-'+process.argv[2]+'-landscape.png'});
 await p.setViewportSize({width:402,height:874});await frame.waitForFunction(()=>!window.orientationScene001.state().landscape);
 assert.notEqual(await p.locator('#xpHUD66').evaluate(el=>getComputedStyle(el).display),'none');
 await p.screenshot({path:'orientation003-'+process.argv[2]+'-portrait.png'});
 await p.locator('#gameExit').click();await p.waitForFunction(()=>window.menuLab.state().launchPhase==='menu'&&!window.menuLab.state().busy,{},{timeout:90000});
 assert.deepEqual(errs,[]);console.log('003 startup mismatch, rotation, compact HUD, dynamic distance, portrait restore and exit passed');
}finally{await browser.close()}
