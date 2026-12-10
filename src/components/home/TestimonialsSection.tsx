import Image from 'next/image';
import TestimonialsClient from './TestimonialsClient';

const TestimonialsSectionComponent = () => {
    return (
        <section className="py-16 sm:py-24 px-4 sm:px-6 lg:px-8 relative overflow-hidden isolate defer-render">
            {/* DEDICATED SECTION 3D FINANCIAL BACKGROUND */}
            <div className="absolute inset-0 pointer-events-none z-0 overflow-hidden" aria-hidden="true">
                <Image
                    src="/assets/sections/testimonials-bg.webp"
                    alt="Client Testimonials Architecture"
                    fill
                    loading="lazy"
                    decoding="async"
                    sizes="100vw"
                    quality={60}
                    className="object-cover object-center opacity-35 scale-105 filter brightness-105 contrast-115 pointer-events-none"
                />
                <div className="absolute inset-0 bg-gradient-to-b from-[#011d1c]/80 via-[#011d1c]/40 to-[#011d1c]/85" />
                <div
                    className="absolute top-10 left-1/2 -translate-x-1/2 w-[700px] h-[700px] rounded-full"
                    style={{ background: 'radial-gradient(circle, rgba(16,185,129,0.10) 0%, transparent 70%)' }}
                />
            </div>

            <div className="max-w-7xl mx-auto relative z-10">
                {/* Header Badge & Title */}
                <div className="text-center mb-12 space-y-4">
                    <div className="inline-flex items-center gap-2 rounded-full border border-stockstrail-green-light/30 bg-stockstrail-green-light/10 px-4 py-1 text-xs font-semibold text-stockstrail-green-light uppercase tracking-wider shadow-[0_0_15px_rgba(0,255,151,0.15)]">
                        <span className="w-2 h-2 rounded-full bg-stockstrail-green-light animate-pulse" />
                        <span>Client Feedback &amp; Verified Reviews</span>
                    </div>

                    <h2
                        className="text-2xl sm:text-4xl lg:text-5xl font-bold uppercase tracking-tight text-white drop-shadow-[0_8px_20px_rgba(0,0,0,0.8)] [text-shadow:0_2px_12px_rgba(0,255,151,0.25)]"
                        style={{ fontFamily: "var(--font-product-sans)" }}
                    >
                        <span className="text-white">What Our </span>
                        <span className="gradient-text drop-shadow-[0_0_30px_rgba(0,255,151,0.35)]">Clients Say</span>
                    </h2>

                    <p className="text-white/80 text-base sm:text-lg max-w-2xl mx-auto leading-relaxed [text-shadow:0_1px_2px_rgba(0,0,0,0.9)]">
                        <strong>Client success stories &amp; reviews</strong> from investors and families across India who trust Stockstrail for mutual funds, insurance, and personalized financial planning.
                    </p>

                    {/* Trust Summary Bar */}
                    <div className="mt-8 inline-flex flex-wrap items-center justify-center gap-4 sm:gap-8 px-6 py-3 rounded-2xl bg-white/[0.04] border border-white/10 text-xs sm:text-sm text-white/80">
                        <div className="flex items-center gap-2">
                            <div className="flex text-[#FFB800]">
                                <div className="flex items-center gap-1" role="img" aria-label="5 out of 5 stars">
                                    {[1, 2, 3, 4, 5].map((star) => (
                                        <svg
                                            key={star}
                                            className="w-4 h-4 text-[#FFB800] fill-[#FFB800]"
                                            viewBox="0 0 20 20"
                                        >
                                            <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z" />
                                        </svg>
                                    ))}
                                </div>
                            </div>
                            <span className="font-bold text-white">4.9 / 5.0</span>
                            <span className="text-white/40 hidden sm:inline">|</span>
                        </div>
                        <div className="flex items-center gap-1.5">
                            <svg className="w-4 h-4 text-stockstrail-green-light" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z" />
                            </svg>
                            <span>200+ Verified Investors</span>
                            <span className="text-white/40 hidden sm:inline">|</span>
                        </div>
                        <div className="flex items-center gap-1.5">
                            <span className="w-2 h-2 rounded-full bg-stockstrail-green-light" />
                            <span>AMFI Registered (ARN-284122)</span>
                        </div>
                    </div>
                </div>

                <TestimonialsClient />
            </div>
        </section>
    );
};

export default TestimonialsSectionComponent;
