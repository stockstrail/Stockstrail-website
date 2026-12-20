'use client';

import { isAnalyticsEnabled } from '@/lib/analytics/ga4';

export interface UtmData {
  utm_source?: string;
  utm_medium?: string;
  utm_campaign?: string;
  utm_term?: string;
  utm_content?: string;
  landing_page?: string;
  referrer?: string;
  timestamp?: string;
}

const STORAGE_KEY = 'stockstrail_attribution_v1';

/**
 * Capture UTM parameters and referrer on initial arrival without fabricating
 * synthetic campaign sources for genuine direct/organic visits.
 */
export function captureInitialUtm(): UtmData | null {
  if (typeof window === 'undefined') return null;

  try {
    const params = new URLSearchParams(window.location.search);
    const hasUtm =
      params.has('utm_source') ||
      params.has('utm_medium') ||
      params.has('utm_campaign') ||
      params.has('gclid') ||
      params.has('fbclid');

    const existingDataStr = localStorage.getItem(STORAGE_KEY);
    let existingData: UtmData = existingDataStr ? JSON.parse(existingDataStr) : {};

    if (hasUtm || !existingData.landing_page) {
      const detectedSource =
        params.get('utm_source')?.trim().toLowerCase() ||
        (params.get('gclid')
          ? 'google_ads'
          : params.get('fbclid')
            ? 'meta_ads'
            : existingData.utm_source || '');

      const detectedMedium =
        params.get('utm_medium')?.trim().toLowerCase() ||
        (params.get('gclid')
          ? 'cpc'
          : params.get('fbclid')
            ? 'paid_social'
            : existingData.utm_medium || '');

      const freshData: UtmData = {
        utm_source: detectedSource,
        utm_medium: detectedMedium,
        utm_campaign: params.get('utm_campaign')?.trim().toLowerCase() || existingData.utm_campaign || '',
        utm_term: params.get('utm_term')?.trim() || existingData.utm_term || '',
        utm_content: params.get('utm_content')?.trim() || existingData.utm_content || '',
        landing_page: existingData.landing_page || window.location.pathname,
        referrer: existingData.referrer || document.referrer || '',
        timestamp: existingData.timestamp || new Date().toISOString(),
      };

      localStorage.setItem(STORAGE_KEY, JSON.stringify(freshData));
      return freshData;
    }

    return existingData;
  } catch {
    return null;
  }
}

/**
 * Retrieve stored attribution data to append to CRM lead notes
 */
export function getStoredAttribution(): UtmData {
  if (typeof window === 'undefined') return {};
  try {
    const data = localStorage.getItem(STORAGE_KEY);
    return data ? JSON.parse(data) : {};
  } catch {
    return {};
  }
}

/**
 * Legacy custom event tracking helper (delegates to gated production checks)
 */
export function trackCustomEvent(eventName: string, params: Record<string, unknown> = {}) {
  if (typeof window === 'undefined') return;
  if (!isAnalyticsEnabled()) return;

  try {
    const w = window as unknown as {
      gtag?: (cmd: string, name: string, params?: Record<string, unknown>) => void;
      clarity?: (cmd: string, name: string) => void;
      fbq?: (cmd: string, name: string, params?: Record<string, unknown>) => void;
    };

    if (typeof w.gtag === 'function') {
      w.gtag('event', eventName, params);
    }

    if (typeof w.clarity === 'function') {
      w.clarity('event', eventName);
    }

    if (typeof w.fbq === 'function') {
      w.fbq('trackCustom', eventName, params);
    }
  } catch {
    // Gracefully handle analytics errors without breaking user experience
  }
}
