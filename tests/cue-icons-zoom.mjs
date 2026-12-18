// Actual browser zoom via a temporary local-only Chromium extension, not CSS scaling.
import assert from 'node:assert/strict';
import {initialState,serializeState} from '../dist/core.js';
import {writeFile,mkdtemp,rm} from 'node:fs/promises';
import {createRequire} from 'node:module';
import {tmpdir} from 'node:os';
import {join} from 'node:path';
const require=createRequire(import.meta.url);
const {chromium}=require(process.env.PLAYWRIGHT_MODULE||'playwright');
const base=process.env.BASE_URL||'http://127.0.0.1:8080/';
const url=new URL(base);
assert.ok(url.protocol==='http:'&&['127.0.0.1','localhost'].includes(url.hostname),'Zoom extension is restricted to local testing');
const root=await mkdtemp(join(tmpdir(),'stemtape-cue-icons-zoom-'));
const ext=root,profile=join(root,'profile');
await writeFile(join(ext,'manifest.json'),JSON.stringify({manifest_version:3,name:'Local StemTape zoom check',version:'1.0',permissions:['tabs'],host_permissions:[`${url.origin}/*`],background:{service_worker:'background.js'}}));
await writeFile(join(ext,'background.js'),'chrome.runtime.onInstalled.addListener(() => {});');
const context=await chromium.launchPersistentContext(profile,{channel:'chromium',headless:true,viewport:null,args:['--window-size=1440,1100',`--disable-extensions-except=${ext}`,`--load-extension=${ext}`]});
try{
 const worker=context.serviceWorkers()[0]||await context.waitForEvent('serviceworker'),page=await context.newPage();await page.goto(base);await page.evaluate(()=>document.fonts.ready);
 const zoom=await worker.evaluate(async origin=>{const tabs=await chrome.tabs.query({url:`${origin}/*`});for(const tab of tabs)await chrome.tabs.setZoom(tab.id,2);return chrome.tabs.getZoom(tabs.at(-1).id)},url.origin);assert.equal(zoom,2);await page.waitForFunction(()=>innerWidth===720&&devicePixelRatio===2);
 const cdp=await context.newCDPSession(page);const shot=async name=>{const data=await cdp.send('Page.captureScreenshot',{format:'png',fromSurface:true});await writeFile(`artifacts/cue-icons-zoom-200-${name}.png`,Buffer.from(data.data,'base64'));};
 const fixture=initialState(),e=fixture.events[0];fixture.active=e.id;e.layout.width=68;e.layout.length=110;
 e.rows.distance=e.rows.distance.slice(0,3);e.rows.distance.forEach((r,i)=>{r.symbol=['crown','flag','checkered'][i];r.cells[e.columns[1].id]=['KOM / QOM','Checkpoint','Finish'][i];});
 await page.evaluate(raw=>localStorage.setItem('stemtape.v1',raw),serializeState(fixture));await page.reload();
 for(const theme of ['light','dark']){
  await page.locator(`button[data-theme=${theme}]`).click();await page.locator('button[data-tab=edit]').click();
  const cue=page.locator('#editor-rows .symbol-button').first();await cue.click();
  const crown=page.getByRole('button',{name:'Crown',exact:true});await crown.focus();await page.keyboard.press('Tab');await page.keyboard.press('Shift+Tab');
  assert.equal(await crown.evaluate(n=>n===document.activeElement&&n.matches(':focus-visible')),true);
  assert.equal(await page.locator('#dialog').evaluate(n=>n.scrollWidth>n.clientWidth+1),false);await crown.scrollIntoViewIfNeeded();await shot(`picker-${theme}`);
  await page.keyboard.press('Enter');assert.equal(await cue.evaluate(n=>n===document.activeElement),true);
  await cue.click();await page.getByRole('button',{name:'Blue',exact:true}).focus();await page.keyboard.press('Enter');
  await cue.click();await page.getByRole('button',{name:'Chequered flag',exact:true}).focus();await page.keyboard.press('Enter');
  assert.equal(await cue.getAttribute('data-symbol'),'checkered');
  await page.locator('#undo').click();assert.equal(await cue.getAttribute('data-symbol'),'crown');await page.locator('#redo').click();
  await page.locator('button[data-tab=preview]').click();
  if(!await page.locator('.more-settings').evaluate(n=>n.open))await page.locator('.more-settings>summary').click();
  await page.locator('#grid').selectOption('full');await page.locator('#fit-width').check();
  await page.locator('#sheet-preview').scrollIntoViewIfNeeded();await shot(`preview-${theme}`);
  assert.equal(await page.locator('#print').isEnabled(),true);assert.equal(await page.evaluate(()=>document.documentElement.scrollWidth>innerWidth),false);
 }
 console.log('PASS: actual Chromium browser zoom 2.0, 720 CSS px/DPR 2, both themes, new icon keyboard selection/focus, colour, Undo/Redo, full grid and fitted preview');
}finally{await context.close();await rm(root,{recursive:true,force:true});}
