// Run with Playwright and Chrome. All HTTPS navigation is intercepted locally.
const assert = require('node:assert/strict');
const path = require('node:path');
const { pathToFileURL } = require('node:url');
const { chromium } = require('playwright');
const file = path.resolve(__dirname, '../docs/index.html');
const base = 'https://biochaogroup.github.io/Z-Guide/';
const setupPrompt = require('node:fs').readFileSync(path.resolve(__dirname,'../AI自习室/配置提示词.txt'),'utf8').trim();

async function checkSetup(page, url, width) {
  // Capture exactly what would be copied without touching the system clipboard.
  await page.evaluate(() => {
    window.writes=[];
    Object.defineProperty(navigator,'clipboard',{configurable:true,value:{
      writeText:async value=>window.writes.push(value)
    }});
  });
  const chapter=width>880?1:24;
  await page.goto(url+'#quiz-'+chapter);
  await page.waitForFunction(id=>lessons[current]?.linkId===id,chapter);
  const open=()=>page.locator('#aiSetup').evaluate(el=>el.open);
  assert.equal(await open(),false);
  await page.click('#studio .choice[data-to="0"]');
  assert.equal(await open(),false);
  await page.click('#dInput');
  assert.equal(await open(),true);
  assert.equal(await page.evaluate(()=>document.activeElement.id),'dInput');
  const draft='练习草稿，仅供测试';
  await page.fill('#dInput',draft);
  if(chapter===24)await page.fill('#mlRecipient','test-user@example.org');
  assert.deepEqual(await page.evaluate(()=>window.writes),[]);
  await page.click('#copySetup');
  assert.deepEqual(await page.evaluate(()=>window.writes),[setupPrompt]);
  assert.match(await page.textContent('#setupStatus'),/已复制/);
  assert.equal(await page.inputValue('#dInput'),draft);
  assert.equal(await page.evaluate(()=>JSON.stringify(localStorage).includes('练习草稿')),false);
  assert.ok(await page.evaluate(()=>document.documentElement.scrollWidth<=innerWidth+1));
  if(process.env.SCREEN_DIR)await page.locator('#studio').screenshot({path:path.join(process.env.SCREEN_DIR,'setup-'+width+'.png')});
  await page.click('#aiSetup summary');
  await page.click('#dInput');
  assert.equal(await open(),false);
  await page.goto(url+'#quiz-8');
  await page.waitForFunction(()=>current===7);
  await page.click('#dInput');
  assert.equal(await open(),false);
  await page.reload();
  await page.click('#dInput');
  assert.equal(await open(),false);
  await page.click('#aiSetup summary');
  await page.click('#showSetup');
  assert.equal(await page.inputValue('#setupText'),setupPrompt);
  await page.click('#showSetup');
  await page.evaluate(()=>{
    Object.defineProperty(navigator,'clipboard',{configurable:true,value:undefined});
    document.execCommand=()=>false;
  });
  await page.click('#copySetup');
  assert.match(await page.textContent('#setupStatus'),/手动|选中/);
  assert.equal(await page.locator('#setupText').evaluate(el=>el.value.slice(el.selectionStart,el.selectionEnd)),setupPrompt);
}

