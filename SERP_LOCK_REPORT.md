# SERP Safety Lock & SEO Parity Report

## 1. Overview
To guarantee that performance changes never altered anything Google Search reads for SERP indexing, snippets, or sitelinks (`https://www.stockstrail.in`), every commit on `perf-safe` was verified against `seo-audit/serp-lock/baseline.json` using `npm run serp-lock` (`scripts/serp-lock.js`).

## 2. Fields Fingerprinted Across All 46 Public URLs
For every URL discovered from `/sitemap.xml` and internal `/` links (plus `/robots.txt` and `/sitemap.xml` raw contents):
- HTTP status code, final URL, and redirect hop count
- `<title>`, `<meta name="description">`, `<link rel="canonical">`
- `<meta name="robots">` and `X-Robots-Tag` response header
- All `og:*` and `twitter:*` meta tags
- `<h1>` count and exact texts, `<h2>` and `<h3>` heading lists
- Normalized JSON-LD `@graph` / structured data objects
- Full sorted set of internal link `href`s
- SHA-256 hash (`visibleTextHash`) of visible text inside `<main>` in the raw HTML
- OG and JSON-LD image URLs

## 3. Final SERP Lock Verification Result (HEAD `c7e362b`)
Command run against `npm run build` (`next start -p 3099`):
```text
Crawling 46 public URLs on http://127.0.0.1:3099...

✅ SERP SAFETY LOCK PASSED: ZERO diffs across all 46 public URLs, robots.txt, and sitemap.xml.
```

## 4. Googlebot Parity & Functional Browser Verification (`7` Core Routes)
Verified on `next start -p 3096` comparing `Mozilla/5.0 (compatible; Googlebot/2.1; +http://www.google.com/bot.html)` vs desktop Chromium User-Agent, plus headless Microsoft Edge CDP session:

| Route | HTTP Status | H1 Count | Canonical URL | Valid JSON-LD Blocks | `noindex` | Googlebot == Browser Raw HTML |
| --- | --- | --- | --- | --- | --- | --- |
| `/` | `200` | `1` | `https://www.stockstrail.in` | `3` | `false` | `true` |
| `/services` | `200` | `1` | `https://www.stockstrail.in/services` | `3` | `false` | `true` |
| `/about` | `200` | `1` | `https://www.stockstrail.in/about` | `3` | `false` | `true` |
| `/blog` | `200` | `1` | `https://www.stockstrail.in/blog` | `2` | `false` | `true` |
| `/calculators/sip` | `200` | `1` | `https://www.stockstrail.in/calculators/sip` | `2` | `false` | `true` |
| `/lets-talk` | `200` | `1` | `https://www.stockstrail.in/lets-talk` | `4` | `false` | `true` |
| `/check-risk-profile` | `200` | `1` | `https://www.stockstrail.in/check-risk-profile` | `2` | `false` | `true` |

### Browser Functional & Analytics Smoke Checks
- **Console Errors:** `0` (`[]`)
- **Uncaught Exceptions / Hydration Errors:** `0` (`[]`)
- **Failed Same-Origin Network Requests:** `0` (`[]`)
- **GA4 (`G-NS7B14241Y`) Trigger Verification:** Simulated user `scroll` / `pointerdown` injected `googletagmanager.com/gtag/js?id=G-NS7B14241Y` cleanly (`hasGtagFn: true`, `dataLayerLen: 4`, `gaRequestsCount: 2`).
- **Interactive UI Smoke Clicks:** Goal tab switcher in `HeroShowcaseCard` and Review category filter in `TestimonialsClient` verified active cleanly without errors.
- **TypeScript & ESLint:** `npx tsc --noEmit` exited `0`; `npx eslint` across all modified/created files reported `0` errors.
