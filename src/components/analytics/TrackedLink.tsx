'use client';

import React from 'react';
import Link, { type LinkProps } from 'next/link';
import {
  trackEvent,
  type AnalyticsEventName,
  type AnalyticsEventParamsMap,
} from '@/lib/analytics/ga4';

interface TrackedLinkBaseProps<T extends AnalyticsEventName> {
  eventName: T;
  eventParams: AnalyticsEventParamsMap[T];
  href: string;
  children: React.ReactNode;
  className?: string;
  ariaLabel?: string;
  title?: string;
  target?: string;
  rel?: string;
  external?: boolean;
  prefetch?: LinkProps['prefetch'];
  style?: React.CSSProperties;
  onClick?: React.MouseEventHandler<HTMLAnchorElement>;
}

export default function TrackedLink<T extends AnalyticsEventName>({
  eventName,
  eventParams,
  href,
  children,
  className,
  ariaLabel,
  title,
  target,
  rel,
  external = false,
  prefetch,
  style,
  onClick,
}: TrackedLinkBaseProps<T>) {
  const handleClick: React.MouseEventHandler<HTMLAnchorElement> = (e) => {
    trackEvent(eventName, eventParams);
    onClick?.(e);
  };

  if (external || target === '_blank') {
    return (
      <a
        href={href}
        target={target}
        rel={rel}
        className={className}
        aria-label={ariaLabel}
        title={title}
        style={style}
        onClick={handleClick}
      >
        {children}
      </a>
    );
  }

  return (
    <Link
      href={href}
      prefetch={prefetch}
      className={className}
      aria-label={ariaLabel}
      title={title}
      style={style}
      onClick={handleClick}
    >
      {children}
    </Link>
  );
}
