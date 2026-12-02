import {chromium} from 'playwright';
import fs from 'node:fs';
import assert from 'node:assert/strict';
const browser=await chromium.launch({args:['--enable-webgl','--use-angle=swiftshader','--enable-unsafe-swiftshader']});
fs.mkdirSync('cog-results',{recursive:true});
try{
 const page=await browser.newPage({viewport:{width:720,height:920},deviceScaleFactor:1});
 const errors=[];page.on('pageerror',e=>errors.push(String(e)));
 await page.goto('http://127.0.0.1:8765/rotation-review-004-cog.html');
 await page.waitForFunction(()=>window.cogLab?.ready(),null,{timeout:90000});
 const report={};
 for(const style of ['tuck','pike'])for(const turns of ['1','2','3']){
 await page.selectOption('#style',style);await page.selectOption('#turns',turns);
 const result=await page.evaluate(()=>window.cogLab.measure());
 for(const sex of ['female','male']){
 const m=result[sex];assert.ok(Number.isFinite(m.maxFixedCm)&&m.maxFixedCm>1,sex+' nonzero baseline');
 assert.ok(m.maxCorrectedCm<.01,sex+' residual');assert.ok(m.endpointDeltaCm<.0001,sex+' endpoints');
 assert.ok(m.rows.every(x=>Number.isFinite(x.a)&&Number.isFinite(x.b)&&x.b<=x.a+.0001),'finite improvement');
 }report[style+'-'+turns]=result;
 }
 await page.selectOption('#style','tuck');await page.selectOption('#turns','1');await page.selectOption('#artist','female');
 for(const mode of ['fixed','cog']){
 await page.selectOption('#comp',mode);
 for(let i=0;i<60;i++){
 const u=i/59;await page.locator('#phase').evaluate((el,u)=>{el.value=Math.round(u*100);el.dispatchEvent(new Event('input',{bubbles:true}));},u);
 await page.evaluate(()=>new Promise(r=>requestAnimationFrame(()=>requestAnimationFrame(r))));
 await page.locator('#stage').screenshot({path:'cog-results/'+mode+'-'+String(i).padStart(3,'0')+'.png'});
 }
 }
 fs.writeFileSync('cog-results/report.json',JSON.stringify(report,null,2));assert.deepEqual(errors,[]);
 console.log(JSON.stringify(Object.fromEntries(Object.entries(report).map(([k,v])=>[k,Object.fromEntries(Object.entries(v).map(([sex,{rows,...m}])=>[sex,m]))]))));
}finally{await browser.close();}
