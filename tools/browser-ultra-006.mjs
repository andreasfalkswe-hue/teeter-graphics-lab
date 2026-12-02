import assert from 'node:assert/strict';
import fs from 'node:fs/promises';
import { chromium } from 'playwright';
const out='test-output/ultra-006';
await fs.mkdir(out,{recursive:true});
const browser=await chromium.launch({args:['--enable-webgl','--use-angle=swiftshader','--enable-unsafe-swiftshader']});
const results=[];
try{
 for(const [name,path] of [['004B','004-play.html?v=b'],['005','005-play.html'],['006','006-play.html']]){
  const context=await browser.newContext({viewport:{width:390,height:844},deviceScaleFactor:2,hasTouch:true,isMobile:true});
  const page=await context.newPage(),errors=[],failed=[],consoleErrors=[];
  page.on('pageerror',e=>errors.push(String(e)));
  page.on('requestfailed',q=>failed.push({url:q.url(),error:q.failure()?.errorText}));
  page.on('console',m=>{if(m.type()==='error')consoleErrors.push(m.text());});
  const begin=Date.now();
  try{
   await page.goto('http://127.0.0.1:8765/ultra-lab/'+path,{waitUntil:'domcontentloaded'});
   await page.waitForFunction(()=>!document.querySelector('#start').disabled||document.querySelector('#status').textContent.startsWith('Fel:'),{}, {timeout:90000});
   assert.equal(await page.locator('#start').isEnabled(),true,await page.locator('#status').textContent());
   const readyMs=Date.now()-begin;
   const start=Date.now();
   await page.locator('#start').tap({timeout:30000});
   await page.waitForFunction(()=>{const g=document.querySelector('#stage').contentWindow.integratedGame.hudState();return g.playing&&!g.intro;},{},{timeout:90000});
   const startMs=Date.now()-start;
   const frame=page.frames().find(f=>f.parentFrame()===page.mainFrame());
   assert.ok(frame);
   const report=await frame.evaluate(async()=>{
    const api=window.integratedGame,layer=document.querySelector('#touchLayer');
    const capture=layer.setPointerCapture;
    // Synthetic pointer events use the real gesture parser. Only capture is stubbed
    // because synthetic pointer IDs cannot be captured by the browser.
    layer.setPointerCapture=()=>{};
    function gesture(side,dy){
     const x=innerWidth*(side===0?.25:.75),y=innerHeight*.72,id=side+11;
     const event=(type,cy)=>new PointerEvent(type,{pointerId:id,pointerType:'touch',clientX:x,clientY:cy,bubbles:true,cancelable:true});
     layer.dispatchEvent(event('pointerdown',y));
     layer.dispatchEvent(event('pointermove',y+dy));
     layer.dispatchEvent(event('pointerup',y+dy));
    }
    const canvas=document.querySelector('canvas'),gl=canvas?.getContext('webgl2');
    const ext=gl?.getExtension('WEBGL_debug_renderer_info');
    const gpu=ext?{vendor:gl.getParameter(ext.UNMASKED_VENDOR_WEBGL),renderer:gl.getParameter(ext.UNMASKED_RENDERER_WEBGL)}:null;
    const d=[],jumps=[],began=performance.now();let prev=0,lastCount=-1,pressCount=-1,kicked=false;
    try{
     await new Promise((resolve,reject)=>{
      function tick(now){
       try{
        const s=window.arena49.state();
        if(prev)d.push(now-prev);prev=now;
        if(s.count!==lastCount){jumps.push({count:s.count,phase:s.phase,energy:s.energy,j:s.j});lastCount=s.count;}
        if(s.count>=6)return resolve();
        if(performance.now()-began>120000)return reject(Error('Six-hop timeout: '+JSON.stringify(s)));
        if(!kicked&&s.phase==='wait'){gesture(s.j,-65);kicked=true;}
        if(s.phase==='press'&&s.count!==pressCount){gesture(s.j,65);gesture(1-s.j,-65);pressCount=s.count;}
        if(s.phase==='failure'||s.phase==='settling')return reject(Error('Unexpected phase: '+JSON.stringify(s)));
        requestAnimationFrame(tick);
       }catch(e){reject(e);}
      }
      requestAnimationFrame(tick);
     });
    }finally{layer.setPointerCapture=capture;api.release();}
    const sorted=[...d].sort((a,b)=>a-b),p=x=>sorted[Math.max(0,Math.ceil(sorted.length*x)-1)]??null,sum=d.reduce((a,b)=>a+b,0);
    return {gpu,userAgent:navigator.userAgent,viewport:[innerWidth,innerHeight],canvas:[canvas.width,canvas.height],samples:d.length,durationMs:sum,fps:d.length*1000/sum,p50:p(.5),p95:p(.95),p99:p(.99),max:sorted.at(-1),over25:d.filter(x=>x>25).length,over50:d.filter(x=>x>50).length,jumps,state:api.state(),patch:window.ultra005??window.ultra006??null};
   });
   await page.screenshot({path:out+'/'+name+'-unmatched.png'});
   await page.locator('#exit').tap();
   await page.waitForFunction(()=>!document.querySelector('#stage').contentWindow.integratedGame.hudState().playing);
   const result={name,readyMs,startMs,...report,errors,failed,consoleErrors};
   results.push(result);console.log('ULTRA_RESULT',JSON.stringify(result));
   assert.equal(report.state.count,6);assert.ok(report.samples>0);assert.deepEqual(errors,[]);
  }catch(e){results.push({name,error:String(e),errors,failed,consoleErrors});console.log('ULTRA_ERROR',name,String(e));}
  finally{await context.close();await fs.writeFile(out+'/results.json',JSON.stringify({browser:browser.version(),note:'Chromium SwiftShader software renderer, one context at a time; six phase-driven straight jumps. Screenshots are unmatched diagnostic frames, not a visual A/B.',results},null,2));}
 }
}finally{await browser.close();}
assert.equal(results.length,3);assert.ok(results.every(x=>!x.error&&x.errors.length===0&&x.state?.count===6),'One or more variants failed');
