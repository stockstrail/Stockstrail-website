export const BRAND = {
  name: 'Stockstrail',
  legalName: 'Stockstrail Financial Services',
  alternateName: ['Stocks Trail', 'StocksTrail'],
  url: 'https://www.stockstrail.in',
  logo: 'https://www.stockstrail.in/stockstrail.png',
  ogImage: 'https://www.stockstrail.in/og-stockstrail.png',
  arn: 'ARN-284122',
  foundingDate: '2023',
  phoneE164: '+919736304663',
  phoneDigits: '919736304663',
  phoneDisplay: '+91 97363 04663',
  email: 'connect@stockstrail.in',
  address: {
    streetAddress: 'Mata Chintpurni Road, near Punjab & Sind Bank',
    addressLocality: 'Chintpurni',
    addressRegion: 'Himachal Pradesh',
    postalCode: '177110',
    addressCountry: 'IN',
  },
  formattedAddress:
    'Mata Chintpurni Road, near Punjab & Sind Bank, Chintpurni, Himachal Pradesh 177110',
  geo: {
    latitude: 31.803886,
    longitude: 76.1098365,
  },
  gbpMapsUrl: 'https://maps.google.com/maps?cid=12077275754576618475',
  founder: {
    name: 'Vikrant Bhardwaj',
    jobTitle: 'Founder & AMFI-Registered Mutual Fund Distributor',
    linkedinUrl: 'https://www.linkedin.com/in/vikrantbhardwaj/',
  },
  sameAs: [
    'https://www.linkedin.com/company/stockstrail',
    'https://www.facebook.com/Stockstrail',
    'https://www.instagram.com/stockstrail',
    'https://t.me/stockstrail',
    'https://maps.google.com/maps?cid=12077275754576618475',
  ],
} as const;

export const ORGANIZATION_ID = `${BRAND.url}/#organization`;
export const FOUNDER_ID = `${BRAND.url}/#founder`;
export const WEBSITE_ID = `${BRAND.url}/#website`;

export function buildOrganizationSchema() {
  return {
    '@context': 'https://schema.org',
    '@type': ['Organization', 'FinancialService', 'LocalBusiness'],
    '@id': ORGANIZATION_ID,
    name: BRAND.name,
    legalName: BRAND.legalName,
    alternateName: [...BRAND.alternateName],
    url: BRAND.url,
    mainEntityOfPage: BRAND.url,
    logo: BRAND.logo,
    image: BRAND.logo,
    inLanguage: 'en-IN',
    identifier: {
      '@type': 'PropertyValue',
      name: 'AMFI Registration Number (ARN)',
      value: BRAND.arn,
    },
    description:
      'AMFI-registered mutual fund distributor (ARN-284122) based in Chintpurni, Himachal Pradesh, helping individuals and families with mutual funds, SIPs, fixed deposits, insurance, and loans against mutual funds.',
    founder: {
      '@type': 'Person',
      '@id': FOUNDER_ID,
      name: BRAND.founder.name,
      jobTitle: BRAND.founder.jobTitle,
      sameAs: [BRAND.founder.linkedinUrl],
    },
    foundingDate: BRAND.foundingDate,
    telephone: BRAND.phoneE164,
    email: BRAND.email,
    priceRange: '₹₹',
    currenciesAccepted: 'INR',
    areaServed: [
      { '@type': 'Country', name: 'India' },
      { '@type': 'AdministrativeArea', name: 'Himachal Pradesh' },
    ],
    geo: {
      '@type': 'GeoCoordinates',
      latitude: BRAND.geo.latitude,
      longitude: BRAND.geo.longitude,
    },
    address: {
      '@type': 'PostalAddress',
      streetAddress: BRAND.address.streetAddress,
      addressLocality: BRAND.address.addressLocality,
      addressRegion: BRAND.address.addressRegion,
      postalCode: BRAND.address.postalCode,
      addressCountry: BRAND.address.addressCountry,
    },
    openingHoursSpecification: {
      '@type': 'OpeningHoursSpecification',
      dayOfWeek: [
        'Monday',
        'Tuesday',
        'Wednesday',
        'Thursday',
        'Friday',
        'Saturday',
      ],
      opens: '09:00',
      closes: '20:00',
    },
    sameAs: [...BRAND.sameAs],
  };
}

export function buildBreadcrumbSchema(items: { name: string; url: string }[]) {
  return {
    '@context': 'https://schema.org',
    '@type': 'BreadcrumbList',
    itemListElement: items.map((item, idx) => ({
      '@type': 'ListItem',
      position: idx + 1,
      name: item.name,
      item: item.url,
    })),
  };
}
