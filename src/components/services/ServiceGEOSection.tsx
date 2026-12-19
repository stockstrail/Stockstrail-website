'use client';
import React from 'react';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import Link from 'next/link';
import { MapPin, Globe2, ArrowRight, CheckCircle2 } from 'lucide-react';

type ServiceGEOSectionProps = {
  serviceName: string; // e.g., "Mutual Fund SIP & Specialized Investment Funds"
  serviceUrl?: string; // e.g., "/lets-talk"
};

interface GeoRegion {
  region: string;
  headline: string;
  summary: string;
  highlights: string[];
  hubs: {
    name: string;
    note: string;
  }[];
}

const geoRegions: GeoRegion[] = [
  {
    region: 'Metros & West India',
    headline: 'Pan-India Metro Coverage: Mumbai, Pune, Ahmedabad & Western Hubs',
    summary:
      'Over 60% of Stockstrail clients work with us digitally from India’s financial and industrial hubs across Maharashtra and Gujarat through paperless eKYC and 1-on-1 video consultations.',
    highlights: [
      'Same-day video consultations with founder Vikrant Bhardwaj (AMFI ARN-284122)',
      '100% digital eKYC, goal-based asset allocation, and online portfolio tracking',
    ],
    hubs: [
      {
        name: 'Mumbai & MMR',
        note: 'Corporate executives, BFSI professionals, and HNIs seeking disciplined asset allocation and SIP/SIF planning without product sales pressure.',
      },
      {
        name: 'Pune',
        note: 'IT, engineering, and SaaS professionals optimizing Section 80C/tax planning, equity SIPs, and family protection cover.',
      },
      {
        name: 'Ahmedabad & Surat',
        note: 'Business owners and entrepreneurial families balancing business liquidity, LAMF, and long-term capital compounding.',
      },
      {
        name: 'Vadodara & Nagpur',
        note: 'Industrial and salaried households setting up structured retirement and children’s education portfolios.',
      },
    ],
  },
  {
    region: 'South India Hubs',
    headline: 'South India Tech & Enterprise Hubs: Bengaluru, Hyderabad & Chennai',
    summary:
      'High-earning technology, healthcare, and corporate families across Karnataka, Telangana, Tamil Nadu, and Kerala rely on Stockstrail for goal-mapped investing and unbiased portfolio reviews.',
    highlights: [
      'Specialized portfolio consolidation for multi-fund SIPs and ESOP liquidity planning',
      'Direct guidance backed by NISM Series V-D & Series V-A regulatory certifications',
    ],
    hubs: [
      {
        name: 'Bengaluru',
        note: 'Tech founders, startup engineers, and global R&D leaders planning equity diversification and risk-aligned wealth creation.',
      },
      {
        name: 'Hyderabad',
        note: 'Pharma, IT, and healthcare specialists building long-horizon mutual fund portfolios and term life protection.',
      },
      {
        name: 'Chennai & Coimbatore',
        note: 'Manufacturing, engineering, and salaried households focused on steady capital growth and inflation-beating strategies.',
      },
      {
        name: 'Kochi & Visakhapatnam',
        note: 'Coastal business and NRI-linked families managing Indian investments seamlessly online.',
      },
    ],
  },
  {
    region: 'North & Delhi-NCR',
    headline: 'Delhi-NCR, Chandigarh Tricity, Haryana, UP, Rajasthan & Uttarakhand',
    summary:
      'Strong hybrid presence—combining 100% digital Pan-India servicing with accessible in-person consultations across North Indian commercial and residential hubs.',
    highlights: [
      'Dedicated coverage for salaried families, government personnel, and SME business owners',
      'Zero upfront consultation fees (₹0) and transparent AMFI commission disclosures',
    ],
    hubs: [
      {
        name: 'Delhi, Gurugram & Noida',
        note: 'Corporate executives, NCR families, and consultants building goal-backed SIPs, FDs, and comprehensive insurance shields.',
      },
      {
        name: 'Chandigarh, Mohali & Panchkula',
        note: 'Tricity professionals, retirees, and business families leveraging regular portfolio check-ins and risk profiling.',
      },
      {
        name: 'Jaipur, Lucknow & Kanpur',
        note: 'Business communities and young professionals across Rajasthan and UP transitioning from traditional savings to structured investing.',
      },
      {
        name: 'Dehradun, Amritsar & Ludhiana',
        note: 'Industrialists, defense families, and educators building tax-efficient wealth plans across Uttarakhand and Punjab.',
      },
    ],
  },
  {
    region: 'Himachal (Head Office)',
    headline: 'Headquartered in Chintpurni — Serving All 12 Districts of Himachal Pradesh',
    summary:
      'Stockstrail’s registered office in Moien, Chintpurni (Una district) connects grassroots financial literacy with institutional-grade digital tools across every hill district.',
    highlights: [
      'Physical consultation office near Punjab & Sind Bank, Mata Chintpurni Rd (PIN 177110)',
      'Dedicated plans for government employees, teachers, orchardists, and hospitality owners',
    ],
    hubs: [
      {
        name: 'Shimla, Solan & Mandi',
        note: 'State capital civil servants, Baddi pharma professionals, and central Himachal families planning pension supplements and SIPs.',
      },
      {
        name: 'Kangra, Una & Hamirpur',
        note: 'Direct local support from Dharamshala to Una and Chintpurni for households, defense veterans, and business owners.',
      },
      {
        name: 'Kullu, Sirmaur & Bilaspur',
        note: 'Hospitality operators, orchard growers, and industrial families converting seasonal cash flows into steady compounding.',
      },
      {
        name: 'Chamba, Kinnaur & Lahaul-Spiti',
        note: 'Full digital access ensuring remote mountain districts receive identical transparent guidance without travel barriers.',
      },
    ],
  },
  {
    region: 'East & Central India',
    headline: 'East & Central India Growth Cities: Kolkata, Indore, Bhopal & Beyond',
    summary:
      'Digital onboarding brings AMFI-registered guidance directly to Tier-1 and Tier-2 investors across West Bengal, Madhya Pradesh, Odisha, Chhattisgarh, Bihar, and Jharkhand.',
    highlights: [
      'Clear Hindi & English consultations tailored for first-time and experienced investors',
      'Unified digital tracking for mutual funds, fixed deposits, and family protection',
    ],
    hubs: [
      {
        name: 'Kolkata & Bhubaneswar',
        note: 'Professionals, doctors, and retirees balancing steady income needs with long-term equity compounding.',
      },
      {
        name: 'Indore, Bhopal & Raipur',
        note: 'Central India entrepreneurs and SME owners building liquid emergency buffers alongside structured wealth mandates.',
      },
      {
        name: 'Patna, Ranchi & Guwahati',
        note: 'Growing investor bases in eastern and northeastern states onboarding 100% digitally in minutes.',
      },
    ],
  },
  {
    region: 'Global NRIs',
    headline: 'NRIs Worldwide: Investing Simply in Indian Financial Markets',
    summary:
      'Stockstrail helps Non-Resident Indians across the Middle East, North America, Europe, and APAC navigate Indian KYC, NRE/NRO banking compliance, and long-term rupee wealth building.',
    highlights: [
      'Scheduled consultations across IST, GST (Dubai), GMT, SGT, and EST time zones',
      'Support for NRE/NRO mutual fund onboarding and Indian family portfolio oversight',
    ],
    hubs: [
      {
        name: 'UAE, Saudi Arabia & GCC',
        note: 'Gulf professionals building tax-aware Indian retirement and property/family-support corpuses remotely.',
      },
      {
        name: 'USA, Canada & UK',
        note: 'Clear guidance on compliant AMC onboarding, FATCA/CRS declarations, and long-term NRE/NRO allocation.',
      },
      {
        name: 'Singapore, Australia & Europe',
        note: 'Paperless portfolio tracking and periodic video reviews for global NRIs supporting goals in India.',
      },
    ],
  },
];

