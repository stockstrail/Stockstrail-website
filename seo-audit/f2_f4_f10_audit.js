const fs = require('fs');
const path = require('path');

const htmlDir = 'seo-audit/baseline/raw_html';
const files = fs.readdirSync(htmlDir).filter((f) => f.endsWith('.html'));

console.log('=== F2/F4/F10 RAW HTML AUDIT ===\n');
const titles = new Map();
const descs = new Map();

for (const f of files.sort()) {
  const html = fs.readFileSync(path.join(htmlDir, f), 'utf8');
  const hdr = JSON.parse(fs.readFileSync(path.join(htmlDir, f.replace('.html', '.headers.json')), 'utf8'));

  const title = (html.match(/<title[^>]*>([\s\S]*?)<\/title>/i) || [])[1]?.trim() || '';
  const desc = (
    html.match(/<meta[^>]+name=["']description["'][^>]+content=["']([^"']*)["']/i) ||
    html.match(/<meta[^>]+content=["']([^"']*)["'][^>]+name=["']description["']/i) ||
    []
  )[1] || '';
  const canonicals = [...html.matchAll(/<link[^>]+rel=["']canonical["'][^>]+href=["']([^"']*)["']/gi)].map((m) => m[1]);
  const ogUrl = (
    html.match(/<meta[^>]+property=["']og:url["'][^>]+content=["']([^"']*)["']/i) ||
    html.match(/<meta[^>]+content=["']([^"']*)["'][^>]+property=["']og:url["']/i) ||
    []
  )[1] || '';
  const ogTitle = (html.match(/<meta[^>]+property=["']og:title["'][^>]+content=["']([^"']*)["']/i) || [])[1] || '';
  const robots = (html.match(/<meta[^>]+name=["']robots["'][^>]+content=["']([^"']*)["']/i) || [])[1] || '';
  const h1s = [...html.matchAll(/<h1[^>]*>([\s\S]*?)<\/h1>/gi)].map((m) =>
    m[1].replace(/<[^>]+>/g, ' ').replace(/\s+/g, ' ').trim()
  );

  // Check JSON-LD URLs
  const jsonLdUrls = [];
  const jsonLdTypes = [];
  for (const m of html.matchAll(/<script[^>]+type=["']application\/ld\+json["'][^>]*>([\s\S]*?)<\/script>/gi)) {
    try {
      const obj = JSON.parse(m[1]);
      if (obj['@type']) jsonLdTypes.push(Array.isArray(obj['@type']) ? obj['@type'].join('+') : obj['@type']);
      if (obj.url) jsonLdUrls.push(obj.url);
      if (obj['@graph']) {
        for (const g of obj['@graph']) {
          if (g['@type']) jsonLdTypes.push(Array.isArray(g['@type']) ? g['@type'].join('+') : g['@type']);
          if (g.url && !g['@type']?.includes('Organization')) jsonLdUrls.push(g.url);
        }
      }
    } catch {
      jsonLdTypes.push('INVALID_JSON_LD');
    }
  }

  // Check Stocks mentions in <a> tags
  const aTagsWithStocks = [...html.matchAll(/<a[^>]+href=["']([^"']+)["'][^>]*>([\s\S]*?)<\/a>/gi)]
    .map((m) => ({ href: m[1], text: m[2].replace(/<[^>]+>/g, ' ').replace(/\s+/g, ' ').trim() }))
    .filter((a) => /\bstocks\b/i.test(a.text) || a.text === 'Stocks trail' || a.text === 'Stockstrail');

  if (!f.includes('404')) {
    if (!titles.has(title)) titles.set(title, []);
    titles.get(title).push(f);
    if (!descs.has(desc)) descs.set(desc, []);
    descs.get(desc).push(f);
  }

  const canMismatch = canonicals[0] !== ogUrl && ogUrl !== '';
  console.log(`File: ${f} (status=${hdr.status}, x-vercel-cache=${hdr.headers['x-vercel-cache'] || '-'}, cache-control=${hdr.headers['cache-control'] || '-'})`);
  console.log(`  title (${title.length}c): ${title}`);
  console.log(`  desc  (${desc.length}c): ${desc}`);
  console.log(`  canonical(${canonicals.length}): ${canonicals.join(' | ')} | og:url: ${ogUrl} ${canMismatch ? '⚠️ MISMATCH' : ''}`);
  console.log(`  robots: ${robots} | x-robots-tag: ${hdr.headers['x-robots-tag'] || '-'}`);
  console.log(`  H1 (${h1s.length}): ${JSON.stringify(h1s)}`);
  console.log(`  Schemas: ${jsonLdTypes.join(', ')}`);
  if (f === 'home.html') {
    console.log(`  Home <a> tags matching "Stocks":`, aTagsWithStocks);
  }
}

console.log('\n=== DUPLICATE TITLES ===');
for (const [t, fsList] of titles.entries()) {
  if (fsList.length > 1) console.log('DUP TITLE:', t, '=>', fsList);
}
console.log('=== DUPLICATE DESCRIPTIONS ===');
for (const [d, fsList] of descs.entries()) {
  if (fsList.length > 1) console.log('DUP DESC:', d, '=>', fsList);
}
