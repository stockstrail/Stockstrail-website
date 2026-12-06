const https = require('https');
const fs = require('fs');
const path = require('path');

const OUT_DIR = path.join(__dirname);
fs.mkdirSync(OUT_DIR, { recursive: true });

function fetchPsi(strategy) {
  return new Promise((resolve) => {
    const url = `https://www.googleapis.com/pagespeedonline/v5/runPagespeed?url=${encodeURIComponent('https://www.stockstrail.in/')}&strategy=${strategy}&category=performance&category=accessibility&category=best-practices&category=seo`;
    console.log(`Querying PSI API (${strategy})...`);
    const req = https.get(url, { timeout: 90000 }, (res) => {
      let body = '';
      res.on('data', (c) => (body += c));
      res.on('end', () => {
        try {
          const json = JSON.parse(body);
          fs.writeFileSync(path.join(OUT_DIR, `psi_${strategy}.json`), JSON.stringify(json, null, 2));
          if (json.error) {
            console.error(`PSI ${strategy} API error:`, json.error.message);
            return resolve({ strategy, error: json.error.message });
          }
          const cats = json.lighthouseResult?.categories || {};
          const audits = json.lighthouseResult?.audits || {};
          const summary = {
            strategy,
            scores: {
              performance: Math.round((cats.performance?.score || 0) * 100),
              accessibility: Math.round((cats.accessibility?.score || 0) * 100),
              bestPractices: Math.round((cats['best-practices']?.score || 0) * 100),
              seo: Math.round((cats.seo?.score || 0) * 100),
            },
            metrics: {
              lcp: audits['largest-contentful-paint']?.displayValue,
              cls: audits['cumulative-layout-shift']?.displayValue,
              tbt: audits['total-blocking-time']?.displayValue,
              fcp: audits['first-contentful-paint']?.displayValue,
              si: audits['speed-index']?.displayValue,
            },
            cruxFieldData: json.loadingExperience?.metrics || null,
            failedOrWarnedAudits: Object.values(audits)
              .filter((a) => a.score !== null && a.score < 0.9 && (a.details || a.numericValue))
              .map((a) => ({ id: a.id, title: a.title, score: a.score, displayValue: a.displayValue })),
          };
          console.log(`PSI ${strategy} scores:`, summary.scores, 'metrics:', summary.metrics);
          resolve(summary);
        } catch (e) {
          console.error(`PSI ${strategy} parse error:`, e.message);
          resolve({ strategy, error: e.message });
        }
      });
    });
    req.on('error', (e) => resolve({ strategy, error: e.message }));
    req.on('timeout', () => { req.destroy(); resolve({ strategy, error: 'TIMEOUT' }); });
  });
}

Promise.all([fetchPsi('mobile'), fetchPsi('desktop')]).then((res) => {
  fs.writeFileSync(path.join(OUT_DIR, 'psi_summary.json'), JSON.stringify(res, null, 2));
});
