import assert from 'node:assert/strict';
import {mkdir} from 'node:fs/promises';
import {initialState,serializeState,clone,SYMBOLS} from '../dist/core.js';
import {ICON_COLOURS} from '../dist/icon-colours.js';

export async function cueIconRegressions(browser,base){
 const engine=browser.browserType().name(),artifact=`artifacts/cue-icons-${engine}`;
 const context=await browser.newContext({viewport:{width:1440,height:1000}});
 const page=await context.newPage(),errors=[];page.on('pageerror',e=>errors.push(e.message));
 const s=initialState(),e=s.events[0];s.active=e.id;
 e.layout={...e.layout,width:68,length:110,grid:'full',fitWidth:true};
 e.rows.distance=e.rows.distance.slice(0,3);
 const keys=['crown','flag','checkered'],labels=['Crown','Flag','Chequered flag'];
 e.rows.distance.forEach((r,i)=>{r.symbol=keys[i];r.cells[e.columns[1].id]=['KOM / QOM','Checkpoint','Finish'][i];});
 const cue=i=>page.locator('#editor-rows .symbol-button').nth(i);
 const seed=async fixture=>{await page.evaluate(raw=>localStorage.setItem('stemtape.v1',raw),serializeState(fixture));await page.reload();await page.evaluate(()=>document.fonts.ready);};
 const edit=async()=>{if(await page.locator('button[data-tab=edit]').isVisible())await page.locator('button[data-tab=edit]').click();};
 const preview=async()=>{if(await page.locator('button[data-tab=preview]').isVisible())await page.locator('button[data-tab=preview]').click();};
 try{
  await mkdir('artifacts',{recursive:true});await page.goto(base);await seed(s);
  await cue(0).click();const options=await page.locator('.option-grid button').allTextContents();
  assert.equal(options.length,SYMBOLS.length);assert.equal(options[0],'None');
  assert.deepEqual(options.slice(1),options.slice(1).sort((a,b)=>a.localeCompare(b,'en',{sensitivity:'base'})));
  for(const name of labels)assert.ok(options.includes(name));assert.equal(options.includes('Finish'),false);
  await page.getByRole('button',{name:'Chequered flag',exact:true}).focus();
  await page.keyboard.press('Tab');await page.keyboard.press('Shift+Tab');
  assert.equal(await page.getByRole('button',{name:'Chequered flag',exact:true}).evaluate(n=>n===document.activeElement&&n.matches(':focus-visible')),true);
  await page.keyboard.press('Enter');
  assert.equal(await cue(0).getAttribute('data-symbol'),'checkered');
  assert.equal(await cue(0).evaluate(n=>n===document.activeElement),true);
  assert.equal(await page.getByLabel('Fuel, row 1',{exact:true}).inputValue(),'KOM / QOM');
  await page.locator('#undo').click();assert.equal(await cue(0).getAttribute('data-symbol'),'crown');
  await page.locator('#redo').click();assert.equal(await cue(0).getAttribute('data-symbol'),'checkered');
  await cue(0).click();await page.getByRole('button',{name:'Crown',exact:true}).click();await page.reload();
  assert.equal(await cue(0).getAttribute('data-symbol'),'crown');
  for(const theme of ['light','dark'])for(const colour of ICON_COLOURS){
   const fixture=clone(s);fixture.theme=theme;for(const row of fixture.events[0].rows.distance)row.iconColour=colour.id;
   await seed(fixture);const artwork=page.locator('#sheet-preview [data-cue-icon]');assert.equal(await artwork.count(),3);
   for(let i=0;i<3;i++)assert.equal(await artwork.nth(i).locator('[data-icon-fill]').count()>0,Boolean(colour.value));
   const checks=artwork.nth(2).locator('path[stroke="none"]:not([data-icon-fill])');
   assert.equal(await checks.count(),1);assert.equal(await checks.getAttribute('fill'),colour.value?'#202426':'currentColor');
   assert.equal(await page.locator('#print').isEnabled(),true);
  }
  for(const mode of ['distance','time'])for(const symbol of ['crown','checkered']){
   const fixture=clone(s),p=fixture.events[0];p.mode=mode;p.rows[mode]=clone(p.rows.distance);
   for(const [i,r] of p.rows[mode].entries()){r.symbol=symbol;r.iconColour='purple';if(mode==='time')r.cells[p.columns[0].id]=(i+1)*30;}await seed(fixture);
   const stored=async()=>JSON.parse(await page.evaluate(()=>localStorage.getItem('stemtape.v1'))).events[0].rows[mode];
   const original=(await stored())[0];await page.getByRole('button',{name:'Duplicate row 1',exact:true}).focus();await page.keyboard.press('Enter');
   let rows=await stored();assert.equal(rows.length,4);assert.notEqual(rows[1].id,original.id);
   assert.deepEqual({...rows[1],id:original.id},original);const duplicate=rows[1];
   await page.locator('#undo').click();assert.equal((await stored()).length,3);
   await page.locator('#redo').click();assert.deepEqual((await stored())[1],duplicate);
   await cue(0).click();await page.getByRole('button',{name:'Orange',exact:true}).focus();await page.keyboard.press('Enter');
   assert.equal((await stored())[0].iconColour,'orange');await page.locator('#undo').click();assert.equal((await stored())[0].iconColour,'purple');
   await page.locator('#redo').click();assert.equal((await stored())[0].iconColour,'orange');
  }
  for(const width of [1440,390])for(const theme of ['light','dark']){
   const fixture=clone(s);fixture.theme=theme;await page.setViewportSize({width,height:1000});await seed(fixture);await edit();
   await cue(0).click();assert.equal(await page.locator('#dialog').evaluate(n=>n.scrollWidth>n.clientWidth+1),false);
   await page.screenshot({path:`${artifact}-picker-${width}-${theme}.png`,fullPage:true});await page.keyboard.press('Escape');
   assert.equal(await cue(0).evaluate(n=>n===document.activeElement),true);
  }
  await page.setViewportSize({width:1440,height:1000});
  for(const onlyIcons of [false,true])for(const fit of [false,true]){
   const fixture=clone(s),p=fixture.events[0];p.columns[1].cueDisplay=onlyIcons?'icon-only':'icon-text';p.layout.fitWidth=fit;
   p.rows.distance[0].iconColour='orange';p.rows.distance[2].iconColour='blue';await seed(fixture);await preview();
   assert.equal(await page.locator('#print').isEnabled(),true);
   const text=await page.locator('#sheet-preview').textContent();assert.equal(text.includes('KOM / QOM'),!onlyIcons);
   const actualWidth=Number(await page.locator('#sheet-preview>svg').getAttribute('width').then(v=>v.replace('mm','')));
   assert.ok(fit?actualWidth<68:actualWidth===68);
   await page.locator('#sheet-preview').screenshot({path:`${artifact}-sheet-${onlyIcons}-${fit}.png`});
   await page.evaluate(()=>window.print=()=>{});await page.locator('#print').click();
   assert.equal(await page.locator('#print-pages svg[aria-label="Printable cue sheet"]').innerHTML(),await page.locator('#sheet-preview>svg').innerHTML());
   const lines=await page.locator('#print-pages>div>svg>line').evaluateAll(nodes=>nodes.map(n=>['x1','y1','x2','y2'].map(k=>Number(n.getAttribute(k)))));
   assert.ok(lines.some(([x1,y1,x2,y2])=>x2-x1===50&&y1===y2));
   if(browser.browserType().name()==='chromium')await page.pdf({path:`${artifact}-${onlyIcons}-${fit}.pdf`,preferCSSPageSize:true,printBackground:true});
  }
  for(const grid of ['none','rows','full'])for(const align of ['auto','left','center','right']){
   const fixture=clone(s),p=fixture.events[0];p.layout.grid=grid;p.columns[1].align=align;p.columns[1].cueDisplay='icon-only';
   await seed(fixture);assert.equal(await page.locator('#print').isEnabled(),true);
   assert.equal(await page.locator('#sheet-preview [data-cue-icon]').count(),3);
   await page.evaluate(()=>window.print=()=>{});await page.locator('#print').click();
   assert.equal(await page.locator('#print-pages svg[aria-label="Printable cue sheet"]').innerHTML(),await page.locator('#sheet-preview>svg').innerHTML());
  }
  // One sheet per theme shows every palette at the app's normal 11 pt icon size.
  for(const theme of ['light','dark']){
   const fixture=clone(s),p=fixture.events[0];fixture.theme=theme;p.layout={...p.layout,width:68,length:180,fitWidth:false};p.rows.distance=[];
   for(const colour of ICON_COLOURS)for(const symbol of keys){const r=clone(e.rows.distance[0]);r.id=crypto.randomUUID();r.symbol=symbol;r.iconColour=colour.id;r.cells[p.columns[1].id]=`${symbol==='checkered'?'Checks':symbol==='crown'?'Crown':'Flag'} / ${colour.id==='default'?'Mono':colour.name}`;p.rows.distance.push(r);}
   await seed(fixture);assert.equal(await page.locator('#print').isEnabled(),true);
   await page.locator('#sheet-preview').screenshot({path:`${artifact}-palette-${theme}.png`});
   if(engine==='chromium'&&theme==='light'){await page.evaluate(()=>window.print=()=>{});await page.locator('#print').click();await page.pdf({path:`${artifact}-palette.pdf`,preferCSSPageSize:true,printBackground:true});}
  }
  assert.deepEqual(errors,[]);console.log('PASS: cue labels, history/focus/text retention, all colours, responsive themes, icon-only/content fit, shared preview/print and 50 mm scale');
 }finally{await context.close();}
}
