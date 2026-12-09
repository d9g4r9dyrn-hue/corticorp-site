// The share card for knowledge-graph.html (img/kg/share.jpg, 1200x630): the page's hero photograph, the mark
// and the headline in the site's own type. Run after the headline or the hero picture changes:
//   NODE_PATH=../news/node_modules node scripts/kg/share.cjs
// After changing a live card, re-scrape it in LinkedIn Post Inspector, which keeps the old preview.
const { chromium } = require('playwright');
const fs = require('fs');
const path = require('path');
const ROOT = path.join(__dirname, '..', '..');
const hero = fs.readFileSync(path.join(ROOT, 'img', 'kg', 'hero.jpg')).toString('base64');
const FONTS = 'https://fonts.googleapis.com/css2?family=Geist:wght@400;500&family=Geist+Mono:wght@500&family=Newsreader:opsz,wght@6..72,500&display=swap';
const MARK = '<svg width="46" height="46" viewBox="0 0 32 32"><path d="M16 11v7M16 17H7.5v4M16 17h8.5v4" fill="none" stroke="#5f8194" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/><circle cx="16" cy="9" r="4.6" fill="#d8a75b"/><circle cx="7.5" cy="23.2" r="3.7" fill="#49a6a3"/><circle cx="16" cy="23.2" r="3.7" fill="#49a6a3"/><circle cx="24.5" cy="23.2" r="3.7" fill="#49a6a3"/></svg>';
const html = `<!doctype html><html><head><meta charset="utf-8"><link rel="stylesheet" href="${FONTS}"><style>
  html, body { margin: 0; width: 1200px; height: 630px; background: #101923; color: #e6edf1; font-family: "Geist", sans-serif }
  .bg { position: absolute; inset: 0; background: linear-gradient(90deg, #101923 0%, rgba(16,25,35,.95) 40%, rgba(16,25,35,.5) 70%, rgba(16,25,35,.12) 100%), url(data:image/jpeg;base64,${hero}) right 30% / cover no-repeat }
  .in { position: absolute; inset: 0; padding: 60px 68px; display: flex; flex-direction: column }
  .brand { display: flex; align-items: center; gap: 14px; font: 700 34px "Geist", sans-serif; letter-spacing: .02em }
  h1 { font: 500 82px/1.02 "Newsreader", serif; letter-spacing: -.025em; margin: auto 0 22px }
  h1 span { display: block; color: #7d929d }
  p { margin: 0; font-size: 27px; line-height: 1.4; color: #9db0ba; max-width: 760px }
  p b { color: #8fd3ce; font-weight: 500 }
</style></head><body><div class="bg"></div><div class="in"><div class="brand">${MARK}CortiCorp</div>
<h1>One graph under the news<span>and the markets.</span></h1>
<p>The <b>event-driven knowledge graph</b> under Corticorp News and Finance, with evidence-weighted relationships.</p></div></body></html>`;

(async () => {
  const browser = await chromium.launch();
  const page = await browser.newPage({ viewport: { width: 1200, height: 630 }, deviceScaleFactor: 1 });
  await page.route('http://card.local/', (route) => route.fulfill({ status: 200, contentType: 'text/html; charset=utf-8', body: html }));
  await page.goto('http://card.local/', { waitUntil: 'load' });
  await page.evaluate(() => document.fonts.ready);
  await page.waitForTimeout(800);
  await page.screenshot({ path: path.join(ROOT, 'img', 'kg', 'share.jpg'), type: 'jpeg', quality: 88 });
  await browser.close();
  console.log('wrote img/kg/share.jpg', fs.statSync(path.join(ROOT, 'img', 'kg', 'share.jpg')).size, 'bytes');
})();
