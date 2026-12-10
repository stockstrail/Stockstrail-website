# Changelog — Stockstrail.in Technical SEO Overhaul

All notable changes made during the Technical SEO Recovery, Stability, and Performance Optimization efforts.

## [Performance & Core Web Vitals Optimization (`perf-safe`)] - 2026-12-10

### Added
- **SERP Safety Lock Guard (`4e41433`)**: Added `scripts/serp-lock.js`, `"serp-lock"` script in `package.json`, and 46-URL baseline snapshot in `seo-audit/serp-lock/baseline.json`.
- **Focused Client Leaf Components**:
  - `src/components/home/ConsultationBookingForm.tsx` (`3a4c089`)
  - `src/components/home/WelcomeModalDialog.tsx` (`7cd9610`)
  - `src/components/home/TestimonialsClient.tsx` (`d7054ba`)
- **Modern Browserslist Targets (`cec6390`)**: Configured `"browserslist"` in `package.json` for modern Chrome/Edge/Firefox/Safari/Android/Samsung browsers.
- **Deliverable Reports**: `PERF_AUDIT.md`, `PERF_ACTION_LIST.md`, `PERF_RESULTS.md`, and `SERP_LOCK_REPORT.md`.

### Changed & Optimized
- **LCP & Paint Performance (`3a4c00e`, `d438090`, `c7e362b`)**:
  - Mapped `.font-product-sans` cleanly to `var(--font-inter)` system stack in `src/app/globals.css`.
  - Replaced heavy GPU Gaussian blur spheres (`blur-[140px]`, `blur-[160px]`, `blur-3xl`) in `HeroSection.tsx`, `HeroShowcaseCard.tsx`, `ConsultationHeroSection.tsx`, and `TestimonialsSection.tsx` with CSS radial gradients.
  - Removed expensive viewport `backdrop-blur` passes from `HeroSection`, `HeroShowcaseCard`, `Header`, and `TestimonialsClient` cards, and added `defer-render` (`content-visibility: auto`) to `ConsultationHeroSection` and `Footer`.
- **Bundle Size & Hydration Reduction (`ce0ded1`, `3a4c089`, `7cd9610`, `d7054ba`)**:
  - Converted `ServicesSection`, `ConsultationHeroSection` wrapper, and `TestimonialsSection` static shell into Server Components.
  - Added `"framer-motion"` to `experimental.optimizePackageImports` in `next.config.ts`.
  - Moved `@supabase/supabase-js` and `Dialog` imports to lazy dynamic imports in `WelcomeModal.tsx` and `TestimonialsClient.tsx` (`IntersectionObserver`).
  - Added `prefetch={false}` on `HeroSection` CTAs, `ConsultationHeroSection` links, and `TestimonialsClient` CTA links to eliminate eager route chunk prefetches during initial boot.
  - Pushed analytics idle fallback (`src/app/layout.tsx`) from `4000/5000 ms` to `8000/9000 ms` while preserving immediate interaction loading on `pointerdown`, `keydown`, `scroll`, and `touchstart`.
- **Accessibility (`0c6dd81`)**:
  - Raised copyright text contrast in `Footer.tsx` (`text-white/40` -> `text-white/65`).
  - Aligned `"Check Your Risk Score (Free)"` button `aria-label` in `HeroSection.tsx` to match visible label text (`Accessibility: 96 -> 100`).

### Reverted
- Tested `experimental.inlineCss: true` (`f48749e`) and reverted it in `c867927` after benchmarks proved HTML size bloated (`416 KB -> 984 KB`) and regressed mobile LCP (`1386 -> 2129 ms`) and TBT (`1902 ms`).

## [SEO Overhaul] - 2026-11-26

### Fixed (Root Cause Fixes)
- **Sitemap Canonical Origin & Redirect Elimination (`ACT-01`)**:
  - Removed all 47 non-www redirecting URLs (`https://stockstrail.in/...`) from `src/app/sitemap.ts`.
  - Enforced single canonical origin `https://www.stockstrail.in`.
  - Added 1-hour ISR cache (`revalidate = 3600`) with dynamic on-demand purging.
  - Implemented resilient fallback to curated blueprint metadata so the sitemap never returns empty or 500 when Supabase is cold.
  - Excluded `/sign-in` and cross-subdomain URLs from the main sitemap.
- **Resilient Blog Post Rendering (`ACT-02`)**:
  - In `src/app/blog/[slug]/page.tsx`, wrapped database fetch with fallback to `BLOG_METADATA` and `BLOG_CONTENT_OVERRIDES` before calling `notFound()`.
  - Prevents Googlebot from encountering transient 404s during Supabase dormancy or cold starts.
- **Robots.txt Simplification & Single Sitemap Directive (`ACT-03`)**:
  - Cleaned `src/app/robots.ts` to output a unified `User-agent: *` block.
  - Removed redirecting sitemap `https://stockstrail.in/sitemap.xml` and advertised solely `https://www.stockstrail.in/sitemap.xml`.
  - Explicitly disallowed private and authentication areas (`/admin`, `/api`, `/auth`, `/dashboard`, `/sign-in`).
- **Blog Heading Demotion (`ACT-07`)**:
  - Demoted markdown `# Heading` inside `ReactMarkdown` components in `src/app/blog/[slug]/page.tsx` to render as `<h2>`.
  - Enforced strictly ONE `<h1>` tag per page across all indexable routes.
- **Blog Slug 301 Redirection Middleware (`ACT-05`)**:
  - Created `src/lib/seo/slug-redirects.ts` and added interceptor in `src/middleware.ts` to 301-redirect modified blog slugs to their canonical URLs, preventing broken links and 404 drops.

### Added (Features & Enhancements)
- **On-Demand Revalidation & Auto-Indexing Pipeline (`ACT-04`)**:
  - Created `/api/revalidate` route to purge and revalidate `/blog`, `/blog/[slug]`, `/sitemap.xml`, `/rss.xml`, and `/` immediately when a post is created or updated.
  - Wired auto-revalidation into `BlogEditorModal.tsx` and `AdminBlogsContent.tsx`.
  - Implemented IndexNow notification client (`src/lib/seo/indexnow.ts`) and hosted verification key at `/c07a4a9840eb4243b74fa8764045f4df.txt`.
- **Supabase Free Tier Keep-Alive Heartbeat (`ACT-06`)**:
  - Created `/api/cron/keep-alive` executing lightweight database head queries.
  - Scheduled daily cron execution in `vercel.json` (`0 2 * * *`).
- **BreadcrumbList JSON-LD Schema (`ACT-08`)**:
  - Injected structured Schema.org `BreadcrumbList` markup into `/services`, `/calculators`, `/blog`, `/blog/[slug]`, and `/lets-talk`.
- **SEO Regression Guard (`ACT-10`)**:
  - Added `scripts/seo-audit-guard.js` and npm script `"audit:seo"`.
  - Validates robots.txt, sitemap URLs, heading counts, and absence of noindex leakage across all generated HTML pages.
- **Simulation Test Suite**:
  - Added `scripts/test-simulation.js` to simulate downtime and verify resilience.

### Changed
- Marked `/sign-in` as `index: false, follow: false` in `src/app/sign-in/layout.tsx` (`ACT-09`).
- Added resilient fallback and cache headers to `src/app/feed.xml/route.ts`.
