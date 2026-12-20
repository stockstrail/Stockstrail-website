export const GA_MEASUREMENT_ID =
  process.env.NEXT_PUBLIC_GA_MEASUREMENT_ID || 'G-NS7B14241Y';

export const PRODUCTION_ANALYTICS_HOSTNAMES = [
  'www.stockstrail.in',
  'learning.stockstrail.in',
] as const;

export const isAnalyticsBuildEnabled =
  process.env.NODE_ENV === 'production' &&
  process.env.NEXT_PUBLIC_VERCEL_ENV !== 'preview';

export interface AnalyticsEventParamsMap {
  generate_lead: {
    form_name: string;
    lead_type: string;
    service_interest?: string;
    page_location: string;
  };
  calculator_used: {
    calculator_name: string;
  };
  calculator_use: {
    calculator_name: string;
    page_location?: string;
  };
  open_demat_click: {
    cta_location: string;
    link_url: string;
  };
  risk_profile_completed: {
    risk_category?: string;
  };
  risk_profile_complete: {
    risk_category?: string;
    page_location?: string;
  };
  view_search_results: {
    search_term: string;
  };
  whatsapp_chat_initiated: {
    source_page?: string;
    risk_category?: string;
  };
  click_whatsapp: {
    page_location: string;
  };
  click_call: {
    page_location: string;
  };
  click_email: {
    page_location: string;
  };
}

export type AnalyticsEventName = keyof AnalyticsEventParamsMap;

const VALID_EVENT_NAME_RE = /^[a-z][a-z0-9_]{0,39}$/;

const BLOCKED_PII_KEYS = new Set([
  'name',
  'full_name',
  'email',
  'phone',
  'phone_number',
  'mobile',
  'pan',
  'aadhaar',
  'account',
  'account_number',
  'password',
  'message',
  'note',
]);

const EMAIL_RE = /[A-Z0-9._%+-]+@[A-Z0-9.-]+\.[A-Z]{2,}/i;
const PHONE_RE = /(?:\+?91[-\s]?)?[6-9]\d{9}|\b\d{10,}\b/;
const PAN_RE = /\b[A-Z]{5}\d{4}[A-Z]\b/i;
const AADHAAR_RE = /\b\d{4}[\s-]?\d{4}[\s-]?\d{4}\b/;

type WindowWithAnalytics = Window & {
  dataLayer?: unknown[];
  gtag?: (...args: unknown[]) => void;
  __stockstrailGaConfigured?: boolean;
  __stockstrailConsentDenied?: boolean;
};

export function isProductionAnalyticsHostname(hostname?: string): boolean {
  const host = (
    hostname ??
    (typeof window !== 'undefined' ? window.location.hostname : '')
  ).toLowerCase();

  return (PRODUCTION_ANALYTICS_HOSTNAMES as readonly string[]).includes(host);
}

export function isAnalyticsEnabled(): boolean {
  if (typeof window === 'undefined') return false;
  if (!isAnalyticsBuildEnabled) return false;
  if (!isProductionAnalyticsHostname()) return false;

  const w = window as WindowWithAnalytics;
  if (w.__stockstrailConsentDenied === true) return false;

  return true;
}

export function getSafePageLocation(): string {
  if (typeof window === 'undefined') return '';
  return `${window.location.origin}${window.location.pathname}`;
}

export function sanitizeAnalyticsString(value: string): string {
  const trimmed = value.trim();
  if (!trimmed) return '';
  if (
    EMAIL_RE.test(trimmed) ||
    PHONE_RE.test(trimmed) ||
    PAN_RE.test(trimmed) ||
    AADHAAR_RE.test(trimmed)
  ) {
    return '[redacted]';
  }
  return trimmed.slice(0, 120);
}

function sanitizeEventParams(
  params: Record<string, unknown>
): Record<string, string | number | boolean> {
  const clean: Record<string, string | number | boolean> = {};

  for (const [key, value] of Object.entries(params)) {
    if (value === undefined || value === null) continue;
    const normalizedKey = key.toLowerCase();
    if (BLOCKED_PII_KEYS.has(normalizedKey)) continue;

    if (typeof value === 'string') {
      const sanitized = sanitizeAnalyticsString(value);
      if (sanitized) clean[normalizedKey] = sanitized;
    } else if (typeof value === 'number' && Number.isFinite(value)) {
      clean[normalizedKey] = value;
    } else if (typeof value === 'boolean') {
      clean[normalizedKey] = value;
    }
  }

  return clean;
}

/**
 * Typed GA4 event dispatcher.
 * Enforces lowercase snake_case event names (< 40 chars), PII stripping,
 * and production-hostname/environment gating.
 */
export function trackEvent<T extends AnalyticsEventName>(
  eventName: T,
  params: AnalyticsEventParamsMap[T]
): boolean {
  if (typeof window === 'undefined') return false;
  if (!VALID_EVENT_NAME_RE.test(eventName)) return false;
  if (!isAnalyticsEnabled()) return false;

  const w = window as WindowWithAnalytics;
  const safeParams = sanitizeEventParams(params as Record<string, unknown>);

  try {
    if (typeof w.gtag === 'function') {
      w.gtag('event', eventName, safeParams);
      return true;
    }
  } catch {
    // Gracefully handle analytics errors without affecting UX
  }

  return false;
}
