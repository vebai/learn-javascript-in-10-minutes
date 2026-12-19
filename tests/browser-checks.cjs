// Run with an installed Playwright package: node tests/browser-checks.cjs chromium|firefox
const assert = require('node:assert/strict');
const { chromium, firefox } = require('playwright');
const fs = require('node:fs');
const os = require('node:os');
const path = require('node:path');
const http = require('node:http');
const vm = require('node:vm');
const { once } = require('node:events');
const root = path.resolve(__dirname, '..');
const cases = require('./cases.json');
const browserName = process.argv[2] || 'chromium';
const browserType = { chromium, firefox }[browserName];
assert.ok(browserType, 'Use chromium or firefox');
const wait = ms => new Promise(resolve => setTimeout(resolve, ms));
const canonical = value => typeof value === 'object' && value !== null ? JSON.stringify(value, (_, v) => v === undefined ? '__undefined__' : v) : String(value);
const expected = line => /^[\[{]/.test(line) ? canonical(vm.runInNewContext(`(${line})`, {}, { timeout: 100 })) : line;
const sources = new Map();
for (const dir of fs.readdirSync(root, { withFileTypes: true })) {
  if (!dir.isDirectory() || (!dir.name.startsWith('chapter-') && dir.name !== 'quick-start')) continue;
  const md = fs.readFileSync(path.join(root, dir.name, 'additional-excerpts.md'), 'utf8');
  const groups = md.split(/^### (?:Example|Output(?: and example)?) (\d+)\s*$/gmi);
  for (let i = 1; i < groups.length; i += 2) {
    const match = groups[i + 1].match(/```javascript\n([\s\S]*?)\n```/);
    if (match) sources.set(Number(groups[i]), match[1]);
  }
}
const temp = fs.mkdtempSync(path.join(os.tmpdir(), 'product-explorer-browser-'));
fs.cpSync(path.join(root, 'chapter-08-dom-events'), path.join(temp, 'chapter-08-dom-events'), { recursive: true });
fs.cpSync(path.join(root, 'chapter-10-fetch-state'), path.join(temp, 'chapter-10-fetch-state'), { recursive: true });
const final = path.join(temp, 'chapter-10-fetch-state', 'product-explorer');
const fixture = path.join(final, 'products.json');
const original = fs.readFileSync(fixture, 'utf8');
const records = JSON.parse(original);
let delayProducts = false;
let observedRequests = [];
const server = http.createServer((request, response) => {
  const pathname = new URL(request.url, 'http://localhost').pathname;
  if (pathname === '/__blank') {
    response.writeHead(200, { 'Content-Type': 'text/html', 'Cache-Control': 'no-store' });
    response.end('<!DOCTYPE html><html lang="en"><title>JavaScript validation</title><body></body></html>'); return;
  }
  const file = path.resolve(temp, '.' + pathname);
  if (!file.startsWith(temp + path.sep)) { response.writeHead(403); response.end(); return; }
  const respond = () => {
    let data; try { data = fs.readFileSync(file); } catch { response.writeHead(404, { 'Cache-Control': 'no-store' }); response.end('File not found'); observedRequests.push([pathname, 404]); return; }
    const contentType = { '.html': 'text/html; charset=utf-8', '.js': 'text/javascript; charset=utf-8', '.json': 'application/json; charset=utf-8' }[path.extname(file)] || 'text/plain';
    response.writeHead(200, { 'Content-Type': contentType, 'Cache-Control': 'no-store' }); response.end(data); observedRequests.push([pathname, 200]);
  };
  if (delayProducts && file === fixture) setTimeout(respond, 700); else respond();
});
async function poll(fn, message) {
  const deadline = Date.now() + 8000;
  while (Date.now() < deadline) { if (await fn()) return; await wait(40); }
  throw new Error(message);
}
let passed = 0;
let failed = 0;
async function check(name, fn) {
  try { await fn(); console.log(`PASS ${name}`); passed++; }
  catch (error) { console.error(`FAIL ${name}: ${error.stack || error}`); failed++; }
}
(async () => {
  server.listen(0, '127.0.0.1'); await once(server, 'listening');
  const base = `http://127.0.0.1:${server.address().port}`;
  let browser;
  try {
    browser = await browserType.launch({ headless: true });
    console.log(`Environment: ${os.platform()} ${os.release()}, Node.js ${process.version}, ${browserName} ${browser.version()}`);
    const page = await browser.newPage();
    const errors = []; const consoleMessages = [];
    page.on('pageerror', e => errors.push({ name: e.name, message: e.message }));
    page.on('console', m => { if (m.type() === 'log') consoleMessages.push(m.text()); });
    const load = async pathname => { errors.length = 0; consoleMessages.length = 0; await page.goto(base + pathname); };
    const path8 = '/chapter-08-dom-events';
    const path10 = '/chapter-10-fetch-state';
    const list = () => page.locator('#products li').allTextContents();
    const statusIs = async s => poll(async () => (await page.locator('#status').textContent()) === s, `Status did not become ${JSON.stringify(s)}`);
    const clickSearch = async value => { await page.locator('#search').fill(value); await page.getByRole('button', { name: 'Search' }).click(); };
    const names = ['Notebook — £5.00', 'Pen — £2.00', 'Ruler — £3.00 (out of stock)'];
    // Actual engine and classic-script evaluation: fresh document per example, retaining prerequisite scope within the document.
    for (const c of cases) await check(`Book example ${String(c.id).padStart(3,'0')}${c.error ? ' (intentional '+c.error+')' : ''}`, async () => {
      await load('/__blank');
      const output = await page.evaluate(async ({ prereqs, code, ms }) => {
        const messages = []; const errors = [];
        const stringOf = value => typeof value === 'object' && value !== null ? JSON.stringify(value, (_, v) => v === undefined ? '__undefined__' : v) : String(value);
        const prior = console.log; console.log = (...args) => messages.push(args.map(stringOf).join(' '));
        const handler = e => { errors.push({ name: e.error?.name || 'Error', message: e.message }); e.preventDefault(); };
        window.addEventListener('error', handler);
        const append = text => { const script = document.createElement('script'); script.textContent = text; document.body.append(script); };
        try {
          for (const text of prereqs) append(text);
          messages.length = 0;
          append(code);
          if (ms) await new Promise(resolve => setTimeout(resolve, ms));
          else await Promise.resolve();
          return { messages, errors };
        } finally { console.log = prior; window.removeEventListener('error', handler); }
      }, { prereqs: c.prerequisites.map(id => sources.get(id)), code: sources.get(c.id), ms: c.wait ? c.wait + 150 : 0 });
      if (c.error) assert.equal(output.errors[0]?.name, c.error, JSON.stringify(output.errors));
      else assert.deepEqual(output.errors, []);
      assert.deepEqual(output.messages, c.expected.map(expected));
    });
    await check('Chapter 9 intentional rejected Promise', async () => {
      await load('/__blank');
      const message = await page.evaluate(code => new Promise((resolve, reject) => {
        const timer = setTimeout(() => reject(new Error('Expected unhandled rejection event')), 3000);
        window.addEventListener('unhandledrejection', event => { event.preventDefault(); clearTimeout(timer); resolve(event.reason?.message); }, { once: true });
        const script = document.createElement('script'); script.textContent = code; document.body.append(script);
      }), sources.get(303));
      assert.equal(message, 'Something went wrong'); console.log('Observed deliberate rejection:', message);
    });
    await check('Chapter 8 DOM structure', async () => { await load(path8 + '/dom-structure/index.html'); assert.equal(await page.locator('h1').innerText(),'Product Explorer'); assert.equal(await page.locator('#products').count(),1); });
    await check('Chapter 8 deferred script and console', async () => { await load(path8 + '/minimal-page/index.html'); assert.ok(consoleMessages.includes('Product Explorer')); assert.deepEqual(errors,[]); });
    await check('Chapter 8 DOM create and append', async () => { await load(path8 + '/create-product/index.html'); assert.deepEqual(await list(), ['Notebook — £5']); assert.deepEqual(errors,[]); });
    await check('Chapter 8 real CSS out-of-stock styling', async () => { await load(path8 + '/out-of-stock/index.html'); assert.deepEqual(await list(), ['Ruler — £3 (out of stock)']); const styles=await page.locator('li').evaluate(el=>({color:getComputedStyle(el).color,decoration:getComputedStyle(el).textDecorationLine})); assert.equal(styles.color,'rgb(128, 128, 128)'); assert.equal(styles.decoration,'line-through'); });
    await check('Chapter 8 form submit and page remains loaded', async () => { await load(path8 + '/search-form/index.html'); const url=page.url(); await clickSearch('Notebook'); assert.equal(await page.locator('#result').innerText(),'You searched for: Notebook'); assert.equal(page.url(),url); assert.deepEqual(errors,[]); });
    await check('Chapter 8 Product Explorer search and reset', async () => { await load(path8 + '/product-explorer/index.html'); assert.deepEqual(await list(), ['Notebook — £5.00','Pen — £2.00','Ruler — £3.00']); await clickSearch('N'); assert.deepEqual(await list(),names.slice(0,2)); await clickSearch('x'); assert.deepEqual(await list(),[]); await clickSearch(''); assert.equal((await list()).length,3); assert.deepEqual(errors,[]); });
    await check('Chapter 8 intentional missing-id error, diagnosis and correction', async () => { const url=path8 + '/debugging-missing-id/index.html'; await load(url); await poll(()=>errors.length>0,'Expected pageerror'); assert.equal(errors[0].name,'TypeError'); console.log('Observed deliberate DOM error:',errors[0].message); const html=path.join(temp,url); const before=fs.readFileSync(html,'utf8'); assert.match(before, /class="products"/); fs.writeFileSync(html,before.replace('class="products"','id="products"')); await load(url); assert.deepEqual(await list(),['Notebook — £5']); assert.deepEqual(errors,[]); fs.writeFileSync(html,before); });
    await check('Chapter 10 fetch demonstration, HTTP 200 and logged data', async () => { const captured=[]; const listener=async message=>{if(message.type()==='log'){try{captured.push(await Promise.all(message.args().map(arg=>arg.jsonValue())));}catch{ /* page navigation may dispose a handle */ }}}; page.on('console',listener); try { await load(path10 + '/fetch-demo/index.html'); await poll(()=>captured.some(args=>args[0]===200),'Expected HTTP 200 in console'); await poll(()=>captured.some(args=>Array.isArray(args[0]) && args[0][0]?.name==='Notebook'),'Expected logged product data'); assert.deepEqual(captured.find(args=>Array.isArray(args[0]))[0],records); assert.deepEqual(errors,[]); } finally {page.off('console',listener);} });
    const finalUrl=path10+'/product-explorer/index.html';
    await check('Chapter 10 loading, valid JSON, price formatting and stock styling', async () => { delayProducts=true; await load(finalUrl); await statusIs('Loading...'); await statusIs(''); delayProducts=false; assert.deepEqual(await list(),names); assert.equal(await page.locator('li.out-of-stock').count(),1); assert.equal(await page.locator('li.out-of-stock').evaluate(el=>getComputedStyle(el).textDecorationLine),'line-through'); assert.deepEqual(errors,[]); });
    await check('Chapter 10 search, case insensitivity, no match and reset', async () => { await clickSearch('n'); assert.deepEqual(await list(),names.slice(0,2)); await clickSearch('NOTE'); assert.deepEqual(await list(),names.slice(0,1)); await clickSearch('x'); await statusIs('No products match your search.'); assert.deepEqual(await list(),[]); await clickSearch(''); await statusIs(''); assert.deepEqual(await list(),names); });
    const reloadProducts=()=>page.evaluate(()=>loadProducts());
    await check('Chapter 10 actual missing-file 404 retains data and recovers', async () => { await clickSearch('n'); fs.renameSync(fixture, fixture+'.bak'); try { await reloadProducts(); await statusIs('Failed to load products: 404'); assert.deepEqual(await list(),names.slice(0,2)); assert.ok(observedRequests.some(([url,status])=>url.endsWith('/products.json') && status===404)); console.log('Observed deliberate HTTP error:', await page.locator('#status').innerText()); await clickSearch('pen'); assert.deepEqual(await list(),names.slice(1,2)); await statusIs('Failed to load products: 404'); } finally { fs.renameSync(fixture+'.bak',fixture); } await reloadProducts(); await statusIs(''); assert.deepEqual(await list(),names.slice(1,2)); await clickSearch(''); assert.deepEqual(await list(),names); });
    await check('Chapter 10 cold-start 404 with no cached products', async () => { fs.renameSync(fixture,fixture+'.bak'); try { await load(finalUrl); await statusIs('Failed to load products: 404'); assert.deepEqual(await list(),[]); } finally { fs.renameSync(fixture+'.bak',fixture); } await reloadProducts(); await statusIs(''); assert.deepEqual(await list(),names); });
    await check('Chapter 10 malformed JSON diagnosis and recovery', async () => { fs.writeFileSync(fixture,'<invalid JSON'); try { await reloadProducts(); const message=await page.locator('#status').innerText(); assert.notEqual(message,''); assert.match(message,/JSON|parse|unexpected|syntax/i); console.log('Observed deliberate parsing error:',message); assert.deepEqual(await list(),names); } finally { fs.writeFileSync(fixture,original); } await reloadProducts(); await statusIs(''); assert.deepEqual(await list(),names); });
    await check('Chapter 10 empty JSON array and recovery', async () => { fs.writeFileSync(fixture,'[]'); try { await reloadProducts(); await statusIs('No products available.'); assert.deepEqual(await list(),[]); } finally { fs.writeFileSync(fixture,original); } await reloadProducts(); await statusIs(''); assert.deepEqual(await list(),names); });
    await check('Chapter 10 non-array JSON and invalid product records', async () => { try { fs.writeFileSync(fixture,'{}'); await reloadProducts(); await statusIs('Product data is not an array.'); assert.deepEqual(await list(),names); for (const bad of [[null],[{...records[0],price:-1}],[{...records[0],inStock:'yes'}],[{...records[0],name:42}]]) { fs.writeFileSync(fixture,JSON.stringify(bad)); await reloadProducts(); await statusIs('Invalid product record.'); assert.deepEqual(await list(),names); } } finally { fs.writeFileSync(fixture,original); } await reloadProducts(); await statusIs(''); assert.deepEqual(await list(),names); assert.deepEqual(errors,[]); });
    // The challenge is verified in a temporary copy only. The official baseline remains unmodified.
    await check('Chapter 10 optional last-search persistence (temporary extension)', async () => { const appPath=path.join(final,'app.js'); const baseline=fs.readFileSync(appPath,'utf8'); const variant=baseline.replace('query: "",','query: localStorage.getItem("productExplorerQuery") ?? "",').replace('const input = document.querySelector("#search");','const input = document.querySelector("#search");\ninput.value = state.query;').replace('state.query = input.value;','state.query = input.value;\n  localStorage.setItem("productExplorerQuery", state.query);'); assert.notEqual(variant,baseline); fs.writeFileSync(appPath,variant); try { await load(finalUrl); await statusIs(''); await clickSearch('n'); assert.equal(await page.evaluate(()=>localStorage.getItem('productExplorerQuery')),'n'); await page.reload(); await poll(async()=> (await list()).length===2,'Restored result did not load'); assert.equal(await page.locator('#search').inputValue(),'n'); assert.deepEqual(await list(),names.slice(0,2)); await page.evaluate(()=>localStorage.removeItem('productExplorerQuery')); } finally { fs.writeFileSync(appPath,baseline); } });
    await page.close();
  } finally { if (browser) await browser.close(); await new Promise(resolve=>server.close(resolve)); fs.rmSync(temp,{recursive:true,force:true}); }
  console.log(`Browser verification: ${passed} passed, ${failed} failed (${browserName})`);
  if (failed) process.exitCode = 1;
})().catch(error => { console.error(error); process.exitCode = 1; });
