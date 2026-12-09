// Render knowledge-graph.html from the working tree without a server, and save screenshots for review.
//
//   NODE_PATH=../news/node_modules node scripts/kg/preview.cjs <out folder> [phone]
//
// Requests for corticorp.com are answered from this folder (the way Caddy serves it), so no process is left running.
const { chromium } = require('playwright');
const fs = require('fs');
const path = require('path');
const ROOT = path.join(__dirname, '..', '..');
const OUT = process.argv[2];
const phone = process.argv[3] === 'phone';
const TYPES = { html: 'text/html', js: 'text/javascript', css: 'text/css', jpg: 'image/jpeg', png: 'image/png', webp: 'image/webp', svg: 'image/svg+xml', ico: 'image/x-icon' };
fs.mkdirSync(OUT, { recursive: true });

(async () => {
  const browser = await chromium.launch();
  const ctx = await browser.newContext({ viewport: phone ? { width: 390, height: 844 } : { width: 1360, height: 900 }, deviceScaleFactor: phone ? 2 : 1, colorScheme: 'dark', isMobile: phone, hasTouch: phone });
  const page = await ctx.newPage();
  const errors = [];
  page.on('console', (m) => { if (m.type() === 'error') errors.push(m.text()); });
  page.on('pageerror', (e) => errors.push('pageerror ' + e.message));
  await page.route('https://corticorp.com/**', (route) => {
    let p = decodeURIComponent(new URL(route.request().url()).pathname);
    if (p.endsWith('/')) p += 'index.html';
    let file = path.join(ROOT, p);
    if (!fs.existsSync(file) && fs.existsSync(file + '.html')) file += '.html';
    if (!fs.existsSync(file)) { errors.push('404 ' + p); return route.fulfill({ status: 404, body: 'not found' }); }
    route.fulfill({ status: 200, contentType: TYPES[path.extname(file).slice(1)] || 'application/octet-stream', body: fs.readFileSync(file) });
  });
  await page.goto('https://corticorp.com/knowledge-graph', { waitUntil: 'networkidle', timeout: 60000 });
  await page.evaluate(async () => { await document.fonts.ready; for (const img of document.images) { img.loading = 'eager'; if (!img.complete) await new Promise((r) => { img.onload = img.onerror = r; }); } });
  await page.waitForTimeout(600);
  const tag = phone ? 'phone' : 'desk';
  const ids = ['top', 'idea', 'specimen', 'events', 'place', 'time', 'evidence', 'build', 'in-use', 'limits'];
  for (const id of ids) {
    const el = page.locator('#' + id);
    await el.scrollIntoViewIfNeeded();
    await page.waitForTimeout(250);
    await el.screenshot({ path: path.join(OUT, `${tag}-${id}.png`) });
  }
  await page.locator('section.closing').screenshot({ path: path.join(OUT, `${tag}-closing.png`) });
  const overflow = await page.evaluate(() => ({ doc: document.documentElement.scrollWidth, win: window.innerWidth, h: document.documentElement.scrollHeight }));
  console.log('size', JSON.stringify(overflow), overflow.doc > overflow.win ? 'HORIZONTAL OVERFLOW' : 'no overflow');
  console.log(errors.length ? 'errors:\n' + errors.join('\n') : 'no console errors');
  await browser.close();
})();
