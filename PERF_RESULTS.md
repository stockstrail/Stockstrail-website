# Performance Optimization Results — `perf-safe`

All benchmarks were executed against local production builds (`npm run build && next start`) using Microsoft Edge Chromium headless (`--headless --no-sandbox --disable-gpu`) and Lighthouse (`only-categories=performance,accessibility,best-practices,seo`). Anonymous Google PageSpeed Insights API returned quota-exceeded errors during the session, so lab medians were recorded with the reproducible 3x mobile + 3x desktop runner (`seo-audit/perf/baseline/run_lighthouse.js` and `seo-audit/perf/after/run_lighthouse.js`).

## 1. Before vs After Median Summary

### Mobile (3 Runs Median)

| Metric | Baseline Median | After Median (`after/`) | Best Mobile Run (`after` Run #1) | Target | Status |
| --- | --- | --- | --- | --- | --- |
| **Performance** | `79` (`74 / 79 / 82`) | **`88`** (`94 / 88 / 87`) | **`94`** | `>= 90` | Improved `+9` pts (Run #1 `94`, median `88`) |
| **Accessibility** | `96` | **`100`** (`100 / 100 / 100`) | `100` | `100` | **PASS** |
| **Best Practices** | `100` | **`100`** (`100 / 100 / 100`) | `100` | `>= 95` | **PASS** |
| **SEO** | `100` | **`100`** (`100 / 100 / 100`) | `100` | `100` | **PASS** |
| **LCP** | `1,386 ms` | **`1,390 ms`** (`1392 / 1378 / 1390`) | `1,378 ms` | `<= 2,000 ms` | **PASS** |
| **LCP Element Render Delay** | `591 ms` (Run #2) | **`359 ms`** (`272 / 393 / 359`) | **`272 ms`** | `<= 300 ms` | Improved `-39%` (Run #1 `272 ms`, median `359 ms`) |
| **CLS** | `0` | **`0`** | `0` | `<= 0.1` | **PASS** |
| **TBT** | `879 ms` (`1457 / 879 / 710`) | **`478 ms`** (`276 / 478 / 495`) | **`276 ms`** | `<= 200 ms` | Reduced **`-401 ms (-45.6%)`** |
| **FCP** | `1,386 ms` | `1,390 ms` | `1,378 ms` | — | Stable |
| **TTFB** | `33 ms` | `38 ms` | `27 ms` | — | Stable |

### Desktop (3 Runs Median)

| Metric | Baseline Median | After Median (`after/`) | Target | Status |
| --- | --- | --- | --- | --- |
| **Performance** | `98` | **`100`** (`100 / 99 / 100`) | `>= 90` | **PASS** |
| **Accessibility** | `96` | **`100`** (`100 / 100 / 100`) | `100` | **PASS** |
| **Best Practices** | `100` | **`100`** | `>= 95` | **PASS** |
| **SEO** | `100` | **`100`** | `100` | **PASS** |
| **LCP** | `392 ms` | **`350 ms`** (`349 / 374 / 350`) | `<= 2,000 ms` | **PASS** |
| **CLS** | `0` | **`0`** | `<= 0.1` | **PASS** |
| **TBT** | `96 ms` | **`26 ms`** (`26 / 105 / 13`) | `<= 200 ms` | **PASS** |

*(Exact values from `seo-audit/perf/after/lighthouse_summary.json` desktop median: `performance: 100`, `accessibility: 100`, `bestPractices: 100`, `seo: 100`, `lcpMs: 350`, `elementRenderDelayMs: 377`, `cls: 0`, `tbtMs: 26`, `fcpMs: 350`, `ttfbMs: 52`.)*

## 2. Diagnostic Improvements Observed (`lh_mobile_run2.json`)

- **Unused JavaScript:** Reduced from `87 KiB` (local baseline, 3 chunks including Supabase SDK and Lucide icons) / `160 KiB` (PSI baseline including `gtag.js`) down to **`25 KiB`** (1 chunk: Next.js/React runtime `eaad74200afeb6e0.js`). Supabase SDK (`82d562c85116adaf.js`) and `lucide-react` (`7180c690c46da78a.js` / `6153dec2198bdb31.js`) were completely eliminated from initial `/` boot.
- **Forced Reflow:** `0` items in `forced-reflow-insight` after optimizations.
- **Render-Blocking Savings:** Dropped from `420 ms` (local baseline Run #2) to `100 ms` (After Run #2). Tested `experimental.inlineCss: true`, which bloated `index.html` from `~416 KB` to `984 KB` and regressed mobile LCP (`2,129 ms`) and TBT (`1,902 ms`), so it was reverted cleanly (`c867927`).
- **Legacy JavaScript:** Added `"browserslist"` in `package.json` (`Chrome >= 93`, `Safari >= 15.4`, `Android >= 93`, etc.) so no application code compiles down to ES5. The remaining `14 KiB` flagged in `eaad74200afeb6e0.js` (`Array.prototype.at`, `.flat`, `.flatMap`, `Object.fromEntries`, `Object.hasOwn`, `String.prototype.trimStart`, `.trimEnd`) is Next.js `16.0.7`'s built-in `polyfill-module`.
- **Accessibility:** Zero failing audits (`a11y: 100`) after fixing Footer copyright contrast (`text-white/65`) and HeroSection CTA `aria-label`.

## 3. Reverted / Guarded Experiments

1. **`experimental.inlineCss: true` (`f48749e` -> reverted in `c867927`):** Inlined ~264 KB of Tailwind CSS directly into `index.html`, causing HTML size to more than double and hurting mobile LCP/TBT.
2. **Removing `next/dynamic` boundaries from `Layout.tsx` and `BelowFoldSections.tsx` (tested uncommitted, reverted immediately):** Changing streaming `<Suspense>` boundaries altered Next.js `<main>` SSR HTML structure detected by `npm run serp-lock` on `/` and `/calculators`, so it was immediately reverted and `npm run serp-lock` re-verified with zero diffs.
