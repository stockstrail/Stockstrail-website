# Stockstrail.in — Phase 0 Technical SEO, Trust & Performance Audit

**Date:** 2026-12-20  
**Repo:** `stockstrail.in` (Next.js 16.0.7, Turbopack, App Router)  
**Scope:** Audit only — no production deploy performed.  
**Context:** Site is **not de-indexed**. Branded query `"stockstrail"` dropped from #1–2 (40–57% CTR) to avg pos 4.85 (15% CTR) with swings to #25–48 following the Aug 2026 spam update, Sep/Oct spam volatility, and Nov/Dec core updates. Organic sessions dropped 250 (Aug) → 49 (Oct).

---

## 1. Host & Path Redirect Matrix (Live `curl`/fetch, 2026-12-20)

| URL Tested | Observed Hop Chain | Verdict |
| :--- | :--- | :--- |
| `http://stockstrail.in/` | `308 → https://stockstrail.in/` → `301 → https://www.stockstrail.in/` → `200` | **2-hop** (Vercel edge TLS upgrade + domain redirect) |
| `https://stockstrail.in/` | `301 → https://www.stockstrail.in/` → `200` | OK (single 301) |
| `http://www.stockstrail.in/` | `308 → https://www.stockstrail.in/` → `200` | OK (308 edge TLS upgrade) |
| `https://www.stockstrail.in/` | `200` | OK |
| `https://www.learning.stockstrail.in/` | `308 → https://learning.stockstrail.in/` → `200` | 308 (Vercel edge); middleware `src/middleware.ts:13-20` returns 301 |
| `https://www.learning.stockstrail.in/about` | `308 → https://learning.stockstrail.in/about` → `200` | 308 (Vercel edge) |
| `https://www.stockstrail.in/learning/about` | `301 → https://learning.stockstrail.in/about` → `200` | OK (single 301) |
| `https://www.stockstrail.in/loan` | **`404`** | **Broken — add 301 → `/services/loan`** |
| `https://www.stockstrail.in/contact` | **`308`** → `/lets-talk` → `200` | Next.js `permanent: true` emits 308 (`next.config.ts:68-72`); switch to explicit 301 in `middleware.ts` |
| `https://www.stockstrail.in/mutual-funds` | **`404`** | **Broken — add 301 → `/services/mutual-funds`** |
| `https://www.stockstrail.in/services/others` | **`404`** | **Broken — add 301 → `/services`** |
| `https://www.stockstrail.in/calculators?tab=FD` | **`307`** → `/calculators/fd` → `200` | **Temporary redirect (`src/app/calculators/page.tsx:92-94`) — change to 301 in `middleware.ts`** |
| `https://www.stockstrail.in/?utm_source=google&utm_medium=organic&utm_campaign=gbp_listing` | `200` (canonical strips query params to `https://www.stockstrail.in`) | OK; update GBP URL in dashboard to strip UTMs |
| `https://learning.stockstrail.in/courses/mutual-funds` | **`404`** | **Broken internal link on `learning.stockstrail.in/` and `/about`** (`src/app/learning/page.tsx:225,252,306,494`, `src/app/learning/about/page.tsx:305`) |
| `https://learning.stockstrail.in/courses/sip-mastery` | **`404`** | Zero published courses in Supabase `learning_courses` |
| `https://learning.stockstrail.in/categories/personal-finance-basics` | `200` | OK |

---

## 2. Built Site Crawl & Technical Findings

### 2.1 Robots, Sitemap & Subdomain Isolation
- **`src/app/robots.ts:24-31`**: Single `Host: https://www.stockstrail.in`, single `Sitemap: https://www.stockstrail.in/sitemap.xml` (does **not** advertise `https://learning.stockstrail.in/sitemap.xml`).
- **`src/middleware.ts` matcher** (pre-fix): Excludes `.*\\..*`, causing `https://learning.stockstrail.in/robots.txt` and `https://learning.stockstrail.in/sitemap.xml` to serve the **main site's** `robots.txt` and `sitemap.xml`.
- **`src/app/sitemap.ts:53-55`** (pre-fix): Root entry had trailing slash (`https://www.stockstrail.in/`) while Next.js rendered `<link rel="canonical" href="https://www.stockstrail.in"/>`. All 47 URLs returned HTTP 200.

