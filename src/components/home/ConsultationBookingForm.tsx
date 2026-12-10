'use client';

import React, { useState } from 'react';
import {
  TrendingUp,
  ShieldCheck,
  Landmark,
  Wallet,
  BarChart3,
  CheckCircle2,
  ArrowRight,
  Clock,
  Lock,
  MessageSquare,
  Compass,
} from 'lucide-react';

const serviceOptions = [
  { id: 'mutual-funds', label: 'Mutual Funds SIP', icon: TrendingUp },
  { id: 'insurance', label: 'Term & Health Insurance', icon: ShieldCheck },
  { id: 'fixed-deposit', label: 'High-Yield FDs', icon: Landmark },
  { id: 'loan', label: 'Loan Against MF', icon: Wallet },
  { id: 'open-demat', label: 'Open Demat Account', icon: BarChart3 },
  { id: 'full-planning', label: 'Full Financial Roadmap', icon: Compass },
];

export default function ConsultationBookingForm() {
  const [selectedService, setSelectedService] = useState('Mutual Funds SIP');
  const [name, setName] = useState('');
  const [phone, setPhone] = useState('');
  const [note, setNote] = useState('');
  const [submitting, setSubmitting] = useState(false);
  const [submitted, setSubmitted] = useState(false);
  const [errorMsg, setErrorMsg] = useState('');

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setErrorMsg('');

    if (!name.trim()) {
      setErrorMsg('Please enter your full name.');
      return;
    }

    const cleanPhone = phone.replace(/[^0-9]/g, '');
    if (cleanPhone.length < 10) {
      setErrorMsg('Please enter a valid 10-digit mobile number.');
      return;
    }

    setSubmitting(true);
    try {
      const { addQuery } = await import('@/lib/database/queries');
      const { error } = await addQuery({
        name: name.trim(),
        phone: phone.trim(),
        email: '',
        service: selectedService,
        message: note.trim()
          ? `[Home Consultation Hero] Goal: ${selectedService}. Note: ${note.trim()}`
          : `[Home Consultation Hero] Requested free consultation for ${selectedService}`,
      });

      if (error) {
        console.error('Submission error:', error);
      }

      setSubmitted(true);
    } catch (err) {
      console.error('Error submitting consultation:', err);
      // Still allow friendly resolution
      setSubmitted(true);
    } finally {
      setSubmitting(false);
    }
  };

  const getWhatsAppBookingUrl = () => {
    const text = `Hi Vikrant, I would like to book a Free Personalized Financial Consultation for *${selectedService}*. My name is *${name || 'Investor'}*.`;
    return `https://wa.me/919736304663?text=${encodeURIComponent(text)}`;
  };

  return (
    <div className="lg:col-span-5">
      <div className="relative rounded-3xl border border-stockstrail-green-light/30 bg-[#021716]/95 p-6 sm:p-8 shadow-[0_20px_50px_rgba(0,0,0,0.6),0_0_30px_rgba(0,255,151,0.15)] space-y-6">
        {/* Card Header with VIP Urgency */}
        <div className="space-y-1.5 border-b border-white/10 pb-5 text-left">
          <div className="flex items-center justify-between">
            <span className="inline-flex items-center gap-1.5 text-xs font-semibold text-stockstrail-green-light uppercase tracking-wider">
              <Clock className="w-3.5 h-3.5" />
              Limited: 5 Slots / Day
            </span>
            <span className="inline-flex items-center gap-1 text-[11px] font-medium text-emerald-400 bg-emerald-500/10 px-2 py-0.5 rounded-full border border-emerald-500/20">
              <span className="w-1.5 h-1.5 rounded-full bg-emerald-400 animate-ping" />
              Principal Advisor Active
            </span>
          </div>
          <h3 className="text-xl sm:text-2xl font-bold text-white" style={{ fontFamily: 'var(--font-product-sans)' }}>
            Claim Your Free Consultation
          </h3>
          <p className="text-xs sm:text-sm text-white/70">
            Select your primary financial interest and get personal advice directly from Vikrant Bhardwaj (AMFI ARN-284122).
          </p>
        </div>

        {submitted ? (
          /* SUCCESS STATE: CELEBRATION & DIRECT WHATSAPP ACTION */
          <div className="text-center py-6 space-y-5 animate-in fade-in duration-300">
            <div className="w-16 h-16 rounded-full bg-emerald-500/20 border border-stockstrail-green-light/40 flex items-center justify-center mx-auto text-stockstrail-green-light">
              <CheckCircle2 className="w-9 h-9" />
            </div>
            <div className="space-y-2">
              <h4 className="text-xl font-bold text-white" style={{ fontFamily: 'var(--font-product-sans)' }}>
                Consultation Request Received!
              </h4>
              <p className="text-xs sm:text-sm text-white/75 max-w-sm mx-auto">
                Thank you, <strong className="text-white">{name}</strong>. Our principal consultant will reach out via WhatsApp/Call on <strong className="text-stockstrail-green-light">{phone}</strong> shortly.
              </p>
            </div>

            <div className="pt-2 space-y-3">
              <a
                href={getWhatsAppBookingUrl()}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center justify-center gap-2 w-full rounded-2xl bg-[#25D366] px-5 py-3.5 text-sm font-bold text-white shadow-[0_0_25px_rgba(37,211,102,0.4)] hover:bg-[#20ba59] transition-all hover:scale-[1.02]"
              >
                <MessageSquare className="w-4 h-4 fill-current" />
                <span>Connect Immediately on WhatsApp</span>
              </a>

              <button
                type="button"
                onClick={() => setSubmitted(false)}
                className="text-xs text-white/50 hover:text-white underline underline-offset-4"
              >
                Submit another consultation request
              </button>
            </div>
          </div>
        ) : (
          /* INTERACTIVE BOOKING FORM */
          <form onSubmit={handleSubmit} className="space-y-5 text-left">
            {/* Step 1: Service Selection Pills */}
            <div className="space-y-2">
              <label className="text-xs font-semibold text-white/90 uppercase tracking-wider block">
                1. Select Your Service of Interest:
              </label>
              <div className="grid grid-cols-2 gap-2">
                {serviceOptions.map((svc) => (
                  <button
                    key={svc.id}
                    type="button"
                    onClick={() => setSelectedService(svc.label)}
                    className={`flex items-center gap-2 p-2.5 rounded-xl text-xs font-medium border text-left transition-all ${
                      selectedService === svc.label
                        ? 'bg-stockstrail-green-light/20 border-stockstrail-green-light text-white shadow-[0_0_15px_rgba(0,255,151,0.25)]'
                        : 'bg-white/[0.03] border-white/10 text-white/70 hover:bg-white/[0.07] hover:text-white'
                    }`}
                  >
                    <svc.icon className={`w-3.5 h-3.5 shrink-0 ${selectedService === svc.label ? 'text-stockstrail-green-light' : 'text-white/40'}`} />
                    <span className="truncate">{svc.label}</span>
                  </button>
                ))}
              </div>
            </div>

            {/* Step 2: Name & Phone Inputs */}
            <div className="space-y-3.5">
              <div>
                <label htmlFor="hero-consult-name" className="text-xs font-semibold text-white/90 uppercase tracking-wider block mb-1">
                  2. Your Full Name:
                </label>
                <input
                  id="hero-consult-name"
                  type="text"
                  required
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                  placeholder="e.g. Rahul Sharma"
                  className="w-full rounded-xl bg-white/[0.05] border border-white/15 px-4 py-3 text-sm text-white placeholder-white/35 focus:outline-none focus:border-stockstrail-green-light focus:ring-1 focus:ring-stockstrail-green-light transition-all"
                />
              </div>

              <div>
                <label htmlFor="hero-consult-phone" className="text-xs font-semibold text-white/90 uppercase tracking-wider block mb-1">
                  3. WhatsApp / Phone Number:
                </label>
                <div className="relative">
                  <span className="absolute left-3.5 top-1/2 -translate-y-1/2 text-xs font-semibold text-stockstrail-green-light">
                    +91
                  </span>
                  <input
                    id="hero-consult-phone"
                    type="tel"
                    required
                    value={phone}
                    onChange={(e) => setPhone(e.target.value)}
                    placeholder="98765 43210"
                    maxLength={15}
                    className="w-full rounded-xl bg-white/[0.05] border border-white/15 pl-12 pr-4 py-3 text-sm text-white placeholder-white/35 focus:outline-none focus:border-stockstrail-green-light focus:ring-1 focus:ring-stockstrail-green-light transition-all"
                  />
                </div>
              </div>

              <div>
                <label htmlFor="hero-consult-note" className="text-xs font-semibold text-white/70 uppercase tracking-wider block mb-1">
                  Optional Note or Target Goal:
                </label>
                <input
                  id="hero-consult-note"
                  type="text"
                  value={note}
                  onChange={(e) => setNote(e.target.value)}
                  placeholder="e.g. Planning ₹15,000 monthly SIP / Retirement"
                  className="w-full rounded-xl bg-white/[0.05] border border-white/15 px-4 py-2.5 text-xs text-white placeholder-white/35 focus:outline-none focus:border-stockstrail-green-light transition-all"
                />
              </div>
            </div>

            {errorMsg && (
              <p className="text-xs text-rose-400 font-medium bg-rose-500/10 border border-rose-500/20 px-3 py-2 rounded-lg">
                {errorMsg}
              </p>
            )}

            {/* Step 3: High Conversion CTA */}
            <div className="space-y-2.5 pt-1">
              <button
                type="submit"
                disabled={submitting}
                className="group w-full relative inline-flex items-center justify-center gap-2 rounded-2xl bg-stockstrail-green-light px-6 py-4 text-sm font-bold text-black shadow-[0_0_25px_rgba(0,255,151,0.35)] hover:shadow-[0_0_40px_rgba(0,255,151,0.6)] hover:scale-[1.02] active:scale-[0.98] transition-all duration-300 disabled:opacity-50"
                style={{ fontFamily: 'var(--font-product-sans)' }}
              >
                <span>{submitting ? 'Securing Your Strategy Call...' : 'Book My Free Consultation Call'}</span>
                <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
              </button>

              <div className="relative flex py-1 items-center">
                <div className="flex-grow border-t border-white/10" />
                <span className="flex-shrink mx-3 text-[11px] text-white/40 uppercase">or instant chat</span>
                <div className="flex-grow border-t border-white/10" />
              </div>

              <a
                href={getWhatsAppBookingUrl()}
                target="_blank"
                rel="noopener noreferrer"
                className="w-full inline-flex items-center justify-center gap-2 rounded-2xl border border-white/15 bg-white/[0.04] hover:bg-white/10 hover:border-[#25D366]/50 px-4 py-3 text-xs font-semibold text-white transition-all hover:scale-[1.01]"
              >
                <MessageSquare className="w-3.5 h-3.5 text-[#25D366]" />
                <span>Chat Directly on WhatsApp (+91 97363 04663)</span>
              </a>
            </div>

            {/* Micro-Security Reassurance */}
            <div className="pt-2 flex items-center justify-center gap-4 text-[11px] text-white/50 border-t border-white/10">
              <span className="inline-flex items-center gap-1">
                <Lock className="w-3 h-3 text-stockstrail-green-light" />
                100% Confidential
              </span>
              <span>•</span>
              <span>Zero Spam Guarantee</span>
              <span>•</span>
              <span>AMFI ARN-284122</span>
            </div>
          </form>
        )}
      </div>
    </div>
  );
}
