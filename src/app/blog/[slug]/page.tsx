import Link from 'next/link';
import { notFound } from 'next/navigation';
import { format } from 'date-fns';
import type { Metadata } from 'next';
import { ChevronLeft, ChevronRight, ShieldCheck, UserCheck, Sparkles, CheckCircle2, MessageSquare, Phone, Mail, MessageCircle } from 'lucide-react';
import Layout from '@/components/layout/Layout';
import ReadingProgressBar from '@/components/blog/ReadingProgressBar';
import ArticleActionBar from '@/components/blog/ArticleActionBar';
import ArticleTableOfContents from '@/components/blog/ArticleTableOfContents';
import { slugify } from '@/lib/slugify';
import ArticleFeedback from '@/components/blog/ArticleFeedback';
import AdSenseSlot from '@/components/blog/AdSenseSlot';
import BlogNewsletterCard from '@/components/blog/BlogNewsletterCard';
import RelatedArticles from '@/components/blog/RelatedArticles';
import MobileShareButton from '@/components/blog/MobileShareButton';
import PreferredSourceBadge from '@/components/blog/PreferredSourceBadge';
import ArticleKeyTakeaways from '@/components/blog/ArticleKeyTakeaways';
import { createClient } from '@/lib/supabase/server';
import { BlogFAQ } from '@/types';
import JsonLd from '@/components/common/JsonLd';
import ReactMarkdown from 'react-markdown';
import rehypeRaw from 'rehype-raw';
import remarkGfm from 'remark-gfm';
import { BLOG_CONTENT_OVERRIDES } from '@/data/blog-content-overrides';
import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from '@/components/ui/accordion';

export const revalidate = 1800;

function getNodeText(node: any): string {
  if (typeof node === 'string' || typeof node === 'number') {
    return String(node);
  }
  if (Array.isArray(node)) {
    return node.map(getNodeText).join('');
  }
  if (node && typeof node === 'object' && 'props' in node && node.props && node.props.children) {
    return getNodeText(node.props.children);
  }
  return '';
}

const LOCAL_BLOG_COVERS: Record<string, string> = {};


function cleanDisplayTitle(title: string): string {
  if (!title) return '';
  return title
    .replace(/।\s*Stockstrail\s*।/gi, ' — ')
    .replace(/\bndian\b/g, 'Indian')
    .replace(/\bEmplyoee\b/g, 'Employee')
    .replace(/\bTrack It\b/g, 'Tracks It')
    .replace(/\s*\|\s*Stockstrail\s*$/i, '')
    .replace(/\s{2,}/g, ' ')
    .trim();
}

function getCategoryFromTitle(title: string): string {
  const lower = title.toLowerCase();
  if (lower.includes("nomination") || lower.includes("sebi") || lower.includes("rule")) {
    return "REGULATION";
  } else if (
    lower.includes("stock market today") ||
    lower.includes("nvidia") ||
    lower.includes("tcs q2") ||
    lower.includes("earnings") ||
    lower.includes("ipo") ||
    lower.includes("layoffs")
  ) {
    return "MARKET NEWS";
  } else if (lower.includes("market down") || lower.includes("vix") || lower.includes("fall") || lower.includes("correction")) {
    return "MARKET STRATEGY";
  } else if (lower.includes("tax") || lower.includes("taxation") || lower.includes("himachal") || lower.includes("salaried") || lower.includes("employee")) {
    return "WEALTH PLANNING";
  } else if (lower.includes("insurance") || lower.includes("health")) {
    return "INSURANCE";
  }
  return "MUTUAL FUNDS";
}

import { BLOG_METADATA } from '@/lib/seo/blueprint-meta';

