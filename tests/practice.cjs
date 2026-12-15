// Run against the guide's local service with the MLX model installed.
const {chromium}=require('playwright');
const assert=require('node:assert/strict');
const {mkdirSync}=require('node:fs');
const base=process.env.GUIDE_PREVIEW?'http://127.0.0.1:8000/':'http://127.0.0.1:43871/';
const out=process.env.SCREEN_DIR||'test-results';
mkdirSync(out,{recursive:true});

(async()=>{
 const browser=await chromium.launch({channel:'chrome',args:['--disable-background-networking']});
 try{
  const p=await browser.newPage({viewport:{width:1350,height:1050},reducedMotion:'reduce'});
  const errors=[],bodies=[];
  p.on('pageerror',e=>errors.push(e.message));
  p.on('request',r=>{if(r.url().endsWith('/api/teacher'))bodies.push(r.postDataJSON())});
  p.setDefaultTimeout(10000);
  const shot=async(name)=>{await p.locator('#studio').evaluate(el=>el.scrollIntoView({block:'start',behavior:'instant'}));await p.locator('#studio').screenshot({path:out+'/'+name+'.png'})};
  async function send(text,mail){
   await p.fill('#dInput',text);
   await p.evaluate(()=>{
    window.events=[];
    new MutationObserver(()=>{
     const el=document.querySelector('#studio');
     if(el)window.events.push({status:el.querySelector('.dStatus')?.textContent,visible:el.innerText})
    }).observe(document.querySelector('#studio'),{childList:true,subtree:true})
   });
   await p.click('#dSend');
   assert.equal(await p.locator('#dInput').count(),0);
   await p.waitForSelector('#dShare',{timeout:120000});
   const events=await p.evaluate(()=>window.events);
   if(mail){
    assert(events.some(e=>e.status?.includes('发送中')));
    assert(events.some(e=>e.status==='已发送'));
    assert(!events.some(e=>/正在输入|正在回复|正在写|正在生成/.test(e.visible)));
   }
   if(!mail)assert(events.some(e=>e.visible.includes('正在输入')));
   assert(!await p.locator('#studio textarea,#studio input,#dSend').count());
   assert.equal(await p.locator('.dLog .talk').count(),3);
   assert.equal(bodies.at(-1).turns.length,1);
   const reply=await p.locator('.dLog .talk').last().textContent();
   console.log(bodies.at(-1).id+1,reply);
   return reply
  }
  async function save(name){
   await p.click('#dShare');
   await p.waitForFunction(()=>document.querySelector('#posterImage').naturalHeight>=1440&&!document.querySelector('#shareSave').disabled);
   const target=await p.evaluate(()=> 'https://biochaogroup.github.io/Z-Guide/#practice-'+lessons[current].linkId+'-'+views[current].mode+'-quiz');
   assert((await p.textContent('#qrDetails')).includes(target));
   const [dl]=await Promise.all([p.waitForEvent('download'),p.click('#shareSave')]);
   await dl.saveAs(out+'/'+name+'.png');await p.click('#shareClose')
  }
  await p.goto(base+'#quiz-1');
  for(const width of [1350,375]){
   await p.setViewportSize({width,height:950});
   const failures=await p.evaluate(()=>{
    const bad=[];
    for(let i=0;i<lessons.length;i++){
     go(i);
     const row=document.querySelector('#studio .dEntry'),send=row.querySelector('#dSend'),input=row.querySelector('#dInput');
     const a=input.getBoundingClientRect(),b=send.getBoundingClientRect();
     if(!send.disabled||!a.height||a.width<95||b.left<a.right||b.top>=a.bottom||b.bottom<=a.top||
        document.querySelectorAll('#studio .choice').length!==3||document.documentElement.scrollWidth>innerWidth+1)bad.push(i+1);
    }
    return bad
   });
   assert.deepEqual(failures,[]);
  }
  await p.setViewportSize({width:1350,height:1050});
  await p.goto(base+'#quiz-1');await p.waitForFunction(()=>current===0);
  assert(await p.locator('#dInput').isVisible());
  assert.equal(await p.locator('.customChoice,#dOpenAI').count(),0);
  assert.equal(await p.locator('.dWriter [data-act=answer]').count(),3);
  await shot('chat-compose');
  await p.fill('#dInput','老师，我先讲结果。');
  await p.click('.choice[data-to="1"]');
  assert(await p.locator('.feedback .dReason').isVisible());
  assert.equal(await p.inputValue('#dInput'),'老师，我先讲结果。');
  assert.equal(bodies.length,0);
  await p.setViewportSize({width:375,height:900});
  await p.fill('#dInput','');
  await shot('chat-mobile');
  await send('老师，我把文献回顾移到备用页，先讲量表和结果，能省两分钟。可以这样改吗？',false);
  assert.equal(p.context().pages().length,1);
  assert.equal(bodies.length,1);
  await shot('chat-phone');await save('chat-share');
  await p.setViewportSize({width:1350,height:1050});
  await p.goto(base+'#quiz-24');await p.waitForFunction(()=>current===23);
  assert(await p.locator('#dInput').isVisible());
  await shot('mail-compose');
  const reply=await send('我想吃牛排',true);
  assert.match(reply,/无法|不能|不支持|不提供|不接受/);
  assert.doesNotMatch(reply,/为您核实|向餐饮方|帮您确认|尽量满足/);
  await shot('mail-result');await save('mail-share');
  await p.setViewportSize({width:375,height:900});await shot('mail-phone');
  await p.click('#dReset');
  assert.equal(await p.inputValue('#dInput'),'');
  await shot('mail-mobile');
  await p.goto(base+'#practice-58');await p.waitForFunction(()=>lessons[current].linkId===58);
  const english=await send('Dear Dr Lee,\n\n4 pm in New York would be 4 am here. Could we meet on 9 July at 9 am New York time instead?\n\nBest,\nXiaoman Xu',true);
  assert.equal(bodies.at(-1).id,57);
  assert.doesNotMatch(english,/July 8|8 July|Thursday/i);
  assert.match(english,/Dr Lee/);assert.doesNotMatch(english,/[一-龥]/);
  await p.goto(base+'#practice-23');await p.waitForFunction(()=>current===22);
  await p.route('**/api/teacher',r=>r.fulfill({status:503,json:{error:'模拟连接中断'}}));
  await p.fill('#dInput','保留这封信');await p.click('#dSend');await p.waitForSelector('#dNotice:not(:empty)');
  assert.equal(await p.inputValue('#dInput'),'保留这封信');
  const multi=await p.request.post(base+'api/teacher',{headers:{Origin:base.slice(0,-1),'X-Guide':'practice'},data:{id:0,turns:['一','二','三']}});
  assert.equal(multi.status(),400);
  assert.deepEqual(errors,[]);console.log('PASS local practice')
 }finally{await browser.close()}
})().catch(e=>{console.error(e);process.exitCode=1})
