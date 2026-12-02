import assert from 'node:assert/strict';
import {chromium} from 'playwright';
const env=process.argv[2];assert.ok(['inferno','savanna-heights','snow-summit'].includes(env));
const browser=await chromium.launch({args:['--enable-webgl','--use-angle=swiftshader','--enable-unsafe-swiftshader']});
const page=await browser.newPage({viewport:{width:390,height:844},hasTouch:true,isMobile:true});
const errors=[];page.on('pageerror',e=>errors.push(String(e)));page.on('console',m=>{if(m.type()==='error')console.log('CONSOLE',m.text());});
try{
 await page.goto('http://127.0.0.1:8765/environment-lab/'+env+'-002.html');
 await page.waitForFunction(()=>(window.environmentLab??window.snowSummit)?.state().playing,{}, {timeout:180000});
 assert.equal(await page.locator('#touchLayer').isVisible(),true);
 assert.equal(await page.locator('#alpineLoading').isVisible(),false);
 await page.locator('#alpineCamera').selectOption('classic');
 await page.waitForFunction(()=>(window.environmentLab??window.snowSummit).state().camera==='classic');
 await page.locator('#alpineWeather').selectOption('storm');
 await page.waitForFunction(()=>{const s=(window.environmentLab??window.snowSummit).state();return (s.intensity??s.dusty??s.snowIntensity)>.85;},{},{timeout:90000});
 if(env==='snow-summit'){await page.locator('#localSnow002').fill('0');await page.waitForFunction(()=>window.snowSummit.state().flakes===0);await page.locator('#localSnow002').fill('100');await page.waitForFunction(()=>window.snowSummit.state().flakes>1000);}
 await page.screenshot({path:env+'-storm.png',timeout:60000});
 await page.locator('#alpineWeather').selectOption('clear');
 await page.waitForFunction(()=>{const s=(window.environmentLab??window.snowSummit).state();return (s.intensity??s.dusty??s.snowIntensity)<.35;},{},{timeout:90000});
 const cdp=await page.context().newCDPSession(page);
 await cdp.send('Input.dispatchTouchEvent',{type:'touchStart',touchPoints:[{x:290,y:510,id:1}]});
 await cdp.send('Input.dispatchTouchEvent',{type:'touchMove',touchPoints:[{x:290,y:620,id:1}]});
 await page.waitForFunction(()=>window.arena49.state().phase==='air'||window.arena49.state().count>0,{}, {timeout:60000});
 await cdp.send('Input.dispatchTouchEvent',{type:'touchEnd',touchPoints:[]});
 await page.waitForFunction(()=>window.arena49.state().count>=1,{}, {timeout:60000});
 assert.deepEqual(errors,[]);
 await page.screenshot({path:env+'-clear.png',timeout:60000});
 console.log('PASS',JSON.stringify(await page.evaluate(()=>(window.environmentLab??window.snowSummit).state())));
}finally{await browser.close();}
