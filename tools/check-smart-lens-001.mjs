import { chromium,webkit } from 'playwright';
import assert from 'node:assert/strict';
const engine=process.argv[2]==='webkit'?webkit:chromium;
const browser=await engine.launch({headless:true});
try{
const context=await browser.newContext({viewport:{width:390,height:844},deviceScaleFactor:3,hasTouch:true,isMobile:true});
const page=await context.newPage();const errors=[];page.on('pageerror',e=>errors.push(String(e)));
await page.goto('http://127.0.0.1:8765/menu-lab/smart-lens-001.html');
const active=()=>page.locator('.setting.active');
await active().waitFor();assert.equal(await active().count(),1);
const scrollTo=async id=>{await page.evaluate(id=>{const s=document.querySelector('#scroll'),r=document.querySelector('[data-id="'+id+'"]');s.scrollTop+=r.getBoundingClientRect().top+r.offsetHeight/2-s.getBoundingClientRect().top-s.clientHeight/2},id);await page.waitForFunction(id=>document.querySelector('.setting.active')?.parentElement.dataset.id===id,id)};
await scrollTo('sensitivity');await page.waitForTimeout(200);const focused=page.locator('[data-id=sensitivity] .setting');const bounds=await focused.boundingBox();const normal=await page.locator('[data-id=brightness] .setting').boundingBox();assert(bounds.width>normal.width*1.1);assert(bounds.height>normal.height*1.15);
const slider=page.locator('#field-sensitivity');const box=await slider.boundingBox();await page.touchscreen.tap(box.x+box.width*.8,box.y+box.height/2);assert(Number(await slider.inputValue())>60);assert.equal(await active().count(),1);
await page.locator('#lensToggle').click();assert.equal(await active().count(),0);assert.equal(await page.locator('#lensToggle').getAttribute('aria-checked'),'false');await page.reload();assert.equal(await page.locator('#lensToggle').getAttribute('aria-checked'),'false');await page.locator('#lensToggle').click();
await page.locator('#advanced').click();await scrollTo('height');await page.locator('#field-height').focus();await page.keyboard.press('ArrowRight');assert.equal(await page.locator('#field-height').inputValue(),'180');await scrollTo('diagnostics');await page.locator('#field-diagnostics').click();assert.equal(await page.locator('#field-diagnostics').getAttribute('aria-checked'),'true');
await page.locator('#done').click();assert(await page.locator('#home').isVisible());await page.locator('#open').click();assert(await page.locator('#panel').isVisible());assert.equal(await page.locator('#field-height').inputValue(),'180');
await page.setViewportSize({width:844,height:390});await scrollTo('partner');assert(await page.locator('#done').isVisible());await page.locator('#reset').click();assert.equal(await page.locator('#field-height').inputValue(),'179');assert.deepEqual(errors,[]);await page.screenshot({path:'smart-lens-'+process.argv[2]+'.png'});console.log('Smart Lens pass: scroll focus, scale, touch, toggle persistence, advanced, close/reopen, landscape, reset');
}finally{await browser.close()}
