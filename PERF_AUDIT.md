# Performance Audit Baseline — stockstrail.in (`perf-safe`)

**Date:** 2026-12-06 (baseline captured at commit `4e41433`)
**Target URL:** `https://www.stockstrail.in` (measured locally against `next start -p 3098` using headless Chromium / Microsoft Edge because the anonymous Google PageSpeed Insights API returned HTTP 429 Quota Exceeded)
**Stack:** Next.js `16.0.7` (Turbopack), React `19.2.0`, Tailwind CSS v4 (`@import "tailwindcss"`), `lucide-react` `^0.555.0`, `framer-motion` `^13.1.0`, `@supabase/supabase-js` `^2.86.0`

## 1. Baseline Median Scores (3 Runs Mobile / 3 Runs Desktop)

| Metric / Category | Mobile Baseline Median | Desktop Baseline Median | Target (Mobile) |
| --- | --- | --- | --- |
| Performance Score | **79** (`74 / 79 / 82`) | **98** (`98 / 99 / 98`) | `>= 90` |
| Accessibility | **96** | **96** | `100` |
| Best Practices | **100** | **100** | `>= 95` |
| SEO | **100** | **100** | `100` |
| FCP | `1,386 ms` | `392 ms` | — |
| LCP | `1,386 ms` | `392 ms` | `<= 2,000 ms` |
| LCP Element Render Delay (Run 2) | `591 ms` | — | `<= 300 ms` |
| CLS | `0` | `0` | `<= 0.1` |
| TBT | **`879 ms`** (`1457 / 879 / 710`) | `96 ms` | `<= 200 ms` |
| TTFB | `33 ms` | `83 ms` | — |

## 2. Root Cause Diagnostics (from `seo-audit/perf/baseline/lh_mobile_run2.json`)

1. **LCP Element Render Delay (`591 ms`) & Render-Blocking CSS (`Est savings of 420 ms`):**
   - LCP element is the Hero `<h1>` (`Stockstrail – Smart Investing for Your Family. Clear, Honest Guidance.`).
   - `.font-product-sans` in `src/app/globals.css` referenced `"Product Sans"` (uninstalled locally/missing font) instead of `var(--font-inter)` + system fallback stack, while `HeroSection` and `HeroShowcaseCard` painted heavy GPU `blur-[140px]`, `blur-[160px]`, and `backdrop-blur-2xl` compositing layers right in the LCP viewport.
   - Two stylesheets (`3a140c2cd5c46471.css` at `1,421 B` for Inter `@font-face` and `b361b6822dc302.css` at `32,406 B` Tailwind CSS) were flagged as render-blocking.

2. **Unused & Eager Client JavaScript (`87 KiB` local / `160 KiB` with gtag):**
   - `82d562c85116adaf.js` (`49,676 B`, `41,378 B` unused): `@supabase/supabase-js` eagerly bundled and fetched on initial `/` load due to static `import { getCurrentUser } from "@/lib/supabase/client"` in `src/components/home/WelcomeModal.tsx`, `src/components/home/TestimonialsSection.tsx` (firing at `5000 ms` inside Lighthouse), and route prefetches of `/check-risk-profile`.
   - `7180c690c46da78a.js` / `6153dec2198bdb31.js` (`21,558 B`, `21,444 B` unused): `lucide-react` icons hydrated eagerly because `ServicesSection.tsx` and the 531-line `ConsultationHeroSection.tsx` were marked `'use client'`.
   - `gtag.js` (`G-NS7B14241Y`, `~180 KB`, `~76 KB` unused when triggered): `src/app/layout.tsx` scheduled `requestIdleCallback(() => setTimeout(load, 4000))`, which fired inside slow mobile Lighthouse runs.

3. **Hydration & Main-Thread Long Tasks (`TBT 879 ms`, `Style & Layout 1,400–1,887 ms`):**
   - `ConsultationHeroSection.tsx` hydrated ~450 static DOM nodes alongside form state; `TestimonialsSection.tsx` hydrated all 645 lines including static header/image/trust summary bar; `Footer.tsx` (`333` lines) lacked `.defer-render` (`content-visibility: auto`); `Header.tsx` applied stacked `backdrop-blur-md` on fixed top elements.
   - Hero CTA `<Link>`s without `prefetch={false}` triggered automatic Next.js route prefetches (`/check-risk-profile`, `/lets-talk`, `/services/*`), downloading unused chunks mid-boot.

4. **Legacy JavaScript (`Est savings of 14 KiB`):**
   - `package.json` had no `"browserslist"` configuration. `eaad74200afeb6e0.js` flagged 7 ES polyfills (`Array.prototype.at`, `.flat`, `.flatMap`, `Object.fromEntries`, `Object.hasOwn`, `String.prototype.trimStart`, `.trimEnd`).

5. **Accessibility (`96 / 100`):**
   - `color-contrast` failure in `src/components/layout/Footer.tsx:322` (`text-white/40` on `#011413` measured `3.8:1` vs required `4.5:1`).
   - `label-content-name-mismatch` failure in `src/components/home/HeroSection.tsx:70` (`aria-label="Take the free 2 minute risk score quiz"` vs visible text `"Check Your Risk Score (Free)"`).
