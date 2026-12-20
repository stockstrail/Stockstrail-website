import type { Metadata } from "next";
import "./globals.css";
import { Inter } from "next/font/google";
import Script from "next/script";
import JsonLd from '@/components/common/JsonLd';
import FloatingWhatsAppButton from "@/components/common/FloatingWhatsAppButton";
import WebMCPRegistry from "@/components/common/WebMCPRegistry";
import UtmTracker from "@/components/common/UtmTracker";
import OutboundContactTracker from "@/components/analytics/OutboundContactTracker";
import { BRAND, buildOrganizationSchema } from "@/lib/seo/brand";
import {
  GA_MEASUREMENT_ID,
  PRODUCTION_ANALYTICS_HOSTNAMES,
  isAnalyticsBuildEnabled,
} from "@/lib/analytics/ga4";

const inter = Inter({
  subsets: ["latin"],
  display: "swap",
  variable: "--font-inter",
  weight: ["400", "500", "600", "700"],
  preload: true,
  adjustFontFallback: true,
});

export const metadata: Metadata = {
  metadataBase: new URL(
    process.env.NODE_ENV === "production"
      ? "https://www.stockstrail.in"
      : (process.env.NEXT_PUBLIC_SITE_URL || "http://localhost:3000")
  ),

  title: {
    default: "Stockstrail | AMFI-Registered Mutual Fund Distributor in Chintpurni, Himachal Pradesh",
    template: "%s",
  },
  description:
    "Stockstrail (AMFI ARN-284122) is an AMFI-registered mutual fund distributor in Chintpurni, Himachal Pradesh helping families with SIPs, fixed deposits, insurance, and loans against mutual funds.",
  authors: [{ name: BRAND.name, url: BRAND.url }],
  creator: BRAND.name,
  publisher: BRAND.name,
  category: "finance",
  applicationName: BRAND.name,

  robots: {
    index: true,
    follow: true,
    nocache: false,
    googleBot: {
      index: true,
      follow: true,
      noimageindex: false,
      "max-video-preview": -1,
      "max-image-preview": "large",
      "max-snippet": -1,
    },
  },

  verification: {
    google: process.env.NEXT_PUBLIC_GOOGLE_SITE_VERIFICATION || "rTrWl_3Dit2pTBS0gd0H1YMWttCOgJyvLMnZx5YNevc",
    other: {
      ...(process.env.NEXT_PUBLIC_BING_SITE_VERIFICATION
        ? { "msvalidate.01": process.env.NEXT_PUBLIC_BING_SITE_VERIFICATION }
        : {}),
    },
  },

  icons: {
    icon: [
      { url: "/favicon.ico", sizes: "any" },
      { url: "/favicon.svg", type: "image/svg+xml" },
      { url: "/favicon-48x48.png", sizes: "48x48", type: "image/png" },
      { url: "/favicon-96x96.png", sizes: "96x96", type: "image/png" },
      { url: "/favicon-192x192.png", sizes: "192x192", type: "image/png" },
    ],
    shortcut: "/favicon.ico",
    apple: [
      { url: "/apple-touch-icon.png", sizes: "180x180", type: "image/png" },
    ],
  },

  openGraph: {
    type: "website",
    locale: "en_IN",
    url: "https://www.stockstrail.in",
    siteName: "Stockstrail",
    title: "Stockstrail | AMFI-Registered Mutual Fund Distributor in Chintpurni, Himachal Pradesh",
    description:
      "Stockstrail (AMFI ARN-284122) is an AMFI-registered mutual fund distributor in Chintpurni, Himachal Pradesh helping families with SIPs, fixed deposits, insurance, and loans against mutual funds.",
    images: [
      {
        url: "/og-stockstrail.png",
        width: 1200,
        height: 630,
        alt: "Stockstrail | AMFI-Registered Mutual Fund Distributor in Chintpurni, Himachal Pradesh",
      },
    ],
  },

  twitter: {
    card: "summary_large_image",
    title: "Stockstrail | AMFI-Registered Mutual Fund Distributor in Chintpurni, Himachal Pradesh",
    description:
      "Stockstrail (AMFI ARN-284122) is an AMFI-registered mutual fund distributor in Chintpurni, Himachal Pradesh helping families with SIPs, fixed deposits, insurance, and loans against mutual funds.",
    images: ["/og-stockstrail.png"],
  },
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  const organizationSchema = buildOrganizationSchema();

  const clarityId = process.env.NEXT_PUBLIC_CLARITY_ID || "up26ltx46a";
  return (
    <html
      lang="en-IN"
      suppressHydrationWarning
      className={inter.variable}
    >
      <head>
        <meta name="viewport" content="width=device-width, initial-scale=1.0" />
        <meta httpEquiv="content-language" content="en-IN" />
        <meta name="theme-color" content="#00ff97" />
        <meta name="msapplication-TileColor" content="#012928" />

        {/* Critical CSS inline styles for above-the-fold content */}
        <style dangerouslySetInnerHTML={{
          __html: `
            body{background:#012928;color:#fff;margin:0;min-height:100vh;font-family:var(--font-inter),system-ui,-apple-system,BlinkMacSystemFont,"Segoe UI",Roboto,sans-serif}
            h1,h2,h3{font-family:var(--font-inter),system-ui,-apple-system,BlinkMacSystemFont,"Segoe UI",Roboto,sans-serif}
            .min-h-screen{min-height:100vh}
            .bg-stockstrail-bg{background-color:#012928}
            .text-white{color:#fff}
            .text-center{text-align:center}
            .mx-auto{margin-left:auto;margin-right:auto}
            .gradient-text{background:linear-gradient(42deg,#00ff97 0%,#007d42 70.81%);-webkit-background-clip:text;-webkit-text-fill-color:transparent;background-clip:text}
          `
        }} />

        {/* Favicon - explicit links for Google Search, Googlebot-Image and all browsers */}
        <link rel="icon" href="/favicon.ico" sizes="any" />
        <link rel="icon" href="/favicon.svg" type="image/svg+xml" />
        <link rel="icon" href="/favicon-48x48.png" type="image/png" sizes="48x48" />
        <link rel="icon" href="/favicon-96x96.png" type="image/png" sizes="96x96" />
        <link rel="apple-touch-icon" href="/apple-touch-icon.png" sizes="180x180" />
        <link rel="manifest" href="/site.webmanifest" />

        {/* RSS / Atom Feed Discovery for Google Discover & News Aggregators */}
        <link
          rel="alternate"
          type="application/rss+xml"
          title="Stockstrail - Financial Intelligence & Regulatory Dispatch"
          href="https://www.stockstrail.in/feed.xml"
        />
        <link
          rel="alternate"
          type="application/rss+xml"
          title="Stockstrail RSS Feed"
          href="https://www.stockstrail.in/rss.xml"
        />

        {/* Analytics Bootstrap (GA4 strictly gated to production hostnames; deferred load for 0ms TBT) */}
        <Script id="analytics-bootstrap" strategy="afterInteractive">
          {`(function(){
            try {
              var clarityId = ${JSON.stringify(clarityId)};
              var gaId = ${JSON.stringify(GA_MEASUREMENT_ID)};
              var isProdBuild = ${JSON.stringify(isAnalyticsBuildEnabled)};
              var allowedHosts = ${JSON.stringify(PRODUCTION_ANALYTICS_HOSTNAMES)};
              var hostname = (window.location && window.location.hostname || '').toLowerCase();
              var isGaHostAllowed = isProdBuild && allowedHosts.indexOf(hostname) !== -1;
              var loaded = false;
              var opts = { passive: true };

              if (isGaHostAllowed && window.__stockstrailConsentDenied !== true && !window.__stockstrailGaConfigured) {
                window.__stockstrailGaConfigured = true;
                window.dataLayer = window.dataLayer || [];
                window.gtag = function(){ window.dataLayer.push(arguments); };
                window.gtag('js', new Date());
                window.gtag('config', gaId, { cookie_domain: 'auto' });
              }

              function removeListeners() {
                window.removeEventListener('pointerdown', load, opts);
                window.removeEventListener('keydown', load, opts);
                window.removeEventListener('scroll', load, opts);
                window.removeEventListener('touchstart', load, opts);
              }

              function load() {
                if (loaded) return;
                loaded = true;
                removeListeners();

                // Load Clarity on production hosts only
                if (isGaHostAllowed && clarityId) {
                  if (typeof window.clarity !== 'function') {
                    window.clarity = function(){ (window.clarity.q = window.clarity.q || []).push(arguments); };
                  }
                  var sc = document.createElement('script');
                  sc.async = true;
                  sc.src = 'https://www.clarity.ms/tag/' + clarityId;
                  document.head.appendChild(sc);
                }

                // Load Google Analytics 4 strictly on production hostnames
                if (isGaHostAllowed && window.__stockstrailConsentDenied !== true && !document.getElementById('stockstrail-gtag-js')) {
                  var sga = document.createElement('script');
                  sga.id = 'stockstrail-gtag-js';
                  sga.async = true;
                  sga.src = 'https://www.googletagmanager.com/gtag/js?id=' + encodeURIComponent(gaId);
                  document.head.appendChild(sga);
                }
              }

              window.addEventListener('pointerdown', load, opts);
              window.addEventListener('keydown', load, opts);
              window.addEventListener('scroll', load, opts);
              window.addEventListener('touchstart', load, opts);

              // Fallback idle load after 2.5 seconds
              if ('requestIdleCallback' in window) {
                requestIdleCallback(function(){ setTimeout(load, 2500); });
              } else {
                setTimeout(load, 2500);
              }
            } catch (_) {}
          })();`}
        </Script>
      </head>

      <body className="antialiased">
        <JsonLd data={organizationSchema} />
        <WebMCPRegistry />
        <UtmTracker />
        <OutboundContactTracker />

        <main className="relative min-h-screen">
          {children}
          <FloatingWhatsAppButton />
        </main>
      </body>
    </html>
  );
}
