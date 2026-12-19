import type { Metadata } from 'next';
import Link from 'next/link';
import Layout from '@/components/layout/Layout';
import JsonLd from '@/components/common/JsonLd';
import ServiceFAQSection from '@/components/services/ServiceFAQSection';
import ServiceGEOSection from '@/components/services/ServiceGEOSection';
import {
  TrendingUp,
  ShieldCheck,
  Landmark,
  Layers,
  Scale,
  BadgeCheck,
  CheckCircle2,
  ArrowUpRight,
  ArrowRight,
  Phone,
  AlertCircle,
  Compass,
  Clock,
} from 'lucide-react';

const ASSETPLUS_SIF_URL =
  'https://flow.assetplus.in/client_onboarding/?advisor=659a79c11af778e82872513a';

export const metadata: Metadata = {
  title: 'Specialized Investment Fund (SIF) in India | NISM V-D Certified | Stockstrail',
  description:
    'Explore SEBI-regulated Specialized Investment Funds (SIF) across India with Stockstrail (AMFI ARN-284122 & NISM Series V-D Certified). Learn the 7 SIF strategy types, ₹10L PAN threshold, and invest online.',
  openGraph: {
    title: 'Specialized Investment Fund (SIF) in India | NISM V-D Certified | Stockstrail',
    description:
      'Explore SEBI-regulated Specialized Investment Funds (SIF) across India with Stockstrail. Compare Equity, Debt, and Hybrid Long-Short strategies and invest online.',
    url: 'https://www.stockstrail.in/services/sif',
    siteName: 'Stockstrail',
    locale: 'en_IN',
    type: 'website',
    images: [
      {
        url: '/og-stockstrail.png',
        width: 1200,
        height: 630,
        alt: 'Specialized Investment Fund (SIF) | Stockstrail NISM V-D Certified',
      },
    ],
  },
  twitter: {
    card: 'summary_large_image',
    title: 'Specialized Investment Fund (SIF) in India | Stockstrail',
    description:
      'SEBI-regulated Specialized Investment Funds (SIF) across India with NISM Series V-D certified guidance and digital eKYC onboarding.',
    images: ['/og-stockstrail.png'],
  },
  alternates: {
    canonical: 'https://www.stockstrail.in/services/sif',
  },
};

const sifFaqs = [
  {
    question: 'What is a Specialized Investment Fund (SIF)?',
    answer:
      'Introduced by SEBI under Chapter VI-C of the Mutual Funds Regulations (effective April 1, 2025), a Specialized Investment Fund (SIF) bridges the gap between conventional mutual funds and Portfolio Management Services (PMS) or AIFs. It lets AMCs offer more flexible equity, debt, and hybrid investment strategies—including up to 25% unhedged short positions via derivatives—under regulated mutual fund governance.',
  },
  {
    question: 'What is the minimum investment required for an SIF?',
    answer:
      'An investor must maintain a minimum aggregate investment of ₹10 Lakhs across all SIF strategies offered by a specific Asset Management Company (AMC), evaluated at the PAN level. Regular mutual fund holdings do not count toward this ₹10 Lakh threshold. SEBI-accredited investors are exempt from this minimum requirement.',
  },
  {
    question: 'What happens if my SIF value falls below ₹10 Lakhs?',
    answer:
      'If your portfolio drops below ₹10 Lakhs purely due to market NAV movements (a passive breach), you are not forced to add capital, though any redemption must be for the entire remaining SIF holding. If an investor-initiated redemption reduces the balance below ₹10 Lakhs (an active breach), the remaining SIF units are frozen and the investor gets 30 calendar days to restore the balance above ₹10 Lakhs before automatic redemption.',
  },
  {
    question: 'What are the 7 SIF strategies permitted by SEBI?',
    answer:
      'SEBI permits 7 SIF strategies across three categories: Equity-oriented (Equity Long-Short Fund, Equity Ex-Top 100 Long-Short Fund, Sector Rotation Long-Short Fund), Debt-oriented (Debt Long-Short Fund, Sectoral Debt Long-Short Fund), and Hybrid (Hybrid Long-Short Fund, Active Asset Allocator Long-Short Fund).',
  },
  {
    question: 'Who is qualified to distribute Specialized Investment Funds?',
    answer:
      'To distribute both conventional Mutual Funds and Specialized Investment Funds (SIFs), a distributor must hold an active AMFI ARN alongside clearing the mandatory NISM-Series-V-D: Mutual Fund – Specialized Investment Fund Distributors Certification Examination. Founder Vikrant Bhardwaj (ARN-284122) holds NISM Series V-D (Registration No: NISM-202300189380, valid through Dec 2029).',
  },
  {
    question: 'How can I invest in an SIF from anywhere in India or abroad (NRI)?',
    answer:
      'Investors across India and eligible NRIs can review suitability and ₹10 Lakh PAN-level alignment with Vikrant Bhardwaj (NISM Series V-D Certified, AMFI ARN-284122) via a free consultation, or complete 100% paperless PAN/Aadhaar eKYC onboarding directly online.',
  },
];

