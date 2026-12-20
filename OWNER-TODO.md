# Stockstrail.in — Owner TODO Checklist (Outside Repo)

Everything in code has been organized into 4 stacked branches (**no production deploy performed**):
- `seo/pr1-technical` — Technical SEO, single-hop 301s, subdomain robots/sitemap, noindex `complete-profile`, fix 404 internal links
- `seo/pr2-entity-schema` — Single-source NAP/brand constants (`src/lib/seo/brand.ts`), unified `Organization` + `FinancialService` + `LocalBusiness` + `WebSite` + `BreadcrumbList` schema, delete meta keywords
- `seo/pr3-copy-trust` — **AWAITING OWNER APPROVAL BEFORE MERGE** — Remove hype/guaranteed/fiduciary/Discover/fake reviews, fix blog display titles/categories, add author/review/sources/disclaimer block
- `seo/pr4-analytics` — Restrict GA4 strictly to `www.stockstrail.in` and `learning.stockstrail.in`, add PII-free contact click listeners and key events

---

## 1. Review & Merge PRs (Before Deploying)
- [ ] Review and merge `seo/pr1-technical`, `seo/pr2-entity-schema`, and `seo/pr4-analytics`.
- [ ] **Explicitly review & approve `seo/pr3-copy-trust`** before merging — confirm copy tone, risk disclaimers, and replacement of hardcoded `DEFAULT_TESTIMONIALS` with the Google Reviews link.
- [ ] Do **not** merge/deploy pre-existing unrelated working tree edits in `src/lib/tracking/utm.ts` and `vercel.json` unless intended.

## 2. Google Business Profile (GBP)
- [ ] **Website URL:** Set strictly to `https://www.stockstrail.in` (remove `?utm_source=google&utm_medium=organic&utm_campaign=gbp_listing` so GBP and canonical URL match directly; if you need GBP tracking later, verify whether Google accepts canonical consistency first).
- [ ] **Address:** Keep exact match to `src/lib/seo/brand.ts`:  
  `Mata Chintpurni Road, near Punjab & Sind Bank, Chintpurni, Himachal Pradesh 177110`
- [ ] **Phone:** `+91 97363 04663`
- [ ] **Complete remaining Profile Strength fields** shown as incomplete in Google Search.
- [ ] **Category & hours:** Confirm hours (currently `Closed · Opens 12 AM Mon` appeared on Google Search — verify against real Mon–Sat 9 AM–8 PM IST hours!).

## 3. Google Search Console (GSC)
- [ ] Verify **Domain Property** (`stockstrail.in`) via DNS TXT.
- [ ] In **Indexing → Sitemaps**, ensure only these two sitemaps are submitted:
  - `https://www.stockstrail.in/sitemap.xml`
  - `https://learning.stockstrail.in/sitemap.xml`
  (Remove any old `https://stockstrail.in/sitemap.xml` or `https://www.learning.stockstrail.in/...` entries.)
- [ ] **URL Inspection → Request Indexing** (after deploy) for:
  - `https://www.stockstrail.in`
  - `https://www.stockstrail.in/about`
  - `https://www.stockstrail.in/services`
  - `https://www.stockstrail.in/lets-talk`
  - `https://www.stockstrail.in/blog`
- [ ] Check **Links → Top linking sites** for any spammy sites mentioning **`financefate.com`** (0 hits in repo code).
- [ ] Check **Indexing → Pages → Not found (404)** for any old Blogger numeric-ID URLs (`-4217154527110253784`, `-4558830815753251609`). If still crawled, share the exact paths so we can add `301` rules to `/blog`.
- [ ] Confirm **Security & Manual Actions** and **Removals** are clean.

