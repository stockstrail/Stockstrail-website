const fs = require('fs');
const lhr = JSON.parse(fs.readFileSync(process.argv[2] || 'seo-audit/perf/baseline/lh_mobile_run2.json', 'utf8'));
for (const id of ['label-content-name-mismatch', 'long-tasks', 'dom-size', 'dom-size-insight', 'lcp-breakdown-insight', 'bootup-time', 'mainthread-work-breakdown', 'color-contrast']) {
  if (lhr.audits[id]) {
    console.log('\n=== ' + id + ' (' + (lhr.audits[id].displayValue || '') + ') ===');
    console.log(JSON.stringify(lhr.audits[id].details, null, 2));
  }
}