### 2.2 Meta Robots / Canonicals / Duplicate Titles / OG Tags
- **Zero duplicate `<title>` tags** across 27 built HTML templates; **all** built pages have `og:title` and `og:image`.
- **`src/app/complete-profile/layout.tsx:6-9`**: **`robots: { index: true, follow: true }` on an authenticated user profile route!** Should be `noindex, nofollow`.
- **`src/app/layout.tsx:30-35`** (pre-fix): Hardcoded `alternates.canonical` in root layout, creating risk of child routes inheriting `/`. All 23 public built pages currently override it cleanly.
- **`src/app/layout.tsx:38-67`** & **`src/app/page.tsx:11-29`** (pre-fix): Included `"Official Website"` in `<title>`, misspelled `"stockstraail"`, and repetitive `keywords` / `alternateName` stuffing.

### 2.3 JSON-LD Schema Audit
- **Review / AggregateRating markup:** **0 hits** in codebase (`AggregateRating`, `@type: "Review"`, `ratingValue`, `reviewCount`). (No self-serving review schema currently emitted; visual hardcoded stars/reviews exist in `TestimonialsSection.tsx`.)
- **Duplicate entities across templates:**
  - `src/app/layout.tsx:136-222`: Emits `Organization + FinancialService` on **every** page, with inconsistent `sameAs` (`maps.google.com/?q=Stockstrail+Chintpurni` instead of GBP CID `https://maps.google.com/maps?cid=12077275754576618475`), missing `identifier: ARN-284122`, missing LinkedIn `sameAs` on `founder` `Person`, and stuffed `alternateName`.
  - `src/app/about/page.tsx:149-160` & `src/app/lets-talk/layout.tsx:46-53` & `src/app/lets-talk/page.tsx:142-190`: Duplicate `Organization`/`FinancialService`/`LocalBusiness` blocks with hardcoded NAP.
- **Missing `BreadcrumbList`** on `calculators/*`, `services/mutual-funds`, `services/loan`, `services/insurance`, `services/fixed-deposit`, `services/financial-protection`, `services/open-demat`, `services/sif`.
- **`src/app/blog/[slug]/page.tsx`**: Has `BlogPosting`/`Article` schema, author, `datePublished`, `dateModified`, `BreadcrumbList`, and `FAQPage` — but cites `"Optimized for citation across Google Discover, AI Overviews..."` (`:301`) and lacks visible sources + standard risk disclaimer block alongside a clear "last reviewed" date.

---

## 3. Grep Audit Results (`file:line`)

### 3.1 `"financefate"`
- **0 hits** anywhere in `src/` or `public/`. Likely an external co-occurrence / scraped directory / old backlink / unrelated GSC noise. (Verify external links in GSC → Links and disavow only if spammy manual pattern is confirmed.)

