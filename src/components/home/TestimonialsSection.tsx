'use client';

import React from 'react';
import Link from 'next/link';
import { BRAND } from '@/lib/seo/brand';

export default function TestimonialsSection() {
  return (
    <section
      id="reviews"
      className="py-16 sm:py-24 px-4 sm:px-6 lg:px-8 relative overflow-hidden bg-[#011413] border-t border-white/10"
    >
      <div className="max-w-4xl mx-auto text-center space-y-6">
        <div className="inline-flex items-center gap-2 rounded-full border border-stockstrail-green-light/30 bg-stockstrail-green-light/10 px-4 py-1 text-xs font-semibold text-stockstrail-green-light uppercase tracking-wider">
          <span>Verified Reviews</span>
        </div>

        <h2
          className="text-2xl sm:text-4xl font-bold uppercase tracking-tight text-white"
          style={{ fontFamily: 'var(--font-product-sans)' }}
        >
          Read Real Reviews on{' '}
          <span className="gradient-text">Google</span>
        </h2>

        <p className="text-white/80 text-sm sm:text-base max-w-2xl mx-auto leading-relaxed">
          To keep feedback transparent and independently verifiable, we link directly to client reviews posted on Stockstrail&apos;s Google Business Profile rather than displaying self-hosted testimonials.
        </p>

        <div className="flex flex-wrap items-center justify-center gap-4 pt-2">
          <a
            href={BRAND.gbpMapsUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2.5 px-7 py-3.5 rounded-full bg-stockstrail-green-light text-[#012928] font-bold text-sm hover:bg-white transition-colors"
          >
            <span>View Google Reviews</span>
            <span aria-hidden="true">↗</span>
          </a>
          <Link
            href="/lets-talk"
            className="inline-flex items-center gap-2 px-6 py-3.5 rounded-full border border-white/20 bg-white/5 hover:bg-white/10 text-white font-semibold text-sm transition-colors"
          >
            <span>Book a Consultation</span>
          </Link>
        </div>

        <p className="text-xs text-white/50 pt-2">
          Stockstrail · {BRAND.arn} · Operated by {BRAND.founder.name}, {BRAND.address.addressLocality}, {BRAND.address.addressRegion}
        </p>
      </div>
    </section>
  );
}
