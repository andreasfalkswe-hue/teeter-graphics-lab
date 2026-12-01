import assert from 'node:assert/strict';
import {chromium,webkit} from 'playwright';
const origin='http://127.0.0.1:8765/';
const versions=['arena-062-audio-b.html','arena-063-opt.html'];
const waitMenu=page=>page.waitForFunction(()=>window.menuLab.state().ready&&!window.menuLab.state().busy&&window.menuLab.state().intro==='done',{}, {timeout:180000});
const waitGame=page=>page.waitForFunction(()=>{const g=window.menuLab.state().session?.game;return g?.playing&&!g.intro}, {}, {timeout:90000});
async function open(page,file){
 await page.goto(origin+file);
 await page.locator('#soundStart').tap();
 await page.waitForFunction(()=>{const a=window.teeterMenuAudio.state();return a.started&&a.context==='running'&&a.beat>=2&&a.musicGain>0}, {}, {timeout:20000});
 assert.equal(await page.locator('#stage iframe').count(),0);
 assert.equal(await page.evaluate(()=>typeof window.teeterScoring),'undefined');
 assert.equal(await page.evaluate(()=>window.teeterMenuAudio.state().startCount),1);
}
for(const [name,engine] of [['WebKit',webkit],['Chromium',chromium]]){
 const browser=await engine.launch(name==='Chromium'?{args:['--enable-webgl','--use-angle=swiftshader','--enable-unsafe-swiftshader']}:{}); 
 try{
  for(const file of versions){
   const page=await browser.newPage({viewport:{width:390,height:844},hasTouch:true,isMobile:true});
   const errors=[];page.on('pageerror',e=>errors.push(String(e)));
   try{
    await open(page,file);
    console.log(name,file,'audio-first stage passed');
    if(name==='WebKit')continue;
    const start=Date.now();await page.locator('#audioBContinue').tap();await waitMenu(page);
    const menuMs=Date.now()-start;
    assert.equal(await page.evaluate(()=>window.teeterMenuAudio.state().startCount),1);
    const candidate=file.includes('063');
    for(let i=0;i<(candidate?3:1);i++){
     if(i>0){await page.locator('#next').tap();await page.waitForFunction(i=>window.menuLab.state().index===i&&!window.menuLab.state().busy,i,{timeout:180000});}
     const launch=Date.now();await page.locator('#enter').tap();await waitGame(page);
     const enterMs=Date.now()-launch;
     await page.waitForTimeout(1400);
     const game=await page.evaluate(()=>window.menuLab.state().session);
     assert.equal(game.game.audio,'running');
     assert.ok(game.game.sfxGain>0);
     assert.equal(await page.evaluate(()=>window.teeterMenuAudio.state().context),'running');
     if(candidate){assert.equal(game.scoreCalls63,1);assert.equal(game.game.performance62.events.length,0);}
     console.log(JSON.stringify({version:file,environment:game.game.environment,menuMs,enterMs,frameTiming:game.game.performance,scoreCalls:game.scoreCalls63}));
     await page.locator('#gameRetry').tap();await waitGame(page);
     assert.equal(await page.evaluate(()=>window.menuLab.state().session.game.performance62.events.length),0);
     await page.locator('#gameExit').tap();await page.waitForFunction(()=>window.menuLab.state().launchPhase==='menu'&&!window.menuLab.state().busy,{}, {timeout:180000});
     assert.equal(await page.evaluate(()=>window.teeterMenuAudio.state().startCount),1);
    }
    assert.deepEqual(errors,[]);
   }finally{await page.close();}
  }
 }finally{await browser.close();}
}
