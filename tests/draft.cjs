// Start the local practice service before running this browser test.
const {chromium}=require('playwright');
const assert=require('node:assert/strict');
const path=require('node:path');
const {pathToFileURL}=require('node:url');
const file=path.resolve(__dirname,'../docs/index.html');
const hosted='https://biochaogroup.github.io/Z-Guide/';
const output=process.env.SCREEN_DIR||'test-results';
require('node:fs').mkdirSync(output,{recursive:true});
(async()=>{
 const browser=await chromium.launch({channel:'chrome',args:['--disable-background-networking']});
 try{
  const ctx=await browser.newContext({viewport:{width:1300,height:1040},reducedMotion:'reduce'});
  ctx.setDefaultTimeout(10000);
  const calls=[];
  ctx.on('request',r=>{if(r.url().endsWith('/api/teacher'))calls.push(r.postDataJSON())});
  const p=await ctx.newPage();
  const text='师姐，我需要一对一线下指导。';
  await p.goto(pathToFileURL(file).href+'#practice-10');
  await p.fill('#dInput',text);
  await p.locator('#studio').screenshot({path:output+'/lin-draft.png'});
  async function open(draft){
   const [q]=await Promise.all([p.waitForEvent('popup'),p.click('#dLocal')]);
   await q.waitForFunction(d=>document.querySelector('#dInput')?.value===d,draft);
   assert.equal(await p.inputValue('#dInput'),draft);
   assert(!decodeURIComponent(q.url()).includes(draft));
   assert.equal(await q.evaluate(()=>window.opener),null);
   return q;
  }
  const ai=await open(text);
  assert.equal(calls.length,0);
  await ai.click('#dSend');
  await ai.waitForSelector('#dShare',{timeout:110000});
  assert.equal(calls.length,1);assert.equal(calls[0].id,9);
  assert.deepEqual(calls[0].turns,[text]);
  assert.equal(await ai.locator('#dInput').count(),0);
  console.log('林师姐回复',await ai.locator('.dLog .talk').last().textContent());
  await ai.locator('#studio').screenshot({path:output+'/lin-result.png'});
  await ai.close();
  await p.route(hosted,r=>r.fulfill({path:file,contentType:'text/html; charset=utf-8'}));
  await p.setViewportSize({width:375,height:900});
  await p.goto(hosted+'#scene-24-2-0');
  await p.click('#dExample');
  await p.fill('#dInput','师姐，麻烦确认一下。');
  await p.fill('#mlCopy','example@lab.example');await p.fill('#dSubject','图表版本');
  await p.fill('#mlRecipient','林师姐');
  const mail=await open('师姐，麻烦确认一下。');
  assert.equal(await mail.inputValue('#mlCopy'),'example@lab.example');
  assert.equal(await mail.inputValue('#dSubject'),'图表版本');
  assert.equal(await mail.inputValue('#mlRecipient'),'林师姐');
  assert.match(await mail.innerText('#draftSender'),/顾子言/);
  assert(await mail.locator('#dQuiz').isVisible());
  assert.equal(calls.length,1);
  console.log('PASS file and hosted draft transfer, explicit single send');
 }finally{await browser.close()}
})().catch(e=>{console.error(e);process.exitCode=1})
