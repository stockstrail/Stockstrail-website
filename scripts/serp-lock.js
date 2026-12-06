/**
 * SERP Safety Lock (Phase 0 & Verification Gate)
 * Captures and diffs the exact SEO/SERP fingerprint across every public URL
 * from sitemap.xml and homepage internal links.
 *
 * Usage:
 *   node scripts/serp-lock.js --save        # Save baseline to seo-audit/serp-lock/baseline.json
 *   node scripts/serp-lock.js               # Diff current build against baseline.json (exit 1 on any diff)
 *
 * Env:
 *   SERP_LOCK_URL=https://www.stockstrail.in   # Test live/preview instead of local next start
 *   SERP_LOCK_PREVIEW=1                        # Ignore Vercel preview X-Robots-Tag: noindex
 */

const fs = require('fs');
const path = require('path');
const http = require('http');
const https = require('https');
const crypto = require('crypto');
const { spawn } = require('child_process');

const BASELINE_FILE = path.join(__dirname, '../seo-audit/serp-lock/baseline.json');
const PORT = 3099;
const LOCAL_ORIGIN = `http://127.0.0.1:${PORT}`;
const CANONICAL_ORIGIN = 'https://www.stockstrail.in';

function requestUrl(targetUrl, maxRedirects = 5) {
  return new Promise((resolve) => {
    const startUrl = targetUrl;
    let currentUrl = targetUrl;
    let hops = 0;

    function step() {
      const u = new URL(currentUrl);
      const client = u.protocol === 'https:' ? https : http;
      const req = client.request(
        {
          hostname: u.hostname,
          port: u.port || (u.protocol === 'https:' ? 443 : 80),
          path: u.pathname + u.search,
          method: 'GET',
          headers: {
            'User-Agent': 'Mozilla/5.0 (compatible; Googlebot/2.1; +http://www.google.com/bot.html)',
            Accept: 'text/html,application/xhtml+xml,application/xml;q=0.9,*/*;q=0.8',
            'Accept-Encoding': 'identity',
            Connection: 'close',
          },
          timeout: 15000,
        },
        (res) => {
          const chunks = [];
          res.on('data', (c) => chunks.push(c));
          res.on('end', () => {
            const loc = res.headers.location;
            if (loc && res.statusCode >= 300 && res.statusCode < 400 && hops < maxRedirects) {
              hops++;
              currentUrl = new URL(loc, currentUrl).href;
              return step();
            }
            resolve({
              startUrl,
              finalUrl: currentUrl,
              redirectHops: hops,
              status: res.statusCode,
              headers: res.headers,
              body: Buffer.concat(chunks).toString('utf8'),
            });
          });
        }
      );
      req.on('error', (err) => resolve({ startUrl, finalUrl: currentUrl, redirectHops: hops, status: 0, error: err.message, headers: {}, body: '' }));
      req.on('timeout', () => {
        req.destroy();
        resolve({ startUrl, finalUrl: currentUrl, redirectHops: hops, status: 0, error: 'TIMEOUT', headers: {}, body: '' });
      });
      req.end();
    }
    step();
  });
}

