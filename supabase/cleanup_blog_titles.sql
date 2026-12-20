-- Stockstrail Blog Title & Meta Title Cleanup (NO slug changes — preserves all indexed URLs)
-- Run in Supabase SQL Editor (Dashboard -> SQL Editor -> New query)
BEGIN;

-- 1. Fix stray delimiter & typo "ndian" -> "Indian"
UPDATE blogs
SET
  title = 'AI Pressure, Layoffs, Fresher Hiring, and What Investors Should Do — Indian IT Layoffs vs Fresher Hiring: Smart Money Plan for 2026',
  meta_title = 'Indian IT Layoffs vs Fresher Hiring: Money Plan 2026',
  updated_at = NOW()
WHERE slug = 'indian-it-earnings-week-2026-ai-pressure-layoffs-fresher-hiring-and-what-investors-should-do-stockstrail-indian-it-layoffs-vs-fresher-hiring-smart-money-plan-for-2026';

-- 2. Fix typo "Emplyoee" -> "Employee" (keep slug untouched!)
UPDATE blogs
SET
  title = 'The Financial Story of Himachal Pradesh''s Salaried Employee',
  meta_title = 'How Much SIP Should a Salaried Person in Himachal Pradesh Start? (2026 Guide)',
  updated_at = NOW()
WHERE slug = 'the-financial-story-of-himachal-pradesh-s-emplyoee';

-- 3. Fix grammar "Track It" -> "Tracks It"
UPDATE blogs
SET
  title = 'What is India VIX? Why Stockstrail Tracks It Every Single Day',
  meta_title = 'What is India VIX? Why Investors Track It',
  updated_at = NOW()
WHERE slug = 'what-is-india-vix-why-stockstrail-track-it-every-single-day';

-- 4. Fix truncated meta_title ("... Stockstrai") & remove trailing "Stockstrail"
UPDATE blogs
SET
  title = 'Term Insurance vs Regular Saving Insurance India: Which One Truly Protects Your Family?',
  meta_title = 'Term Insurance vs Life Insurance India 2026: Which One Protects Your Family?',
  updated_at = NOW()
WHERE slug = 'term-insurance-vs-life-insurance-india-2026-which-one-truly-protects-your-family-stockstrail';

-- 5. Fix non-descriptive meta_title on Chapter 4
UPDATE blogs
SET
  title = 'Chapter 4: Types of Mutual Funds in India Explained (2026 Guide)',
  meta_title = 'Types of Mutual Funds in India Explained (2026 Guide)',
  updated_at = NOW()
WHERE slug = 'types-of-mutual-funds-in-india-explained-2026-guide-stockstrail';

-- 6. Remove trailing "| Stockstrail" brand suffix inside titles & meta_titles (prevents doubled suffixes)
UPDATE blogs
SET
  title = TRIM(REGEXP_REPLACE(title, '\s*\|\s*Stockstrail\s*$', '', 'i')),
  meta_title = TRIM(REGEXP_REPLACE(COALESCE(meta_title, ''), '\s*\|\s*Stockstrail\s*$', '', 'i')),
  updated_at = NOW()
WHERE title ~* '\|\s*Stockstrail\s*$'
   OR COALESCE(meta_title, '') ~* '\|\s*Stockstrail\s*$';

-- Preview updated rows before committing (optional: run SELECT separately first)
SELECT slug, title, meta_title, updated_at
FROM blogs
WHERE published = true
ORDER BY created_at DESC;

COMMIT;
