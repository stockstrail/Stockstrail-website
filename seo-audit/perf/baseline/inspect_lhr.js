const fs = require('fs');
const lhr = JSON.parse(fs.readFileSync(process.argv[2] || 'seo-audit/perf/baseline/lh_mobile_run2.json', 'utf8'));

console.log('=== SCORES ===');
for (const [k, v] of Object.entries(lhr.categories)) {
  console.log(k, Math.round(v.score * 100));
}

console.log('\n=== FAILED / WARNED AUDITS (< 0.9) ===');
for (const a of Object.values(lhr.audits)) {
  if (a.score !== null && a.score < 0.9) {
    console.log(`- [${a.id}] score=${a.score} | ${a.title} | ${a.displayValue || ''}`);
  }
}

console.log('\n=== RENDER BLOCKING ===');
for (const id of ['render-blocking-resources', 'render-blocking-insight']) {
  if (lhr.audits[id]?.details?.items) {
    console.log(id, JSON.stringify(lhr.audits[id].details.items, null, 2));
  }
}

console.log('\n=== UNUSED JS ===');
for (const id of ['unused-javascript', 'unused-css-rules']) {
  if (lhr.audits[id]?.details?.items) {
    console.log(id, JSON.stringify(lhr.audits[id].details.items, null, 2));
  }
}

console.log('\n=== LEGACY JS ===');
for (const id of ['legacy-javascript', 'legacy-javascript-insight']) {
  if (lhr.audits[id]?.details?.items) {
    console.log(id, JSON.stringify(lhr.audits[id].details.items, null, 2));
  }
}

console.log('\n=== FORCED REFLOW & LONG TASKS & DOM SIZE & LCP BREAKDOWN ===');
for (const id of ['forced-reflow-insight', 'long-tasks', 'dom-size', 'dom-size-insight', 'lcp-breakdown-insight', 'largest-contentful-paint-element', 'color-contrast', 'network-dependency-tree-insight']) {
  if (lhr.audits[id]?.details) {
    console.log(`\n--- ${id} (${lhr.audits[id].displayValue || ''}) ---`);
    console.log(JSON.stringify(lhr.audits[id].details, null, 2).slice(0, 3000));
  }
}