function decodeHtmlEntities(str) {
  return str
    .replace(/&amp;/g, '&')
    .replace(/&lt;/g, '<')
    .replace(/&gt;/g, '>')
    .replace(/&quot;/g, '"')
    .replace(/&#x27;/g, "'")
    .replace(/&#39;/g, "'")
    .replace(/&nbsp;/g, ' ');
}

function extractAttr(tag, attrName) {
  const re = new RegExp(`${attrName}=["']([^"']*)["']`, 'i');
  const m = tag.match(re);
  return m ? decodeHtmlEntities(m[1].trim()) : null;
}

function stripTags(html) {
  return decodeHtmlEntities(html.replace(/<[^>]+>/g, ' ').replace(/\s+/g, ' ').trim());
}

function sortJsonKeys(val) {
  if (Array.isArray(val)) return val.map(sortJsonKeys);
  if (val && typeof val === 'object') {
    const out = {};
    for (const k of Object.keys(val).sort()) {
      out[k] = sortJsonKeys(val[k]);
    }
    return out;
  }
  return val;
}

function collectJsonLdImages(obj, set) {
  if (!obj) return;
  if (Array.isArray(obj)) {
    obj.forEach((item) => collectJsonLdImages(item, set));
    return;
  }
  if (typeof obj === 'object') {
    for (const [k, v] of Object.entries(obj)) {
      if ((k === 'image' || k === 'logo' || k === 'thumbnailUrl') && typeof v === 'string') {
        set.add(v);
      } else if ((k === 'image' || k === 'logo') && v && typeof v === 'object' && typeof v.url === 'string') {
        set.add(v.url);
      } else {
        collectJsonLdImages(v, set);
      }
    }
  }
}

function extractFingerprint(res, origin, isPreview) {
  const html = res.body || '';
  const metaTags = [...html.matchAll(/<meta\b[^>]*>/gi)].map((m) => m[0]);
  const linkTags = [...html.matchAll(/<link\b[^>]*>/gi)].map((m) => m[0]);

  const title = stripTags((html.match(/<title[^>]*>([\s\S]*?)<\/title>/i) || [])[1] || '');
  let description = null;
  let metaRobots = null;
  const og = {};
  const twitter = {};
  const imageSet = new Set();

  for (const tag of metaTags) {
    const name = (extractAttr(tag, 'name') || '').toLowerCase();
    const prop = (extractAttr(tag, 'property') || '').toLowerCase();
    const content = extractAttr(tag, 'content');
    if (name === 'description') description = content;
    if (name === 'robots') metaRobots = content;
    if (prop.startsWith('og:') && content !== null) {
      og[prop] = content;
      if (prop === 'og:image') imageSet.add(content);
    }
    if (name.startsWith('twitter:') && content !== null) {
      twitter[name] = content;
      if (name === 'twitter:image') imageSet.add(content);
    }
  }

  let canonical = null;
  for (const tag of linkTags) {
    const rel = (extractAttr(tag, 'rel') || '').toLowerCase();
    if (rel === 'canonical') {
      canonical = extractAttr(tag, 'href');
      break;
    }
  }

  const h1Texts = [...html.matchAll(/<h1\b[^>]*>([\s\S]*?)<\/h1>/gi)].map((m) => stripTags(m[1]));
  const h2Texts = [...html.matchAll(/<h2\b[^>]*>([\s\S]*?)<\/h2>/gi)].map((m) => stripTags(m[1]));
  const h3Texts = [...html.matchAll(/<h3\b[^>]*>([\s\S]*?)<\/h3>/gi)].map((m) => stripTags(m[1]));

  const jsonLd = [];
  for (const m of html.matchAll(/<script[^>]+type=["']application\/ld\+json["'][^>]*>([\s\S]*?)<\/script>/gi)) {
    try {
      const parsed = JSON.parse(m[1]);
      collectJsonLdImages(parsed, imageSet);
      jsonLd.push(sortJsonKeys(parsed));
    } catch {
      jsonLd.push({ error: 'INVALID_JSON_LD', raw: m[1].trim() });
    }
  }

  // Extract internal links from <a> tags
  const linkSet = new Set();
  for (const m of html.matchAll(/<a\b[^>]*href=["']([^"']+)["'][^>]*>/gi)) {
    const rawHref = decodeHtmlEntities(m[1].trim());
    if (rawHref.startsWith('#') || rawHref.startsWith('mailto:') || rawHref.startsWith('tel:') || rawHref.startsWith('javascript:')) {
      continue;
    }
    if (rawHref.startsWith('/')) {
      linkSet.add(rawHref);
    } else if (rawHref.startsWith(CANONICAL_ORIGIN)) {
      linkSet.add(rawHref);
    } else if (rawHref.startsWith(origin)) {
      linkSet.add(rawHref.replace(origin, '') || '/');
    }
  }

  // Extract raw visible main text (from <main> if present, fallback <body>)
  const mainMatch = html.match(/<main\b[^>]*>([\s\S]*?)<\/main>/i) || html.match(/<body\b[^>]*>([\s\S]*?)<\/body>/i);
  let mainHtml = mainMatch ? mainMatch[1] : html;
  mainHtml = mainHtml
    .replace(/<script\b[^>]*>[\s\S]*?<\/script>/gi, ' ')
    .replace(/<style\b[^>]*>[\s\S]*?<\/style>/gi, ' ')
    .replace(/<noscript\b[^>]*>[\s\S]*?<\/noscript>/gi, ' ')
    .replace(/<svg\b[^>]*>[\s\S]*?<\/svg>/gi, ' ');
  const visibleText = stripTags(mainHtml);
  const visibleTextHash = crypto.createHash('sha256').update(visibleText).digest('hex');

  let xRobotsTag = res.headers['x-robots-tag'] || null;
  if (isPreview && xRobotsTag && xRobotsTag.toLowerCase().includes('noindex')) {
    xRobotsTag = '[PREVIEW_NOINDEX_EXCLUDED]';
  }

  const normalizedFinalUrl = res.finalUrl.startsWith(origin)
    ? CANONICAL_ORIGIN + res.finalUrl.slice(origin.length)
    : res.finalUrl;

  return {
    status: res.status,
    finalUrl: normalizedFinalUrl,
    redirectHops: res.redirectHops,
    title,
    description,
    canonical,
    metaRobots,
    xRobotsTag,
    og: sortJsonKeys(og),
    twitter: sortJsonKeys(twitter),
    h1Count: h1Texts.length,
    h1Texts,
    h2Texts,
    h3Texts,
    jsonLd,
    internalLinks: Array.from(linkSet).sort(),
    visibleTextHash,
    ogAndJsonLdImages: Array.from(imageSet).sort(),
  };
}

async function waitForServer(origin, maxWaitMs = 20000) {
  const start = Date.now();
  while (Date.now() - start < maxWaitMs) {
    const r = await requestUrl(origin + '/robots.txt', 0);
    if (r.status === 200) return true;
    await new Promise((r) => setTimeout(r, 400));
  }
  throw new Error(`Local Next.js server failed to start within ${maxWaitMs}ms`);
}

async function main() {
  const isSave = process.argv.includes('--save');
  const isPreview = process.env.SERP_LOCK_PREVIEW === '1';
  const customOrigin = process.env.SERP_LOCK_URL ? process.env.SERP_LOCK_URL.replace(/\/$/, '') : null;
  const origin = customOrigin || LOCAL_ORIGIN;

  let serverProc = null;
  if (!customOrigin) {
    console.log(`Starting local production server on ${LOCAL_ORIGIN}...`);
    serverProc = spawn(process.platform === 'win32' ? 'npx.cmd' : 'npx', ['next', 'start', '-p', String(PORT)], {
      cwd: path.join(__dirname, '..'),
      stdio: 'ignore',
      detached: false,
      shell: process.platform === 'win32',
    });
    await waitForServer(LOCAL_ORIGIN);
  }

  try {
    // 1. Fetch robots.txt & sitemap.xml
    const robotsRes = await requestUrl(origin + '/robots.txt', 0);
    const sitemapRes = await requestUrl(origin + '/sitemap.xml', 0);

    const pathSet = new Set();
    for (const m of sitemapRes.body.matchAll(/<loc>([^<]+)<\/loc>/gi)) {
      try {
        const u = new URL(m[1].trim());
        pathSet.add(u.pathname || '/');
      } catch {}
    }

    // 2. Also fetch homepage to collect internal links
    const homeRes = await requestUrl(origin + '/', 5);
    const homeFp = extractFingerprint(homeRes, origin, isPreview);
    for (const href of homeFp.internalLinks) {
      if (href.startsWith('/')) {
        const clean = href.split('#')[0].split('?')[0] || '/';
        if (!/\.(pdf|png|jpg|jpeg|webp|svg|ico|xml|txt)$/i.test(clean)) {
          pathSet.add(clean);
        }
      }
    }

    const allPaths = Array.from(pathSet).sort();
    console.log(`Crawling ${allPaths.length} public URLs on ${origin}...`);

    const pages = {};
    for (const p of allPaths) {
      const res = p === '/' ? homeRes : await requestUrl(origin + p, 5);
      pages[p] = extractFingerprint(res, origin, isPreview);
    }

    const currentSnapshot = {
      robotsTxt: { status: robotsRes.status, body: robotsRes.body.trim() },
      sitemapXml: {
        status: sitemapRes.status,
        urls: [...sitemapRes.body.matchAll(/<loc>([^<]+)<\/loc>/gi)].map((m) => m[1].trim()),
      },
      pages,
    };

    if (isSave) {
      fs.mkdirSync(path.dirname(BASELINE_FILE), { recursive: true });
      fs.writeFileSync(BASELINE_FILE, JSON.stringify(currentSnapshot, null, 2));
      console.log(`✅ SERP Lock baseline saved (${allPaths.length} pages) -> ${BASELINE_FILE}`);
      return;
    }

    if (!fs.existsSync(BASELINE_FILE)) {
      console.error('❌ Baseline file missing. Run: node scripts/serp-lock.js --save');
      process.exit(1);
    }

    const baseline = JSON.parse(fs.readFileSync(BASELINE_FILE, 'utf8'));
    const diffs = [];

    if (JSON.stringify(baseline.robotsTxt) !== JSON.stringify(currentSnapshot.robotsTxt)) {
      diffs.push('robots.txt changed!');
    }
    if (JSON.stringify(baseline.sitemapXml) !== JSON.stringify(currentSnapshot.sitemapXml)) {
      diffs.push(`sitemap.xml URLs changed! baseline=${baseline.sitemapXml.urls.length}, current=${currentSnapshot.sitemapXml.urls.length}`);
    }

    const allKeys = new Set([...Object.keys(baseline.pages), ...Object.keys(currentSnapshot.pages)]);
    for (const p of allKeys) {
      const b = baseline.pages[p];
      const c = currentSnapshot.pages[p];
      if (!b) {
        diffs.push(`[${p}] NEW URL appeared not in baseline`);
        continue;
      }
      if (!c) {
        diffs.push(`[${p}] URL MISSING from current crawl`);
        continue;
      }
      for (const field of Object.keys(b)) {
        if (JSON.stringify(b[field]) !== JSON.stringify(c[field])) {
          diffs.push(`[${p}] field "${field}" changed:\n  BEFORE: ${JSON.stringify(b[field]).slice(0, 200)}\n  AFTER : ${JSON.stringify(c[field]).slice(0, 200)}`);
        }
      }
    }

    if (diffs.length > 0) {
      console.error(`\n❌ SERP SAFETY LOCK FAILED with ${diffs.length} difference(s):\n`);
      diffs.forEach((d) => console.error(' - ' + d));
      process.exit(1);
    }

    console.log(`\n✅ SERP SAFETY LOCK PASSED: ZERO diffs across all ${allPaths.length} public URLs, robots.txt, and sitemap.xml.\n`);
  } finally {
    if (serverProc) {
      if (process.platform === 'win32') {
        spawn('taskkill', ['/pid', String(serverProc.pid), '/f', '/t'], { stdio: 'ignore' });
      } else {
        serverProc.kill('SIGKILL');
      }
    }
  }
}

main().catch((err) => {
  console.error(err);
  process.exit(1);
});
