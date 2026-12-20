'use client';

import { useEffect } from 'react';
import { getSafePageLocation, isAnalyticsEnabled, trackEvent } from '@/lib/analytics/ga4';

/**
 * Delegated click listener for PII-free GA4 contact events:
 * - click_whatsapp (wa.me / api.whatsapp.com)
 * - click_call (tel:)
 * - click_email (mailto:)
 *
 * Intentionally sends ONLY page_location (origin + pathname) — never phone
 * numbers, email addresses, or prefilled WhatsApp message text.
 */
export default function OutboundContactTracker() {
  useEffect(() => {
    const handleClick = (event: MouseEvent) => {
      if (!isAnalyticsEnabled()) return;
      const target = event.target as Element | null;
      const anchor = target?.closest?.('a[href]') as HTMLAnchorElement | null;
      if (!anchor) return;

      const rawHref = (anchor.getAttribute('href') || '').trim().toLowerCase();
      if (!rawHref) return;

      const page_location = getSafePageLocation();

      if (rawHref.startsWith('tel:')) {
        trackEvent('click_call', { page_location });
      } else if (rawHref.startsWith('mailto:')) {
        trackEvent('click_email', { page_location });
      } else if (
        rawHref.includes('wa.me/') ||
        rawHref.includes('api.whatsapp.com/')
      ) {
        trackEvent('click_whatsapp', { page_location });
      }
    };

    document.addEventListener('click', handleClick, { capture: true, passive: true });
    return () => {
      document.removeEventListener('click', handleClick, { capture: true });
    };
  }, []);

  return null;
}
