import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import {
  ArrowRight,
  ArrowUpRight,
  Building2,
  CheckCircle2,
  ChevronDown,
  Cpu,
  CreditCard,
  Fingerprint,
  Globe2,
  Layers,
  Lock,
  Mail,
  MessageSquare,
  Network,
  Phone,
  QrCode,
  Receipt,
  ShieldCheck,
  Smartphone,
  Store,
  Wifi,
} from 'lucide-react';
import { SERVICE_CATEGORIES, SERVICE_DISCLAIMER } from '../data/services';
import { FAQ_ITEMS } from '../data/faqs';
import { ServiceIcon } from '../components/ServiceIcon';
import { Reveal } from '../components/Reveal';

const HERO_PILLARS = [
  {
    title: 'Simplified Digital Banking',
    description: 'Guided counter workflows for assisted banking via regulated partners.',
    icon: Building2,
  },
  {
    title: 'Multiple Financial Services',
    description: 'AePS, Micro ATM, DMT, UPI QR, BBPS bills, travel & more in one place.',
    icon: Layers,
  },
  {
    title: 'Retailer Empowerment',
    description: 'Built for kirana stores, mobile shops, and neighborhood service counters.',
    icon: Store,
  },
  {
    title: 'Technology-Driven Operations',
    description: 'Structured onboarding, transparent receipts, and dedicated support.',
    icon: Cpu,
  },
];

const PHONE_MODES = [
  {
    id: 'aeps',
    label: 'AePS',
    icon: Fingerprint,
    amount: '₹3,500.00',
    subtitle: 'Cash Withdrawal · Sample',
    badge: 'Biometric Partner Rail',
  },
  {
    id: 'dmt',
    label: 'Transfer',
    icon: ArrowUpRight,
    amount: '₹5,000.00',
    subtitle: 'IMPS Bank Transfer · Sample',
    badge: 'UTR Reference Issued',
  },
  {
    id: 'bbps',
    label: 'Bills',
    icon: Receipt,
    amount: '₹1,840.00',
    subtitle: 'Electricity Bill · Sample',
    badge: 'BBPS Confirmed',
  },
  {
    id: 'qr',
    label: 'UPI QR',
    icon: QrCode,
    amount: '₹1,250.00',
    subtitle: 'Dynamic QR Pay · Sample',
    badge: 'Merchant Accepted',
  },
] as const;

const WORKFLOW_STEPS = [
  {
    step: '01',
    title: 'Submit Business Details',
    description:
      'Share your basic contact and shop profile through our quick online enquiry form.',
  },
  {
    step: '02',
    title: 'Complete Partner KYC',
    description:
      'Finish identity and PAN verification strictly inside our secured partner KYC workflow.',
  },
  {
    step: '03',
    title: 'Activate Services',
    description:
      'Unlock eligible banking, payment, bill payment, and booking services upon approval.',
  },
  {
    step: '04',
    title: 'Serve & Track Transparently',
    description:
      'Process walk-in customer requests with digital receipts and structured ledger reports.',
  },
];

