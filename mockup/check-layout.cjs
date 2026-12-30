// Run against the local SSG preview with Playwright installed in the test environment.
const { chromium, webkit } = require('playwright');
const assert = require('node:assert/strict');
const url = process.argv[2] || 'http://127.0.0.1:4195/';
assert.equal(new URL(url).hostname, '127.0.0.1');
const sizes = [[320,568],[360,640],[375,667],[390,844],[430,932],[500,620],[920,780],[844,390],[768,1024],[1024,768],[1280,800],[375,667,'reduce']];
async function check(browser, width, height, reducedMotion = 'no-preference') {
  const errors = [];
  const page = await browser.newPage({ viewport: {width, height}, reducedMotion, hasTouch:width <= 920 });
  const $ = selector => page.locator(selector);
  page.setDefaultTimeout(4000);
  page.on('pageerror', e => errors.push(e.message));
  page.on('response', response => { if (!response.ok()) errors.push(response.url()); });
  await page.addInitScript(() => {
    Object.defineProperty(navigator, 'clipboard', {value:{writeText: async text => {window.copied = text;}}});
  });
  await page.goto(url);
  await page.evaluate(() => document.fonts.ready);
  await page.evaluate(() => { document.documentElement.style.scrollBehavior = 'auto'; });
  const settle = () => page.evaluate(() => new Promise(resolve => requestAnimationFrame(() => requestAnimationFrame(() => resolve()))));
  const jump = async (id,fraction=0) => {
    await page.evaluate(([id,fraction]) => {
      const el=document.getElementById(id);
      scrollTo(0,scrollY+el.getBoundingClientRect().top+Math.max(0,el.offsetHeight-innerHeight)*fraction);
    },[id,fraction]);
    await settle();
  };
  if (width<=920) {
    const toggle=$('.menu-toggle');
    await toggle.tap();
    assert(await $('#navigation').isVisible());
    await page.keyboard.press('Escape');
    assert.equal(await toggle.getAttribute('aria-expanded'),'false');
    await toggle.tap();
    await $('#navigation a[href="#replay"]').tap();
    assert.equal(await toggle.getAttribute('aria-expanded'),'false');
    assert(page.url().endsWith('#replay'));
  }
  for (const id of ['language','fan','network','runtime']) await jump(id,.55);
  if (await $('#replay .pin').evaluate(el => getComputedStyle(el).position === 'sticky')) {
    for (let i=0;i<5;i++) {
      await jump('network',(i+.5)/5);
      const stage=$('.rail .current');
      assert.equal(await stage.getAttribute('data-step'),'0'+(i+1));
      assert(await stage.locator('code').isVisible());
      const rect=await stage.boundingBox();
      assert(rect.x>=0 && rect.x+rect.width<=width+1 && rect.y+rect.height<=height+1,'clipped graph caption');
    }
    for (const i of [0,1,2,3,2,1,0]) {
      await jump('replay',(i+.5)/4);
      assert(await $('#record-'+i).isVisible(), 'wrong scroll record '+i);
    }
  }
  await jump('replay',.1);
  for (const i of [0,1,2,3,0]) {
    await $('.choices button').nth(i).click();
    await settle();
    assert(await $('#record-'+i).isVisible());
    assert.equal(await $('.details article:visible').count(),1);
    const clipped = await page.evaluate(() => {
      const pin=document.querySelector('#replay .pin');
      const body=document.querySelector('.replay-body').getBoundingClientRect();
      return getComputedStyle(pin).position==='sticky' && (body.top < 63 || body.bottom > innerHeight+1);
    });
    if(clipped) errors.push('clipped replay step '+i);
  }
  if (reducedMotion==='reduce') assert.equal(await $('#runtime li:visible').count(),4);
  await jump('examples');
  for (const i of [1,2]) await $('details summary').nth(i).click();
  assert.equal(await $('details[open]').count(),3);
  await jump('tools');
  await $('.command button').click();
  assert.equal(await page.evaluate(()=>window.copied),'npm install --global @kujolang/kujo-runtime');
  assert.equal(await $('.command button span').textContent(),'Copied');
  await page.evaluate(()=>{navigator.clipboard.writeText=async()=>{throw Error('unavailable')}});
  await $('.command button').click();
  assert.equal(await $('.command button span').textContent(),'Selected');
  assert.equal(await page.evaluate(()=>getSelection().toString()),'npm install --global @kujolang/kujo-runtime');
  const issues=await page.evaluate(()=>{
    const issues=[];
    if(document.documentElement.scrollWidth > innerWidth)issues.push('page overflow');
    for(const el of document.querySelectorAll('nav,footer,summary,pre,button,.tools a,.command code,.choices,.details,.rail p,.sample div')){
      if(!el.getClientRects().length)continue;
      const r=el.getBoundingClientRect();
      if(r.left< -1 || r.right>innerWidth+1 || el.scrollWidth>el.clientWidth+1) issues.push(el.tagName+' '+el.className+' overflow');
    }
    const caption=document.querySelector('.command button span');
    if(caption.getBoundingClientRect().height>26)issues.push('copy label wrapped');
    if(!document.querySelector('.start use').getBBox().width)issues.push('missing icon');
    return issues;
  });
  errors.push(...issues);
  await page.close();
  assert.deepEqual(errors,[]);
}
(async()=>{
  for(const engine of [chromium,webkit]){
    const browser=await engine.launch();
    try {
      for(const args of sizes){
        try { await check(browser,...args); console.log(engine.name(),...args,'OK'); }
        catch(e){ console.error(engine.name(),...args,e.message); process.exitCode=1; }
      }
    } finally { await browser.close(); }
  }
})();