## 4. GA4 Property `510023738` — Key Events & Hostname Filter
- [ ] **Mark these 6 events as Key Events** in GA4 → Admin → Events (after PR4 deploys):
  1. `generate_lead` (successful `/lets-talk` or homepage consultation submit)
  2. `click_whatsapp` (any `wa.me` / `api.whatsapp.com` link click)
  3. `click_call` (any `tel:` link click)
  4. `click_email` (any `mailto:` link click)
  5. `risk_profile_complete` (risk profile quiz completion)
  6. `calculator_use` (calculator interaction)
- [ ] Create a **Data Filter** (or Report Filter) excluding legacy `localhost` and `127.0.0.1` historical rows when reviewing production metrics. (PR4 blocks them from sending going forward.)

## 5. Supabase `blogs` Table — Database Cleanup (Do NOT break live URLs)
The code now cleans display titles and categories automatically, **but updating the underlying rows in Supabase keeps the database clean**:
- [ ] Fix title typo & stray delimiter in `indian-it-earnings-week-2026-ai-pressure-layoffs-fresher-hiring-and-what-investors-should-do-stockstrail-indian-it-layoffs-vs-fresher-hiring-smart-money-plan-for-2026`:  
  remove `।Stockstrail।` and fix `"ndian"` → `"Indian"`. **Do NOT rename the slug without adding a `301` entry in `src/lib/seo/slug-redirects.ts`!**
- [ ] Fix title typo `"Emplyoee"` → `"Employee"` in `the-financial-story-of-himachal-pradesh-s-emplyoee` (keep slug or add `301` first!).
- [ ] Fix grammar `"Track It"` → `"Tracks It"` in `what-is-india-vix-why-stockstrail-track-it-every-single-day`.
- [ ] Remove trailing `| Stockstrail` inside `title`/`meta_title` on Chapters 1–9 and FAQs posts to prevent doubled brand suffixes.
- [ ] Fix truncated `meta_title` (`"...  Stockstrai"`) on `term-insurance-vs-life-insurance-india-2026-which-one-truly-protects-your-family-stockstrail`.
- [ ] Replace non-descriptive `meta_title` `"Stockstrail-Mutual-Funds-Chapter-4"` on `types-of-mutual-funds-in-india-explained-2026-guide-stockstrail`.
- [ ] **Post keep/review decision (wait 2 weeks of conversion data before deleting/noindexing):**
  - **Keep:** `jensen-huang-nvidia-impact-on-india-what-to-do-2026` (earns clicks).
  - **Review after 2 weeks:** `lenskart-ipo-investor-guide`, `stock-market-today-13-nov-2026-sensex-nifty-rupee-crude`, `tcs-q2-fy27-results-ai-deflation-it-jobs-what-to-do-with-your-money`, `2025-best-time-family-health-government-benefits`.

## 6. Proof Needed Before Re-Adding Any Removed Claims
- [ ] If you want to restore `"200+ families/investors"`, supply verifiable internal folio count / AMFI report proof.
- [ ] If you want to display client testimonials on-site, supply written, attributable client consent (name/city) — otherwise keep the direct Google Reviews link (`https://maps.google.com/maps?cid=12077275754576618475`).

## 7. External Directories & Vercel Domains
- [ ] Update **LinkedIn**, **Instagram**, **Facebook**, **Tracxn**, **Crunchbase**, and **Quora** website links strictly to **`https://www.stockstrail.in`** (and consistent NAP/email `connect@stockstrail.in` — remove any `stockstrail@gmail.com` on external sites).
- [ ] In **Vercel → Project Settings → Domains**, confirm `www.stockstrail.in` is the primary production domain and `learning.stockstrail.in` (no `www`) is primary for learning.
- [ ] After deploying, run **Schema.org Validator** and **Google Rich Results Test** on `/`, `/about`, `/lets-talk`, `/blog/<slug>`, `/calculators/sip`, `/services/mutual-funds`.
- [ ] Publish at least one course on `learning.stockstrail.in` when ready (currently 0 published courses in `learning_courses`; `/courses/*` links safely point to `/courses` to eliminate 404s).
