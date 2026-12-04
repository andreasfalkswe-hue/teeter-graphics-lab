import assert from 'node:assert/strict';
import { chromium, webkit } from 'playwright';
const engine=process.argv[2]==='webkit'?webkit:chromium;
const browser=await engine.launch({headless:true,args:engine===chromium?['--use-gl=angle','--use-angle=swiftshader','--enable-unsafe-swiftshader']:[]});
const P={width:402,height:874},L={width:874,height:402};
const url='http://127.0.0.1:8765/arena-orientation-001.html';
const wait=async(p,fn)=>p.waitForFunction(fn,{},{timeout:90000});
async function visibleHit(p,id){const el=p.locator('#'+id);await el.scrollIntoViewIfNeeded();const ok=await el.evaluate(e=>{const r=e.getBoundingClientRect(),x=r.x+r.width/2,y=r.y+r.height/2;return x>=0&&y>=0&&x<innerWidth&&y<innerHeight&&e.contains(document.elementFromPoint(x,y))});assert(ok,id+' not hittable');}
async function resize(p,v){await p.setViewportSize(v);await wait(p,()=>window.orientationLab001?.state().actual===(innerWidth>innerHeight?'landscape':'portrait'));await p.waitForTimeout(300);}
try{
 for(const initial of [P,L]){
 const p=await browser.newPage({viewport:initial,deviceScaleFactor:2,hasTouch:true,reducedMotion:'reduce'});const errors=[];p.on('pageerror',e=>errors.push(String(e)));
 await p.goto(url);await p.locator('#soundGate').waitFor({state:'visible'});
 const opposite=initial===P?'landscape':'portrait';await p.locator('[data-orientation001='+opposite+']').click();assert(await p.locator('#soundStart').isDisabled());
 await resize(p,initial===P?L:P);assert(await p.locator('#soundStart').isEnabled());await p.locator('#soundStart').click();
 await wait(p,()=>window.menuLab?.state().intro==='done'&&window.menuLab?.state().ready&&!window.menuLab?.state().busy);
 for(const v of [P,L,P,L]){await resize(p,v);await visibleHit(p,'enter');await visibleHit(p,'settingsOpen');}
 await p.locator('#settingsOpen').click();await p.locator('#advancedToggle').click();await resize(p,P);await visibleHit(p,'locationOpen072');await p.locator('#locationOpen072').click();await resize(p,L);await visibleHit(p,'locationBack072');await p.locator('#locationBack072').click();await visibleHit(p,'done');await p.locator('#done').click();
 await p.locator('#mode button[data-mode=free]').click();await p.locator('#enter').click();
 await wait(p,()=>window.menuLab.state().launchPhase==='playing'&&window.menuLab.state().session?.game?.playing);
 const frame=p.frames().find(f=>f.url().includes('arena-play-orientation-001.html'));assert(frame);
 await frame.waitForFunction(()=>window.integratedGame.hudState().playing&&!window.integratedGame.hudState().intro,{},{timeout:90000});
 for(const v of [P,L,P]){
 await p.mouse.move(110,Math.round((await p.viewportSize()).height*.68));await p.mouse.down();
 await frame.waitForFunction(()=>window.orientationScene001.state().hands.some(h=>h.id!==null),{},{timeout:5000});
 await resize(p,v);
 await frame.waitForFunction(()=>{const s=window.orientationScene001.state();return s.hands.every(h=>h.id===null&&h.value===0&&h.dx===0)&&Math.abs(s.aspect-innerWidth/innerHeight)<.001},{},{timeout:5000});
 await p.mouse.up();await visibleHit(p,'gameExit');
 await p.mouse.move(110,Math.round(v.height*.68));await p.mouse.down();await frame.waitForFunction(()=>window.orientationScene001.state().hands[0].id!==null,{},{timeout:5000});await p.mouse.up();
 await p.screenshot({path:'orientation-'+process.argv[2]+'-'+initial.width+'-'+v.width+'.png'});
 }
 await p.locator('#gameExit').click();await wait(p,()=>window.menuLab.state().launchPhase==='menu'&&!window.menuLab.state().busy);await visibleHit(p,'enter');assert.deepEqual(errors,[]);await p.close();
 }
}finally{await browser.close()}
console.log('orientation gate, menu/settings, held pointer cancellation, fresh pointer, projection and Exit passed');
