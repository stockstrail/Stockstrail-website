/**
 * Local Lighthouse After-Suite Runner (3x mobile + 3x desktop, median)
 * Uses installed Microsoft Edge (Chromium) with npx lighthouse.
 */
const fs = require('fs');
const path = require('path');
const { spawn, execSync } = require('child_process');
const http = require('http');

const PORT = 3098;
const TARGET = `http://127.0.0.1:${PORT}/`;
const CHROME_PATH = 'C:\\Program Files (x86)\\Microsoft\\Edge\\Application\\msedge.exe';
const OUT_DIR = __dirname;

function waitForServer(url, maxWaitMs = 20000) {
  return new Promise((resolve, reject) => {
    const start = Date.now();
    function check() {
      const req = http.get(url, (res) => {
        if (res.statusCode === 200) return resolve();
        retry();
      });
      req.on('error', retry);
    }
    function retry() {
      if (Date.now() - start > maxWaitMs) return reject(new Error('Server timeout'));
      setTimeout(check, 400);
    }
    check();
  });
}

function median(arr) {
  const s = [...arr].sort((a, b) => a - b);
  return s[Math.floor(s.length / 2)];
}

function runLighthouseOnce(formFactor, runIdx) {
  const outFile = path.join(OUT_DIR, `lh_${formFactor}_run${runIdx}.json`);
  const presetFlag = formFactor === 'desktop' ? '--preset=desktop' : '';
  const chromeFlags = '--headless --no-sandbox --disable-gpu';
  const cmd = `npx --yes lighthouse ${TARGET} ${presetFlag} --output=json --output-path="${outFile}" --chrome-flags="${chromeFlags}" --only-categories=performance,accessibility,best-practices,seo --quiet`;
  console.log(`Running Lighthouse (${formFactor} #${runIdx})...`);
  execSync(cmd, {
    env: { ...process.env, CHROME_PATH },
    stdio: 'pipe',
    timeout: 120000,
  });
  return JSON.parse(fs.readFileSync(outFile, 'utf8'));
}

function summarizeRun(lhr) {
  const cats = lhr.categories || {};
  const audits = lhr.audits || {};
  const lcpBreakdown = audits['lcp-breakdown-insight']?.details?.items || audits['largest-contentful-paint-element']?.details?.items || [];
  const subparts = lcpBreakdown?.[0]?.items || [];
  const renderDelayItem = subparts.find((s) => s.subpart === 'elementRenderDelay');
  return {
    scores: {
      performance: Math.round((cats.performance?.score || 0) * 100),
      accessibility: Math.round((cats.accessibility?.score || 0) * 100),
      bestPractices: Math.round((cats['best-practices']?.score || 0) * 100),
      seo: Math.round((cats.seo?.score || 0) * 100),
    },
    metrics: {
      fcpMs: Math.round(audits['first-contentful-paint']?.numericValue || 0),
      lcpMs: Math.round(audits['largest-contentful-paint']?.numericValue || 0),
      elementRenderDelayMs: Math.round(renderDelayItem?.duration || 0),
      tbtMs: Math.round(audits['total-blocking-time']?.numericValue || 0),
      cls: Number((audits['cumulative-layout-shift']?.numericValue || 0).toFixed(4)),
      siMs: Math.round(audits['speed-index']?.numericValue || 0),
      ttfbMs: Math.round(audits['server-response-time']?.numericValue || 0),
    },
    failedAudits: Object.values(audits)
      .filter((a) => a.score !== null && a.score < 0.9)
      .map((a) => ({ id: a.id, title: a.title, score: a.score, displayValue: a.displayValue })),
    unusedJs: audits['unused-javascript']?.details?.items || [],
    renderBlocking: audits['render-blocking-resources']?.details?.items || audits['render-blocking-insight']?.details?.items || [],
    forcedReflow: audits['forced-reflow-insight']?.details?.items || [],
    legacyJs: audits['legacy-javascript']?.details?.items || audits['legacy-javascript-insight']?.details?.items || [],
    colorContrast: audits['color-contrast']?.details?.items || [],
    domSize: audits['dom-size']?.details?.items || audits['dom-size-insight']?.details?.items || [],
    lcpBreakdown,
  };
}

async function main() {
  const serverProc = spawn('npx.cmd', ['next', 'start', '-p', String(PORT)], {
    cwd: path.join(__dirname, '../../..'),
    stdio: 'ignore',
    shell: true,
  });
  await waitForServer(TARGET);
  console.log(`Local production server up on ${TARGET}`);

  try {
    const report = {};
    for (const ff of ['mobile', 'desktop']) {
      const runs = [];
      for (let i = 1; i <= 3; i++) {
        if (i > 1 || ff === 'desktop') {
          await new Promise((r) => setTimeout(r, 4000));
        }
        const lhr = runLighthouseOnce(ff, i);
        runs.push(summarizeRun(lhr));
      }
      report[ff] = {
        median: {
          performance: median(runs.map((r) => r.scores.performance)),
          accessibility: median(runs.map((r) => r.scores.accessibility)),
          bestPractices: median(runs.map((r) => r.scores.bestPractices)),
          seo: median(runs.map((r) => r.scores.seo)),
          lcpMs: median(runs.map((r) => r.metrics.lcpMs)),
          elementRenderDelayMs: median(runs.map((r) => r.metrics.elementRenderDelayMs)),
          cls: median(runs.map((r) => r.metrics.cls)),
          tbtMs: median(runs.map((r) => r.metrics.tbtMs)),
          fcpMs: median(runs.map((r) => r.metrics.fcpMs)),
          ttfbMs: median(runs.map((r) => r.metrics.ttfbMs)),
        },
        runs,
      };
      console.log(`\n=== ${ff.toUpperCase()} MEDIAN ===`, report[ff].median);
    }
    fs.writeFileSync(path.join(OUT_DIR, 'lighthouse_summary.json'), JSON.stringify(report, null, 2));
    console.log('\nSaved Lighthouse after-suite summary -> seo-audit/perf/after/lighthouse_summary.json');
  } finally {
    spawn('taskkill', ['/pid', String(serverProc.pid), '/f', '/t'], { stdio: 'ignore' });
  }
}

main().catch((err) => {
  console.error(err);
  process.exit(1);
});