const equityStrategies = [
  {
    name: 'Equity Long-Short Fund',
    badge: 'Broad Equity',
    desc: 'Invests predominantly in listed equities while deploying up to 25% tactical unhedged short exposure through equity derivatives to manage downside volatility or capture alpha from overvalued stocks.',
  },
  {
    name: 'Equity Ex-Top 100 Long-Short Fund',
    badge: 'Mid & Small Cap Focus',
    desc: 'Targets long and short opportunities strictly outside India’s top 100 companies by market capitalization, capturing valuation dispersion across mid-cap and small-cap stocks.',
  },
  {
    name: 'Sector Rotation Long-Short Fund',
    badge: 'Thematic / Cyclical',
    desc: 'Dynamically rotates allocations across sectors—going overweight on high-momentum sectors while taking limited short positions in weakening cyclical sectors.',
  },
];

const debtStrategies = [
  {
    name: 'Debt Long-Short Fund',
    badge: 'Fixed Income + Rates',
    desc: 'Invests across the duration and yield curve spectrum, utilizing exchange-traded debt derivatives for tactical short positioning on interest rates or specific credit exposures.',
  },
  {
    name: 'Sectoral Debt Long-Short Fund',
    badge: 'Multi-Sector Credit',
    desc: 'Allocates to debt securities across at least two distinct sectors with targeted sector-level short derivative strategies to balance yield and interest-rate risk.',
  },
];

const hybridStrategies = [
  {
    name: 'Hybrid Long-Short Fund',
    badge: 'Balanced Multi-Asset',
    desc: 'Maintains disciplined multi-asset thresholds (at least 25% in equity and at least 25% in debt) combined with tactical short derivative capabilities across both asset classes.',
  },
  {
    name: 'Active Asset Allocator Long-Short Fund',
    badge: 'Dynamic Allocation',
    desc: 'Flexibly shifts weights between equity, debt, and hedging instruments using quantitative and valuation models alongside up to 25% unhedged short exposure.',
  },
];

const pageJsonLd = {
  '@context': 'https://schema.org',
  '@graph': [
    {
      '@type': 'WebPage',
      '@id': 'https://www.stockstrail.in/services/sif#webpage',
      url: 'https://www.stockstrail.in/services/sif',
      name: 'Specialized Investment Fund (SIF) in India | NISM V-D Certified | Stockstrail',
      description:
        'Explore SEBI-regulated Specialized Investment Funds (SIF) across India with Stockstrail (AMFI ARN-284122 & NISM Series V-D Certified). Compare the 7 SIF strategy types and onboard online.',
      inLanguage: 'en-IN',
      about: {
        '@type': 'DefinedTerm',
        name: 'Specialized Investment Fund (SIF)',
        description:
          'A SEBI-regulated investment category under Chapter VI-C of the Mutual Funds Regulations (effective April 1, 2025) bridging mutual funds and PMS/AIFs with a ₹10 Lakh PAN-level minimum and up to 25% unhedged derivative short exposure.',
      },
      breadcrumb: {
        '@type': 'BreadcrumbList',
        itemListElement: [
          { '@type': 'ListItem', position: 1, name: 'Home', item: 'https://www.stockstrail.in/' },
          { '@type': 'ListItem', position: 2, name: 'Services', item: 'https://www.stockstrail.in/services' },
          { '@type': 'ListItem', position: 3, name: 'Specialized Investment Funds (SIF)', item: 'https://www.stockstrail.in/services/sif' },
        ],
      },
    },
    {
      '@type': 'FinancialService',
      '@id': 'https://www.stockstrail.in/services/sif#service',
      name: 'Stockstrail Specialized Investment Fund (SIF) Distribution & Guidance',
      description:
        'NISM Series V-D certified and AMFI-registered (ARN-284122) guidance and paperless digital onboarding for SEBI Specialized Investment Funds (SIF) across all Indian states and NRIs.',
      url: 'https://www.stockstrail.in/services/sif',
      provider: {
        '@type': 'FinancialService',
        '@id': 'https://www.stockstrail.in/#organization',
        name: 'Stockstrail',
        url: 'https://www.stockstrail.in',
      },
      areaServed: {
        '@type': 'Country',
        name: 'India',
      },
      availableChannel: {
        '@type': 'ServiceChannel',
        serviceUrl: ASSETPLUS_SIF_URL,
        availableLanguage: ['English', 'Hindi'],
      },
    },
  ],
};

