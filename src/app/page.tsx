import React, { Suspense } from 'react';
import Layout from '@/components/layout/Layout';
import HeroSection from '@/components/home/HeroSection';
import ConsultationHeroSection from '@/components/home/ConsultationHeroSection';
import BelowFoldSections from '@/components/home/BelowFoldSections';
import ClientOverlays from '@/components/home/ClientOverlays';
import JsonLd from '@/components/common/JsonLd';
import { BRAND, ORGANIZATION_ID, WEBSITE_ID } from '@/lib/seo/brand';
import type { Metadata } from 'next';

const HOME_TITLE = 'Stockstrail | AMFI-Registered Mutual Fund Distributor in Chintpurni, Himachal Pradesh';
const HOME_DESCRIPTION =
  'Stockstrail (AMFI ARN-284122) is an AMFI-registered mutual fund distributor in Chintpurni, Himachal Pradesh helping families with mutual fund SIPs, fixed deposits, insurance, and loans against mutual funds.';

export const metadata: Metadata = {
  title: HOME_TITLE,
  description: HOME_DESCRIPTION,
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      'max-video-preview': -1,
      'max-image-preview': 'large',
      'max-snippet': -1,
    },
  },
  alternates: {
    canonical: BRAND.url,
    languages: {
      'en-IN': BRAND.url,
    },
  },
  openGraph: {
    title: HOME_TITLE,
    description: HOME_DESCRIPTION,
    url: BRAND.url,
    siteName: BRAND.name,
    locale: 'en_IN',
    type: 'website',
    images: [
      {
        url: '/og-stockstrail.png',
        width: 1200,
        height: 630,
        alt: HOME_TITLE,
      },
    ],
  },
  twitter: {
    card: 'summary_large_image',
    title: HOME_TITLE,
    description: HOME_DESCRIPTION,
    images: ['/og-stockstrail.png'],
  },
};

const webSiteSchema = {
  '@context': 'https://schema.org',
  '@type': 'WebSite',
  '@id': WEBSITE_ID,
  name: BRAND.name,
  alternateName: [...BRAND.alternateName],
  url: BRAND.url,
  inLanguage: 'en-IN',
  publisher: {
    '@id': ORGANIZATION_ID,
  },
  potentialAction: {
    '@type': 'SearchAction',
    target: {
      '@type': 'EntryPoint',
      urlTemplate: 'https://learning.stockstrail.in/categories?search={search_term_string}',
    },
    'query-input': 'required name=search_term_string',
  },
};

export default function Home() {
  return (
    <Layout>
      <JsonLd data={webSiteSchema} />
      <div className="flex flex-col w-full overflow-hidden">
        <HeroSection />
        <ConsultationHeroSection />
        <BelowFoldSections />
        <Suspense fallback={null}>
          <ClientOverlays />
        </Suspense>
      </div>
    </Layout>
  );
}
