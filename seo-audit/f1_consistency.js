const https = require('https');
const fs = require('fs');
const path = require('path');

const UAS = {
  browser: 'Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/131.0.0.0 Safari/537.36',
  googlebot_desktop: 'Mozilla/5.0 (compatible; Googlebot/2.1; +http://www.google.com/bot.html)',
  googlebot_mobile: 'Mozilla/5.0 (Linux; Android 6.0.1; Nexus 5X Build/MMB29P) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/131.0.0.0 Mobile Safari/537.36 (compatible; Googlebot/2.1; +http://www.google.com/bot.html)',
};

const TARGETS = [
  'https://www.stockstrail.in/',
  'https://www.stockstrail.in/about',
  'https://www.stockstrail.in/services',
  'https://www.stockstrail.in/services/mutual-funds',
  'https://www.stockstrail.in/blog',
  'https://www.stockstrail.in/blog/jensen-huang-nvidia-impact-on-india-what-to-do-2026',
  'https://www.stockstrail.in/calculators/sip',
  'https://www.stockstrail.in/nse-holidays',
  'https://www.stockstrail.in/robots.txt',
  'https://www.stockstrail.in/sitemap.xml',
  'https://stockstrail.in/',
  'https://www.stockstrail.in/nonexistent-f1-test',
];

const ITERATIONS = 50;

function fetchFast(url, ua) {
  return new Promise((resolve) => {
    const start = performance.now();
    const u = new URL(url);
    const req = https.request(
      {
        hostname: u.hostname,
        path: u.pathname + u.search,
        method: 'GET',
        headers: {
          'User-Agent': ua,
          Accept: 'text/html,application/xhtml+xml,application/xml;q=0.9,*/*;q=0.8',
          'Accept-Encoding': 'identity',
          Connection: 'close',
        },
        timeout: 10000,
      },
      (res) => {
        const ttfb = performance.now() - start;
        const chunks = [];
        let len = 0;
        res.on('data', (c) => {
          len += c.length;
          if (len < 1000000) chunks.push(c);
        });
        res.on('end', () => {
          const body = Buffer.concat(chunks).toString('utf8');
          const title = (body.match(/<title[^>]*>([\s\S]*?)<\/title>/i) || [])[1]?.trim() || null;
          const desc = (body.match(/<meta[^>]+name=["']description["'][^>]+content=["']([^"']*)["']/i) || [])[1] || null;
          const canonical = (body.match(/<link[^>]+rel=["']canonical["'][^>]+href=["']([^"']*)["']/i) || [])[1] || null;
          const robots = (body.match(/<meta[^>]+name=["']robots["'][^>]+content=["']([^"']*)["']/i) || [])[1] || null;
          const h1s = [...body.matchAll(/<h1[^>]*>([\s\S]*?)<\/h1>/gi)].length;
          resolve({
            status: res.statusCode,
            ttfbMs: Math.round(ttfb),
            len,
            loc: res.headers.location || null,
            xRobots: res.headers['x-robots-tag'] || null,
            xVercelCache: res.headers['x-vercel-cache'] || null,
            title,
            desc,
            canonical,
            robots,
            h1s,
          });
        });
      }
    );
    req.on('error', (err) => resolve({ status: 0, error: err.message, ttfbMs: Math.round(performance.now() - start) }));
    req.on('timeout', () => { req.destroy(); resolve({ status: 0, error: 'TIMEOUT', ttfbMs: Math.round(performance.now() - start) }); });
    req.end();
  });
}

async function mapLimit(items, limit, fn) {
  const results = new Array(items.length);
  let idx = 0;
  async function worker() {
    while (idx < items.length) {
      const i = idx++;
      results[i] = await fn(items[i], i);
    }
  }
  await Promise.all(Array.from({ length: Math.min(limit, items.length) }, worker));
  return results;
}

function pct(arr, p) {
  const sorted = [...arr].sort((a, b) => a - b);
  return sorted[Math.min(sorted.length - 1, Math.floor((sorted.length - 1) * p))];
}

async function run() {
  const summary = [];
  for (const url of TARGETS) {
    for (const [uaName, ua] of Object.entries(UAS)) {
      const tasks = Array.from({ length: ITERATIONS }, (_, i) => i);
      const runs = await mapLimit(tasks, 10, async () => fetchFast(url, ua));
      const statuses = [...new Set(runs.map((r) => r.status))];
      const canonicals = [...new Set(runs.map((r) => r.canonical))];
      const titles = [...new Set(runs.map((r) => r.title))];
      const descs = [...new Set(runs.map((r) => r.desc))];
      const h1Counts = [...new Set(runs.map((r) => r.h1s))];
      const robotsSet = [...new Set(runs.map((r) => r.robots))];
      const lengths = [...new Set(runs.map((r) => r.len))];
      const ttfbs = runs.map((r) => r.ttfbMs).filter((n) => typeof n === 'number');
      const errors = runs.filter((r) => r.error || r.status === 0 || r.status >= 500);
      const rec = {
        url,
        ua: uaName,
        iterations: ITERATIONS,
        statuses,
        canonicalsCount: canonicals.length,
        titlesCount: titles.length,
        descsCount: descs.length,
        h1Counts,
        robotsSet,
        lengthsCount: lengths.length,
        minLen: Math.min(...lengths.filter(Boolean)),
        maxLen: Math.max(...lengths.filter(Boolean)),
        ttfbMin: Math.min(...ttfbs),
        ttfbP50: pct(ttfbs, 0.5),
        ttfbP95: pct(ttfbs, 0.95),
        ttfbMax: Math.max(...ttfbs),
        errorCount: errors.length,
        errors: errors.slice(0, 3),
      };
      summary.push(rec);
      const variance = statuses.length > 1 || canonicals.length > 1 || titles.length > 1 || h1Counts.length > 1 || errors.length > 0;
      console.log(
        `${variance ? '[VAR]' : '[OK ]'} ${uaName.padEnd(18)} ${url.padEnd(65)} st=${statuses.join(',')} lenU=${lengths.length} p50=${rec.ttfbP50}ms p95=${rec.ttfbP95}ms err=${errors.length}`
      );
    }
  }
  fs.writeFileSync(path.join(__dirname, 'f1_consistency_report.json'), JSON.stringify(summary, null, 2));
}

run();
