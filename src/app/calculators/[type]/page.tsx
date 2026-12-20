import React from "react";
import type { Metadata } from "next";
import { notFound } from "next/navigation";
import Layout from "@/components/layout/Layout";
import CalculatorWidget, { Tab } from "@/components/calculators/CalculatorWidget";
import DedicatedCalculatorHero, { DedicatedCalcType } from "@/components/calculators/DedicatedCalculatorHero";
import SIPCalculatorSEO from "@/components/calculators/seo/SIPCalculatorSEO";
import FDCalculatorSEO from "@/components/calculators/seo/FDCalculatorSEO";
import LumpsumCalculatorSEO from "@/components/calculators/seo/LumpsumCalculatorSEO";
import RDCalculatorSEO from "@/components/calculators/seo/RDCalculatorSEO";
import EMICalculatorSEO from "@/components/calculators/seo/EMICalculatorSEO";
import TaxCalculatorSEO from "@/components/calculators/seo/TaxCalculatorSEO";
import CalculatorAdvisoryBridge from "@/components/calculators/CalculatorAdvisoryBridge";

const VALID_TYPES = ["sip", "fd", "lumpsum", "rd", "emi", "tax"] as const;
type CalculatorType = (typeof VALID_TYPES)[number];

const TYPE_METADATA: Record<
  CalculatorType,
  {
    tab: Tab;
    title: string;
    description: string;
    keywords: string;
  }
> = {
  sip: {
    tab: "SIP",
    title: "SIP Calculator with Step-Up: Estimate Returns | Stockstrail",
    description:
      "Free SIP calculator with step-up option. See how a monthly mutual fund SIP could grow with compounding, view the year-wise schedule and plan goals. No login.",
    keywords:
      "SIP calculator, mutual fund SIP calculator, calculate SIP returns, systematic investment plan calculator, Stockstrail SIP",
  },
  fd: {
    tab: "FD",
    title: "FD Calculator: Calculate Maturity & Interest | Stockstrail",
    description:
      "Calculate FD maturity amount and interest with monthly, quarterly or yearly compounding. Compare bank and corporate FD returns instantly. Free, no login.",
    keywords:
      "FD calculator, fixed deposit calculator, calculate FD interest, FD maturity calculator, bank FD returns",
  },
  lumpsum: {
    tab: "LUMPSUM",
    title: "Lumpsum Calculator: Mutual Fund Returns | Stockstrail",
    description:
      "Estimate the future value of a one-time mutual fund lumpsum investment. Enter amount, expected return and years to see growth. Free, no login.",
    keywords:
      "lumpsum calculator, one time investment calculator, mutual fund lumpsum returns, lumpsum wealth calculator",
  },
  rd: {
    tab: "RD",
    title: "RD Calculator: Recurring Deposit Maturity | Stockstrail",
    description:
      "Calculate recurring deposit (RD) maturity amount and interest earned on your monthly deposits. Plan savings goals with Stockstrail's free RD calculator.",
    keywords:
      "RD calculator, recurring deposit calculator, calculate RD interest, RD maturity calculator",
  },
  emi: {
    tab: "EMI",
    title: "Loan EMI Calculator: Home, Car & Personal Loan | Stockstrail",
    description:
      "Calculate monthly loan EMI, total interest and the amortization schedule for home, car, personal and business loans. Free EMI calculator by Stockstrail.",
    keywords:
      "EMI calculator, loan EMI calculator, home loan EMI, personal loan EMI, calculate loan instalment",
  },
  tax: {
    tab: "TAX",
    title: "Income Tax Calculator FY 2026-27 (Old vs New) | Stockstrail",
    description:
      "Compare old vs new tax regime for FY 2026-27 (AY 2027-28). Check slabs, standard deduction, 87A rebate and HRA exemption, and see which regime saves more tax.",
    keywords:
      "income tax calculator, old vs new regime calculator, calculate income tax india, budget 2025 tax calculator, section 87a rebate",
  },
};

export function generateStaticParams() {
  return VALID_TYPES.map((type) => ({ type }));
}

interface Props {
  params: Promise<{ type: string }>;
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { type } = await params;
  const normalizedType = type.toLowerCase() as CalculatorType;
  const meta = TYPE_METADATA[normalizedType];

  if (!meta) {
    return {};
  }

  const url = `https://www.stockstrail.in/calculators/${normalizedType}`;

  return {
    title: meta.title,
    description: meta.description,
    keywords: meta.keywords,
    alternates: {
      canonical: url,
    },
    openGraph: {
      title: meta.title,
      description: meta.description,
      url,
      siteName: "Stockstrail",
      locale: "en_IN",
      type: "website",
      images: [
        {
          url: "/og-stockstrail.png",
          width: 1200,
          height: 630,
          alt: meta.title,
        },
      ],
    },
    twitter: {
      card: "summary_large_image",
      title: meta.title,
      description: meta.description,
      images: ["/og-stockstrail.png"],
    },
  };
}

export default async function DedicatedCalculatorPage({ params }: Props) {
  const { type } = await params;
  const normalizedType = type.toLowerCase() as CalculatorType;
  const config = TYPE_METADATA[normalizedType];

  if (!config) {
    notFound();
  }

  return (
    <Layout>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify({
            "@context": "https://schema.org",
            "@type": "BreadcrumbList",
            itemListElement: [
              { "@type": "ListItem", position: 1, name: "Home", item: "https://www.stockstrail.in" },
              { "@type": "ListItem", position: 2, name: "Calculators", item: "https://www.stockstrail.in/calculators" },
              { "@type": "ListItem", position: 3, name: `${config.tab} Calculator`, item: `https://www.stockstrail.in/calculators/${normalizedType}` },
            ],
          }).replace(/</g, "\\u003c"),
        }}
      />
      <section className="relative px-4 sm:px-6 lg:px-8 pt-24 pb-16">
        <div className="max-w-6xl mx-auto space-y-10">
          {/* Unique, Specialized Hero for each Calculator */}
          <DedicatedCalculatorHero type={normalizedType as DedicatedCalcType} />

          {/* Interactive Calculator Engine */}
          <CalculatorWidget initialTab={config.tab} navigateOnTabChange={true} />

          {/* Dynamic Advisory Bridge */}
          <CalculatorAdvisoryBridge type={normalizedType} />

          {/* Dedicated SEO & Guidance Section */}
          <div className="mt-10 rounded-2xl border border-white/10 bg-white/5 p-5 sm:p-8 text-white/80">
            {normalizedType === "sip" && <SIPCalculatorSEO />}
            {normalizedType === "fd" && <FDCalculatorSEO />}
            {normalizedType === "lumpsum" && <LumpsumCalculatorSEO />}
            {normalizedType === "rd" && <RDCalculatorSEO />}
            {normalizedType === "emi" && <EMICalculatorSEO />}
            {normalizedType === "tax" && <TaxCalculatorSEO />}
          </div>
        </div>
      </section>
    </Layout>
  );
}