### 3.2 YMYL Quality / Trust / Spam-Update Trigger Claims
| Claim | Locations (`file:line`) |
| :--- | :--- |
| `"Limited: 5 Slots / Day"` | `src/components/home/ConsultationHeroSection.tsx:356` |
| `"Principal Advisor Active"` | `src/components/home/ConsultationHeroSection.tsx:360` |
| `"Up to 8.5%+ guaranteed return with zero risk."` | `src/components/home/ConsultationHeroSection.tsx:223` |
| `"guaranteed interest and zero market risk"` / `"Guaranteed Returns"` | `src/components/home/ServicesSection.tsx:42,44`, `src/components/home/CalculatorsSection.tsx:27`, `src/components/calculators/seo/RDCalculatorSEO.tsx:87,114`, `src/components/calculators/seo/RelatedCalculatorsNav.tsx:47,77`, `src/app/about/page.tsx:1185`, `public/llms.txt:19`, `public/llms-full.txt:32`, `public/.well-known/llms.txt:19` |
| `"fiduciary"` | `src/components/home/ConsultationHeroSection.tsx:157`, `src/components/blog/PreferredSourceBadge.tsx:125`, `src/app/editorial-policy/page.tsx:88,194`, `public/llms.txt:3,35`, `public/llms-full.txt:75`, `public/.well-known/llms.txt:3,35` |
| `"E-E-A-T Verified"` / `"E-E-A-T Certified"` | `src/app/blog/[slug]/page.tsx:588,595`, `src/app/editorial-policy/page.tsx:76`, `src/components/blog/ArticleKeyTakeaways.tsx:50`, `src/components/blog/PreferredSourceBadge.tsx:70,178`, `public/llms.txt:39`, `public/.well-known/llms.txt:39` |
| `"Google Discover"` / `"Top Stories"` / `"AI Search"` / `"AI Overviews"` in user-facing copy | `src/app/blog/[slug]/page.tsx:301,598`, `src/app/editorial-policy/page.tsx:178`, `src/components/blog/PreferredSourceBadge.tsx:62,105,111,117,171,216`, `public/llms-full.txt:3` |
| `"Preferred Source"` / Google News CTAs | `src/components/layout/Footer.tsx:88,103,116`, `src/components/blog/PreferredSourceBadge.tsx:78,161`, `src/components/blog/BlogListClient.tsx:91,317`, `src/app/blog/[slug]/page.tsx:378,395,645` |
| `"200+"` / `"200+ Verified Investors"` | `src/components/home/TestimonialsSection.tsx:301`, `src/components/home/HeroSection.tsx:92`, `src/components/home/AboutSection.tsx:78`, `src/components/home/ConsultationHeroSection.tsx:151`, `src/components/home/HomePageSEOContent.tsx:45,121`, `src/components/learn/site-chrome.tsx:268`, `src/components/services/ServiceHero.tsx:12`, `src/app/about/layout.tsx:6,14,33`, `src/app/about/page.tsx:312`, `src/lib/seo/blueprint-meta.ts:18` |
| Unverifiable hardcoded testimonials (`Rajesh Sharma`, `Priya Mahajan`, `Ankit Verma`, `Dr. Sunita Negi`, `Vikramaditya Chauhan`) | `src/components/home/TestimonialsSection.tsx:31-90+` |
| Plural `"our team"` / `"certified advisors"` (one-person firm) | `src/app/blog/[slug]/page.tsx:571`, `src/app/blog/page.tsx:17,25,43`, `src/app/commission-disclosure/page.tsx:112`, `src/app/layout.tsx:36,100,115`, `src/app/learning/about/page.tsx:451`, `src/app/lets-talk/layout.tsx:41`, `src/app/services/open-demat/page.tsx:369`, `src/components/blog/AdSenseSlot.tsx:70,147`, `src/components/blog/PreferredSourceBadge.tsx:111`, `src/components/calculators/CalculatorCTA.tsx:79`, `src/components/calculators/seo/CalculatorsPageSEO.tsx:17`, `src/components/calculators/seo/RelatedCalculatorsNav.tsx:237` |
| Meta keyword misspellings (`stockstraail`, `Stocks Trail`) | `src/app/layout.tsx:48`, `src/app/page.tsx:17` (pre-fix) |

### 3.3 NAP / Contact Inconsistencies
- **`stockstrail@gmail.com`:** **0 hits** in repo code (check external directories / GBP / Supabase if present). All repo files use `connect@stockstrail.in`.
- **Address variants (inconsistent with GBP `"Mata Chintpurni Road, near Punjab & Sind Bank, Chintpurni, Himachal Pradesh 177110"`):**
  - Repo uses `"Mata, Chintapurni Rd, near Punjab & Sind Bank, Moien, Chintpurni, Himachal Pradesh 177110"` (extra comma after `Mata`, typo `Chintapurni` instead of `Chintpurni`, `Rd` instead of `Road`, extra `Moien`) across:
    - `src/app/layout.tsx:192`
    - `src/app/about/page.tsx:156`
    - `src/app/lets-talk/layout.tsx:50`
    - `src/app/lets-talk/page.tsx:186,324`
    - `src/components/home/FounderSpotlightSection.tsx:247`
    - `src/components/layout/Footer.tsx:285`
    - `src/components/learn/site-chrome.tsx:256-258`
    - `src/components/services/ServiceGEOSection.tsx:112,114`
    - `public/llms.txt:10`, `public/llms-full.txt:14`, `public/.well-known/llms.txt:10`
