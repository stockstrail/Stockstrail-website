import { NextResponse } from 'next/server';
import { createClient as createDirectClient } from '@supabase/supabase-js';
import { createClient as createServerClient } from '@/lib/supabase/server';
import { LEARNING_CATEGORY_METADATA } from '@/lib/seo/blueprint-meta';

export const revalidate = 3600;

const LEARNING_ORIGIN = 'https://learning.stockstrail.in';

function escapeXml(value: string): string {
  return value
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;')
    .replace(/'/g, '&apos;');
}

interface SitemapEntry {
  url: string;
  lastModified: string;
  changeFrequency: string;
  priority: number;
}

export async function GET() {
  const urlMap = new Map<string, SitemapEntry>();
  const defaultDate = '2026-11-20T00:00:00.000Z';

  const addUrl = (entry: SitemapEntry) => {
    urlMap.set(entry.url, entry);
  };

  // Static learning hub routes
  addUrl({ url: LEARNING_ORIGIN, lastModified: defaultDate, changeFrequency: 'weekly', priority: 1.0 });
  addUrl({ url: `${LEARNING_ORIGIN}/about`, lastModified: defaultDate, changeFrequency: 'monthly', priority: 0.8 });
  addUrl({ url: `${LEARNING_ORIGIN}/categories`, lastModified: defaultDate, changeFrequency: 'weekly', priority: 0.9 });
  addUrl({ url: `${LEARNING_ORIGIN}/courses`, lastModified: defaultDate, changeFrequency: 'weekly', priority: 0.9 });

  try {
    const supabaseUrl = process.env.NEXT_PUBLIC_SUPABASE_URL;
    const supabaseAnonKey = process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY;
    const supabase =
      supabaseUrl && supabaseAnonKey
        ? createDirectClient(supabaseUrl, supabaseAnonKey)
        : await createServerClient();

    const [{ data: categories }, { data: courses }, { data: modules }, { data: contents }] =
      await Promise.all([
        supabase
          .from('learning_categories')
          .select('slug, updated_at')
          .eq('publish', true),
        supabase
          .from('learning_courses')
          .select('id, slug, updated_at')
          .eq('publish', true),
        supabase
          .from('learning_modules')
          .select('id, course_id, slug')
          .eq('publish', true),
        supabase
          .from('learning_module_content')
          .select('module_id, markdown_content'),
      ]);

    (categories ?? []).forEach((cat) => {
      if (!cat.slug) return;
      if (LEARNING_CATEGORY_METADATA[cat.slug]?.indexing === 'noindex') return;
      addUrl({
        url: `${LEARNING_ORIGIN}/categories/${cat.slug}`,
        lastModified: cat.updated_at ? new Date(cat.updated_at).toISOString() : defaultDate,
        changeFrequency: 'weekly',
        priority: 0.8,
      });
    });

    const courseSlugById = new Map<string, { slug: string; lastModified: string }>();
    (courses ?? []).forEach((course) => {
      if (!course.slug) return;
      const lastModified = course.updated_at ? new Date(course.updated_at).toISOString() : defaultDate;
      courseSlugById.set(course.id, { slug: course.slug, lastModified });
      addUrl({
        url: `${LEARNING_ORIGIN}/courses/${course.slug}`,
        lastModified,
        changeFrequency: 'weekly',
        priority: 0.8,
      });
    });

    const contentByModuleId = new Map<string, string>();
    (contents ?? []).forEach((c) => {
      contentByModuleId.set(c.module_id, c.markdown_content ?? '');
    });

    (modules ?? []).forEach((m) => {
      const courseInfo = m.course_id ? courseSlugById.get(m.course_id) : undefined;
      if (!courseInfo || !m.slug) return;

      const rawContent = contentByModuleId.get(m.id) ?? '';
      let emitted = false;
      try {
        const parsed = JSON.parse(rawContent);
        if (Array.isArray(parsed) && parsed.length > 0 && 'title' in parsed[0]) {
          parsed.forEach((_sub, idx) => {
            addUrl({
              url: `${LEARNING_ORIGIN}/courses/${courseInfo.slug}/${m.slug}-${idx + 1}`,
              lastModified: courseInfo.lastModified,
              changeFrequency: 'monthly',
              priority: 0.7,
            });
          });
          emitted = true;
        }
      } catch {
        // Legacy plain markdown module
      }
      if (!emitted) {
        addUrl({
          url: `${LEARNING_ORIGIN}/courses/${courseInfo.slug}/${m.slug}`,
          lastModified: courseInfo.lastModified,
          changeFrequency: 'monthly',
          priority: 0.7,
        });
      }
    });
  } catch (error) {
    console.error('Error generating learning sitemap (using static baseline):', error);
  }

  const urlsXml = Array.from(urlMap.values())
    .map(
      (entry) => `<url>
<loc>${escapeXml(entry.url)}</loc>
<lastmod>${entry.lastModified}</lastmod>
<changefreq>${entry.changeFrequency}</changefreq>
<priority>${entry.priority}</priority>
</url>`
    )
    .join('\n');

  const xml = `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">
${urlsXml}
</urlset>`;

  return new NextResponse(xml, {
    status: 200,
    headers: {
      'Content-Type': 'application/xml; charset=utf-8',
      'Cache-Control': 'public, s-maxage=3600, stale-while-revalidate=86400',
    },
  });
}
