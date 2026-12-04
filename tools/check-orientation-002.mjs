import assert from 'node:assert/strict';
import {chromium,webkit} from 'playwright';
const engine=process.argv[2]==='webkit'?webkit:chromium;
const browser=await engine.launch({headless:true,args:engine===chromium?['--use-gl=angle','--use-angle=swiftshader','--enable-unsafe-swiftshader']:[]});
const page=await browser.newPage({viewport:{width:874,height:402},deviceScaleFactor:2,hasTouch:true,reducedMotion:'reduce'});
const errs=[];page.on('pageerror',e=>errs.push(String(e)));
try{
 await page.goto('http://127.0.0.1:8765/arena-orientation-002.html');
 await page.locator('#soundStart').click();
 await page.waitForFunction(()=>window.menuLab?.state().intro==='done'&&window.menuLab?.state().ready&&!window.menuLab?.state().busy,{},{timeout:90000});
 for(const v of [{width:874,height:402},{width:874,height:292},{width:667,height:300},{width:402,height:874},{width:874,height:402}]){
  await page.setViewportSize(v);await page.waitForTimeout(200);
  const a=await page.evaluate(()=>{
   const r=id=>{const el=document.querySelector(id),b=el.getBoundingClientRect();return {x:b.x,y:b.y,w:b.width,h:b.height,bottom:b.bottom,right:b.right,hit:el.contains(document.elementFromPoint(b.x+b.width/2,b.y+b.height/2))}};
   return {career:r('#mode button:first-child'),free:r('#mode button:last-child'),mode:r('#mode'),enter:r('#enter'),how:r('#how68'),settings:r('#settingsOpen'),title:r('#brand'),selector:r('#selector')};
  });
  assert(a.enter.hit&&a.how.hit&&a.settings.hit,JSON.stringify({v,a}));
  if(v.width>v.height){assert(Math.abs(a.career.w-a.free.w)<1);assert(Math.abs(a.mode.w-a.enter.w)<1);assert(Math.abs(a.mode.x-a.enter.x)<1);assert(a.mode.bottom<=a.enter.y);assert(a.enter.bottom<=a.how.y);assert(a.title.bottom<=a.selector.y+1,JSON.stringify({v,a}));}
  await page.screenshot({path:'orientation002-'+process.argv[2]+'-'+v.width+'-'+v.height+'.png'});
 }
 await page.locator('#settingsOpen').click();await page.locator('#settings').waitFor({state:'visible'});await page.locator('#closeSettings').click();
 await page.locator('#mode button[data-mode=free]').click();await page.locator('#enter').click();
 await page.waitForFunction(()=>window.menuLab.state().launchPhase==='playing',{},{timeout:90000});
 await page.locator('#gameExit').click();await page.waitForFunction(()=>window.menuLab.state().launchPhase==='menu'&&!window.menuLab.state().busy,{},{timeout:90000});
 assert.deepEqual(errs,[]);console.log('002 menu layout, short/portrait viewport, settings, start/exit passed');
}finally{await browser.close()}