async function check(browser, url, width) {
  const page = await browser.newPage({ viewport: { width, height: 900 } });
  page.setDefaultTimeout(6000);
  const errors = [];
  page.on('pageerror', error => errors.push(error.message));
  page.on('console', msg => { if (msg.type() === 'error') errors.push(msg.text()); });
  await page.route('**/*', route => {
    const request = route.request();
    if (request.url() === base && request.isNavigationRequest()) {
      return route.fulfill({ path: file, contentType: 'text/html; charset=utf-8' });
    }
    if (request.url() === pathToFileURL(file).href) return route.continue();
    errors.push(request.url());
    return route.abort();
  });
  await page.goto(url);
  assert.deepEqual(errors, []);
  if (process.env.SCREEN_DIR) {
    await page.screenshot({path: path.join(process.env.SCREEN_DIR, 'cover-'+width+'.png')});
  }
  assert.equal(await page.textContent('#chapter h2'), '写在前面');
  assert.equal(await page.textContent('#chapter .bigNumber'), '00');
  assert.equal(await page.locator('#chapter .castIntro>div').count(), 3);
  assert.equal(await page.textContent('#aside > .frontNav:first-child [aria-current="page"]'), '00写在前面');
  assert.equal(await page.textContent('#aside .frontNav + .tocHeader .mono'), '01 — 09');
  assert.equal(await page.textContent('#aside h3 + .menu button:first-child .idx'), '01');
  assert.equal(await page.locator('#aside [data-act="front"]').count(), 1);
  assert.ok(await page.evaluate(() => document.documentElement.scrollWidth <= innerWidth + 1));
  await page.click('[data-act="start"]');
  assert.match(page.url(), /#front$/);
  await page.click('#chapter [data-act="jump"]');
  assert.equal(await page.textContent('.bigNumber'), '01');
  if(width>880) {
    await page.click('#aside .frontNav button');
    assert.equal(await page.textContent('.bigNumber'), '00');
    await page.click('#aside [data-act="jump"][data-to="0"]');
  }
  await page.keyboard.press('ArrowLeft');
  assert.equal(await page.textContent('.bigNumber'), '00');
  await page.keyboard.press('ArrowRight');
  assert.equal(await page.textContent('.bigNumber'), '01');
  await page.click('header [data-act="toc"]');
  assert.equal(await page.textContent('#indexBody .menu button'), '00写在前面');
  await page.click('#indexBody [data-act="front"]');
  assert.equal(await page.locator('#panel').isVisible(), false);
  assert.equal(await page.textContent('#chapter h2'), '写在前面');
  assert.deepEqual(await page.evaluate(() => state.read), []);
  await page.reload();
  assert.equal(await page.textContent('.bigNumber'), '00');
  await page.click('header [data-act="toc"]');
  assert.equal(await page.locator('#panel .menu [data-act="jump"]').count(), 58);
  const offset = await page.locator('#indexBody').evaluate(el => {
    el.scrollTop = 475;
    return el.scrollTop;
  });
  assert.ok(offset > 0);
  await page.click('#panel [data-act="search"]');
  await page.fill('#find', '进度');
  await page.click('#panel [data-act="toc"]');
  assert.equal(await page.locator('#panel .menu [data-act="jump"]:visible').count(), 58);
  assert.equal(await page.locator('#indexBody').evaluate(el => el.scrollTop), offset);
  await page.keyboard.press('Escape');
  await page.keyboard.press('/');
  await page.fill('#find', '署名');
  await page.click('#panel [data-act="jump"][data-to="47"]');
  assert.match(page.url(), /#scene-42-/);
  await page.click('#fav');
  await page.reload();
  assert.equal(await page.evaluate(() => state.saved.includes(47)), true);
  assert.match(await page.textContent('#chapter h2'), /名字排第几/);
  assert.equal(await page.textContent('.bigNumber'), '48');
  await page.evaluate(() => localStorage.setItem(saveKey, JSON.stringify({
    last: 24, saved: [21,41,51], read: [23,24,43]
  })));
  await page.goto(url);
  await page.reload();
  assert.equal(await page.textContent('#chapter h2'), '写在前面');
  assert.equal(await page.textContent('#start'), '继续阅读');
  await page.click('[data-act="start"]');
  assert.deepEqual(await page.evaluate(() => [current, state.saved, state.read]), [30,[21,47,57],[23,30,49]]);
  await checkSetup(page,url,width);
  if (process.env.SCREEN_DIR) {
    for (const chapter of [8, 20, 24, 34, 43]) {
      await page.evaluate(i => go(i), chapter - 1);
      await page.locator('#scene').screenshot({path:path.join(process.env.SCREEN_DIR,'scene-'+chapter+'-'+width+'.png')});
    }
  }
  const failures = await page.evaluate(() => {
    const failures = [];
    function check(ok, label) { if (!ok) failures.push([current + 1, label]); }
    for (let i = 0; i < 58; i++) {
      go(i);
      check(document.querySelector('#chapter h2').textContent === lessons[i].title, 'title');
      for (const key of ['raw', 'wild', 'fixed']) {
        document.querySelector('#scene [data-act="'+key+'"]').click();
        for (let p=0; p<2; p++) {
          check(location.hash === '#scene-'+lessons[i].linkId+'-'+modes.indexOf(key)+'-'+p,'scene');
          const scene = document.querySelector('#scene');
          const note = scene.querySelector('.thought[role="note"]');
          const speaker = p ? lessons[i].people[1] : students[modes.indexOf(key)].name;
          check(note?.previousElementSibling.matches('.chat, .ml-app') && !note.querySelector('.avatar'), 'separate thought');
          check(note?.querySelector('b').textContent === speaker+'的内心OS', 'thought speaker');
          check(note?.querySelector('p').textContent === lessons[i].thoughts[modes.indexOf(key)][p], 'thought');
          check([...scene.querySelectorAll('.castName')].map(el => el.textContent).join() === '小满,阿南,子言', 'names only');
          check(scene.querySelectorAll('[data-act="poster"]').length === 1 && scene.querySelector('.verdictActions [data-act="poster"]'), 'one share button below');
          const l=lessons[i], ctx=scene.querySelector('.sceneContext');
          const items=(l.context?.items||[]).filter(row=>!row[4]||row[4]===key);
          const reply=scene.querySelector('.chat > .msg, .ml-note');
          check(!!ctx===!!items.length,'context present');
          check(!ctx || (ctx.children.length===items.length+1 && ctx.nextElementSibling.matches('.msg, .ml-subject')), 'context order');
          check(!ctx || !/\{学生\}|\{全名\}/.test(ctx.textContent),'name template');
          check(scene.scrollWidth<=scene.clientWidth+1,'scene width');
          if(l.part!==3){
            const turns=l[key], first=turns[0][1];
            check(reply.querySelector('.talk').textContent===turns[first][2], 'first student line');
            check(reply.classList.contains('self')===(p===0),'reply alignment');
            check(scene.querySelectorAll('.chat > .msg').length===turns.length-first,'turn count');
            if(first)check(ctx.querySelector('.talk').textContent===turns[0][2], 'opening retained');
          }
          if(l.linkId===8){
            check(ctx.querySelector('.who').textContent.includes(students[modes.indexOf(key)].name),'borrower');
            check(ctx.querySelector('.msg').classList.contains('self')===(p===0),'history alignment');
            check(/A1 展板.*已读.*猫图.*12:00/s.test(ctx.textContent),'board timeline');
          }
          if(l.linkId===1)check(!ctx,'student initiates');
          {
            try {
              const card=sharePicture(i,modes.indexOf(key),p,true,location.href);
              check(card.width===1080 && card.height===1440, 'poster size');
            } catch(error) { check(false, key+' '+p+' '+error.message); }
          }
          document.querySelector('#scene [data-act="swap"]').click();
        }
      }
      if(lessons[i].part === 3) {
        document.querySelectorAll('[data-act="letter"]').forEach(button=>{
          button.click();
          const letter=letters[Number(button.dataset.to)];
          check(letter.id===i && document.querySelector('#sampleTitle').value===letter.title, 'letter title');
          const draft=document.querySelector('#sample');
          draft.value='修改';
          document.querySelector('[data-act="restoreExample"]').click();
          check(draft.value===letter.text.split('\n').slice(2).join('\n'), 'letter body');
          panel.close();
        });
      }
      document.querySelectorAll('[data-act="answer"]').forEach(btn => {
        btn.click();
        check(document.querySelector('.feedback').textContent.length > 0, 'feedback');
      });
      check(document.querySelectorAll('.dWriter [data-act="answer"]').length===3,'quick replies');
      check(document.querySelector('#dInput').offsetHeight>0 && !document.querySelector('.customChoice'),'inline D');
      check(document.querySelector('.dLog .talk')?.textContent.length>0, 'opening');
      check(document.querySelector('.dSetup')?.textContent.length>0,'practice setup');
      document.querySelector('#dSample').click();
      check(document.querySelector('#dInput').value.length > 0, 'sample');
      check(!document.querySelector('#copy').disabled,'copy');
      check(!document.querySelector('#dSend') && document.querySelector('#dLocal'),'static draft handoff');
      check(document.documentElement.scrollWidth <= innerWidth + 1, 'overflow');
    }
    return failures;
  });
  assert.deepEqual(failures, []);
  await page.goto(url + '#practice-55');
  await page.waitForSelector('#mlRecipient');
  assert.match(await page.textContent('#chapter h2'), /推荐信/);
  await page.click('header [data-act="tools"]');
  await page.click('[data-act="tooltab"][data-to="2"]');
  assert.equal(await page.locator('#toolResults button').count(), 22);
  await page.fill('#findExample','暑校');
  assert.equal(await page.locator('#toolResults button').count(), 2);
  await page.keyboard.press('Escape');
  await page.goto(url + '#practice-22');
  await page.waitForFunction(()=>current===21);
  await page.fill('#dInput','我的测试回信');
  assert.match(await page.textContent('#preview'), /我的测试回信/);
  assert.equal(await page.evaluate(() => JSON.stringify(localStorage).includes('我的测试回信')), false);
  await page.reload();
  assert.equal(await page.inputValue('#dInput'), '');
  for (const chapter of [8, 22, 42, 55, 58]) {
    const hash = '#scene-'+chapter+'-2-1';
    await page.goto(url + hash);
    await page.waitForFunction(id => lessons[current].linkId === id && views[current].pov === 1, chapter);
    await page.locator('#scene [data-act="poster"]').first().click();
    await page.waitForFunction(() => document.querySelector('#posterImage').naturalWidth === 1080);
    assert.equal(await page.locator('#posterImage').evaluate(img=>img.naturalHeight),1440);
    assert.ok((await page.textContent('#qrDetails')).includes(base + hash));
    if (process.env.SCREEN_DIR && [8,58].includes(chapter)) {
      const [download]=await Promise.all([page.waitForEvent('download'),page.click('#shareSave')]);
      await download.saveAs(path.join(process.env.SCREEN_DIR,'poster-'+chapter+'-'+width+'.png'));
    }
    if (process.env.SCREEN_DIR && chapter === 58) {
      await page.locator('#posterImage').screenshot({path:path.join(process.env.SCREEN_DIR,'english-'+width+'.png')});
    }
    await page.click('#shareClose');
  }
  assert.deepEqual(errors, []);
  await page.close();
  console.log('PASS', width, url.split(':')[0], 'Agent setup, 58 chapters, 348 views, 22 letters, exercises, navigation, bookmarks, PNG');
}

(async () => {
  const browser = await chromium.launch({ channel: 'chrome' });
  try {
    await check(browser, pathToFileURL(file).href, 1366);
    await check(browser, base, 390);
  } finally { await browser.close(); }
})().catch(error => { console.error(error); process.exitCode = 1; });