export async function generateMetadata(
  { params }: { params: Promise<{ slug: string }> }
): Promise<Metadata> {
  const resolvedParams = await params;
  const slug = resolvedParams?.slug;
  const postUrl = `https://www.stockstrail.in/blog/${slug}`;

  const blueprintMeta = slug ? BLOG_METADATA[slug] : undefined;

  const supabase = await createClient();
  const { data: post } = await supabase
    .from("blogs")
    .select(`*, profiles:author_id(full_name)`)
    .eq("slug", slug)
    .maybeSingle();

  if (!post && !blueprintMeta) {
    return {};
  }

  const title = cleanDisplayTitle(blueprintMeta?.title || post?.meta_title || post?.title || "Stockstrail Blog");
  const description = blueprintMeta?.description || post?.meta_description || post?.excerpt || "Stockstrail blog post";
  const authorName = "Vikrant Bhardwaj";
  const heroImage = slug ? (LOCAL_BLOG_COVERS[slug] || post?.image_url) : post?.image_url;
  const ogImages = heroImage
    ? [{ url: heroImage.startsWith('http') ? heroImage : `https://www.stockstrail.in${heroImage}`, width: 1200, height: 630 }]
    : [{ url: "/og-stockstrail.png", width: 1200, height: 630, alt: title }];

  return {
    title,
    description,
    keywords: post?.meta_keywords,
    alternates: {
      canonical: postUrl,
    },
    openGraph: {
      type: "article",
      title: title,
      description: description,
      url: postUrl,
      siteName: "Stockstrail",
      publishedTime: post?.created_at,
      authors: [authorName],
      images: ogImages,
    },
    twitter: {
      card: "summary_large_image",
      title: title,
      description: description,
      images: ogImages.map((img) => img.url),
    },
  };
}