- **Phone formatting:** Mix of `+919736304663`, `+91 97363-04663`, and `+91 97363 04663` (canonical display: `+91 97363 04663`).
- **GBP Maps URL:** `src/app/layout.tsx:221` uses `?q=Stockstrail+Chintpurni` instead of `https://maps.google.com/maps?cid=12077275754576618475`.

### 3.4 GA4 & Event Tracking Audit
- **`src/lib/analytics/ga4.ts:4-8`**: `PRODUCTION_ANALYTICS_HOSTNAMES` includes `'stockstrail.in'`, `'www.stockstrail.in'`, `'learning.stockstrail.in'` (should strictly be `www.stockstrail.in` and `learning.stockstrail.in`).
- **`src/lib/analytics/ga4.ts:10-12`**: `isAnalyticsBuildEnabled` checks `NODE_ENV === 'production' && NEXT_PUBLIC_VERCEL_ENV !== 'preview'`. **No runtime blocklist check** beyond hostname list, and if `localhost`/`127.0.0.1` ran a production build (`next start`), check `src/app/layout.tsx` bootstrap matches.
- **Event naming mismatches vs. requested key events:**
  - `generate_lead` — wired (`src/lib/database/queries.ts:43`).
  - `calculator_used` (should also emit/standardize `calculator_use` — `src/components/calculators/CalculatorWidget.tsx:146`).
  - `risk_profile_completed` (should also emit/standardize `risk_profile_complete` — `src/components/risk/InteractiveRiskQuiz.tsx:432`, `src/components/risk/RiskQuestionnaire.tsx:381`).
  - `whatsapp_chat_initiated` (only wired in `InteractiveRiskQuiz.tsx:452`, missing global `click_whatsapp`, `click_call` (`tel:`), and `click_email` (`mailto:`) listeners!).

### 3.5 Live Supabase Blog Content Audit (22 published posts)
| Slug | Issue |
| :--- | :--- |
| `indian-it-earnings-week-2026-ai-pressure-layoffs-fresher-hiring-and-what-investors-should-do-stockstrail-indian-it-layoffs-vs-fresher-hiring-smart-money-plan-for-2026` | 166-char slug; title has stray `।Stockstrail।` and typo `"ndian"` (`AI Pressure... ।Stockstrail। ndian IT Layoffs...`) |
| `the-financial-story-of-himachal-pradesh-s-emplyoee` | Typo `"emplyoee"` / `"Emplyoee"` in slug & title (do **not** break indexed URL without 301!) |
| `chapter-9-...`, `chapter-8-...`, `chapter-7-...`, `chapter-6-...`, `chapter-5-...`, `chapter-2-...`, `how-to-invest-...` | Trailing `\| Stockstrail` in `title` **and** `meta_title` (risks doubled brand suffix) |
| `term-insurance-vs-life-insurance-india-2026-which-one-truly-protects-your-family-stockstrail` | 92-char slug; truncated `meta_title` (`"...  Stockstrai"`) |
| `types-of-mutual-funds-in-india-explained-2026-guide-stockstrail` | `meta_title` is `"Stockstrail-Mutual-Funds-Chapter-4"` (non-descriptive) |
| `what-is-india-vix-why-stockstrail-track-it-every-single-day` | Grammar: `"Why Stockstrail Track It"` |
| `jensen-huang-nvidia-impact-on-india-what-to-do-2026` | **Keep & do NOT noindex** (actively earns clicks); re-categorize from `MUTUAL FUNDS` → `MARKET NEWS` via `getCategoryFromTitle` (`src/app/blog/[slug]/page.tsx:50-62`) |
| `stock-market-today-13-nov-2026-sensex-nifty-rupee-crude`, `tcs-q2-fy27-results-ai-deflation-it-jobs-what-to-do-with-your-money`, `lenskart-ipo-investor-guide` | Default fallback categorizes news/IPO posts as `"MUTUAL FUNDS"` (`src/app/blog/[slug]/page.tsx:50-62`) |
| Blogger numeric-ID slugs (`-4217154527110253784`, `-4558830815753251609`) | Not present in current Supabase `blogs` table (likely historical GSC URLs — confirm & 301 to `/blog` if still crawled) |

