-- Stockstrail Supabase Security Hardening Patch (2026-12-27)
-- Fixes:
--   1. Drops 6 dangerous permissive ALL policies (USING true / WITH CHECK true) on learning_* tables
--      (proper admin-only "Admins can manage ..." policies remain intact)
--   2. Locks public.queries SELECT strictly to admins (prevents public dumping of contact leads;
--      public INSERT for the contact form remains intact)
--   3. Pins search_path = public on all 7 flagged functions

BEGIN;

-- 1. Remove overly permissive "Admins have full access to ..." (roles={public}, qual=true) policies
DROP POLICY IF EXISTS "Admins have full access to categories" ON public.learning_categories;
DROP POLICY IF EXISTS "Admins have full access to faqs" ON public.learning_course_faqs;
DROP POLICY IF EXISTS "Admins have full access to courses" ON public.learning_courses;
DROP POLICY IF EXISTS "Admins have full access to module content" ON public.learning_module_content;
DROP POLICY IF EXISTS "Admins have full access to modules" ON public.learning_modules;
DROP POLICY IF EXISTS "Admins have full access to quiz" ON public.learning_quiz_questions;

-- 2. Lock SELECT on customer contact leads (public.queries) to admins only
DROP POLICY IF EXISTS "Enable read access for all users" ON public.queries;
DROP POLICY IF EXISTS "Admins can read queries" ON public.queries;
CREATE POLICY "Admins can read queries"
  ON public.queries
  FOR SELECT
  TO authenticated
  USING (
    EXISTS (
      SELECT 1
      FROM public.profiles
      WHERE profiles.id = auth.uid()
        AND profiles.role = 'admin'::text
    )
  );

-- 3. Pin search_path on all 7 mutable functions
ALTER FUNCTION public.create_blog_post_slug() SET search_path = public;
ALTER FUNCTION public.generate_excerpt(text) SET search_path = public;
ALTER FUNCTION public.generate_slug(text) SET search_path = public;
ALTER FUNCTION public.handle_new_user() SET search_path = public;
ALTER FUNCTION public.is_admin(uuid) SET search_path = public;
ALTER FUNCTION public.update_blog_post_updated_at() SET search_path = public;
ALTER FUNCTION public.update_updated_at_column() SET search_path = public;

COMMIT;
