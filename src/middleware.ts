
import { NextResponse } from "next/server";
import type { NextRequest } from "next/server";
import { BLOG_SLUG_REDIRECTS } from "@/lib/seo/slug-redirects";

export function middleware(request: NextRequest) {
  const rawUrl = request.nextUrl.clone();
  const rawHost = request.headers.get("host") || "";
  const host = rawHost.toLowerCase().split(":")[0]; // strip port if any
  const pathname = rawUrl.pathname;
  const isLocalhost = host.includes("localhost") || host.includes("127.0.0.1");

  // 1. Redirect www.learning.stockstrail.in -> learning.stockstrail.in
  if (
    !isLocalhost &&
    (host === "www.learning.stockstrail.in" || host.startsWith("www.learning."))
  ) {
    const destinationUrl = `https://learning.stockstrail.in${pathname}${rawUrl.search}`;
    return NextResponse.redirect(destinationUrl, { status: 301 });
  }

  // 2. Single-hop 301 redirects for legacy paths (checked on normalized path BEFORE case-redirect to avoid 2-hop chains)
  const isLearningSubdomain =
    host === "learning.stockstrail.in" ||
    host.startsWith("learning.");

  const lowerPath = pathname.toLowerCase();
  const normalizedPath =
    lowerPath.length > 1 && lowerPath.endsWith("/")
      ? lowerPath.replace(/\/+$/, "") || "/"
      : lowerPath;

  if (!isLearningSubdomain) {
    const LEGACY_301_MAP: Record<string, string> = {
      "/home.html": "/",
      "/loan": "/services/loan",
      "/contact": "/lets-talk",
      "/mutual-funds": "/services/mutual-funds",
      "/insurance": "/services/insurance",
      "/financial-protection": "/services/financial-protection",
      "/fixed-deposit": "/services/fixed-deposit",
      "/open-demat": "/services/open-demat",
      "/services/others": "/services",
    };

    if (LEGACY_301_MAP[normalizedPath]) {
      const dest = new URL(LEGACY_301_MAP[normalizedPath] + rawUrl.search, request.url);
      return NextResponse.redirect(dest, { status: 301 });
    }

    if (normalizedPath === "/calculators") {
      const tabParam = (
        rawUrl.searchParams.get("tab") ||
        rawUrl.searchParams.get("type") ||
        rawUrl.searchParams.get("calc") ||
        rawUrl.searchParams.get("calculator") ||
        rawUrl.searchParams.get("t") ||
        ""
      ).toLowerCase().trim();

      const CALC_301_MAP: Record<string, string> = {
        sip: "/calculators/sip",
        fd: "/calculators/fd",
        "fixed-deposit": "/calculators/fd",
        lumpsum: "/calculators/lumpsum",
        "lump-sum": "/calculators/lumpsum",
        rd: "/calculators/rd",
        "recurring-deposit": "/calculators/rd",
        emi: "/calculators/emi",
        loan: "/calculators/emi",
        tax: "/calculators/tax",
        "income-tax": "/calculators/tax",
      };

      if (tabParam && CALC_301_MAP[tabParam]) {
        const dest = new URL(CALC_301_MAP[tabParam], request.url);
        return NextResponse.redirect(dest, { status: 301 });
      }
    }
  }

  // 2b. Single-hop uppercase & trailing-slash normalization (preserves utm_* and gclid)
  if (!pathname.startsWith("/api") && !pathname.startsWith("/auth") && !pathname.startsWith("/_next")) {
    if (normalizedPath !== pathname) {
      const normalizedUrl = new URL(normalizedPath + rawUrl.search, request.url);
      return NextResponse.redirect(normalizedUrl, { status: 301 });
    }
  }

  // 3. Check if current request is on the learning subdomain

  if (isLearningSubdomain) {
    if (pathname === "/robots.txt") {
      const robotsTxt = [
        "User-Agent: *",
        "Allow: /",
        "Disallow: /admin",
        "Disallow: /admin/*",
        "Disallow: /api/*",
        "",
        "Host: https://learning.stockstrail.in",
        "Sitemap: https://learning.stockstrail.in/sitemap.xml",
        "",
      ].join("\n");
      return new NextResponse(robotsTxt, {
        status: 200,
        headers: {
          "Content-Type": "text/plain; charset=utf-8",
          "Cache-Control": "public, max-age=86400, s-maxage=86400",
        },
      });
    }

    if (pathname === "/sitemap.xml") {
      rawUrl.pathname = "/api/learning/sitemap";
      return NextResponse.rewrite(rawUrl);
    }

    // If on learning subdomain and path doesn't start with /learning, /admin, or /api, rewrite internally to /learning
    if (
      !pathname.startsWith("/learning") &&
      !pathname.startsWith("/admin") &&
      !pathname.startsWith("/api")
    ) {
      rawUrl.pathname = `/learning${pathname}`;
      return NextResponse.rewrite(rawUrl);
    }
  } else {
    // On the main domain in production, redirect /learning/* paths to the learning subdomain
    if (!isLocalhost && pathname.startsWith("/learning")) {
      const subPath = pathname.replace(/^\/learning/, "") || "/";
      const redirectUrl = `https://learning.stockstrail.in${subPath}${rawUrl.search}`;
      return NextResponse.redirect(redirectUrl, { status: 301 });
    }
  }

  // 4. Blog slug redirect mapping (preserves utm_* and gclid)
  if (pathname.startsWith("/blog/")) {
    const slug = pathname.replace(/^\/blog\//, "").replace(/\/+$/, "");
    if (BLOG_SLUG_REDIRECTS[slug]) {
      const destination = new URL(`/blog/${BLOG_SLUG_REDIRECTS[slug]}${rawUrl.search}`, request.url);
      return NextResponse.redirect(destination, { status: 301 });
    }
  }

  return NextResponse.next();
}

export const config = {
  matcher: [
    /*
     * Match all request paths except for:
     * - api (API routes)
     * - _next/static (static files)
     * - _next/image (image optimization files)
     * - any static file with an extension (e.g. favicon.svg, .ico, .png)
     */
    "/robots.txt",
    "/sitemap.xml",
    "/Home.html",
    "/home.html",
    "/((?!api|_next/static|_next/image|.*\\..*).*)",
  ],
};
