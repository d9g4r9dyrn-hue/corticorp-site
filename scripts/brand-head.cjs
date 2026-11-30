// Give every site page the shared brand block: tab icons, the three web fonts and css/brand.css,
// and the organisation mark in front of the "CortiCorp" wordmark.
//
//   node scripts/brand-head.cjs          apply (safe to run again; the block is replaced, not repeated)
//   node scripts/brand-head.cjs --check  list what would change, write nothing
//
// Run it after adding a page. The two books (idea-catalogue-*, spys-cookbook-*) are built and
// deployed from the books repository and are left alone; they still get /favicon.ico, which
// browsers ask for on their own.
const fs = require('fs');
const path = require('path');
const ROOT = path.join(__dirname, '..');
const SKIP = /^(dist|node_modules|scripts|src|idea-catalogue-[^/]+|spys-cookbook-[^/]+|projects\/catfishcheck\/app)\//;
const check = process.argv.includes('--check');

const FONTS = 'https://fonts.googleapis.com/css2?family=Geist:wght@400..800&family=Geist+Mono:wght@400;500&family=Newsreader:opsz,wght@6..72,400..600&display=swap';
const BLOCK = [
  '<!-- brand:start (written by scripts/brand-head.cjs) -->',
  '<link rel="icon" href="/favicon.ico" sizes="48x48">',
  '<link rel="icon" href="/favicon.svg" type="image/svg+xml">',
  '<link rel="apple-touch-icon" href="/apple-touch-icon.png">',
  '<link rel="preconnect" href="https://fonts.googleapis.com">',
  '<link rel="preconnect" href="https://fonts.gstatic.com" crossorigin>',
  `<link rel="stylesheet" href="${FONTS}">`,
  '<link rel="stylesheet" href="/css/brand.css">',
  '<!-- brand:end -->',
];
// The mark as drawn in brand-art/mark (32 grid), at the size the home page header already used.
const MARK = '<svg width="20" height="20" viewBox="0 0 32 32" aria-hidden="true">'
  + '<path d="M16 11v7M16 17H7.5v4M16 17h8.5v4" fill="none" stroke="#4d6b7b" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/>'
  + '<circle cx="16" cy="9" r="4.6" fill="#d8a75b"/><circle cx="7.5" cy="23.2" r="3.7" fill="#49a6a3"/>'
  + '<circle cx="16" cy="23.2" r="3.7" fill="#49a6a3"/><circle cx="24.5" cy="23.2" r="3.7" fill="#49a6a3"/></svg>';

function walk(dir, out = []) {
  for (const e of fs.readdirSync(dir, { withFileTypes: true })) {
    if (e.name.startsWith('.')) continue;
    const p = path.join(dir, e.name);
    const rel = path.relative(ROOT, p).replace(/\\/g, '/');
    if (e.isDirectory()) { if (!SKIP.test(rel + '/')) walk(p, out); } else if (rel.endsWith('.html') && !SKIP.test(rel)) out.push(rel);
  }
  return out;
}

let changed = 0;
for (const rel of walk(ROOT).sort()) {
  const file = path.join(ROOT, rel);
  const before = fs.readFileSync(file, 'utf8');
  const eol = before.includes('\r\n') ? '\r\n' : '\n';
  let s = before;
  const notes = [];

  // 1. The head block, replaced in place when present, otherwise put last in <head> so its
  //    stylesheet comes after the page's own <style>.
  const block = BLOCK.join(eol) + eol;
  const had = /<!-- brand:start[\s\S]*?<!-- brand:end -->\r?\n?/;
  if (had.test(s)) s = s.replace(had, () => block);
  else if (/<\/head>/i.test(s)) { s = s.replace(/<\/head>/i, (m) => block + m); notes.push('head block'); }
  else { console.log(`skip ${rel}: no </head>`); continue; }

  // 2. The wordmark: a bare-text brand link gets the mark and the one spelling.
  s = s.replace(/(<a class="brand"[^>]*>)\s*(?:CortiCorp|CORTICORP)\s*(<\/a>)/g, (m, open, close) => { notes.push('wordmark'); return `${open}${MARK}CortiCorp${close}`; });

  if (s !== before) {
    changed += 1;
    console.log(`${check ? 'would change' : 'changed'} ${rel}${notes.length ? ': ' + notes.join(', ') : ''}`);
    if (!check) fs.writeFileSync(file, s);
  }
}
console.log(`${changed} page(s) ${check ? 'would change' : 'changed'}`);
