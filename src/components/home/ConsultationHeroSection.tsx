import Link from 'next/link';
import {
  TrendingUp,
  ShieldCheck,
  Landmark,
  Wallet,
  BarChart3,
  Sparkles,
  Calculator,
  Compass,
} from 'lucide-react';
import ConsultationBookingForm from './ConsultationBookingForm';

export default function ConsultationHeroSection() {
  return (
    <section
      id="free-consultation"
      className="relative w-full py-16 sm:py-20 lg:py-24 px-4 sm:px-6 lg:px-8 overflow-hidden bg-gradient-to-b from-[#011413] via-[#011d1c] to-[#011413] text-white border-y border-white/5 defer-render"
      aria-label="Free Financial Consultation Booking"
    >
      {/* Ambient background glows (CSS radial gradients instead of expensive filter blur) */}
      <div className="absolute inset-0 pointer-events-none -z-10 overflow-hidden" aria-hidden="true">
        <div
          className="absolute top-1/4 left-1/2 -translate-x-1/2 w-[700px] h-[700px] rounded-full"
          style={{ background: 'radial-gradient(circle, rgba(0,255,151,0.08) 0%, transparent 70%)' }}
        />
        <div
          className="absolute -top-32 right-10 w-[450px] h-[450px] rounded-full"
          style={{ background: 'radial-gradient(circle, rgba(20,184,166,0.10) 0%, transparent 70%)' }}
        />
        <div
          className="absolute -bottom-32 left-10 w-[500px] h-[500px] rounded-full"
          style={{ background: 'radial-gradient(circle, rgba(16,185,129,0.08) 0%, transparent 70%)' }}
        />
      </div>

      <div className="relative max-w-7xl mx-auto">
        
        {/* Top Floating Badge */}
        <div className="flex justify-center mb-6">
          <div className="inline-flex items-center gap-2.5 rounded-full border border-stockstrail-green-light/30 bg-stockstrail-green-light/10 px-4 py-1.5 text-xs font-semibold text-stockstrail-green-light tracking-wide uppercase backdrop-blur-md shadow-[0_0_20px_rgba(0,255,151,0.15)]">
            <span className="w-2 h-2 rounded-full bg-stockstrail-green-light animate-pulse" />
            <span>100% Free Consultation</span>
            <span className="text-white/30">•</span>
            <span className="text-white/90">AMFI Registered ARN-284122</span>
            <span className="text-white/30">•</span>
            <span className="text-stockstrail-green-light hidden sm:inline">Zero Sales Pressure</span>
          </div>
        </div>

        {/* SECTION HEADER & HUMAN CONVERSION HEADLINE */}
        <div className="text-center max-w-4xl mx-auto mb-12 sm:mb-16 space-y-4">
          <h2 
            className="text-3xl sm:text-4xl lg:text-5xl font-extrabold tracking-tight text-white leading-[1.18]"
            style={{ fontFamily: 'var(--font-product-sans)' }}
          >
            Book a Free Consultation Call to Get{' '}
            <span className="gradient-text block sm:inline">Personalized Financial Consultation</span>
          </h2>
          
          <p className="text-base sm:text-lg text-white/80 max-w-2xl mx-auto leading-relaxed">
            Stop losing precious compound interest in low-yield savings. Speak 1-on-1 with certified financial expert{' '}
            <Link prefetch={false} href="/about" className="text-white font-semibold underline decoration-stockstrail-green-light/50 underline-offset-4 hover:text-stockstrail-green-light transition-colors">
              Vikrant Bhardwaj
            </Link>{' '}
            and walk away with a custom, high-clarity financial roadmap tailored to your family milestones.
          </p>
        </div>

        {/* 2-COLUMN CONVERSION LAYOUT */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-start">
          
          {/* LEFT COLUMN: PSYCHOLOGICAL COPY & INTERNAL SERVICE ECOSYSTEM (SEO POWERHOUSE) */}
          <div className="lg:col-span-7 space-y-8 text-left">
            
            {/* The Psychological Problem & Solution Narrative */}
            <div className="p-6 sm:p-7 rounded-3xl bg-white/[0.03] border border-white/10 backdrop-blur-md shadow-[0_10px_30px_rgba(0,0,0,0.3)] space-y-4">
              <div className="flex items-center gap-2 text-stockstrail-green-light font-bold text-sm tracking-wide uppercase">
                <Sparkles className="w-4 h-4" />
                <span>Why 200+ Families Choose Stockstrail</span>
              </div>
              <h3 className="text-xl sm:text-2xl font-bold text-white" style={{ fontFamily: 'var(--font-product-sans)' }}>
                Every Year Delayed in Low-Yield Accounts Costs Your Family Lakhs.
              </h3>
              <p className="text-sm sm:text-base text-white/75 leading-relaxed">
                Most investors get sold products designed to enrich brokers, not their families. At Stockstrail, our fiduciary guidance connects all pieces of your financial life into one clear, inflation-beating plan. Whether you are building an emergency fund, saving for your child&apos;s education, or preparing for early retirement, you get complete clarity before investing a single rupee.
              </p>
            </div>

            {/* Complete Services Internal Linking Matrix */}
            <div className="space-y-4">
              <h4 className="text-xs uppercase tracking-wider font-semibold text-stockstrail-green-light">
                Explore Our Comprehensive Financial Services
              </h4>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3.5">
                
                {/* Service 1: Mutual Funds */}
                <Link 
                  prefetch={false}
                  href="/services/mutual-funds"
                  className="group p-4 rounded-2xl bg-[#021716]/80 border border-white/10 hover:border-stockstrail-green-light/50 transition-all duration-300 hover:-translate-y-0.5 hover:shadow-[0_8px_20px_rgba(0,255,151,0.12)]"
                >
                  <div className="flex items-center gap-3">
                    <div className="w-10 h-10 rounded-xl bg-emerald-500/10 border border-emerald-500/20 flex items-center justify-center text-stockstrail-green-light group-hover:scale-110 transition-transform">
                      <TrendingUp className="w-5 h-5" />
                    </div>
                    <div>
                      <h5 className="text-sm font-bold text-white group-hover:text-stockstrail-green-light transition-colors">
                        Mutual Funds SIP
                      </h5>
                      <p className="text-xs text-white/60">
                        Top equity, debt &amp; tax-saving ELSS funds.
                      </p>
                    </div>
                  </div>
                </Link>

                {/* Service 2: Insurance */}
                <Link 
                  prefetch={false}
                  href="/services/insurance"
                  className="group p-4 rounded-2xl bg-[#021716]/80 border border-white/10 hover:border-stockstrail-green-light/50 transition-all duration-300 hover:-translate-y-0.5 hover:shadow-[0_8px_20px_rgba(0,255,151,0.12)]"
                >
                  <div className="flex items-center gap-3">
                    <div className="w-10 h-10 rounded-xl bg-teal-500/10 border border-teal-500/20 flex items-center justify-center text-teal-400 group-hover:scale-110 transition-transform">
                      <ShieldCheck className="w-5 h-5" />
                    </div>
                    <div>
                      <h5 className="text-sm font-bold text-white group-hover:text-stockstrail-green-light transition-colors">
                        Term &amp; Health Insurance
                      </h5>
                      <p className="text-xs text-white/60">
                        Cashless mediclaim &amp; family life protection.
                      </p>
                    </div>
                  </div>
                </Link>

                {/* Service 3: Fixed Deposits */}
                <Link 
                  prefetch={false}
                  href="/services/fixed-deposit"
                  className="group p-4 rounded-2xl bg-[#021716]/80 border border-white/10 hover:border-stockstrail-green-light/50 transition-all duration-300 hover:-translate-y-0.5 hover:shadow-[0_8px_20px_rgba(0,255,151,0.12)]"
                >
                  <div className="flex items-center gap-3">
                    <div className="w-10 h-10 rounded-xl bg-amber-500/10 border border-amber-500/20 flex items-center justify-center text-amber-400 group-hover:scale-110 transition-transform">
                      <Landmark className="w-5 h-5" />
                    </div>
                    <div>
                      <h5 className="text-sm font-bold text-white group-hover:text-stockstrail-green-light transition-colors">
                        High-Yield Fixed Deposits
                      </h5>
                      <p className="text-xs text-white/60">
                        Up to 8.5%+ guaranteed return with zero risk.
                      </p>
                    </div>
                  </div>
                </Link>

                {/* Service 4: Loan Against Mutual Funds */}
                <Link 
                  prefetch={false}
                  href="/services/loan"
                  className="group p-4 rounded-2xl bg-[#021716]/80 border border-white/10 hover:border-stockstrail-green-light/50 transition-all duration-300 hover:-translate-y-0.5 hover:shadow-[0_8px_20px_rgba(0,255,151,0.12)]"
                >
                  <div className="flex items-center gap-3">
                    <div className="w-10 h-10 rounded-xl bg-purple-500/10 border border-purple-500/20 flex items-center justify-center text-purple-400 group-hover:scale-110 transition-transform">
                      <Wallet className="w-5 h-5" />
                    </div>
                    <div>
                      <h5 className="text-sm font-bold text-white group-hover:text-stockstrail-green-light transition-colors">
                        Loan Against MF (LAMF)
                      </h5>
                      <p className="text-xs text-white/60">
                        Instant emergency cash without selling funds.
                      </p>
                    </div>
                  </div>
                </Link>

                {/* Service 5: Open Demat Account */}
                <Link 
                  prefetch={false}
                  href="/services/open-demat"
                  className="group p-4 rounded-2xl bg-[#021716]/80 border border-white/10 hover:border-stockstrail-green-light/50 transition-all duration-300 hover:-translate-y-0.5 hover:shadow-[0_8px_20px_rgba(0,255,151,0.12)]"
                >
                  <div className="flex items-center gap-3">
                    <div className="w-10 h-10 rounded-xl bg-blue-500/10 border border-blue-500/20 flex items-center justify-center text-blue-400 group-hover:scale-110 transition-transform">
                      <BarChart3 className="w-5 h-5" />
                    </div>
                    <div>
                      <h5 className="text-sm font-bold text-white group-hover:text-stockstrail-green-light transition-colors">
                        Open Demat Account
                      </h5>
                      <p className="text-xs text-white/60">
                        100% paperless onboarding with top brokers.
                      </p>
                    </div>
                  </div>
                </Link>

                {/* Service 6: Financial Protection & Health */}
                <Link 
                  prefetch={false}
                  href="/services/financial-protection"
                  className="group p-4 rounded-2xl bg-[#021716]/80 border border-white/10 hover:border-stockstrail-green-light/50 transition-all duration-300 hover:-translate-y-0.5 hover:shadow-[0_8px_20px_rgba(0,255,151,0.12)]"
                >
                  <div className="flex items-center gap-3">
                    <div className="w-10 h-10 rounded-xl bg-cyan-500/10 border border-cyan-500/20 flex items-center justify-center text-cyan-400 group-hover:scale-110 transition-transform">
                      <ShieldCheck className="w-5 h-5" />
                    </div>
                    <div>
                      <h5 className="text-sm font-bold text-white group-hover:text-stockstrail-green-light transition-colors">
                        Financial Protection Plan
                      </h5>
                      <p className="text-xs text-white/60">
                        360° shield against medical inflation &amp; debt.
                      </p>
                    </div>
                  </div>
                </Link>

              </div>
            </div>

            {/* Free Calculators & Risk Profile Jump Links */}
            <div className="pt-2 flex flex-wrap items-center gap-3 text-xs text-white/70">
              <span className="font-semibold text-white">Free Interactive Tools:</span>
              <Link 
                prefetch={false}
                href="/check-risk-profile" 
                className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-white/5 border border-white/10 hover:border-stockstrail-green-light/50 hover:text-stockstrail-green-light transition-colors"
              >
                <Compass className="w-3.5 h-3.5 text-stockstrail-green-light" />
                <span>Check Risk Score Quiz</span>
              </Link>
              <Link 
                prefetch={false}
                href="/calculators/sip" 
                className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-white/5 border border-white/10 hover:border-stockstrail-green-light/50 hover:text-stockstrail-green-light transition-colors"
              >
                <Calculator className="w-3.5 h-3.5 text-stockstrail-green-light" />
                <span>SIP Calculator</span>
              </Link>
              <Link 
                prefetch={false}
                href="/calculators" 
                className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-white/5 border border-white/10 hover:border-stockstrail-green-light/50 hover:text-stockstrail-green-light transition-colors"
              >
                <span>All 6 Wealth Calculators &rarr;</span>
              </Link>
            </div>

            {/* Trust Proof Badges */}
            <div className="pt-4 border-t border-white/10 grid grid-cols-3 gap-4 text-center sm:text-left">
              <div>
                <span className="text-xl sm:text-2xl font-bold text-white block" style={{ fontFamily: 'var(--font-product-sans)' }}>
                  ₹0 Cost
                </span>
                <span className="text-xs text-white/60">No Hidden Fees</span>
              </div>
              <div>
                <span className="text-xl sm:text-2xl font-bold text-stockstrail-green-light block" style={{ fontFamily: 'var(--font-product-sans)' }}>
                  4.9 ★
                </span>
                <span className="text-xs text-white/60">15+ Google Reviews</span>
              </div>
              <div>
                <span className="text-xl sm:text-2xl font-bold text-white block" style={{ fontFamily: 'var(--font-product-sans)' }}>
                  15 Mins
                </span>
                <span className="text-xs text-white/60">Quick Strategy Response</span>
              </div>
            </div>

          </div>

          {/* RIGHT COLUMN: HIGH-CONVERSION INSTANT BOOKING FORM */}
          <ConsultationBookingForm />

        </div>

      </div>
    </section>
  );
}