---

## 4. Mobile Lighthouse Baseline (Live, 2026-12-20)

| Page | Performance | SEO | Best Practices | FCP | LCP | TBT | CLS | Total Size |
| :--- | :---: | :---: | :---: | :---: | :---: | :---: | :---: | :---: |
| `/` (home) | **74** | 100 | 100 | 1.4 s | 1.4 s | **1,380 ms** | 0 | 596 KiB |
| `/blog` | **55** | 100 | 96 | 1.3 s | **3.8 s** | **2,190 ms** | 0 | 612 KiB |
| `/calculators/sip` | **72** | 100 | 100 | 1.2 s | 1.2 s | **1,180 ms** | 0 | 470 KiB |

**Key Performance Findings:**
- Homepage renders **59 `<img>` tags** (`PartnerLogosSection.tsx:49-65` duplicates 19 AMC logos = 38 images via `partners.concat(partners)`). All are `loading="lazy"`, so CLS is 0 and LCP is 1.4 s, but DOM/hydration work drives **TBT of 1,380 ms**.
- `/blog` has **3.8 s LCP** and **2,190 ms TBT** (client-side filtering + `unused-javascript` savings ~300 ms).
- `/calculators/sip` has **1,180 ms TBT** (interactive chart + widget hydration).

---

## 5. Planned Fix Branches (Do Not Deploy to Production)

1. **`seo/pr1-technical`** — Single-hop 301 redirects in `middleware.ts` (`/loan`, `/contact`, `/mutual-funds`, `/services/others`, `/calculators?tab=*`), `complete-profile` → `noindex, nofollow`, clean `learning.stockstrail.in` `robots.txt` + `/sitemap.xml` (and advertise both sitemaps in `robots.ts`), fix 404 `/courses/mutual-funds` links on learning site, strip UTM/tracking params from internal links, single-source root canonical consistency.
2. **`seo/pr2-entity-schema`** — Single source-of-truth NAP/brand file (`src/lib/seo/brand.ts`), replace every variant across code + `llms*.txt`, upgrade `Organization`/`FinancialService` JSON-LD (`identifier: ARN-284122`, GBP CID URL, founder `Person` with LinkedIn `sameAs`), deduplicate schema on `/about` & `/lets-talk`, add `BreadcrumbList` across service/calculator pages, update homepage title to `"Stockstrail | AMFI-Registered Mutual Fund Distributor in Chintpurni, Himachal Pradesh"`, remove `<meta name="keywords">`.
3. **`seo/pr3-copy-trust`** *(Owner approval required before merge)* — Remove `"5 Slots / Day"`, `"Principal Advisor Active"`, `"guaranteed/zero risk"` FD claims, `"fiduciary"`, `"E-E-A-T Verified"`, Google/Discover/AI Search self-references, `"Preferred Source"` CTAs; replace plural `"advisors/team"` with accurate solo-distributor wording; flag `"200+"` & replace hardcoded `DEFAULT_TESTIMONIALS` with link to real Google reviews; fix blog title formatting/categories + add visible author box, last reviewed date, sources, and standard risk disclaimer (preserve AMFI/ARN, disclosures, and all click-earning posts).
4. **`seo/pr4-analytics`** — Restrict GA4 strictly to `www.stockstrail.in` and `learning.stockstrail.in`; wire PII-free global click listeners & events: `generate_lead`, `click_whatsapp`, `click_call`, `click_email`, `risk_profile_complete`, `calculator_use`.
