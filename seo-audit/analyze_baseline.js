const fs = require('fs');
const r = JSON.parse(fs.readFileSync('seo-audit/baseline/baseline_report.json', 'utf8'));

console.log('=== HOST MATRIX (Googlebot Desktop) ===');
for (const h of r.hostResults) {
  if (h.ua === 'googlebot_desktop') {
    console.log(
      h.host.padEnd(40),
      h.path.padEnd(26),
      String(h.status).padEnd(5),
      String(h.ttfbMs + 'ms').padEnd(8),
      'loc=' + (h.location || '-'),
      h.error ? 'ERR=' + h.error : ''
    );
  }
}

console.log('\n=== CANONICAL HOST RESULTS ACROSS 3 UAs ===');
for (const row of r.canonicalResults) {
  const b = row.variants.browser;
  const gd = row.variants.googlebot_desktop;
  const gm = row.variants.googlebot_mobile;
  const diffs = [];
  if (b.status !== gd.status || gd.status !== gm.status) diffs.push('STATUS');
  if (b.title !== gd.title || gd.title !== gm.title) diffs.push('TITLE');
  if (b.desc !== gd.desc || gd.desc !== gm.desc) diffs.push('DESC');
  if (b.canonical !== gd.canonical || gd.canonical !== gm.canonical) diffs.push('CANONICAL');
  if (b.h1Count !== gd.h1Count || gd.h1Count !== gm.h1Count) diffs.push('H1_COUNT');
  if (b.robots !== gd.robots || gd.robots !== gm.robots) diffs.push('ROBOTS');
  console.log(
    row.path.padEnd(58),
    (diffs.length ? 'DIFF:' + diffs.join(',') : 'MATCH').padEnd(12),
    `st:${b.status}/${gd.status}/${gm.status}`,
    `ttfb:${b.ttfbMs}/${gd.ttfbMs}/${gm.ttfbMs}ms`,
    `len:${b.bodyLength}/${gd.bodyLength}/${gm.bodyLength}`
  );
}