const ServiceGEOSection: React.FC<ServiceGEOSectionProps> = ({
  serviceName,
  serviceUrl = '/lets-talk',
}) => {
  return (
    <section
      aria-label={`Pan-India and NRI coverage for ${serviceName}`}
      className="py-16 sm:py-24 px-4 sm:px-6 lg:px-8 relative border-t border-white/10"
    >
      <div className="absolute inset-0 z-0 pointer-events-none">
        <div className="absolute bottom-0 right-0 w-[500px] h-[500px] bg-stockstrail-green-light/5 blur-[150px] rounded-full" />
      </div>
      <div className="max-w-6xl mx-auto relative z-10">
        <div className="text-center mb-12 space-y-4">
          <div className="inline-flex items-center gap-2 rounded-full border border-stockstrail-green-light/30 bg-stockstrail-green-light/10 px-4 py-1 text-xs font-mono font-semibold text-stockstrail-green-light uppercase tracking-wider">
            <Globe2 className="w-3.5 h-3.5" />
            <span>PAN-INDIA &amp; GLOBAL NRI REACH · AMFI ARN-284122</span>
          </div>

          <h2 className="font-product-sans text-3xl sm:text-4xl lg:text-5xl font-normal uppercase">
            <span className="text-white">Serving Clients </span>
            <span className="gradient-text">Across India &amp; NRIs</span>
          </h2>

          <p className="text-white/75 text-base sm:text-lg max-w-3xl mx-auto font-work-sans leading-relaxed">
            Whether you live in a Tier-1 metro, a Tier-2/3 town anywhere in India, or overseas as an NRI, Stockstrail provides certified{' '}
            <strong className="text-white">{serviceName}</strong> fully digitally—backed by 1-on-1 guidance directly from founder Vikrant Bhardwaj.
          </p>
        </div>

        <Tabs defaultValue={geoRegions[0].region} className="w-full">
          <TabsList className="flex flex-wrap h-auto w-full justify-start md:justify-center gap-2 bg-transparent mb-8">
            {geoRegions.map((item) => (
              <TabsTrigger
                key={item.region}
                value={item.region}
                className="data-[state=active]:bg-stockstrail-green-light/20 data-[state=active]:text-stockstrail-green-light data-[state=active]:border-stockstrail-green-light border border-white/10 rounded-full px-5 py-2 text-xs sm:text-sm text-white/70 hover:text-white transition-all cursor-pointer"
              >
                {item.region}
              </TabsTrigger>
            ))}
          </TabsList>

          {geoRegions.map((item) => (
            <TabsContent key={item.region} value={item.region} className="focus-visible:outline-none focus-visible:ring-0">
              <div className="bg-white/[0.03] border border-white/10 rounded-3xl p-6 sm:p-10 space-y-6">
                <div className="space-y-2 border-b border-white/10 pb-5">
                  <h3 className="text-xl sm:text-2xl font-product-sans font-bold text-white">
                    {item.headline}
                  </h3>
                  <p className="text-white/75 text-sm sm:text-base font-work-sans leading-relaxed">
                    {item.summary}
                  </p>
                  <div className="flex flex-wrap gap-x-6 gap-y-2 pt-2 text-xs text-stockstrail-green-light font-work-sans">
                    {item.highlights.map((hl) => (
                      <span key={hl} className="inline-flex items-center gap-1.5">
                        <CheckCircle2 className="w-3.5 h-3.5 shrink-0" />
                        <span>{hl}</span>
                      </span>
                    ))}
                  </div>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
                  {item.hubs.map((hub) => (
                    <div
                      key={hub.name}
                      className="bg-white/[0.03] border border-white/10 rounded-2xl p-5 hover:border-stockstrail-green-light/30 transition-colors flex flex-col justify-between space-y-4"
                    >
                      <div>
                        <h4 className="text-white font-product-sans font-bold text-lg mb-2 flex items-center gap-2">
                          <MapPin className="w-4 h-4 text-stockstrail-green-light shrink-0" />
                          <span>{hub.name}</span>
                        </h4>
                        <p className="text-white/70 leading-relaxed text-xs sm:text-sm font-work-sans">
                          {hub.note}
                        </p>
                      </div>

                      <div className="flex items-center justify-between pt-2 border-t border-white/5 text-xs">
                        <Link
                          href={serviceUrl}
                          className="text-stockstrail-green-light font-semibold hover:underline inline-flex items-center gap-1 group"
                        >
                          <span>Book 1-on-1 Call</span>
                          <ArrowRight className="w-3.5 h-3.5 group-hover:translate-x-1 transition-transform" />
                        </Link>
                        <Link
                          href="/check-risk-profile"
                          className="text-white/60 hover:text-white transition-colors"
                        >
                          Risk Profile →
                        </Link>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            </TabsContent>
          ))}
        </Tabs>
      </div>
    </section>
  );
};

export default ServiceGEOSection;
