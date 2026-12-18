// Run against an unchanged local v0.10.1 server; never against a public site.
import assert from 'node:assert/strict';
import {createRequire} from 'node:module';
import {initialState,clone,uid,serializeState} from '../dist/core.js';
import {presetChange} from '../dist/preset-actions.js';
const base=process.env.STEMTAPE_PREVIOUS_BASE;
if(!base)throw Error('Set STEMTAPE_PREVIOUS_BASE to an unchanged local v0.10.1 server.');
const url=new URL(base);assert.ok(url.protocol==='http:'&&['127.0.0.1','localhost'].includes(url.hostname));
const {chromium}=createRequire(import.meta.url)(process.env.PLAYWRIGHT_MODULE||'playwright');
let state=initialState();state.active=state.events[0].id;
state=presetChange(state,'new',{name:'Rollback preset'});
state.presets[0].previous={name:'Previous',event:clone(state.presets[0].event)};
const safe=serializeState(state),browser=await chromium.launch(),context=await browser.newContext(),page=await context.newPage();
try{
 await page.goto(base);assert.equal(await page.locator('.version').textContent(),'v0.10.1');
 // Complete old plans load without normalization, including both cue modes/presets.
 const unchanged=await page.evaluate(async raw=>{const c=await import('./core.js');return c.serializeState(c.parseState(raw));},safe);
 assert.equal(unchanged,safe);
 for(const symbol of ['crown','checkered'])for(const target of ['active plan','inactive plan','preset','recovery revision']){
  const s=clone(state);let rows;
  if(target==='active plan')rows=s.events[0].rows.distance;
  if(target==='inactive plan'){const e=clone(s.events[0]);e.id=uid();e.name='Other';s.events.push(e);rows=e.rows.distance;}
  if(target==='preset')rows=s.presets[0].event.rows.distance;
  if(target==='recovery revision')rows=s.presets[0].previous.event.rows.distance;
  rows[0].symbol=symbol;const raw=serializeState(s);
  const result=await page.evaluate(async raw=>{try{(await import('./core.js')).parseState(raw);return 'accepted';}catch(e){return e.message;}},raw);
  assert.equal(result,'Invalid symbol.');
  await page.evaluate(raw=>localStorage.setItem('stemtape.v1',raw),raw);await page.reload();
  assert.equal(await page.evaluate(()=>localStorage.getItem('stemtape.v1')),raw);
  assert.match(await page.locator('#dialog-body').textContent(),/unreadable|recovery/i);
  const [download]=await Promise.all([page.waitForEvent('download'),page.getByRole('button',{name:'Export original recovery data',exact:true}).click()]);
  const stream=await download.createReadStream(),chunks=[];for await(const chunk of stream)chunks.push(chunk);
  assert.equal(Buffer.concat(chunks).toString(),raw);
  await page.evaluate(raw=>localStorage.setItem('stemtape.v1',raw),safe);await page.reload();
  await page.locator('#import').click();await page.locator('#file-input').setInputFiles({name:'new-icons.json',mimeType:'application/json',buffer:Buffer.from(raw)});
  await page.getByRole('heading',{name:'Import could not be completed'}).waitFor();
  assert.match(await page.locator('#dialog-body').textContent(),/Invalid symbol/);
  assert.equal(await page.evaluate(()=>localStorage.getItem('stemtape.v1')),safe);
  console.log(`PASS v0.10.1 ${symbol} rejection: ${target}, original recovery download and failed JSON import preserve bytes`);
 }
 for(const symbol of ['crown','checkered']){
  await page.evaluate(raw=>localStorage.setItem('stemtape.v1',raw),safe);await page.reload();
  await page.locator('#import').click();await page.locator('#file-input').setInputFiles({name:'new-icons.csv',mimeType:'text/csv',buffer:Buffer.from(`distance_km,icon,Cue\n10,${symbol},Finish`)});
  await page.getByRole('heading',{name:'Import could not be completed'}).waitFor();
  assert.equal(await page.evaluate(()=>localStorage.getItem('stemtape.v1')),safe);
  assert.match(await page.locator('#dialog-body').textContent(),/icon|symbol/i);
 }
 console.log('PASS: unchanged old plans round-trip byte-for-byte; both new CSV keys reject without changing stored plans');
}finally{await context.close();await browser.close();}
