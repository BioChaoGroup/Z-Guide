// Run with Playwright and Chrome. All HTTPS navigation is intercepted locally.
const assert = require('node:assert/strict');
const path = require('node:path');
const { pathToFileURL } = require('node:url');
const { chromium } = require('playwright');
const file = path.resolve(__dirname, '../docs/index.html');
const base = 'https://biochaogroup.github.io/Z-Guide/';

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
  await page.click('[data-act="start"]');
  await page.click('header [data-act="toc"]');
  assert.equal(await page.locator('#panel .menu [data-act="jump"]').count(), 52);
  const offset = await page.locator('#indexBody').evaluate(el => {
    el.scrollTop = 475;
    return el.scrollTop;
  });
  assert.ok(offset > 0);
  await page.click('#panel [data-act="search"]');
  await page.fill('#find', '进度');
  await page.click('#panel [data-act="toc"]');
  assert.equal(await page.locator('#panel .menu [data-act="jump"]:visible').count(), 52);
  assert.equal(await page.locator('#indexBody').evaluate(el => el.scrollTop), offset);
  await page.keyboard.press('Escape');
  await page.keyboard.press('/');
  await page.fill('#find', '署名');
  await page.click('#panel [data-act="jump"][data-to="41"]');
  assert.match(page.url(), /#scene-42-/);
  await page.click('#fav');
  await page.reload();
  assert.equal(await page.evaluate(() => state.saved.includes(41)), true);
  const failures = await page.evaluate(() => {
    const failures = [];
    function check(ok, label) { if (!ok) failures.push([current + 1, label]); }
    for (let i = 0; i < 52; i++) {
      go(i);
      check(document.querySelector('#chapter h2').textContent === lessons[i].title, 'title');
      for (const key of ['raw', 'wild', 'fixed']) {
        document.querySelector('#scene [data-act="'+key+'"]').click();
        for (let p=0; p<2; p++) {
          check(location.hash === '#scene-'+(i+1)+'-'+modes.indexOf(key)+'-'+p,'scene');
          check(document.querySelector('.thought').textContent.includes(lessons[i].thoughts[modes.indexOf(key)][p]),'thought');
          document.querySelector('#scene [data-act="swap"]').click();
        }
      }
      document.querySelectorAll('[data-act="answer"]').forEach(btn => {
        btn.click();
        check(document.querySelector('.feedback').textContent.length > 0, 'feedback');
      });
      document.querySelector('[data-act="custom"]').click();
      document.querySelector('#dSample').click();
      check(document.querySelector('#dInput').value.length > 0, 'sample');
      check(!document.querySelector('#copy').disabled,'copy');
      check(!document.querySelector('#dSend'),'static');
      check(document.documentElement.scrollWidth <= innerWidth + 1, 'overflow');
    }
    return failures;
  });
  assert.deepEqual(failures, []);
  await page.goto(url + '#practice-22');
  await page.fill('#dInput','我的测试回信');
  assert.match(await page.textContent('#preview'), /我的测试回信/);
  assert.equal(await page.evaluate(() => JSON.stringify(localStorage).includes('我的测试回信')), false);
  await page.reload();
  assert.equal(await page.inputValue('#dInput'), '');
  for (const chapter of [22, 42]) {
    const hash = '#scene-'+chapter+'-2-1';
    await page.goto(url + hash);
    await page.waitForFunction(id => current === id - 1 && views[current].pov === 1, chapter);
    await page.locator('#scene [data-act="poster"]').first().click();
    await page.waitForFunction(() => document.querySelector('#posterImage').naturalWidth === 1080);
    assert.equal(await page.locator('#posterImage').evaluate(img=>img.naturalHeight),1440);
    if (url === base) assert.ok((await page.textContent('#qrDetails')).includes(base + hash));
    await page.click('#shareClose');
  }
  assert.deepEqual(errors, []);
  await page.close();
  console.log('PASS', width, url.split(':')[0], '52 chapters, 312 views, exercises, navigation, bookmarks, PNG');
}

(async () => {
  const browser = await chromium.launch({ channel: 'chrome' });
  try {
    await check(browser, pathToFileURL(file).href, 1366);
    await check(browser, base, 390);
  } finally { await browser.close(); }
})().catch(error => { console.error(error); process.exitCode = 1; });
