const fs = require('fs');
const path = require('path');
const http = require('http');
const https = require('https');
const { URL } = require('url');

const BASELINE_DIR = __dirname;

const UAS = {
  browser: 'Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/131.0.0.0 Safari/537.36',
  googlebot_desktop: 'Mozilla/5.0 (compatible; Googlebot/2.1; +http://www.google.com/bot.html)',
  googlebot_mobile: 'Mozilla/5.0 (Linux; Android 6.0.1; Nexus 5X Build/MMB29P) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/131.0.0.0 Mobile Safari/537.36 (compatible; Googlebot/2.1; +http://www.google.com/bot.html)',
};

const KEY_PATHS = [
  '/',
  '/about',
  '/services',
  '/services/mutual-funds',
  '/services/insurance',
  '/services/fixed-deposit',
  '/services/open-demat',
  '/services/loan',
  '/services/financial-protection',
  '/calculators',
  '/calculators/sip',
  '/lets-talk',
  '/nse-holidays',
  '/bse-holidays',
  '/blog',
  '/blog/jensen-huang-nvidia-impact-on-india-what-to-do-2026',
  '/blog/sebi-mutual-fund-nomination-rule-september-2026',
  '/blog/stock-market-today-13-nov-2026-sensex-nifty-rupee-crude',
  '/robots.txt',
  '/sitemap.xml',
  '/rss.xml',
  '/nonexistent-404-baseline-check',
];

const EXTRA_PATHS = [
  '/fixed-deposit',
  '/financial-protection',
  '/loan',
  '/mutual-funds',
  '/lets-talk?rwg_token=testtoken',
  '/?utm_source=google&utm_medium=organic&utm_campaign=gbp_listing',
  '/calculators?tab=RD',
  '/nse-holidays/n',
  '/about/',
  '/About',
  '/index.html',
];

const HOSTS = [
  'https://www.stockstrail.in',
  'https://stockstrail.in',
  'http://www.stockstrail.in',
  'http://stockstrail.in',
  'https://stockstrail-website.vercel.app',
  'https://learning.stockstrail.in',
  'https://www.learning.stockstrail.in',
];

function fetchOnce(targetUrl, ua) {
  return new Promise((resolve) => {
    const start = performance.now();
    const u = new URL(targetUrl);
    const client = u.protocol === 'https:' ? https : http;
    const req = client.request(
      {
        hostname: u.hostname,
        port: u.port || (u.protocol === 'https:' ? 443 : 80),
        path: u.pathname + u.search,
        method: 'GET',
        headers: {
          'User-Agent': ua,
          Accept: 'text/html,application/xhtml+xml,application/xml;q=0.9,*/*;q=0.8',
          'Accept-Encoding': 'identity',
          Connection: 'close',
        },
        timeout: 8000,
      },
      (res) => {
        const ttfb = performance.now() - start;
        const chunks = [];
        let len = 0;
        res.on('data', (c) => {
          len += c.length;
          if (len < 1500000) chunks.push(c);
        });
        res.on('end', () => {
          const totalMs = performance.now() - start;
          const body = Buffer.concat(chunks).toString('utf8');
          resolve({
            url: targetUrl,
            status: res.statusCode,
            ttfbMs: Math.round(ttfb),
            totalMs: Math.round(totalMs),
            headers: res.headers,
            bodyLength: len,
            body,
          });
        });
      }
    );
    req.on('error', (err) => {
      resolve({ url: targetUrl, status: 0, error: err.message, ttfbMs: Math.round(performance.now() - start), headers: {}, body: '' });
    });
    req.on('timeout', () => {
      req.destroy();
      resolve({ url: targetUrl, status: 0, error: 'TIMEOUT', ttfbMs: Math.round(performance.now() - start), headers: {}, body: '' });
    });
    req.end();
  });
}