export const HomePage: React.FC = () => {
  const [phoneMode, setPhoneMode] = useState<(typeof PHONE_MODES)[number]['id']>('aeps');
  const [openFaqId, setOpenFaqId] = useState<string | null>(FAQ_ITEMS[0]?.id ?? null);

  const activePhoneState =
    PHONE_MODES.find((m) => m.id === phoneMode) ?? PHONE_MODES[0];

  const homeFaqs = FAQ_ITEMS.filter((item) =>
    ['gen-1', 'gen-2', 'ret-1', 'ret-3', 'aeps-1', 'ref-1'].includes(item.id)
  );

  return (
    <div className="bg-white overflow-hidden">
      {/* =====================================================================
          1. PAYDAY-INSPIRED CENTERED EDITORIAL HERO (OFFICIAL FEONKPAY COLORS)
         ===================================================================== */}
      <section className="px-4 sm:px-6 pt-5 sm:pt-7 pb-4">
        <div className="max-w-7xl mx-auto rounded-[32px] bg-feonk-waves border border-[#EAE8F3] pt-12 sm:pt-16 lg:pt-20 px-5 sm:px-10 overflow-hidden relative">
          {/* Centered Hero Copy */}
          <div className="max-w-3xl mx-auto text-center space-y-5 animate-hero-rise relative z-10">
            <div className="inline-flex items-center gap-2 rounded-full bg-white border border-[#EAE8F3] px-4 py-1.5 text-xs font-semibold text-[#1D1036] shadow-sm">
              <span className="h-2 w-2 rounded-full bg-[#5ECD9F] animate-pulse-soft" />
              FeonkPay &middot; Your Growth, Our Technology
            </div>

            <h1 className="text-4xl sm:text-5xl lg:text-[62px] font-extrabold tracking-[-0.04em] leading-[1.06]">
              <span className="text-[#7D3BED] block">
                Empowering Local Businesses
              </span>
              <span className="text-[#1D1036] block mt-1">
                with Digital Financial Services
              </span>
            </h1>

            <p className="text-sm sm:text-base lg:text-lg text-[#5A546E] leading-relaxed max-w-2xl mx-auto">
              Transform your retail business into a trusted financial service
              point. Offer banking, payments, recharges, bill payments and
              more — all through one technology platform.
            </p>

            {/* Centered Pill CTA Row */}
            <div className="pt-2 flex flex-col sm:flex-row items-center justify-center gap-3">
              <Link
                to="/retailers"
                className="pill-btn w-full sm:w-auto inline-flex items-center justify-center gap-2 rounded-full bg-[#7D3BED] px-7 py-3.5 text-sm font-semibold text-white hover:bg-[#6A2BD9] shadow-[0_12px_28px_rgba(125,59,237,0.32)]"
              >
                Become a Retailer
                <ArrowRight className="h-4 w-4" />
              </Link>
              <Link
                to="/services"
                className="pill-btn w-full sm:w-auto inline-flex items-center justify-center gap-2 rounded-full border border-[#D8D1EC] bg-white px-7 py-3.5 text-sm font-semibold text-[#1D1036] hover:border-[#7D3BED] hover:text-[#7D3BED] shadow-sm"
              >
                Explore Our Services
              </Link>
            </div>
          </div>

          {/* Centerpiece Interactive Phone + Floating FeonkPay Partner Card */}
          <div className="relative mt-12 sm:mt-16 max-w-4xl mx-auto flex flex-col items-center">
            {/* Subtle Left Trust Indicator (desktop) */}
            <div className="hidden lg:flex items-center gap-3 absolute left-0 bottom-10 rounded-2xl bg-white/95 backdrop-blur-md border border-[#EAE8F3] px-4 py-3 shadow-[0_14px_34px_rgba(29,16,54,0.08)] animate-float-subtle">
              <div className="h-10 w-10 rounded-full bg-[#E4F6F2] text-[#17663E] flex items-center justify-center shrink-0">
                <ShieldCheck className="h-5 w-5" />
              </div>
              <div className="text-left">
                <p className="text-xs font-bold text-[#1D1036]">
                  Regulated Partner Rails
                </p>
                <p className="text-[11px] text-[#5E5871]">
                  9 Service Categories &middot; Unified Portal
                </p>
              </div>
            </div>

            {/* Interactive Phone Frame rising cleanly from bottom */}
            <div className="relative z-10 w-[290px] sm:w-[325px] rounded-t-[40px] border-[9px] border-b-0 border-[#1D1036] bg-white shadow-[0_-10px_50px_rgba(29,16,54,0.16)] overflow-hidden">
              {/* Top Phone App Bar in Official FeonkPay Violet */}
              <div className="bg-[#7D3BED] bg-feonk-card-waves px-5 pt-4 pb-6 text-white">
                <div className="w-20 h-4 bg-[#1D1036] rounded-full mx-auto mb-4" />
                <div className="flex items-center justify-between text-[11px] text-white/80">
                  <span>Retailer Counter (Sample UI)</span>
                  <span className="inline-flex items-center gap-1 rounded-full bg-white/15 px-2 py-0.5 text-[10px] font-semibold text-[#E4F6F2]">
                    <span className="h-1.5 w-1.5 rounded-full bg-[#5ECD9F]" />
                    Preview
                  </span>
                </div>
                <p className="mt-2 text-2xl sm:text-[26px] font-extrabold tracking-tight font-numeric">
                  {activePhoneState.amount}
                </p>
                <p className="text-[11px] text-white/80 mt-0.5">
                  {activePhoneState.subtitle}
                </p>

                {/* Interactive Quick Action Tiles inside the phone */}
                <div className="mt-4 grid grid-cols-4 gap-2">
                  {PHONE_MODES.map((mode) => {
                    const Icon = mode.icon;
                    const active = mode.id === phoneMode;
                    return (
                      <button
                        key={mode.id}
                        type="button"
                        onClick={() => setPhoneMode(mode.id)}
                        className={`rounded-xl py-2 px-1 flex flex-col items-center gap-1 text-[10px] font-semibold transition-all ${
                          active
                            ? 'bg-white text-[#7D3BED] shadow-sm scale-[1.03]'
                            : 'bg-white/14 text-white hover:bg-white/22'
                        }`}
                      >
                        <Icon className="h-3.5 w-3.5" />
                        <span>{mode.label}</span>
                      </button>
                    );
                  })}
                </div>
              </div>

              {/* Phone Body Sample Activity List */}
              <div className="px-4 pt-4 pb-6 bg-white space-y-2.5 text-left">
                <div className="flex items-center justify-between text-[11px]">
                  <span className="font-bold text-[#1D1036]">
                    Recent Activity (Sample)
                  </span>
                  <span className="rounded-full bg-[#E4F6F2] text-[#17663E] font-semibold px-2 py-0.5 text-[10px]">
                    {activePhoneState.badge}
                  </span>
                </div>

                {[
                  { name: 'AePS Cash Withdrawal', amt: '₹3,500', time: '09:42 AM' },
                  { name: 'Electricity Bill (BBPS)', amt: '₹1,840', time: '09:18 AM' },
                  { name: 'Dynamic QR Settlement', amt: '₹1,250', time: 'Yesterday' },
                ].map((row) => (
                  <div
                    key={row.name}
                    className="flex items-center justify-between rounded-xl bg-[#F7F5FB] border border-[#EAE8F3] px-3 py-2"
                  >
                    <div>
                      <p className="text-[11px] font-semibold text-[#1D1036]">
                        {row.name}
                      </p>
                      <p className="text-[10px] text-[#777287] font-numeric">
                        {row.time}
                      </p>
                    </div>
                    <span className="text-xs font-bold text-[#17663E] font-numeric">
                      {row.amt}
                    </span>
                  </div>
                ))}
              </div>
            </div>

            {/* Overlapping Floating FeonkPay Partner Card (Payday-style depth & sheen!) */}
            <div
              className="mt-5 sm:mt-0 sm:absolute sm:right-2 md:right-8 lg:right-14 sm:bottom-10 z-20 w-[265px] sm:w-[285px] rounded-2xl bg-[#7D3BED] p-5 text-white shadow-[0_24px_55px_rgba(125,59,237,0.42)] border border-white/20 animate-float-slow card-sheen"
              style={{
                backgroundImage:
                  'repeating-radial-gradient(circle at 85% 95%, rgba(255,255,255,0.09) 0px, rgba(255,255,255,0.09) 1px, transparent 1px, transparent 16px), linear-gradient(135deg, #7D3BED 0%, #6A2BD9 52%, #4E1DB3 100%)',
              }}
            >
              <div className="flex items-center justify-between">
                <div className="flex items-center gap-2">
                  <span className="h-7 w-7 rounded-lg bg-white/15 flex items-center justify-center text-xs font-extrabold tracking-tight">
                    F<span className="text-[#5ECD9F]">P</span>
                  </span>
                  <span className="text-xs font-bold tracking-wide">
                    FeonkPay Partner
                  </span>
                </div>
                <Wifi className="h-4 w-4 text-[#5ECD9F] rotate-90" />
              </div>

              <div className="mt-6 flex items-center gap-2">
                <div className="h-6 w-8 rounded-md bg-[#5ECD9F]/85 border border-white/30" />
                <span className="text-[10px] uppercase tracking-[0.14em] text-white/75 font-semibold">
                  Micro ATM &middot; Unified ID
                </span>
              </div>

              <p className="mt-4 font-mono text-xs tracking-[0.18em] text-white/95">
                FP •••• •••• 1042
              </p>

              <div className="mt-3 flex items-center justify-between text-[10px] text-white/80">
                <span>RETAIL SERVICE POINT</span>
                <span className="rounded-full bg-[#5ECD9F]/20 border border-[#5ECD9F]/40 px-2 py-0.5 text-[#E4F6F2] font-semibold">
                  SAMPLE UI
                </span>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* =====================================================================
          2. CLEAN CIRCULAR ICON FEATURE STRIP (PAYDAY SEND / SPEND / BANK STYLE)
         ===================================================================== */}
      <section className="py-12 sm:py-16 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6">
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 lg:gap-8">
            {HERO_PILLARS.map((item, idx) => {
              const Icon = item.icon;
              return (
                <Reveal key={item.title} delayMs={idx * 70}>
                  <div className="group flex items-start gap-4 p-2">
                    <div className="h-12 w-12 rounded-full bg-[#1D1036] group-hover:bg-[#7D3BED] text-white flex items-center justify-center shrink-0 transition-all duration-300 group-hover:scale-105 shadow-md shadow-[#1D1036]/12">
                      <Icon className="h-5 w-5 text-[#5ECD9F] group-hover:text-white transition-colors" />
                    </div>
                    <div>
                      <h2 className="text-sm font-bold text-[#1D1036] group-hover:text-[#7D3BED] transition-colors">
                        {item.title}
                      </h2>
                      <p className="mt-1 text-xs text-[#5E5871] leading-relaxed">
                        {item.description}
                      </p>
                    </div>
                  </div>
                </Reveal>
              );
            })}
          </div>
        </div>
      </section>

      {/* =====================================================================
          3. CENTERED STATEMENT + PAYDAY-STYLE BENTO SHOWCASE GRID
         ===================================================================== */}
      <section className="py-10 sm:py-16 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 space-y-6">
          <Reveal>
            <div className="max-w-3xl mx-auto text-center pb-6">
              <h2 className="text-2xl sm:text-4xl lg:text-[42px] font-extrabold text-[#1D1036] tracking-[-0.035em] leading-[1.14]">
                Offer Banking, Payments, Bills &amp; Recharges Through{' '}
                <span className="text-[#7D3BED]">One Unified Platform</span>
              </h2>
              <p className="mt-3 text-sm sm:text-base text-[#5E5871] max-w-xl mx-auto">
                FeonkPay connects neighborhood retail shops with regulated
                banking and payment partners through a modern, intuitive
                counter interface.
              </p>
            </div>
          </Reveal>

          {/* BENTO ROW 1: Vibrant Primary #7D3BED Full-Width Hero Bento Banner */}
          <Reveal>
            <div className="bento-hover rounded-[32px] bg-[#7D3BED] bg-feonk-card-waves text-white px-7 sm:px-12 pt-10 sm:pt-14 pb-10 lg:pb-0 overflow-hidden shadow-[0_24px_60px_rgba(125,59,237,0.22)]">
              <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-center">
                <div className="lg:col-span-6 space-y-5 lg:pb-14">
                  <span className="inline-flex items-center gap-2 rounded-full bg-white/15 px-3.5 py-1 text-xs font-semibold text-[#E4F6F2]">
                    <span className="h-1.5 w-1.5 rounded-full bg-[#5ECD9F]" />
                    Assisted Banking &amp; Remittance
                  </span>
                  <h3 className="text-2xl sm:text-4xl font-extrabold leading-[1.12] tracking-[-0.03em]">
                    AePS, Micro ATM &amp; Domestic Money Transfer
                  </h3>
                  <p className="text-sm sm:text-base text-white/85 leading-relaxed max-w-lg">
                    Help local customers withdraw cash via Aadhaar biometric or
                    debit card Micro ATM, check balances, print mini statements,
                    and transfer funds via IMPS or NEFT through approved
                    regulated banking partners.
                  </p>
                  <div className="pt-2 flex flex-wrap gap-3">
                    <Link
                      to="/services/aeps"
                      className="pill-btn inline-flex items-center gap-2 rounded-full bg-white px-6 py-3 text-sm font-semibold text-[#1D1036] hover:bg-[#F4F2F9]"
                    >
                      Explore Assisted Banking
                      <ArrowRight className="h-4 w-4 text-[#7D3BED]" />
                    </Link>
                    <Link
                      to="/services/money-transfer"
                      className="pill-btn inline-flex items-center gap-2 rounded-full border border-white/30 bg-white/10 px-6 py-3 text-sm font-semibold text-white hover:bg-white/20"
                    >
                      Domestic Transfers
                    </Link>
                  </div>
                </div>

                {/* Tilted Floating Phone & Partner Card Graphic */}
                <div className="lg:col-span-6 flex justify-center lg:justify-end">
                  <div className="relative w-full max-w-[380px] h-[270px] sm:h-[310px] flex items-end justify-center">
                    <div className="w-[240px] sm:w-[260px] rounded-t-[32px] border-[7px] border-b-0 border-white/90 bg-white text-[#1D1036] shadow-2xl transform -rotate-6 translate-y-3 hover:rotate-0 transition-transform duration-500 p-4">
                      <div className="flex items-center justify-between text-[10px] font-semibold text-[#5E5871]">
                        <span>Partner Banking</span>
                        <span className="text-[#17663E] bg-[#E4F6F2] px-2 py-0.5 rounded-full">
                          Sample
                        </span>
                      </div>
                      <p className="mt-2 text-lg font-extrabold font-numeric text-[#1D1036]">
                        ₹10,000.00
                      </p>
                      <p className="text-[10px] text-[#777287]">
                        IMPS / AePS Counter Summary
                      </p>
                      <div className="mt-3 space-y-2">
                        <div className="rounded-xl bg-[#F7F5FB] px-3 py-2 flex items-center justify-between text-[11px]">
                          <span className="font-semibold">Cash Withdrawal</span>
                          <span className="font-bold text-[#7D3BED] font-numeric">
                            AePS
                          </span>
                        </div>
                        <div className="rounded-xl bg-[#F7F5FB] px-3 py-2 flex items-center justify-between text-[11px]">
                          <span className="font-semibold">Debit Card Cash</span>
                          <span className="font-bold text-[#17663E] font-numeric">
                            Micro ATM
                          </span>
                        </div>
                      </div>
                    </div>

                    {/* Overlapping Mini Dark Card */}
                    <div className="absolute right-0 sm:right-2 bottom-10 w-[185px] rounded-2xl bg-[#1D1036] text-white p-4 shadow-2xl border border-white/15 animate-float-subtle">
                      <div className="flex items-center justify-between">
                        <CreditCard className="h-4 w-4 text-[#5ECD9F]" />
                        <span className="text-[10px] font-mono text-white/70">
                          IMPS / NEFT
                        </span>
                      </div>
                      <p className="mt-3 text-xs font-bold">
                        Digital Receipt Ready
                      </p>
                      <p className="text-[10px] text-[#B9B2CF] mt-0.5">
                        UTR tracking on every transfer
                      </p>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </Reveal>

          {/* BENTO ROW 2: Two Side-by-Side Rounded Cards (Payday Reference Split!) */}
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
            {/* Left Soft Lavender Bento Card */}
            <Reveal delayMs={60}>
              <div className="bento-hover h-full rounded-[32px] bg-[#ECE8FD] border border-[#DFD8FA] p-8 sm:p-10 flex flex-col justify-between">
                <div className="space-y-3">
                  <span className="inline-flex items-center gap-1.5 rounded-full bg-white px-3 py-1 text-[11px] font-bold text-[#7D3BED]">
                    BBPS &amp; Utility Services
                  </span>
                  <h3 className="text-2xl sm:text-3xl font-extrabold text-[#1D1036] leading-tight">
                    Process Utility Bills &amp; Daily Recharges in Seconds
                  </h3>
                  <p className="text-sm text-[#5E5871] leading-relaxed">
                    Offer electricity, water, piped gas, broadband, postpaid,
                    loan EMI, credit card bills, FASTag, DTH, and mobile
                    recharges from one clean counter screen.
                  </p>
                </div>

                {/* Floating White Receipt Pill Card (Payday Transfer card style) */}
                <div className="mt-8 mx-auto w-full max-w-xs rounded-2xl bg-white p-5 shadow-[0_18px_40px_rgba(29,16,54,0.09)] border border-[#EAE8F3] text-center animate-float-subtle">
                  <p className="text-xs font-bold text-[#5E5871]">
                    BBPS Bill Payment (Sample)
                  </p>
                  <div className="mt-3 flex items-center justify-center gap-2">
                    {[Receipt, Smartphone, Building2].map((Icon, i) => (
                      <span
                        key={i}
                        className="h-9 w-9 rounded-full bg-[#F4F2F9] text-[#7D3BED] flex items-center justify-center border border-[#EAE8F3]"
                      >
                        <Icon className="h-4 w-4" />
                      </span>
                    ))}
                  </div>
                  <p className="mt-3 text-2xl font-extrabold text-[#1D1036] font-numeric">
                    ₹1,840.00
                  </p>
                  <span className="mt-1.5 inline-flex items-center gap-1 rounded-full bg-[#E4F6F2] px-3 py-0.5 text-[11px] font-semibold text-[#17663E]">
                    <CheckCircle2 className="h-3.5 w-3.5" />
                    Biller Receipt Generated
                  </span>
                </div>
              </div>
            </Reveal>

            {/* Right Deep Aubergine-Navy & Mint Bento Card */}
            <Reveal delayMs={120}>
              <div className="bento-hover h-full rounded-[32px] bg-[#1D1036] text-white p-8 sm:p-10 flex flex-col justify-between relative overflow-hidden">
                <div
                  className="absolute inset-0 pointer-events-none"
                  style={{
                    background:
                      'radial-gradient(circle at 85% 15%, rgba(94,205,159,0.22), transparent 52%), radial-gradient(circle at 10% 90%, rgba(125,59,237,0.32), transparent 55%)',
                  }}
                />
                <div className="relative z-10 space-y-3">
                  <span className="inline-flex items-center gap-1.5 rounded-full bg-white/12 border border-white/15 px-3 py-1 text-[11px] font-bold text-[#5ECD9F]">
                    Merchant Digital Acceptance
                  </span>
                  <h3 className="text-2xl sm:text-3xl font-extrabold text-white leading-tight">
                    Accept UPI, Smart QR &amp; Payment Links Effortlessly
                  </h3>
                  <p className="text-sm text-[#D5CEE8] leading-relaxed">
                    Collect walk-in and remote customer payments via Static QR,
                    amount-locked Dynamic QR, shareable Payment Links, cards,
                    net banking, and partner payment gateways.
                  </p>
                </div>

                {/* Floating White Received Card (Payday Received pill style) */}
                <div className="relative z-10 mt-8 mx-auto w-full max-w-xs rounded-2xl bg-white text-[#1D1036] p-5 shadow-2xl text-center animate-float-slow">
                  <p className="text-xs font-bold text-[#5E5871]">
                    Merchant Collection (Sample)
                  </p>
                  <div className="mt-3 mx-auto h-11 w-11 rounded-full bg-[#E4F6F2] text-[#17663E] flex items-center justify-center">
                    <QrCode className="h-5 w-5" />
                  </div>
                  <p className="mt-3 text-2xl font-extrabold text-[#1D1036] font-numeric">
                    ₹1,250.00
                  </p>
                  <p className="mt-1 text-[11px] text-[#5E5871]">
                    Dynamic UPI QR &middot; Illustrative Preview
                  </p>
                </div>
              </div>
            </Reveal>
          </div>

          {/* BENTO ROW 3: Full-Width Soft Lavender Split Card (Authentic Retail Photo + Retailer CTA) */}
          <Reveal>
            <div className="bento-hover rounded-[32px] bg-[#F7F5FB] border border-[#EAE8F3] p-6 sm:p-10 lg:p-12">
              <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-center">
                <div className="lg:col-span-6 relative">
                  <div className="rounded-3xl overflow-hidden border border-[#EAE8F3] bg-white p-2 shadow-lg shadow-[#1D1036]/8">
                    <img
                      src="/images/hero-retail-banking.jpg"
                      alt="Indian retail shopkeeper assisting a customer with digital payment at a clean local counter"
                      className="w-full h-[260px] sm:h-[330px] object-cover rounded-2xl"
                    />
                  </div>
                  <div className="hidden sm:flex items-center gap-2.5 absolute -bottom-4 left-6 rounded-2xl bg-white border border-[#EAE8F3] px-4 py-2.5 shadow-lg">
                    <span className="h-2.5 w-2.5 rounded-full bg-[#5ECD9F]" />
                    <span className="text-xs font-bold text-[#1D1036]">
                      Built for Indian Kirana, Mobile &amp; Service Counters
                    </span>
                  </div>
                </div>

                <div className="lg:col-span-6 space-y-4">
                  <span className="inline-flex items-center gap-1.5 text-xs font-bold uppercase tracking-wider text-[#7D3BED]">
                    <Store className="h-4 w-4" />
                    Become a Retailer
                  </span>
                  <h3 className="text-2xl sm:text-3xl lg:text-4xl font-extrabold text-[#1D1036] leading-tight">
                    Start Your Neighborhood Financial Service Center
                  </h3>
                  <p className="text-sm sm:text-base text-[#5E5871] leading-relaxed">
                    FeonkPay equips shop owners with structured onboarding,
                    multi-service software, transparent receipts, and dedicated
                    support—while regulated banking and payment partners process
                    applicable financial transactions.
                  </p>
                  <div className="pt-2 flex flex-wrap gap-3">
                    <Link
                      to="/retailers"
                      className="pill-btn inline-flex items-center gap-2 rounded-full bg-[#7D3BED] px-6 py-3 text-sm font-semibold text-white hover:bg-[#6A2BD9] shadow-md shadow-[#7D3BED]/25"
                    >
                      Register as Retailer
                      <ArrowRight className="h-4 w-4" />
                    </Link>
                    <Link
                      to="/dashboard/retailer"
                      className="pill-btn inline-flex items-center gap-2 rounded-full border border-[#D8D1EC] bg-white px-6 py-3 text-sm font-semibold text-[#1D1036] hover:border-[#7D3BED] hover:text-[#7D3BED]"
                    >
                      Preview Retailer Dashboard
                    </Link>
                  </div>
                </div>
              </div>
            </div>
          </Reveal>
        </div>
      </section>

      {/* =====================================================================
          4. COMPLETE 9-CATEGORY SERVICES DIRECTORY PREVIEW
         ===================================================================== */}
      <section className="py-16 lg:py-22 bg-[#F7F5FB] border-y border-[#EAE8F3]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6">
          <Reveal>
            <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-10">
              <div className="max-w-2xl">
                <p className="text-xs font-bold uppercase tracking-[0.14em] text-[#7D3BED] mb-2">
                  Our Financial Services
                </p>
                <h2 className="text-2xl sm:text-3xl lg:text-4xl font-extrabold text-[#1D1036]">
                  Nine Integrated Service Categories
                </h2>
              </div>
              <Link
                to="/services"
                className="pill-btn inline-flex items-center gap-2 rounded-full border border-[#D8D1EC] bg-white px-5 py-2.5 text-sm font-semibold text-[#1D1036] hover:border-[#7D3BED] hover:text-[#7D3BED] self-start md:self-auto"
              >
                View Full Directory
                <ArrowRight className="h-4 w-4" />
              </Link>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
              {SERVICE_CATEGORIES.map((service, idx) => (
                <Reveal key={service.id} delayMs={(idx % 3) * 60}>
                  <div className="bento-hover group h-full rounded-3xl border border-[#EAE8F3] bg-white p-6 flex flex-col justify-between hover:border-[#7D3BED]/40 hover:shadow-[0_18px_40px_rgba(29,16,54,0.07)]">
                    <div>
                      <div className="flex items-center justify-between mb-4">
                        <div className="h-11 w-11 rounded-2xl bg-[#ECE8FD] text-[#7D3BED] group-hover:bg-[#7D3BED] group-hover:text-white flex items-center justify-center transition-colors">
                          <ServiceIcon name={service.iconName} className="h-5 w-5" />
                        </div>
                        <span className="rounded-full bg-[#F4F2F9] px-3 py-1 text-[11px] font-semibold text-[#5E5871]">
                          {service.categoryLabel}
                        </span>
                      </div>

                      <h3 className="text-lg font-bold text-[#1D1036] group-hover:text-[#7D3BED] transition-colors">
                        {service.title}
                      </h3>
                      <p className="mt-2 text-sm text-[#5E5871] leading-relaxed">
                        {service.shortDescription}
                      </p>

                      <div className="mt-4 flex flex-wrap gap-1.5">
                        {service.subServices.slice(0, 4).map((sub) => (
                          <span
                            key={sub.name}
                            className="rounded-full bg-[#F7F5FB] border border-[#EAE8F3] px-2.5 py-0.5 text-[11px] font-medium text-[#1D1036]"
                          >
                            {sub.name}
                          </span>
                        ))}
                        {service.subServices.length > 4 && (
                          <span className="rounded-full bg-[#ECE8FD] px-2.5 py-0.5 text-[11px] font-semibold text-[#7D3BED]">
                            +{service.subServices.length - 4} more
                          </span>
                        )}
                      </div>
                    </div>

                    <div className="mt-6 pt-4 border-t border-[#F4F2F9]">
                      <Link
                        to={`/services/${service.slug}`}
                        className="inline-flex items-center gap-1.5 text-sm font-semibold text-[#7D3BED] group-hover:text-[#6A2BD9]"
                      >
                        Explore service
                        <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" />
                      </Link>
                    </div>
                  </div>
                </Reveal>
              ))}
            </div>

            <p className="mt-6 text-xs text-[#5E5871] bg-white border border-[#EAE8F3] rounded-2xl px-5 py-3.5">
              <strong className="text-[#1D1036]">Service Disclosure:</strong>{' '}
              {SERVICE_DISCLAIMER}
            </p>
          </Reveal>
        </div>
      </section>

      {/* =====================================================================
          5. HOW FEONKPAY WORKS & DISTRIBUTOR NETWORK
         ===================================================================== */}
      <section className="py-16 lg:py-22 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 space-y-14">
          <Reveal>
            <div className="text-center max-w-2xl mx-auto mb-10">
              <p className="text-xs font-bold uppercase tracking-[0.14em] text-[#7D3BED] mb-2">
                How FeonkPay Works
              </p>
              <h2 className="text-2xl sm:text-3xl lg:text-4xl font-extrabold text-[#1D1036]">
                Four Transparent Steps to Go Live
              </h2>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-5">
              {WORKFLOW_STEPS.map((item, idx) => (
                <Reveal key={item.step} delayMs={idx * 70}>
                  <div className="bento-hover h-full rounded-3xl border border-[#EAE8F3] bg-[#F7F5FB] p-6 flex flex-col justify-between">
                    <div>
                      <span className="inline-flex h-10 w-10 items-center justify-center rounded-full bg-[#1D1036] text-xs font-bold text-[#5ECD9F] font-numeric">
                        {item.step}
                      </span>
                      <h3 className="mt-5 text-lg font-bold text-[#1D1036]">
                        {item.title}
                      </h3>
                      <p className="mt-2 text-sm text-[#5E5871] leading-relaxed">
                        {item.description}
                      </p>
                    </div>
                    <div className="mt-6 h-1 w-10 rounded-full bg-[#7D3BED]/40" />
                  </div>
                </Reveal>
              ))}
            </div>
          </Reveal>

          {/* Financial Inclusion + Distributor Split */}
          <Reveal>
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center rounded-[32px] border border-[#EAE8F3] bg-white p-6 sm:p-10 shadow-[0_16px_50px_rgba(29,16,54,0.05)]">
              <div className="lg:col-span-6 space-y-4">
                <p className="inline-flex items-center gap-2 text-xs font-bold uppercase tracking-[0.14em] text-[#17663E] bg-[#E4F6F2] px-3 py-1 rounded-full">
                  <Globe2 className="h-3.5 w-3.5" />
                  Financial Inclusion &amp; Regional Distribution
                </p>
                <h2 className="text-2xl sm:text-3xl font-extrabold text-[#1D1036] leading-tight">
                  Build a Regional Retail Network Across India’s Growing Towns
                </h2>
                <p className="text-sm sm:text-base text-[#5E5871] leading-relaxed">
                  Local shopkeepers bridge the digital trust gap for millions of
                  households. As a FeonkPay Distributor, you help onboard,
                  train, and support verified retail outlets in your district
                  using a structured Distributor workspace.
                </p>
                <div className="pt-2 flex flex-wrap gap-3">
                  <Link
                    to="/distributors"
                    className="pill-btn inline-flex items-center gap-2 rounded-full bg-[#1D1036] px-6 py-3 text-sm font-semibold text-white hover:bg-[#7D3BED]"
                  >
                    <Network className="h-4 w-4 text-[#5ECD9F]" />
                    Become a Distributor
                  </Link>
                  <Link
                    to="/about"
                    className="pill-btn inline-flex items-center gap-2 rounded-full border border-[#D8D1EC] px-6 py-3 text-sm font-semibold text-[#1D1036] hover:border-[#7D3BED] hover:text-[#7D3BED]"
                  >
                    About FeonkPay
                  </Link>
                </div>
              </div>

              <div className="lg:col-span-6">
                <div className="rounded-3xl overflow-hidden border border-[#EAE8F3] bg-[#F7F5FB] p-2">
                  <img
                    src="/images/financial-inclusion.jpg"
                    alt="Indian distributor discussing digital financial services onboarding with a local shop owner"
                    className="w-full h-[260px] sm:h-[320px] object-cover rounded-2xl"
                  />
                </div>
              </div>
            </div>
          </Reveal>
        </div>
      </section>

      {/* =====================================================================
          6. SECURITY & COMPLIANCE + INTERACTIVE FAQ
         ===================================================================== */}
      <section className="py-16 bg-[#F7F5FB] border-y border-[#EAE8F3]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 space-y-16">
          {/* Security Row */}
          <Reveal>
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
              <div className="lg:col-span-5 space-y-4">
                <div className="h-12 w-12 rounded-2xl bg-[#ECE8FD] text-[#7D3BED] flex items-center justify-center">
                  <Lock className="h-5 w-5" />
                </div>
                <p className="text-xs font-bold uppercase tracking-[0.14em] text-[#7D3BED]">
                  Security &amp; Transparency
                </p>
                <h2 className="text-2xl sm:text-3xl font-extrabold text-[#1D1036]">
                  Clear Role Boundaries &amp; Strict Data Discipline
                </h2>
                <p className="text-sm text-[#5E5871] leading-relaxed">
                  FeonkPay delivers partner technology, onboarding coordination,
                  and support. Regulated transactions run strictly through
                  approved banking and payment partners.
                </p>
                <div className="flex flex-wrap gap-3 pt-1">
                  <Link
                    to="/legal/security-policy"
                    className="text-xs font-semibold text-[#7D3BED] hover:underline"
                  >
                    Security Policy
                  </Link>
                  <Link
                    to="/legal/aml-fraud-prevention"
                    className="text-xs font-semibold text-[#7D3BED] hover:underline"
                  >
                    AML Guidelines
                  </Link>
                  <Link
                    to="/legal/grievance-redressal"
                    className="text-xs font-semibold text-[#7D3BED] hover:underline"
                  >
                    Grievance Redressal
                  </Link>
                </div>
              </div>

              <div className="lg:col-span-7 grid grid-cols-1 sm:grid-cols-2 gap-4">
                {[
                  {
                    t: 'Zero Sensitive Web Form Data',
                    d: 'Public forms never ask for Aadhaar numbers, raw biometrics, OTPs, CVVs, or bank PINs.',
                  },
                  {
                    t: 'Regulated Partner Execution',
                    d: 'Banking, remittance, BBPS, and card transactions execute solely via approved partners.',
                  },
                  {
                    t: 'AML & Counter Controls',
                    d: 'Strict physical customer presence, verified receipts, and anti-fraud vigilance.',
                  },
                  {
                    t: 'Tiered Grievance Escalation',
                    d: 'Documented support escalation for pending reversals and operational queries.',
                  },
                ].map((c) => (
                  <div
                    key={c.t}
                    className="rounded-2xl border border-[#EAE8F3] bg-white p-5"
                  >
                    <h3 className="text-sm font-bold text-[#1D1036]">{c.t}</h3>
                    <p className="mt-1.5 text-xs text-[#5E5871] leading-relaxed">
                      {c.d}
                    </p>
                  </div>
                ))}
              </div>
            </div>
          </Reveal>

          {/* FAQ Accordion */}
          <Reveal>
            <div className="max-w-4xl mx-auto">
              <div className="text-center mb-8">
                <p className="text-xs font-bold uppercase tracking-[0.14em] text-[#7D3BED] mb-2">
                  Frequently Asked Questions
                </p>
                <h2 className="text-2xl sm:text-3xl font-extrabold text-[#1D1036]">
                  Straightforward Answers Before You Join
                </h2>
              </div>

              <div className="space-y-3">
                {homeFaqs.map((faq) => {
                  const isOpen = openFaqId === faq.id;
                  return (
                    <div
                      key={faq.id}
                      className="rounded-2xl border border-[#EAE8F3] bg-white overflow-hidden transition-all"
                    >
                      <button
                        type="button"
                        onClick={() => setOpenFaqId(isOpen ? null : faq.id)}
                        aria-expanded={isOpen}
                        className="w-full flex items-center justify-between gap-4 px-5 py-4 text-left hover:bg-[#F7F5FB]/60 transition-colors"
                      >
                        <span className="text-sm sm:text-base font-semibold text-[#1D1036]">
                          {faq.question}
                        </span>
                        <span
                          className={`h-7 w-7 rounded-full flex items-center justify-center shrink-0 transition-all ${
                            isOpen
                              ? 'bg-[#7D3BED] text-white rotate-180'
                              : 'bg-[#F4F2F9] text-[#7D3BED]'
                          }`}
                        >
                          <ChevronDown className="h-4 w-4" />
                        </span>
                      </button>
                      {isOpen && (
                        <div className="px-5 pb-5 pt-1 text-sm text-[#5E5871] leading-relaxed border-t border-[#F4F2F9] animate-dropdown">
                          {faq.answer}
                        </div>
                      )}
                    </div>
                  );
                })}
              </div>

              <div className="mt-7 text-center">
                <Link
                  to="/faq"
                  className="pill-btn inline-flex items-center gap-2 rounded-full border border-[#D8D1EC] bg-white px-6 py-2.5 text-sm font-semibold text-[#1D1036] hover:border-[#7D3BED] hover:text-[#7D3BED]"
                >
                  Browse All 11 FAQ Categories
                  <ArrowRight className="h-4 w-4" />
                </Link>
              </div>
            </div>
          </Reveal>
        </div>
      </section>

      {/* =====================================================================
          7. OFFICIAL FEONKPAY PRE-FOOTER DARK CTA BANNER
         ===================================================================== */}
      <section className="px-4 sm:px-6 pt-12 pb-6 bg-white">
        <Reveal>
          <div className="max-w-7xl mx-auto rounded-[32px] bg-[#1D1036] text-white p-8 sm:p-12 lg:p-14 relative overflow-hidden">
            <div
              className="absolute inset-0 pointer-events-none"
              style={{
                background:
                  'radial-gradient(ellipse 65% 85% at 88% 20%, rgba(125,59,237,0.42), transparent 65%), radial-gradient(circle at 12% 88%, rgba(94,205,159,0.18), transparent 45%)',
              }}
            />
            <div className="relative z-10 flex flex-col lg:flex-row lg:items-center justify-between gap-8">
              <div className="max-w-2xl space-y-3">
                <p className="text-xs font-bold uppercase tracking-[0.14em] text-[#5ECD9F]">
                  Contact &amp; Onboarding Support
                </p>
                <h2 className="text-2xl sm:text-3xl lg:text-4xl font-extrabold text-white leading-tight">
                  Ready to Bring Digital Financial Services to Your Shop?
                </h2>
                <p className="text-sm sm:text-base text-[#D5CEE8] leading-relaxed">
                  Connect directly with our team for retailer onboarding,
                  regional distribution enquiries, or service walkthroughs.
                </p>
                <div className="pt-2 flex flex-wrap items-center gap-5 text-sm font-semibold text-white">
                  <a
                    href="tel:+919329031331"
                    className="inline-flex items-center gap-2 hover:text-[#5ECD9F] transition-colors font-numeric"
                  >
                    <Phone className="h-4 w-4 text-[#5ECD9F]" />
                    +91 93290 31331
                  </a>
                  <a
                    href="https://wa.me/919329031331"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-2 hover:text-[#5ECD9F] transition-colors"
                  >
                    <MessageSquare className="h-4 w-4 text-[#5ECD9F]" />
                    WhatsApp Desk
                  </a>
                  <a
                    href="mailto:info@feonkpay.com"
                    className="inline-flex items-center gap-2 hover:text-[#5ECD9F] transition-colors"
                  >
                    <Mail className="h-4 w-4 text-[#CBB6FA]" />
                    info@feonkpay.com
                  </a>
                </div>
              </div>

              <div className="flex flex-col sm:flex-row gap-3 shrink-0">
                <Link
                  to="/retailers"
                  className="pill-btn inline-flex items-center justify-center gap-2 rounded-full bg-white px-7 py-3.5 text-sm font-semibold text-[#1D1036] hover:bg-[#F4F2F9]"
                >
                  Become a Retailer
                  <ArrowRight className="h-4 w-4 text-[#7D3BED]" />
                </Link>
                <Link
                  to="/contact"
                  className="pill-btn inline-flex items-center justify-center gap-2 rounded-full border border-white/25 bg-white/8 px-7 py-3.5 text-sm font-semibold text-white hover:bg-white/15"
                >
                  Contact Support
                </Link>
              </div>
            </div>
          </div>
        </Reveal>
      </section>
    </div>
  );
};