export default async function BlogPostPage({ params }: { params: Promise<{ slug: string }> }) {
  const resolvedParams = await params;
  const slug = resolvedParams?.slug;
  
  const supabase = await createClient();
  const { data: dbPost, error } = await supabase
    .from("blogs")
    .select(`*, profiles:author_id(full_name)`)
    .eq("slug", slug)
    .maybeSingle();

  let post = dbPost;
  if (!post) {
    const blueprintMeta = slug ? BLOG_METADATA[slug] : undefined;
    const blueprintContent = slug ? BLOG_CONTENT_OVERRIDES[slug] : undefined;
    if (blueprintMeta) {
      post = {
        id: slug,
        slug: slug,
        title: blueprintMeta.title.replace(/ \| Stockstrail$/, ''),
        excerpt: blueprintMeta.description,
        meta_description: blueprintMeta.description,
        content: blueprintContent || blueprintMeta.description,
        image_url: '/og-stockstrail.png',
        image_alt: blueprintMeta.title,
        created_at: '2026-01-01T00:00:00.000Z',
        updated_at: '2026-11-20T00:00:00.000Z',
        published: true,
        faqs: [],
        profiles: { full_name: 'Vikrant Bhardwaj' },
      } as any;
    } else {
      notFound();
    }
  }

  // Fetch latest published posts for related recommendations
  const { data: allPosts } = await supabase
    .from("blogs")
    .select("id, slug, title, excerpt, image_url, created_at")
    .eq("published", true)
    .order("created_at", { ascending: false })
    .limit(4);

  const blogFaqs = (post.faqs as BlogFAQ[] || []).filter(faq => faq.is_published);

  const faqSchema = blogFaqs && blogFaqs.length > 0 ? {
    '@context': 'https://schema.org',
    '@type': 'FAQPage',
    mainEntity: blogFaqs.map(faq => ({
      '@type': 'Question',
      name: faq.question,
      acceptedAnswer: {
        '@type': 'Answer',
        text: faq.answer
      }
    }))
  } : null;

  const siteUrl = process.env.NEXT_PUBLIC_SITE_URL || "https://www.stockstrail.in";
  const baseUrl = siteUrl.replace(/\/$/, '');
  const currentUrl = `${baseUrl}/blog/${resolvedParams.slug}`;
  const authorName = "Vikrant Bhardwaj";
  const featuredImage = LOCAL_BLOG_COVERS[slug] || post.image_url;
  const category = getCategoryFromTitle(post.title);
  
  // Sanitize any legacy light-theme inline background styles from embedded tables
  const rawContent = BLOG_CONTENT_OVERRIDES[slug] || post.content || '';
  const sanitizedContent = rawContent
    .replace(/style="[^"]*background-color\s*:\s*#(?:f6f6f6|fff|ffffff|eee|f9f9f9|f0f0f0|fafafa|f5f5f5|e5e5e5)[^"]*"/gi, '')
    .replace(/style="[^"]*background\s*:\s*#(?:f6f6f6|fff|ffffff|eee|f9f9f9|f0f0f0|fafafa|f5f5f5|e5e5e5)[^"]*"/gi, '')
    .replace(/style="[^"]*background-color\s*:\s*#012928;[^"]*"/gi, '')
    .replace(/bgcolor="[^"]*"/gi, '');

  const wordCount = sanitizedContent ? sanitizedContent.split(/\s+/).length : 400;
  const readTimeMinutes = Math.max(2, Math.ceil(wordCount / 220));

  const articleSchema = {
    '@context': 'https://schema.org',
    '@type': ['Article', 'NewsArticle'],
    headline: cleanDisplayTitle(post.title),
    description: post.meta_description || post.excerpt,
    image: featuredImage,
    author: {
      '@type': 'Person',
      name: authorName,
      jobTitle: 'AMFI Registered Mutual Fund Distributor',
      identifier: 'ARN-284122',
      knowsAbout: [
        'Mutual Funds India',
        'Systematic Investment Plan',
        'SEBI Regulations',
        'Asset Allocation & Risk Profiling',
        'Income Tax Planning'
      ],
      url: `${baseUrl}/about`,
      sameAs: 'https://www.linkedin.com/in/vikrantbhardwaj/'
    },
    publisher: {
      '@type': 'Organization',
      name: 'Stockstrail',
      url: baseUrl,
      logo: {
        '@type': 'ImageObject',
        url: `${baseUrl}/stockstrail.png`
      },
      publishingPrinciples: `${baseUrl}/editorial-policy`,
      correctionsPolicy: `${baseUrl}/editorial-policy#corrections`
    },
    about: [
      {
        '@type': 'Thing',
        name: 'Securities and Exchange Board of India',
        sameAs: 'https://www.wikidata.org/wiki/Q3518596'
      },
      {
        '@type': 'Thing',
        name: 'Mutual Fund',
        sameAs: 'https://www.wikidata.org/wiki/Q191196'
      },
      {
        '@type': 'Thing',
        name: 'Systematic Investment Plan',
        sameAs: 'https://www.wikidata.org/wiki/Q7663795'
      },
      {
        '@type': 'Thing',
        name: 'Association of Mutual Funds in India',
        sameAs: 'https://www.wikidata.org/wiki/Q4809756'
      }
    ],
    speakable: {
      '@type': 'SpeakableSpecification',
      cssSelector: ['#key-takeaways', 'h1', 'article > header']
    },
    isAccessibleForFree: true,
    inLanguage: 'en-IN',
    datePublished: post.created_at,
    dateModified: post.updated_at || post.created_at,
    mainEntityOfPage: {
      '@type': 'WebPage',
      '@id': currentUrl
    }
  };

  // Structured Information Gain Key Takeaways for AI Overviews & Search Snippets
  const TAKEAWAYS_BY_SLUG: Record<string, { fastAnswer: string; points: string[] }> = {
    "sebi-mutual-fund-nomination-rule-september-2026": {
      fastAnswer: "SEBI's mandatory nominee rule is effective September 1, 2026. If uncompleted, mutual fund folios will be frozen for redemptions, switches, and SIPs. Investors can register up to 3 nominees online via MF Central, CAMS, or KFintech.",
      points: [
        "Strict Deadline: September 1, 2026 across all physical and demat mutual fund folios in India.",
        "Non-Compliance Penalty: Complete freeze on fresh SIP investments, switches, and withdrawals.",
        "Nomination Rules: Allocate percentage shares among up to 3 nominees totaling exactly 100%.",
        "How to Update: Instant 2-minute OTP-based online update via MF Central or AMFI-registered distributor (ARN-284122)."
      ]
    },
    "why-is-the-market-down-a-salaried-employee-s-action-guide": {
      fastAnswer: "Market corrections of 5–15% are healthy historical wealth-building phases. Salaried employees should maintain active SIPs without pausing, avoid panic redemptions, and rebalance towards asset allocation targets.",
      points: [
        "Never Pause SIPs: Market dips allow you to accumulate higher mutual fund units at discounted NAVs.",
        "Maintain Asset Allocation: Target 60–70% equity for long-term goals and 20–30% in debt/FD for stability.",
        "Emergency Shield: Keep 6–12 months of living expenses liquid before allocating additional surplus into equities.",
        "Tax Harvesting: Utilize market pullbacks to reset capital gains within the ₹1.25 Lakh annual tax-exempt limit."
      ]
    },
    "the-financial-story-of-himachal-pradesh-s-emplyoee": {
      fastAnswer: "Himachal Pradesh salaried professionals and government employees can build a ₹1+ Crore retirement corpus by pairing GPF/NPS with disciplined ₹5,000–₹15,000 monthly equity mutual fund SIPs.",
      points: [
        "Overcoming Inflation: Traditional pension schemes need equity mutual fund growth to beat real healthcare and education inflation.",
        "Goal-Based Roadmaps: Structured milestone planning tailored for families across Shimla, Kangra, Mandi, and Una.",
        "Tax Optimization: Maximize Section 80C deductions using curated ELSS mutual funds with 3-year lock-ins.",
        "Certified Advisory: Dedicated local and pan-India financial planning by AMFI ARN-284122."
      ]
    }
  };

  const currentTakeaways = TAKEAWAYS_BY_SLUG[slug] || {
    fastAnswer: post.excerpt || "Plain-English guidance on Indian mutual funds, investing, and personal finance from Vikrant Bhardwaj (AMFI ARN-284122).",
    points: [
      "Authored and reviewed by AMFI-registered mutual fund distributor Vikrant Bhardwaj (ARN-284122).",
      "References public circulars and disclosures from SEBI, AMFI, RBI, NSE, BSE, or the Income Tax Department where applicable.",
      "Educational content only — mutual fund investments are subject to market risks.",
    ]
  };

  const breadcrumbSchema = {
    '@context': 'https://schema.org',
    '@type': 'BreadcrumbList',
    itemListElement: [
      {
        '@type': 'ListItem',
        position: 1,
        name: 'Home',
        item: `${baseUrl}/`,
      },
      {
        '@type': 'ListItem',
        position: 2,
        name: 'Blog',
        item: `${baseUrl}/blog`,
      },
      {
        '@type': 'ListItem',
        position: 3,
        name: cleanDisplayTitle(post.title),
        item: currentUrl,
      },
    ],
  };

  return (
    <Layout>
      <ReadingProgressBar />
      <JsonLd data={articleSchema} />
      <JsonLd data={breadcrumbSchema} />
      {faqSchema && <JsonLd data={faqSchema} />}

      <div className="pt-24 pb-28 px-4 sm:px-6 lg:px-8 min-h-screen">
        <div className="max-w-7xl mx-auto">
          {/* Breadcrumb Navigation */}
          <nav className="flex items-center gap-2 text-xs text-white/50 mb-8 font-work-sans flex-wrap">
            <Link href="/" className="hover:text-emerald-400 transition-colors">Home</Link>
            <ChevronRight className="w-3 h-3 text-white/30" />
            <Link href="/blog" className="hover:text-emerald-400 transition-colors">Blog</Link>
            <ChevronRight className="w-3 h-3 text-white/30" />
            <span className="text-emerald-400 font-mono font-semibold uppercase">{category}</span>
          </nav>

          {/* Floating Mobile Share Button */}
          <MobileShareButton />

          {/* Leaderboard Top Advisory Slot */}
          <AdSenseSlot format="leaderboard" className="mb-8" />

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-10 items-start">
            {/* Main Article Content Column */}
            <div className="lg:col-span-8">
              <div className="bg-[#031d1a]/85 backdrop-blur-xl rounded-3xl border border-emerald-500/25 p-6 sm:p-10 shadow-2xl space-y-8">
                <article className="space-y-8 text-white">
                  {/* Article Header */}
                  <header className="space-y-6">
                    <div className="flex flex-wrap items-center gap-3 text-xs">
                      <span className="px-3 py-1 rounded-full bg-emerald-500/20 border border-emerald-500/35 text-emerald-300 font-mono font-bold uppercase tracking-wider text-[11px]">
                        {category}
                      </span>
                      <span className="px-3 py-1 rounded-full bg-black/50 border border-white/10 text-white/70 font-mono text-[11px]">
                        ⏱️ {readTimeMinutes} min read
                      </span>
                      <span className="text-white/30 hidden sm:inline">•</span>
                      <span className="text-white/50 text-xs font-work-sans">
                        Published {format(new Date(post.created_at), 'MMMM d, yyyy')}
                      </span>
                    </div>

                    <h1 className="font-product-sans text-3xl sm:text-4xl lg:text-5xl font-normal uppercase bg-gradient-to-br from-white via-emerald-100 to-[#00ff97] bg-clip-text text-transparent leading-tight">
                      {cleanDisplayTitle(post.title)}
                    </h1>

                    {/* Verified Author Attribution & Preferred Source Bar */}
                    <div className="flex items-center justify-between py-4 border-y border-white/10 flex-wrap gap-4">
                      <div className="flex items-center gap-3">
                        <div className="w-10 h-10 rounded-full bg-gradient-to-br from-emerald-500 to-[#00ff97] text-black font-bold flex items-center justify-center font-product-sans text-sm shadow-[0_0_15px_rgba(0,255,151,0.3)]">
                          VB
                        </div>
                        <div>
                          <div className="flex items-center gap-1.5 font-semibold text-sm text-white">
                            <span>{authorName}</span>
                            <UserCheck className="w-4 h-4 text-[#00ff97]" />
                          </div>
                          <div className="text-[11px] text-white/50 font-mono">
                            AMFI ARN-284122 • NISM Series V-A Certified
                          </div>
                        </div>
                      </div>

                      {/* Google News & AI Preferred Source Badge */}
                      <PreferredSourceBadge variant="pill" />
                    </div>
                  </header>

                  {/* 16:9 Cover Image */}
                  {featuredImage && (
                    <div className="w-full rounded-2xl overflow-hidden border border-white/10 shadow-[0_8px_30px_rgba(0,255,151,0.15)] aspect-[16/9] relative bg-[#0a1a17]">
                      <img 
                        src={featuredImage} 
                        alt={post.image_alt || post.title} 
                        className="w-full h-full object-cover"
                      />
                    </div>
                  )}

                  {/* Interactive Action Bar (Bookmark, Share, Read Time) */}
                  <ArticleActionBar
                    slug={slug}
                    title={post.title}
                    url={currentUrl}
                    readTimeMinutes={readTimeMinutes}
                    category={category}
                  />

                  {/* Executive Summary & AI Key Takeaways (Structured for Google SGE / AI Overviews) */}
                  <ArticleKeyTakeaways
                    title={post.title}
                    fastAnswer={currentTakeaways.fastAnswer}
                    points={currentTakeaways.points}
                    category={category}
                  />

                  {/* Mobile In-Article Table of Contents Quick Jump */}
                  {sanitizedContent && (
                    <div className="block lg:hidden my-6">
                      <ArticleTableOfContents content={sanitizedContent} />
                    </div>
                  )}

                    {/* Render Markdown content with auto-linked TOC IDs & Premium Tables */}
                    <div className="blog-content prose prose-sm sm:prose-base lg:prose-lg mx-auto w-full prose-invert pt-2">
                      <ReactMarkdown
                        remarkPlugins={[remarkGfm]}
                        rehypePlugins={[rehypeRaw]}
                        components={{
                          h1: ({ children, ...props }) => {
                            const text = getNodeText(children);
                            const id = slugify(text);
                            return (
                              <h2 id={id} data-toc-id={id} className="scroll-mt-28 font-product-sans font-bold text-2xl sm:text-3xl text-white pt-6 pb-2" {...props}>
                                {children}
                              </h2>
                            );
                          },
                          h2: ({ children, ...props }) => {
                            const text = getNodeText(children);
                            const id = slugify(text);
                            return (
                              <h2
                                id={id}
                                data-toc-id={id}
                                className="scroll-mt-28 font-product-sans font-bold text-xl sm:text-2xl text-white pt-6 pb-2 border-b border-white/10"
                                {...props}
                              >
                                {children}
                              </h2>
                            );
                          },
                          h3: ({ children, ...props }) => {
                            const text = getNodeText(children);
                            const id = slugify(text);
                            return (
                              <h3
                                id={id}
                                data-toc-id={id}
                                className="scroll-mt-28 font-product-sans font-semibold text-lg sm:text-xl text-[#00ff97] pt-5 pb-1"
                                {...props}
                              >
                                {children}
                              </h3>
                            );
                          },
                          h4: ({ children, ...props }) => {
                            const text = getNodeText(children);
                            const id = slugify(text);
                            return (
                              <h4
                                id={id}
                                data-toc-id={id}
                                className="scroll-mt-28 font-product-sans font-medium text-base text-slate-200 pt-4 pb-1"
                                {...props}
                              >
                                {children}
                              </h4>
                            );
                          },
                          table: ({ children, ...props }) => (
                            <div className="overflow-x-auto my-8 rounded-2xl border-2 border-emerald-500/30 bg-[#021f1a]/95 shadow-2xl">
                              <table className="w-full text-left text-sm text-slate-100 divide-y divide-white/10" {...props}>
                                {children}
                              </table>
                            </div>
                          ),
                          thead: ({ children, ...props }) => (
                            <thead className="bg-[#033027] text-[#00ff97] font-product-sans font-bold uppercase text-xs tracking-wider border-b-2 border-emerald-500/40" {...props}>
                              {children}
                            </thead>
                          ),
                          tbody: ({ children, ...props }) => (
                            <tbody className="divide-y divide-white/10 bg-[#011b17]/80" {...props}>
                              {children}
                            </tbody>
                          ),
                          tr: ({ children, ...props }) => (
                            <tr className="hover:bg-white/5 transition-colors" {...props}>
                              {children}
                            </tr>
                          ),
                          th: ({ children, ...props }) => (
                            <th className="px-5 py-4 font-bold text-[#00ff97] text-xs uppercase tracking-wider" {...props}>
                              {children}
                            </th>
                          ),
                          td: ({ children, ...props }) => (
                            <td className="px-5 py-4 text-slate-100 border-b border-white/5 leading-relaxed text-sm" {...props}>
                              {children}
                            </td>
                          ),
                          blockquote: ({ children, ...props }) => (
                            <blockquote className="border-l-4 border-[#00ff97] pl-5 py-3 my-6 bg-gradient-to-r from-emerald-950/40 to-transparent rounded-r-2xl italic text-slate-200" {...props}>
                              {children}
                            </blockquote>
                          ),
                          p: ({ children, ...props }) => (
                            <p className="text-slate-200 text-sm sm:text-base leading-relaxed my-4 font-work-sans" {...props}>
                              {children}
                            </p>
                          ),
                          strong: ({ children, ...props }) => (
                            <strong className="text-white font-bold" {...props}>
                              {children}
                            </strong>
                          ),
                          a: ({ node, href, children, ...props }) => {
                            if (href && href.match(/\.(jpeg|jpg|gif|png|webp)$/i)) {
                              return <img src={href} alt={String(children)} className="w-full h-auto rounded-xl shadow-lg my-4" />;
                            }
                            return (
                              <a
                                href={href}
                                className="text-[#00ff97] hover:underline underline-offset-4 font-medium transition-colors"
                                {...props}
                              >
                                {children}
                              </a>
                            );
                          }
                        }}
                      >
                        {sanitizedContent}
                      </ReactMarkdown>
                    </div>

                  {/* Mid-Article Native Advisory Insight */}
                  <AdSenseSlot format="in-article" />

                  {/* Reader Feedback Scoring Widget */}
                  <ArticleFeedback postTitle={post.title} />

                  {/* Actionable Strategy CTA Card */}
                  <div className="mt-12 p-6 sm:p-8 rounded-3xl bg-gradient-to-br from-[#042823] via-[#021f1c] to-[#011412] border-2 border-[#00ff97]/35 text-center space-y-4 shadow-2xl">
                    <h3 className="text-xl sm:text-2xl font-bold font-product-sans text-white">
                      Need Certified Guidance on Your Mutual Funds Portfolio?
                    </h3>
                    <p className="text-slate-200 text-sm sm:text-base max-w-xl mx-auto leading-relaxed font-work-sans">
                      Stockstrail is operated by Vikrant Bhardwaj, an AMFI-registered mutual fund distributor (ARN-284122). Take the free 2-minute risk assessment or book a direct call.
                    </p>
                    <div className="flex flex-wrap items-center justify-center gap-4 pt-2">
                      <Link
                        href="/check-risk-profile"
                        className="px-7 py-3.5 rounded-full bg-[#00ff97] text-[#012928] font-bold text-xs sm:text-sm hover:bg-white hover:text-black transition-all duration-300 shadow-[0_0_25px_rgba(0,255,151,0.45)] hover:scale-105"
                      >
                        Take Free Risk Quiz
                      </Link>
                      <Link
                        href="/lets-talk"
                        className="px-6 py-3.5 rounded-full bg-white/10 hover:bg-white/20 border border-white/25 text-white font-semibold text-xs sm:text-sm transition-all"
                      >
                        Book Free Strategy Call →
                      </Link>
                    </div>
                  </div>
                  {/* Author, Last Reviewed, Sources & Risk Disclaimer */}
                  <div className="mt-8 p-5 sm:p-6 rounded-2xl bg-black/40 border border-emerald-500/25 space-y-3">
                    <div className="flex items-center justify-between flex-wrap gap-2">
                      <div className="flex items-center gap-2 text-xs font-mono font-bold text-[#00ff97] uppercase">
                        <ShieldCheck className="w-4 h-4 text-[#00ff97]" />
                        <span>Author, Review &amp; Disclosures</span>
                      </div>
                      <span className="text-[11px] text-white/60 font-mono">
                        Last reviewed: {format(new Date(post.updated_at || post.created_at), 'dd MMM yyyy')}
                      </span>
                    </div>
                    <p className="text-xs text-slate-300 leading-relaxed font-work-sans">
                      Written and reviewed by{' '}
                      <Link href="/about" className="text-[#00ff97] hover:underline font-semibold">
                        Vikrant Bhardwaj
                      </Link>{' '}
                      (AMFI-registered mutual fund distributor, ARN-284122; NISM Series V-A &amp; V-D certified). See our{' '}
                      <Link href="/editorial-policy" className="text-[#00ff97] hover:underline">Editorial Policy</Link>{' '}
                      and{' '}
                      <Link href="/commission-disclosure" className="text-[#00ff97] hover:underline">Commission Disclosure</Link>.
                    </p>
                    <p className="text-xs text-slate-400 leading-relaxed font-work-sans">
                      <strong className="text-slate-300">Primary references:</strong>{' '}
                      Public circulars and data from{' '}
                      <a href="https://www.sebi.gov.in/" target="_blank" rel="noopener noreferrer" className="underline hover:text-white">SEBI</a>,{' '}
                      <a href="https://www.amfiindia.com/" target="_blank" rel="noopener noreferrer" className="underline hover:text-white">AMFI</a>,{' '}
                      <a href="https://www.rbi.org.in/" target="_blank" rel="noopener noreferrer" className="underline hover:text-white">RBI</a>, and the{' '}
                      <a href="https://www.incometax.gov.in/" target="_blank" rel="noopener noreferrer" className="underline hover:text-white">Income Tax Department</a>.
                    </p>
                    <p className="text-[11px] text-slate-400 leading-relaxed font-work-sans border-t border-white/10 pt-2.5">
                      <strong className="text-slate-300">Risk Disclaimer:</strong> Mutual fund investments are subject to market risks. Read all scheme-related documents carefully. This article is for educational purposes only and is not personalized investment, tax, or legal advice.
                    </p>
                  </div>
                </article>
              </div>

              {/* FAQs Section */}
              {blogFaqs && blogFaqs.length > 0 && (
                <div className="mt-8 bg-[#031d1a]/85 backdrop-blur-lg rounded-3xl p-6 sm:p-8 border border-emerald-500/25 shadow-xl space-y-6">
                  <h2 className="font-product-sans text-2xl sm:text-3xl font-normal uppercase gradient-text">
                    Frequently Asked Questions
                  </h2>
                  <Accordion type="single" collapsible className="w-full space-y-4">
                    {blogFaqs.map((faq, index) => (
                      <AccordionItem
                        key={index}
                        value={`faq-${index}`}
                        className="bg-white/5 border border-white/10 rounded-xl px-6 data-[state=open]:border-[#00ff97]/60 transition-colors"
                      >
                        <AccordionTrigger className="text-left text-white text-base sm:text-lg font-work-sans py-4 hover:no-underline hover:text-[#00ff97]">
                          {faq.question}
                        </AccordionTrigger>
                        <AccordionContent className="text-white/80 text-sm sm:text-base leading-relaxed pb-6 whitespace-pre-line">
                          {faq.answer}
                        </AccordionContent>
                      </AccordionItem>
                    ))}
                  </Accordion>
                </div>
              )}

              {/* In-Article Newsletter Subscription */}
              <div className="mt-10">
                <BlogNewsletterCard variant="full" />
              </div>

              {/* Related Articles Carousel / Grid */}
              {allPosts && allPosts.length > 0 && (
                <RelatedArticles posts={allPosts} currentSlug={slug} />
              )}
            </div>

            {/* Sticky Sidebar */}
            <aside className="lg:col-span-4 sticky-sidebar space-y-6">
              {/* Table of Contents */}
              {post.content && <ArticleTableOfContents content={post.content} />}

              {/* Google News & AI Preferred Source Card */}
              <PreferredSourceBadge variant="card" />

              {/* Sticky Sidebar Advisory / Google Ad Slot */}
              <AdSenseSlot format="sidebar" />

              {/* Author & Advisory Profile Card */}
              <div className="bg-[#031d1a]/95 backdrop-blur-md rounded-2xl p-6 border-2 border-emerald-500/30 space-y-4 shadow-xl">
                <div className="flex items-center gap-3">
                  <div className="w-12 h-12 rounded-full bg-gradient-to-br from-emerald-400 to-[#00ff97] text-black font-bold flex items-center justify-center font-product-sans text-lg shadow-[0_0_15px_rgba(0,255,151,0.4)]">
                    VB
                  </div>
                  <div>
                    <h4 className="text-white font-bold font-product-sans text-base flex items-center gap-1.5">
                      <span>Vikrant Bhardwaj</span>
                      <ShieldCheck className="w-4 h-4 text-[#00ff97]" />
                    </h4>
                    <p className="text-xs text-[#00ff97] font-mono font-bold">Mutual Fund Distributor</p>
                  </div>
                </div>

                <p className="text-xs text-slate-200 leading-relaxed font-work-sans">
                  AMFI Registered (ARN-284122) &amp; NISM certified wealth advisor guiding retail and salaried investors across India to build long-term wealth through disciplined asset allocation.
                </p>

                <div className="pt-2 border-t border-white/10 space-y-2.5">
                  <a
                    href="https://wa.me/919736304663"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="w-full inline-flex items-center justify-center gap-2 py-3 rounded-xl bg-[#25D366] text-black font-bold hover:brightness-110 transition-all text-xs sm:text-sm shadow-[0_0_20px_rgba(37,211,102,0.35)] active:scale-95"
                  >
                    <MessageCircle className="w-4 h-4 fill-black" />
                    <span>WhatsApp Advisor</span>
                  </a>
                  <a
                    href="tel:+919736304663"
                    className="w-full inline-flex items-center justify-center gap-2 py-2.5 rounded-xl bg-white/10 hover:bg-white/20 border border-white/20 text-white text-xs font-semibold transition-all"
                  >
                    <Phone className="w-3.5 h-3.5" />
                    <span>+91 97363 04663</span>
                  </a>
                </div>
              </div>

              {/* Compact Newsletter Subscription */}
              <BlogNewsletterCard variant="compact" />
            </aside>
          </div>
        </div>
      </div>

      <style>{`
        .blog-content { color: rgba(255,255,255,0.9); font-family: 'Work Sans', system-ui, sans-serif; line-height: 1.85; max-width: none; }
        .blog-content p { margin-bottom: 1.35rem; line-height: 1.85; color: rgba(255,255,255,0.85); font-size: 1.0625rem; }
        .blog-content img, .blog-content iframe, .blog-content video { max-width: 100%; height: auto; display: block; border-radius: 12px; margin: 2rem auto; }
        .blog-content pre, .blog-content code, .blog-content table { max-width: 100%; overflow-x: auto; }
        .blog-content, .blog-content * { box-sizing: border-box; }
        .blog-content { overflow-wrap: anywhere; word-break: break-word; hyphens: auto; }
        .blog-content p, .blog-content li { overflow-wrap: anywhere; word-break: break-word; }
        .blog-content code { white-space: pre-wrap; word-break: break-word; }
        .blog-content pre { white-space: pre-wrap; background: #0a1210; padding: 1rem; border-radius: 8px; border: 1px solid rgba(255,255,255,0.1); }
        @media (max-width: 640px) { .blog-content p { font-size: 0.9375rem; margin-bottom: 1.25rem; } }
        .blog-content h1, .blog-content h2, .blog-content h3, .blog-content h4, .blog-content h5, .blog-content h6 {
          color: #00FF97 !important;
          font-family: 'Product Sans', system-ui, sans-serif; font-weight: 600; font-size: 1.45rem; margin-top: 2.25rem; margin-bottom: 1rem; line-height: 1.3;
        }
        .blog-content ul { list-style-type: disc; padding-left: 1.5rem; margin-bottom: 1.25rem; }
        .blog-content ol { list-style-type: decimal; padding-left: 1.5rem; margin-bottom: 1.25rem; }
        .blog-content li { margin-bottom: 0.5rem; }
        .blog-content blockquote { border-left: 4px solid #00FF97; padding-left: 1rem; margin-left: 0; font-style: italic; color: rgba(255,255,255,0.7); background: rgba(0, 255, 151, 0.04); padding: 0.75rem 1rem; border-radius: 0 8px 8px 0; }
        .blog-content a { color: #00FF97; text-decoration: underline; font-weight: 500; }
        @media (min-width: 1024px) {
          .sticky-sidebar {
            position: -webkit-sticky !important;
            position: sticky !important;
            top: 6rem !important;
          }
        }
      `}</style>
    </Layout>
  );
}