function extractSeo(body) {
  if (!body) return {};
  const title = (body.match(/<title[^>]*>([\s\S]*?)<\/title>/i) || [])[1]?.trim() || null;
  const desc = (
    body.match(/<meta[^>]+name=["']description["'][^>]+content=["']([^"']*)["']/i) ||
    body.match(/<meta[^>]+content=["']([^"']*)["'][^>]+name=["']description["']/i) ||
    []
  )[1] || null;
  const canonical = (
    body.match(/<link[^>]+rel=["']canonical["'][^>]+href=["']([^"']*)["']/i) ||
    body.match(/<link[^>]+href=["']([^"']*)["'][^>]+rel=["']canonical["']/i) ||
    []
  )[1] || null;
  const robots = (
    body.match(/<meta[^>]+name=["']robots["'][^>]+content=["']([^"']*)["']/i) ||
    body.match(/<meta[^>]+content=["']([^"']*)["'][^>]+name=["']robots["']/i) ||
    []
  )[1] || null;
  const ogUrl = (
    body.match(/<meta[^>]+property=["']og:url["'][^>]+content=["']([^"']*)["']/i) ||
    body.match(/<meta[^>]+content=["']([^"']*)["'][^>]+property=["']og:url["']/i) ||
    []
  )[1] || null;
  const h1s = [...body.matchAll(/<h1[^>]*>([\s\S]*?)<\/h1>/gi)].map((m) =>
    m[1].replace(/<[^>]+>/g, ' ').replace(/\s+/g, ' ').trim()
  );
  const schemas = [...body.matchAll(/<script[^>]+type=["']application\/ld\+json["'][^>]*>([\s\S]*?)<\/script>/gi)].map((m) => {
    try {
      const parsed = JSON.parse(m[1]);
      return parsed['@type'] || (Array.isArray(parsed['@graph']) ? parsed['@graph'].map((g) => g['@type']) : 'graph');
    } catch {
      return 'INVALID_JSON';
    }
  });
  return { title, desc, canonical, robots, ogUrl, h1Count: h1s.length, h1s, schemas };
}

function slugFile(p) {
  return p === '/' ? 'home' : p.replace(/^\//, '').replace(/[^a-zA-Z0-9_-]/g, '_');
}

async function mapLimit(items, limit, fn) {
  const results = new Array(items.length);
  let i = 0;
  async function worker() {
    while (i < items.length) {
      const idx = i++;
      results[idx] = await fn(items[idx], idx);
    }
  }
  await Promise.all(Array.from({ length: Math.min(limit, items.length) }, worker));
  return results;
}

async function run() {
  const htmlDir = path.join(BASELINE_DIR, 'raw_html');
  fs.mkdirSync(htmlDir, { recursive: true });

  console.log('1) Fetching 22 KEY_PATHS on canonical https://www.stockstrail.in across 3 UAs...');
  const canonicalResults = await mapLimit(KEY_PATHS, 5, async (p) => {
    const row = { path: p, variants: {} };
    for (const [uaName, ua] of Object.entries(UAS)) {
      const res = await fetchOnce('https://www.stockstrail.in' + p, ua);
      const seo = p.endsWith('.xml') || p.endsWith('.txt') ? {} : extractSeo(res.body);
      row.variants[uaName] = {
        status: res.status,
        ttfbMs: res.ttfbMs,
        totalMs: res.totalMs,
        bodyLength: res.bodyLength,
        location: res.headers.location || null,
        xRobotsTag: res.headers['x-robots-tag'] || null,
        cacheControl: res.headers['cache-control'] || null,
        xVercelCache: res.headers['x-vercel-cache'] || null,
        ...seo,
        error: res.error || null,
      };
      if (uaName === 'googlebot_desktop') {
        const ext = p.endsWith('.xml') ? '.xml' : p.endsWith('.txt') ? '.txt' : '.html';
        fs.writeFileSync(path.join(htmlDir, `${slugFile(p)}${ext}`), res.body || '');
        fs.writeFileSync(
          path.join(htmlDir, `${slugFile(p)}.headers.json`),
          JSON.stringify({ status: res.status, ttfbMs: res.ttfbMs, headers: res.headers }, null, 2)
        );
      }
    }
    console.log(
      `  ${p} => status:${row.variants.googlebot_desktop.status} ttfb:${row.variants.googlebot_desktop.ttfbMs}ms h1:${row.variants.googlebot_desktop.h1Count ?? '-'} canonical:${row.variants.googlebot_desktop.canonical ?? '-'}`
    );
    return row;
  });

  console.log('\n2) Fetching host matrix across all 7 host variants for key paths...');
  const hostMatrixPaths = ['/', '/services', '/blog', '/robots.txt', '/sitemap.xml', '/nonexistent-404-check'];
  const hostTasks = [];
  for (const host of HOSTS) {
    for (const p of hostMatrixPaths) {
      for (const [uaName, ua] of Object.entries(UAS)) {
        hostTasks.push({ host, p, uaName, ua });
      }
    }
  }
  const hostResults = await mapLimit(hostTasks, 8, async ({ host, p, uaName, ua }) => {
    const res = await fetchOnce(host + p, ua);
    return {
      host,
      path: p,
      ua: uaName,
      status: res.status,
      ttfbMs: res.ttfbMs,
      location: res.headers.location || null,
      xRobotsTag: res.headers['x-robots-tag'] || null,
      cacheControl: res.headers['cache-control'] || null,
      bodyLength: res.bodyLength,
      error: res.error || null,
    };
  });

  console.log('\n3) Fetching EXTRA_PATHS (GSC anomalies, trailing slash, case, params)...');
  const extraResults = await mapLimit(EXTRA_PATHS, 5, async (p) => {
    const res = await fetchOnce('https://www.stockstrail.in' + p, UAS.googlebot_desktop);
    const seo = extractSeo(res.body);
    console.log(`  ${p} => ${res.status} loc:${res.headers.location || '-'} canonical:${seo.canonical || '-'}`);
    return {
      path: p,
      status: res.status,
      ttfbMs: res.ttfbMs,
      location: res.headers.location || null,
      xRobotsTag: res.headers['x-robots-tag'] || null,
      canonical: seo.canonical,
      robots: seo.robots,
      title: seo.title,
      h1Count: seo.h1Count,
    };
  });

  fs.writeFileSync(
    path.join(BASELINE_DIR, 'baseline_report.json'),
    JSON.stringify({ timestamp: new Date().toISOString(), canonicalResults, hostResults, extraResults }, null, 2)
  );
  console.log('\nSaved baseline to seo-audit/baseline/baseline_report.json');
}

run();