export default function SIFPage() {
  return (
    <Layout>
      <JsonLd data={pageJsonLd} />

      {/* HERO SECTION */}
      <section className="relative px-4 sm:px-6 lg:px-8 pt-28 pb-16 overflow-hidden border-b border-white/10">
        <div className="pointer-events-none absolute inset-0 -z-10">
          <div className="w-[700px] h-[360px] mx-auto bg-stockstrail-green-light/10 blur-[160px] rounded-full" />
        </div>

        <div className="max-w-5xl mx-auto text-center space-y-6">
          <div className="inline-flex items-center gap-2 rounded-full border border-stockstrail-green-light/30 bg-stockstrail-green-light/10 px-4 py-1.5 text-xs font-mono uppercase tracking-wider font-semibold text-stockstrail-green-light">
            <BadgeCheck className="w-4 h-4 shrink-0" />
            <span>SEBI Chapter VI-C Framework · NISM Series V-D Certified</span>
          </div>

          <h1 className="font-product-sans text-3xl sm:text-5xl lg:text-6xl font-bold uppercase tracking-tight leading-tight text-white">
            Specialized Investment <span className="gradient-text">Funds (SIF)</span>
          </h1>

          <p className="text-white/80 max-w-3xl mx-auto leading-relaxed text-base sm:text-lg font-work-sans">
            Bridging conventional Mutual Funds and PMS/AIF strategies under SEBI&apos;s regulated Mutual Fund umbrella — enabling flexible long-short equity, debt, and hybrid mandates with a{' '}
            <strong className="text-white">₹10 Lakh PAN-level minimum</strong>.
          </p>

          {/* Primary Action CTAs */}
          <div className="flex flex-wrap items-center justify-center gap-4 pt-2">
            <a
              href={ASSETPLUS_SIF_URL}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2.5 px-8 py-4 rounded-full bg-stockstrail-green-light text-[#002622] font-bold text-sm hover:bg-white hover:scale-105 transition-all shadow-[0_0_25px_rgba(0,255,151,0.35)]"
            >
              <span>Buy / Start SIF Online</span>
              <ArrowUpRight className="w-4 h-4" />
            </a>

            <Link
              href="/lets-talk"
              className="inline-flex items-center gap-2 px-7 py-4 rounded-full border border-white/20 bg-white/5 text-white font-semibold text-sm hover:border-stockstrail-green-light hover:text-stockstrail-green-light transition-all"
            >
              <Phone className="w-4 h-4" />
              <span>Book Free SIF Strategy Call</span>
            </Link>

            <Link
              href="/check-risk-profile"
              className="inline-flex items-center gap-2 text-sm text-white/75 hover:text-stockstrail-green-light font-medium py-2 px-3 transition-colors"
            >
              <span>Check Risk Profile</span>
              <ArrowRight className="w-4 h-4" />
            </Link>
          </div>

          <p className="text-xs text-white/55 font-mono">
            100% Paperless Digital Onboarding Across India &amp; NRIs · Vikrant Bhardwaj (AMFI ARN-284122 · NISM V-D Certified)
          </p>

          {/* AEO Direct-Answer Summary Box */}
          <div className="mt-6 max-w-4xl mx-auto rounded-2xl border border-stockstrail-green-light/25 bg-[#021B18]/85 p-5 sm:p-6 text-left">
            <div className="text-[11px] font-mono uppercase tracking-wider text-stockstrail-green-light font-bold mb-2">
              SIF at a Glance — Quick Regulatory Summary
            </div>
            <p className="text-xs sm:text-sm text-white/80 font-work-sans leading-relaxed">
              A <strong>Specialized Investment Fund (SIF)</strong> is a SEBI-regulated pooled investment category (Circular{' '}
              <code className="text-stockstrail-green-light">SEBI/HO/IMD/IMD-PoD-1/P/CIR/2025/26</code>, effective April 1, 2025) designed for investors allocating at least{' '}
              <strong>₹10 Lakhs (PAN-level aggregate)</strong>. Unlike traditional mutual funds, SIF strategies can deploy up to{' '}
              <strong>25% unhedged short derivative exposure</strong> across 7 permitted Equity, Debt, and Hybrid frameworks, and require{' '}
              <strong>NISM Series V-D</strong> distributor certification.
            </p>
          </div>
        </div>
      </section>

      {/* KEY PILLARS STRIP */}
      <section className="px-4 sm:px-6 lg:px-8 py-14 bg-white/[0.015] border-b border-white/10">
        <div className="max-w-6xl mx-auto grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
          <div className="p-6 rounded-2xl bg-[#021A18] border border-white/10 space-y-2">
            <div className="text-xs font-mono uppercase text-stockstrail-green-light font-semibold">Minimum Threshold</div>
            <div className="text-2xl font-product-sans font-bold text-white">₹10 Lakhs</div>
            <p className="text-xs text-white/70 font-work-sans leading-relaxed">
              Evaluated at the PAN level across an AMC&apos;s SIF strategies. SEBI-accredited investors are exempt.
            </p>
          </div>

          <div className="p-6 rounded-2xl bg-[#021A18] border border-white/10 space-y-2">
            <div className="text-xs font-mono uppercase text-stockstrail-green-light font-semibold">Derivative Flexibility</div>
            <div className="text-2xl font-product-sans font-bold text-white">Up to 25% Short</div>
            <p className="text-xs text-white/70 font-work-sans leading-relaxed">
              Permitted unhedged short positions through derivatives to hedge downside or capture relative value.
            </p>
          </div>

          <div className="p-6 rounded-2xl bg-[#021A18] border border-white/10 space-y-2">
            <div className="text-xs font-mono uppercase text-stockstrail-green-light font-semibold">Permitted Categories</div>
            <div className="text-2xl font-product-sans font-bold text-white">7 SIF Strategies</div>
            <p className="text-xs text-white/70 font-work-sans leading-relaxed">
              3 Equity Long-Short, 2 Debt Long-Short, and 2 Hybrid strategies governed by SEBI circular rules.
            </p>
          </div>

          <div className="p-6 rounded-2xl bg-[#021A18] border border-stockstrail-green-light/30 space-y-2">
            <div className="text-xs font-mono uppercase text-stockstrail-green-light font-semibold">Mandatory Qualification</div>
            <div className="text-2xl font-product-sans font-bold text-white">NISM Series V-D</div>
            <p className="text-xs text-white/70 font-work-sans leading-relaxed">
              Vikrant Bhardwaj holds valid NISM V-D certification (<Link href="/about" className="text-stockstrail-green-light underline">verify credentials</Link>).
            </p>
          </div>
        </div>
      </section>

      {/* THE 7 SEBI-PERMITTED SIF STRATEGY TYPES */}
      <section className="px-4 sm:px-6 lg:px-8 py-16 border-b border-white/10">
        <div className="max-w-6xl mx-auto space-y-12">
          <div className="text-center max-w-3xl mx-auto space-y-3">
            <div className="text-xs font-mono uppercase tracking-widest text-stockstrail-green-light font-semibold">
              PERMITTED BY SEBI CIRCULAR (SEBI/HO/IMD/IMD-PoD-1/P/CIR/2025/26)
            </div>
            <h2 className="text-3xl sm:text-4xl font-product-sans font-bold text-white">
              Types of Specialized Investment Fund (SIF) Strategies
            </h2>
            <p className="text-white/75 text-sm sm:text-base font-work-sans">
              SEBI allows eligible AMCs to offer seven specialized strategies across Equity, Debt, and Hybrid mandates—each governed by an independent Investment Strategy Information Document (ISID).
            </p>
          </div>

          {/* 1. Equity Strategies */}
          <div className="space-y-4">
            <div className="flex items-center gap-2.5 text-stockstrail-green-light font-product-sans font-bold text-xl">
              <TrendingUp className="w-5 h-5" />
              <h3>1. Equity-Oriented SIF Strategies</h3>
            </div>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
              {equityStrategies.map((s) => (
                <div
                  key={s.name}
                  className="p-6 rounded-2xl bg-white/[0.03] border border-white/10 hover:border-stockstrail-green-light/50 transition-all space-y-3"
                >
                  <span className="inline-block text-[10px] font-mono uppercase tracking-wider px-2.5 py-0.5 rounded-full bg-stockstrail-green-light/15 text-stockstrail-green-light border border-stockstrail-green-light/30">
                    {s.badge}
                  </span>
                  <h4 className="text-lg font-product-sans font-bold text-white">{s.name}</h4>
                  <p className="text-xs sm:text-sm text-white/75 leading-relaxed font-work-sans">{s.desc}</p>
                </div>
              ))}
            </div>
          </div>

          {/* 2. Debt Strategies */}
          <div className="space-y-4">
            <div className="flex items-center gap-2.5 text-emerald-300 font-product-sans font-bold text-xl">
              <Landmark className="w-5 h-5" />
              <h3>2. Debt-Oriented SIF Strategies</h3>
            </div>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
              {debtStrategies.map((s) => (
                <div
                  key={s.name}
                  className="p-6 rounded-2xl bg-white/[0.03] border border-white/10 hover:border-stockstrail-green-light/50 transition-all space-y-3"
                >
                  <span className="inline-block text-[10px] font-mono uppercase tracking-wider px-2.5 py-0.5 rounded-full bg-emerald-500/15 text-emerald-300 border border-emerald-500/30">
                    {s.badge}
                  </span>
                  <h4 className="text-lg font-product-sans font-bold text-white">{s.name}</h4>
                  <p className="text-xs sm:text-sm text-white/75 leading-relaxed font-work-sans">{s.desc}</p>
                </div>
              ))}
            </div>
          </div>

          {/* 3. Hybrid Strategies */}
          <div className="space-y-4">
            <div className="flex items-center gap-2.5 text-cyan-300 font-product-sans font-bold text-xl">
              <Layers className="w-5 h-5" />
              <h3>3. Hybrid SIF Strategies</h3>
            </div>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
              {hybridStrategies.map((s) => (
                <div
                  key={s.name}
                  className="p-6 rounded-2xl bg-white/[0.03] border border-white/10 hover:border-stockstrail-green-light/50 transition-all space-y-3"
                >
                  <span className="inline-block text-[10px] font-mono uppercase tracking-wider px-2.5 py-0.5 rounded-full bg-cyan-500/15 text-cyan-300 border border-cyan-500/30">
                    {s.badge}
                  </span>
                  <h4 className="text-lg font-product-sans font-bold text-white">{s.name}</h4>
                  <p className="text-xs sm:text-sm text-white/75 leading-relaxed font-work-sans">{s.desc}</p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* COMPARISON TABLE: MUTUAL FUNDS vs SIF vs PMS / AIF */}
      <section className="px-4 sm:px-6 lg:px-8 py-16 bg-white/[0.015] border-b border-white/10">
        <div className="max-w-6xl mx-auto space-y-8">
          <div className="text-center max-w-2xl mx-auto space-y-2">
            <div className="text-xs font-mono uppercase tracking-widest text-stockstrail-green-light font-semibold">
              PRODUCT POSITIONING
            </div>
            <h2 className="text-2xl sm:text-4xl font-product-sans font-bold text-white">
              How SIF Compares to Mutual Funds &amp; PMS / AIFs
            </h2>
          </div>

          <div className="overflow-x-auto rounded-2xl border border-white/15 bg-[#011D1B]">
            <table className="w-full text-left border-collapse text-xs sm:text-sm font-work-sans">
              <thead>
                <tr className="border-b border-white/10 bg-white/[0.04] text-white font-product-sans">
                  <th className="py-4 px-5">Feature</th>
                  <th className="py-4 px-5">Conventional Mutual Funds</th>
                  <th className="py-4 px-5 text-stockstrail-green-light">Specialized Investment Fund (SIF)</th>
                  <th className="py-4 px-5">PMS / Cat-III AIF</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-white/10 text-white/80">
                <tr>
                  <td className="py-3.5 px-5 font-semibold text-white">Minimum Investment</td>
                  <td className="py-3.5 px-5">₹100 – ₹500 (SIP / Lumpsum)</td>
                  <td className="py-3.5 px-5 font-semibold text-stockstrail-green-light">₹10 Lakhs (PAN-level aggregate across AMC SIFs)</td>
                  <td className="py-3.5 px-5">₹50 Lakhs (PMS) / ₹1 Crore (AIF)</td>
                </tr>
                <tr>
                  <td className="py-3.5 px-5 font-semibold text-white">Regulatory Framework</td>
                  <td className="py-3.5 px-5">SEBI Mutual Fund Regulations</td>
                  <td className="py-3.5 px-5">SEBI Mutual Fund Regulations (Chapter VI-C)</td>
                  <td className="py-3.5 px-5">SEBI PMS / AIF Regulations</td>
                </tr>
                <tr>
                  <td className="py-3.5 px-5 font-semibold text-white">Shorting via Derivatives</td>
                  <td className="py-3.5 px-5">Hedging &amp; rebalancing only</td>
                  <td className="py-3.5 px-5">Permitted up to 25% unhedged short exposure</td>
                  <td className="py-3.5 px-5">Flexible / Strategy-specific leverage (AIF III)</td>
                </tr>
                <tr>
                  <td className="py-3.5 px-5 font-semibold text-white">Offer Document</td>
                  <td className="py-3.5 px-5">SID / KIM</td>
                  <td className="py-3.5 px-5">Separate ISID &amp; distinct AMC SIF branding</td>
                  <td className="py-3.5 px-5">Disclosure Document / PPM</td>
                </tr>
                <tr>
                  <td className="py-3.5 px-5 font-semibold text-white">Distributor Certification</td>
                  <td className="py-3.5 px-5">AMFI ARN + NISM Series V-A</td>
                  <td className="py-3.5 px-5">AMFI ARN + NISM Series V-D</td>
                  <td className="py-3.5 px-5">NISM XXI-A / XIX-C as applicable</td>
                </tr>
              </tbody>
            </table>
          </div>
        </div>
      </section>

      {/* KEY SEBI RULES & INVESTOR CHECKLIST */}
      <section className="px-4 sm:px-6 lg:px-8 py-16 border-b border-white/10">
        <div className="max-w-6xl mx-auto grid grid-cols-1 lg:grid-cols-2 gap-8 items-start">
          <div className="p-7 rounded-3xl bg-white/[0.03] border border-white/10 space-y-5">
            <div className="flex items-center gap-2.5 text-stockstrail-green-light font-product-sans font-bold text-xl">
              <Scale className="w-5 h-5" />
              <h2>Important SEBI SIF Rules Every Investor Should Know</h2>
            </div>

            <ul className="space-y-3.5 text-sm text-white/80 font-work-sans">
              <li className="flex items-start gap-2.5">
                <CheckCircle2 className="w-4 h-4 text-stockstrail-green-light shrink-0 mt-1" />
                <span>
                  <strong className="text-white">PAN-Level Aggregation:</strong> The ₹10 Lakh minimum applies cumulatively across all SIF strategies within the same AMC—not per individual strategy. Regular mutual fund investments do not count toward this ₹10 Lakh requirement.
                </span>
              </li>
              <li className="flex items-start gap-2.5">
                <CheckCircle2 className="w-4 h-4 text-stockstrail-green-light shrink-0 mt-1" />
                <span>
                  <strong className="text-white">Passive vs. Active Breach Rules:</strong> If market movements push your balance below ₹10 Lakhs, you can remain invested (subsequent redemption must be for the full remaining units). If your own redemption reduces holdings below ₹10 Lakhs, units freeze with a <strong>30-calendar-day</strong> window to replenish above ₹10 Lakhs.
                </span>
              </li>
              <li className="flex items-start gap-2.5">
                <Clock className="w-4 h-4 text-stockstrail-green-light shrink-0 mt-1" />
                <span>
                  <strong className="text-white">Subscription &amp; Redemption Notice:</strong> Depending on the strategy&apos;s ISID, SIFs may operate daily, weekly, monthly, or interval liquidity cycles with defined notice periods to protect long-short positions.
                </span>
              </li>
              <li className="flex items-start gap-2.5">
                <ShieldCheck className="w-4 h-4 text-stockstrail-green-light shrink-0 mt-1" />
                <span>
                  <strong className="text-white">Accredited Investor Exemption:</strong> SEBI-accredited investors are exempt from the ₹10 Lakh minimum threshold requirement.
                </span>
              </li>
            </ul>
          </div>

          {/* HOW TO BUY SIF ONLINE */}
          <div className="p-7 sm:p-8 rounded-3xl bg-gradient-to-br from-[#022c27] via-[#011c1a] to-[#011412] border border-stockstrail-green-light/40 shadow-2xl space-y-6">
            <div className="space-y-2">
              <div className="inline-block px-3 py-1 rounded-full bg-stockstrail-green-light/15 border border-stockstrail-green-light/30 text-stockstrail-green-light text-xs font-mono font-semibold uppercase">
                DIGITAL SIF ONBOARDING · PAN-INDIA &amp; NRIS
              </div>
              <h2 className="text-2xl sm:text-3xl font-product-sans font-bold text-white">
                How to Buy &amp; Invest in SIF Online with Stockstrail
              </h2>
              <p className="text-white/75 text-sm font-work-sans leading-relaxed">
                Complete 100% paperless KYC and start investing digitally from anywhere in India or abroad under AMFI <strong>ARN-284122</strong>, backed by mandatory <strong>NISM Series V-D</strong> qualification.
              </p>
            </div>

            <div className="space-y-3 text-sm text-white/85 font-work-sans">
              <div className="flex items-start gap-3">
                <span className="w-6 h-6 rounded-full bg-stockstrail-green-light text-black font-bold text-xs flex items-center justify-center shrink-0 mt-0.5">1</span>
                <span>Check suitability and your{' '}
                  <Link href="/check-risk-profile" className="text-stockstrail-green-light underline">risk profile</Link> for ₹10L+ SIF allocation.
                </span>
              </div>
              <div className="flex items-start gap-3">
                <span className="w-6 h-6 rounded-full bg-stockstrail-green-light text-black font-bold text-xs flex items-center justify-center shrink-0 mt-0.5">2</span>
                <span>Launch our <strong>Digital Client Onboarding Portal</strong> below and complete quick PAN &amp; Aadhaar eKYC in minutes.</span>
              </div>
              <div className="flex items-start gap-3">
                <span className="w-6 h-6 rounded-full bg-stockstrail-green-light text-black font-bold text-xs flex items-center justify-center shrink-0 mt-0.5">3</span>
                <span>Review the strategy&apos;s ISID (Equity, Debt, or Hybrid Long-Short) and execute your SIF investment online.</span>
              </div>
            </div>

            <div className="pt-2 flex flex-col sm:flex-row gap-3">
              <a
                href={ASSETPLUS_SIF_URL}
                target="_blank"
                rel="noopener noreferrer"
                className="flex-1 inline-flex items-center justify-center gap-2 px-6 py-4 rounded-2xl bg-stockstrail-green-light text-[#002622] font-bold text-sm hover:bg-white hover:scale-[1.02] transition-all shadow-[0_0_25px_rgba(0,255,151,0.35)]"
              >
                <span>Buy SIF Online Now</span>
                <ArrowUpRight className="w-4 h-4" />
              </a>

              <Link
                href="/lets-talk"
                className="inline-flex items-center justify-center gap-2 px-6 py-4 rounded-2xl border border-white/20 bg-white/5 text-white font-semibold text-sm hover:border-stockstrail-green-light hover:text-stockstrail-green-light transition-all"
              >
                <Compass className="w-4 h-4" />
                <span>Discuss with Vikrant</span>
              </Link>
            </div>

            <div className="pt-3 border-t border-white/10 flex items-start gap-2 text-[11px] text-white/60 leading-relaxed">
              <AlertCircle className="w-4 h-4 text-amber-300 shrink-0 mt-0.5" />
              <span>
                Specialized Investment Funds (SIF) and Mutual Fund investments are subject to market risks. Please read the ISID and all scheme-related documents carefully before investing.
              </span>
            </div>
          </div>
        </div>
      </section>

      <ServiceFAQSection
        faqs={sifFaqs}
        title="Specialized Investment Fund (SIF) FAQs"
        subtitle="Common questions about SIF strategies, SEBI rules, NISM V-D, and investing online."
      />

      <ServiceGEOSection serviceName="Specialized Investment Funds (SIF)" />
    </Layout>
  );
}
