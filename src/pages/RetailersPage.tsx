import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import {
  AlertCircle,
  CheckCircle2,
  ChevronDown,
  FileText,
  Lock,
  ShieldCheck,
  Store,
} from 'lucide-react';
import { PageHeader } from '../components/PageHeader';
import { SERVICE_CATEGORIES, SERVICE_DISCLAIMER } from '../data/services';
import { FAQ_ITEMS } from '../data/faqs';
import { ServiceIcon } from '../components/ServiceIcon';
import { useToast } from '../components/ToastContext';

const INDIAN_STATES = [
  'Andhra Pradesh',
  'Assam',
  'Bihar',
  'Chhattisgarh',
  'Delhi NCR',
  'Gujarat',
  'Haryana',
  'Himachal Pradesh',
  'Jharkhand',
  'Karnataka',
  'Kerala',
  'Madhya Pradesh',
  'Maharashtra',
  'Odisha',
  'Punjab',
  'Rajasthan',
  'Tamil Nadu',
  'Telangana',
  'Uttar Pradesh',
  'Uttarakhand',
  'West Bengal',
  'Other State / UT',
];

const BUSINESS_TYPES = [
  'Kirana / General Store',
  'Mobile & Telecom Shop',
  'Cyber Cafe / E-Seva Kendra',
  'Medical / Pharmacy Store',
  'Stationery / Photocopy Counter',
  'Travel / Ticketing Counter',
  'Electronics / Retail Shop',
  'Other Local Retail Outlet',
];

const ONBOARDING_STEPS = [
  {
    step: '01',
    title: 'Submit Registration Details',
    desc: 'Share your basic contact and shop profile through the online enquiry form below.',
  },
  {
    step: '02',
    title: 'Provide Shop Information',
    desc: 'Confirm your physical store category, operating address, and local service needs.',
  },
  {
    step: '03',
    title: 'Complete Required KYC',
    desc: 'Verify identity and PAN details strictly through our secured partner KYC workflow.',
  },
  {
    step: '04',
    title: 'Wait for Verification & Approval',
    desc: 'Our onboarding desk and regulated partners review submitted documentation.',
  },
  {
    step: '05',
    title: 'Activate Approved Services',
    desc: 'Access your authorized portal credentials and activate approved financial services.',
  },
];

interface RetailerFormState {
  fullName: string;
  mobile: string;
  email: string;
  state: string;
  district: string;
  city: string;
  shopName: string;
  shopAddress: string;
  pinCode: string;
  businessType: string;
  panReady: boolean;
  consent: boolean;
}

const INITIAL_FORM: RetailerFormState = {
  fullName: '',
  mobile: '',
  email: '',
  state: '',
  district: '',
  city: '',
  shopName: '',
  shopAddress: '',
  pinCode: '',
  businessType: '',
  panReady: true,
  consent: false,
};

export const RetailersPage: React.FC = () => {
  const { showToast } = useToast();
  const [form, setForm] = useState<RetailerFormState>(INITIAL_FORM);
  const [errors, setErrors] = useState<Partial<Record<keyof RetailerFormState, string>>>({});
  const [submitting, setSubmitting] = useState(false);
  const [submittedRef, setSubmittedRef] = useState<string | null>(null);
  const [openFaq, setOpenFaq] = useState<string | null>('ret-1');

  const retailerFaqs = FAQ_ITEMS.filter(
    (item) => item.category === 'Retailer Registration'
  );

  const validate = (): boolean => {
    const next: Partial<Record<keyof RetailerFormState, string>> = {};
    if (form.fullName.trim().length < 3) {
      next.fullName = 'Please enter your full legal name (at least 3 characters).';
    }
    if (!/^[6-9]\d{9}$/.test(form.mobile.trim())) {
      next.mobile = 'Enter a valid 10-digit Indian mobile number.';
    }
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(form.email.trim())) {
      next.email = 'Enter a valid email address.';
    }
    if (!form.state) next.state = 'Select your state or union territory.';
    if (form.district.trim().length < 2) next.district = 'Enter your district name.';
    if (form.city.trim().length < 2) next.city = 'Enter your city or town.';
    if (form.shopName.trim().length < 2) next.shopName = 'Enter your shop or business name.';
    if (form.shopAddress.trim().length < 8) {
      next.shopAddress = 'Enter your complete physical shop address.';
    }
    if (!/^\d{6}$/.test(form.pinCode.trim())) {
      next.pinCode = 'Enter a valid 6-digit Indian PIN code.';
    }
    if (!form.businessType) next.businessType = 'Select your primary business type.';
    if (!form.consent) {
      next.consent = 'You must accept the Terms & Conditions and Privacy Policy to continue.';
    }
    setErrors(next);
    return Object.keys(next).length === 0;
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!validate()) {
      showToast(
        'Please review highlighted fields',
        'Correct the validation messages before submitting your enquiry.',
        'warning'
      );
      return;
    }

    setSubmitting(true);
    window.setTimeout(() => {
      const refId = `FP-RET-${Math.floor(100000 + Math.random() * 900000)}`;
      setSubmitting(false);
      setSubmittedRef(refId);
      showToast(
        'Retailer Enquiry Recorded (Prototype)',
        `Reference ${refId} generated. No live KYC or backend registration was triggered.`,
        'success'
      );
    }, 750);
  };

  const inputClass = (field: keyof RetailerFormState) =>
    `w-full rounded-lg border px-3.5 py-2.5 text-sm text-[#1D1036] placeholder:text-slate-400 focus:outline-none focus:ring-2 transition-colors ${
      errors[field]
        ? 'border-red-500 bg-red-50/40 focus:ring-red-200'
        : 'border-[#D8D1EC] bg-white focus:border-[#7D3BED] focus:ring-[#7D3BED]/20'
    }`;

  return (
    <div className="bg-white">
      <PageHeader
        eyebrow="Become a Retailer"
        title="Start Your Digital Financial Services Business with FeonkPay"
        description="Equip your kirana store, mobile counter, or local retail shop with a unified financial technology platform—bringing assisted banking, utility bills, recharges, and digital payments closer to your customers."
        breadcrumbs={[{ label: 'Become a Retailer' }]}
      >
        <div className="flex flex-wrap gap-3">
          <a
            href="#retailer-registration-form"
            className="inline-flex items-center gap-2 rounded-lg bg-white px-5 py-3 text-sm font-semibold text-[#1D1036] hover:bg-[#ECE8FD] transition-colors"
          >
            Submit Retailer Enquiry
          </a>
          <Link
            to="/services"
            className="inline-flex items-center gap-2 rounded-lg border border-white/25 bg-white/5 px-5 py-3 text-sm font-semibold text-white hover:bg-white/10 transition-colors"
          >
            Review Available Services
          </Link>
        </div>
      </PageHeader>

      {/* Benefits & Retailer Model */}
      <section className="py-16 border-b border-[#EAE8F3]/80">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 grid grid-cols-1 lg:grid-cols-12 gap-10 items-center">
          <div className="lg:col-span-7 space-y-6">
            <div>
              <p className="text-xs font-bold uppercase tracking-[0.14em] text-[#7D3BED] mb-2">
                Retailer Value Proposition
              </p>
              <h2 className="text-2xl sm:text-3xl font-extrabold text-[#1D1036]">
                Why Local Shopkeepers Partner with FeonkPay
              </h2>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              {[
                {
                  title: 'Multiple Services, Single Interface',
                  desc: 'Manage AePS, Micro ATM, DMT, BBPS bills, recharges, and travel bookings without switching across fragmented portals.',
                },
                {
                  title: 'Consistent Store Footfall',
                  desc: 'Everyday services like electricity bills, cash withdrawals, and mobile top-ups bring repeat neighborhood customers.',
                },
                {
                  title: 'Clear Receipts & Ledger Tracking',
                  desc: 'Review every transaction reference ID, status, and settlement history inside one structured retailer portal.',
                },
                {
                  title: 'Guided Onboarding & Support',
                  desc: 'Receive step-by-step KYC coordination, device setup guidance, and direct access to phone and WhatsApp support.',
                },
              ].map((item) => (
                <div
                  key={item.title}
                  className="rounded-xl border border-[#EAE8F3] bg-[#F7F5FB]/60 p-5"
                >
                  <CheckCircle2 className="h-5 w-5 text-[#5ECD9F] mb-2.5" />
                  <h3 className="text-sm font-bold text-[#1D1036]">
                    {item.title}
                  </h3>
                  <p className="mt-1.5 text-xs text-[#5E5871] leading-relaxed">
                    {item.desc}
                  </p>
                </div>
              ))}
            </div>

            <div className="rounded-xl border border-[#EAE8F3] bg-[#ECE8FD]/50 p-5">
              <h3 className="text-sm font-bold text-[#1D1036]">
                How the Retailer Model Works
              </h3>
              <p className="mt-1.5 text-xs sm:text-sm text-[#1D1036] leading-relaxed">
                Approved retailers operate as independent neighborhood service
                points using their existing retail space and internet-connected
                device. Applicable service commissions, convenience fees, and
                settlement schedules are governed transparently by active
                partner terms. FeonkPay does not promise guaranteed earnings or
                fixed monthly returns.
              </p>
            </div>
          </div>

          <div className="lg:col-span-5">
            <div className="rounded-2xl border border-[#EAE8F3] bg-[#F7F5FB] p-2.5 shadow-sm">
              <img
                src="/images/retailer-counter.jpg"
                alt="FeonkPay authorized retail counter setup"
                className="w-full h-[320px] sm:h-[380px] object-cover rounded-xl"
              />
            </div>
          </div>
        </div>
      </section>

      {/* Available Services Summary */}
      <section className="py-16 bg-[#F7F5FB] border-b border-[#EAE8F3]/80">
        <div className="max-w-7xl mx-auto px-4 sm:px-6">
          <div className="max-w-2xl mb-10">
            <p className="text-xs font-bold uppercase tracking-[0.14em] text-[#7D3BED] mb-2">
              Retailer Service Portfolio
            </p>
            <h2 className="text-2xl sm:text-3xl font-extrabold text-[#1D1036]">
              Services Available to Verified Retailers
            </h2>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
            {SERVICE_CATEGORIES.map((service) => (
              <Link
                key={service.id}
                to={`/services/${service.slug}`}
                className="group rounded-xl border border-[#EAE8F3] bg-white p-5 flex items-start gap-3.5 hover:border-[#7D3BED]/50 transition-all"
              >
                <div className="h-10 w-10 rounded-lg bg-[#ECE8FD] text-[#7D3BED] flex items-center justify-center shrink-0">
                  <ServiceIcon name={service.iconName} className="h-5 w-5" />
                </div>
                <div>
                  <h3 className="text-sm font-bold text-[#1D1036] group-hover:text-[#7D3BED]">
                    {service.title}
                  </h3>
                  <p className="mt-1 text-xs text-[#5E5871] line-clamp-2">
                    {service.subServices.map((s) => s.name).join(', ')}
                  </p>
                </div>
              </Link>
            ))}
          </div>
          <p className="mt-5 text-xs text-[#5E5871]">{SERVICE_DISCLAIMER}</p>
        </div>
      </section>

      {/* 5-Step Onboarding Process & Documents Required */}
      <section className="py-16 border-b border-[#EAE8F3]/80">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 space-y-14">
          <div>
            <p className="text-xs font-bold uppercase tracking-[0.14em] text-[#7D3BED] mb-2">
              Retailer Onboarding Process
            </p>
            <h2 className="text-2xl sm:text-3xl font-extrabold text-[#1D1036] mb-8">
              Five Transparent Steps to Activation
            </h2>

            <div className="grid grid-cols-1 md:grid-cols-3 lg:grid-cols-5 gap-4">
              {ONBOARDING_STEPS.map((item) => (
                <div
                  key={item.step}
                  className="rounded-xl border border-[#EAE8F3] bg-white p-5 relative"
                >
                  <span className="inline-flex h-8 w-8 items-center justify-center rounded-lg bg-[#1D1036] text-white text-xs font-bold font-numeric">
                    {item.step}
                  </span>
                  <h3 className="mt-4 text-sm font-bold text-[#1D1036]">
                    {item.title}
                  </h3>
                  <p className="mt-1.5 text-xs text-[#5E5871] leading-relaxed">
                    {item.desc}
                  </p>
                </div>
              ))}
            </div>
          </div>

          {/* Documents Required */}
          <div className="rounded-2xl border border-[#EAE8F3] bg-[#F7F5FB] p-6 sm:p-8 grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
            <div className="lg:col-span-5 space-y-3">
              <div className="inline-flex h-10 w-10 items-center justify-center rounded-lg bg-[#1D1036] text-white">
                <FileText className="h-5 w-5" />
              </div>
              <h3 className="text-xl font-bold text-[#1D1036]">
                Documents Typically Required During Formal KYC
              </h3>
              <p className="text-sm text-[#5E5871] leading-relaxed">
                Keep these standard business and identity details handy for the
                verified partner KYC stage. You do <strong>not</strong> upload
                Aadhaar numbers, biometrics, or bank PINs on this website form.
              </p>
            </div>
            <div className="lg:col-span-7 grid grid-cols-1 sm:grid-cols-2 gap-3.5">
              {[
                'Valid PAN Card (verified strictly in secured KYC workflow)',
                'Physical Shop Name, Address & Local Proof of Operations',
                'Active Bank Account Details for Partner Settlements',
                'Active Mobile Number & Valid Email Address',
                'Passport-size Photograph / Live Verification during KYC',
                'Shop Registration / GST Certificate (if applicable)',
              ].map((doc) => (
                <div
                  key={doc}
                  className="flex items-start gap-2.5 rounded-lg bg-white border border-[#EAE8F3] p-3.5 text-xs sm:text-sm text-[#1D1036]"
                >
                  <CheckCircle2 className="h-4 w-4 text-[#5ECD9F] shrink-0 mt-0.5" />
                  <span>{doc}</span>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Interactive Retailer Registration Form */}
      <section
        id="retailer-registration-form"
        className="py-16 lg:py-20 bg-[#F7F5FB] border-b border-[#EAE8F3]/80 scroll-mt-24"
      >
        <div className="max-w-4xl mx-auto px-4 sm:px-6">
          <div className="rounded-2xl border border-[#EAE8F3] bg-white shadow-sm overflow-hidden">
            <div className="bg-[#1D1036] text-white px-6 sm:px-8 py-6">
              <div className="flex items-center gap-2.5 text-[#5ECD9F] text-xs font-bold uppercase tracking-wider mb-1.5">
                <Store className="h-4 w-4" />
                Retailer Onboarding Enquiry
              </div>
              <h2 className="text-xl sm:text-2xl font-extrabold">
                Register Your Retail Outlet with FeonkPay
              </h2>
              <p className="mt-1.5 text-xs sm:text-sm text-slate-300">
                Complete the fields below to initiate your retailer onboarding
                review. Our team will contact you with the secured KYC link.
              </p>
            </div>

            {/* Security notice */}
            <div className="bg-[#ECE8FD] border-b border-[#7D3BED]/15 px-6 sm:px-8 py-3.5 flex items-start gap-2.5 text-xs text-[#1D1036]">
              <Lock className="h-4 w-4 text-[#7D3BED] shrink-0 mt-0.5" />
              <span>
                <strong>Security Protocol:</strong> This public enquiry form
                does <strong>not</strong> collect Aadhaar numbers, biometric
                data, OTPs, or bank PINs. PAN and statutory KYC verification
                happen solely inside our secured partner KYC workflow after
                initial enquiry validation.
              </span>
            </div>

            {submittedRef ? (
              <div className="p-8 sm:p-10 text-center space-y-4">
                <div className="mx-auto h-14 w-14 rounded-full bg-[#17663E]/10 text-[#17663E] flex items-center justify-center">
                  <CheckCircle2 className="h-8 w-8" />
                </div>
                <h3 className="text-xl font-extrabold text-[#1D1036]">
                  Retailer Onboarding Enquiry Received
                </h3>
                <p className="text-sm text-[#5E5871] max-w-lg mx-auto leading-relaxed">
                  Thank you, <strong className="text-[#1D1036]">{form.fullName}</strong>.
                  Your prototype enquiry for{' '}
                  <strong className="text-[#1D1036]">{form.shopName}</strong> has
                  been validated locally. Reference ID:{' '}
                  <span className="font-mono font-bold text-[#7D3BED]">
                    {submittedRef}
                  </span>
                  .
                </p>
                <div className="max-w-lg mx-auto rounded-lg border border-[#D99A22]/35 bg-[#D99A22]/10 p-3.5 text-xs text-[#1D1036]">
                  <strong>Prototype Interaction Notice:</strong> Backend
                  submission is not connected in this frontend prototype. To
                  initiate a live onboarding enquiry, please contact{' '}
                  <a
                    href="mailto:info@feonkpay.com"
                    className="font-semibold text-[#7D3BED] underline"
                  >
                    info@feonkpay.com
                  </a>{' '}
                  or call <strong className="font-numeric">+91 93290 31331</strong>.
                </div>
                <div className="pt-2">
                  <button
                    type="button"
                    onClick={() => {
                      setForm(INITIAL_FORM);
                      setSubmittedRef(null);
                      setErrors({});
                    }}
                    className="rounded-lg border border-[#D8D1EC] bg-white px-5 py-2.5 text-sm font-semibold text-[#1D1036] hover:bg-[#F7F5FB]"
                  >
                    Submit Another Enquiry
                  </button>
                </div>
              </div>
            ) : (
              <form
                onSubmit={handleSubmit}
                noValidate
                className="p-6 sm:p-8 space-y-6"
              >
                {/* Personal & Contact */}
                <div>
                  <h3 className="text-xs font-bold uppercase tracking-wider text-[#7D3BED] mb-4">
                    1. Applicant Contact Details
                  </h3>
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <div className="sm:col-span-2">
                      <label
                        htmlFor="ret-name"
                        className="block text-xs font-semibold text-[#1D1036] mb-1.5"
                      >
                        Full Name <span className="text-red-600">*</span>
                      </label>
                      <input
                        id="ret-name"
                        type="text"
                        value={form.fullName}
                        onChange={(e) =>
                          setForm({ ...form, fullName: e.target.value })
                        }
                        placeholder="Enter full name as per official ID"
                        className={inputClass('fullName')}
                      />
                      {errors.fullName && (
                        <p className="mt-1 text-xs text-red-600 flex items-center gap-1">
                          <AlertCircle className="h-3.5 w-3.5" />
                          {errors.fullName}
                        </p>
                      )}
                    </div>

                    <div>
                      <label
                        htmlFor="ret-mobile"
                        className="block text-xs font-semibold text-[#1D1036] mb-1.5"
                      >
                        Mobile Number <span className="text-red-600">*</span>
                      </label>
                      <input
                        id="ret-mobile"
                        type="tel"
                        maxLength={10}
                        value={form.mobile}
                        onChange={(e) =>
                          setForm({
                            ...form,
                            mobile: e.target.value.replace(/\D/g, ''),
                          })
                        }
                        placeholder="10-digit mobile number"
                        className={`${inputClass('mobile')} font-numeric`}
                      />
                      {errors.mobile && (
                        <p className="mt-1 text-xs text-red-600 flex items-center gap-1">
                          <AlertCircle className="h-3.5 w-3.5" />
                          {errors.mobile}
                        </p>
                      )}
                    </div>

                    <div>
                      <label
                        htmlFor="ret-email"
                        className="block text-xs font-semibold text-[#1D1036] mb-1.5"
                      >
                        Email Address <span className="text-red-600">*</span>
                      </label>
                      <input
                        id="ret-email"
                        type="email"
                        value={form.email}
                        onChange={(e) =>
                          setForm({ ...form, email: e.target.value })
                        }
                        placeholder="you@example.com"
                        className={inputClass('email')}
                      />
                      {errors.email && (
                        <p className="mt-1 text-xs text-red-600 flex items-center gap-1">
                          <AlertCircle className="h-3.5 w-3.5" />
                          {errors.email}
                        </p>
                      )}
                    </div>
                  </div>
                </div>

                {/* Shop & Location */}
                <div className="pt-4 border-t border-slate-100">
                  <h3 className="text-xs font-bold uppercase tracking-wider text-[#7D3BED] mb-4">
                    2. Shop &amp; Location Details
                  </h3>
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <div>
                      <label
                        htmlFor="ret-shop"
                        className="block text-xs font-semibold text-[#1D1036] mb-1.5"
                      >
                        Shop / Business Name <span className="text-red-600">*</span>
                      </label>
                      <input
                        id="ret-shop"
                        type="text"
                        value={form.shopName}
                        onChange={(e) =>
                          setForm({ ...form, shopName: e.target.value })
                        }
                        placeholder="e.g., Shree Ganesh Mobile & Kirana"
                        className={inputClass('shopName')}
                      />
                      {errors.shopName && (
                        <p className="mt-1 text-xs text-red-600 flex items-center gap-1">
                          <AlertCircle className="h-3.5 w-3.5" />
                          {errors.shopName}
                        </p>
                      )}
                    </div>

                    <div>
                      <label
                        htmlFor="ret-type"
                        className="block text-xs font-semibold text-[#1D1036] mb-1.5"
                      >
                        Business Type <span className="text-red-600">*</span>
                      </label>
                      <select
                        id="ret-type"
                        value={form.businessType}
                        onChange={(e) =>
                          setForm({ ...form, businessType: e.target.value })
                        }
                        className={inputClass('businessType')}
                      >
                        <option value="">Select business category</option>
                        {BUSINESS_TYPES.map((type) => (
                          <option key={type} value={type}>
                            {type}
                          </option>
                        ))}
                      </select>
                      {errors.businessType && (
                        <p className="mt-1 text-xs text-red-600 flex items-center gap-1">
                          <AlertCircle className="h-3.5 w-3.5" />
                          {errors.businessType}
                        </p>
                      )}
                    </div>

                    <div>
                      <label
                        htmlFor="ret-state"
                        className="block text-xs font-semibold text-[#1D1036] mb-1.5"
                      >
                        State / UT <span className="text-red-600">*</span>
                      </label>
                      <select
                        id="ret-state"
                        value={form.state}
                        onChange={(e) =>
                          setForm({ ...form, state: e.target.value })
                        }
                        className={inputClass('state')}
                      >
                        <option value="">Select state</option>
                        {INDIAN_STATES.map((st) => (
                          <option key={st} value={st}>
                            {st}
                          </option>
                        ))}
                      </select>
                      {errors.state && (
                        <p className="mt-1 text-xs text-red-600 flex items-center gap-1">
                          <AlertCircle className="h-3.5 w-3.5" />
                          {errors.state}
                        </p>
                      )}
                    </div>

                    <div>
                      <label
                        htmlFor="ret-district"
                        className="block text-xs font-semibold text-[#1D1036] mb-1.5"
                      >
                        District <span className="text-red-600">*</span>
                      </label>
                      <input
                        id="ret-district"
                        type="text"
                        value={form.district}
                        onChange={(e) =>
                          setForm({ ...form, district: e.target.value })
                        }
                        placeholder="Enter district"
                        className={inputClass('district')}
                      />
                      {errors.district && (
                        <p className="mt-1 text-xs text-red-600 flex items-center gap-1">
                          <AlertCircle className="h-3.5 w-3.5" />
                          {errors.district}
                        </p>
                      )}
                    </div>

                    <div>
                      <label
                        htmlFor="ret-city"
                        className="block text-xs font-semibold text-[#1D1036] mb-1.5"
                      >
                        City / Town <span className="text-red-600">*</span>
                      </label>
                      <input
                        id="ret-city"
                        type="text"
                        value={form.city}
                        onChange={(e) =>
                          setForm({ ...form, city: e.target.value })
                        }
                        placeholder="Enter city or town"
                        className={inputClass('city')}
                      />
                      {errors.city && (
                        <p className="mt-1 text-xs text-red-600 flex items-center gap-1">
                          <AlertCircle className="h-3.5 w-3.5" />
                          {errors.city}
                        </p>
                      )}
                    </div>

                    <div>
                      <label
                        htmlFor="ret-pin"
                        className="block text-xs font-semibold text-[#1D1036] mb-1.5"
                      >
                        PIN Code <span className="text-red-600">*</span>
                      </label>
                      <input
                        id="ret-pin"
                        type="text"
                        maxLength={6}
                        value={form.pinCode}
                        onChange={(e) =>
                          setForm({
                            ...form,
                            pinCode: e.target.value.replace(/\D/g, ''),
                          })
                        }
                        placeholder="6-digit PIN code"
                        className={`${inputClass('pinCode')} font-numeric`}
                      />
                      {errors.pinCode && (
                        <p className="mt-1 text-xs text-red-600 flex items-center gap-1">
                          <AlertCircle className="h-3.5 w-3.5" />
                          {errors.pinCode}
                        </p>
                      )}
                    </div>

                    <div className="sm:col-span-2">
                      <label
                        htmlFor="ret-address"
                        className="block text-xs font-semibold text-[#1D1036] mb-1.5"
                      >
                        Complete Physical Shop Address{' '}
                        <span className="text-red-600">*</span>
                      </label>
                      <textarea
                        id="ret-address"
                        rows={3}
                        value={form.shopAddress}
                        onChange={(e) =>
                          setForm({ ...form, shopAddress: e.target.value })
                        }
                        placeholder="Shop number, market/street name, landmark..."
                        className={inputClass('shopAddress')}
                      />
                      {errors.shopAddress && (
                        <p className="mt-1 text-xs text-red-600 flex items-center gap-1">
                          <AlertCircle className="h-3.5 w-3.5" />
                          {errors.shopAddress}
                        </p>
                      )}
                    </div>
                  </div>
                </div>

                {/* Secure PAN KYC Readiness Box */}
                <div className="rounded-xl border border-[#EAE8F3] bg-[#F7F5FB] p-4 flex items-start gap-3">
                  <ShieldCheck className="h-5 w-5 text-[#5ECD9F] shrink-0 mt-0.5" />
                  <div className="text-xs text-[#1D1036] leading-relaxed">
                    <p className="font-bold text-[#1D1036]">
                      PAN &amp; KYC Verification Stage
                    </p>
                    <p className="mt-1 text-[#5E5871]">
                      For your security, PAN verification is completed only
                      inside our encrypted partner KYC workflow after our team
                      validates your shop enquiry. Confirm below that you hold a
                      valid Indian PAN card for onboarding.
                    </p>
                    <label className="mt-2.5 inline-flex items-center gap-2 font-medium text-[#1D1036] cursor-pointer">
                      <input
                        type="checkbox"
                        checked={form.panReady}
                        onChange={(e) =>
                          setForm({ ...form, panReady: e.target.checked })
                        }
                        className="h-4 w-4 rounded border-[#D8D1EC] text-[#7D3BED] focus:ring-[#7D3BED]"
                      />
                      I have a valid PAN card ready for the secured KYC step.
                    </label>
                  </div>
                </div>

                {/* Terms & Privacy Consent */}
                <div>
                  <label className="flex items-start gap-2.5 text-xs text-[#1D1036] cursor-pointer">
                    <input
                      type="checkbox"
                      checked={form.consent}
                      onChange={(e) =>
                        setForm({ ...form, consent: e.target.checked })
                      }
                      className="mt-0.5 h-4 w-4 rounded border-[#D8D1EC] text-[#7D3BED] focus:ring-[#7D3BED]"
                    />
                    <span>
                      I confirm the details provided are accurate and agree to
                      the FeonkPay{' '}
                      <Link
                        to="/legal/terms-and-conditions"
                        className="font-semibold text-[#7D3BED] underline"
                      >
                        Terms &amp; Conditions
                      </Link>
                      ,{' '}
                      <Link
                        to="/legal/privacy-policy"
                        className="font-semibold text-[#7D3BED] underline"
                      >
                        Privacy Policy
                      </Link>
                      , and{' '}
                      <Link
                        to="/legal/retailer-agreement"
                        className="font-semibold text-[#7D3BED] underline"
                      >
                        Retailer Agreement
                      </Link>
                      .
                    </span>
                  </label>
                  {errors.consent && (
                    <p className="mt-1.5 text-xs text-red-600 flex items-center gap-1">
                      <AlertCircle className="h-3.5 w-3.5" />
                      {errors.consent}
                    </p>
                  )}
                </div>

                <div className="pt-2 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
                  <p className="text-[11px] text-[#5E5871]">
                    Submission initiates a verification review; activation is
                    subject to KYC &amp; partner approval.
                  </p>
                  <button
                    type="submit"
                    disabled={submitting}
                    className="inline-flex items-center justify-center gap-2 rounded-lg bg-[#1D1036] px-7 py-3 text-sm font-semibold text-white hover:bg-[#6A2BD9] disabled:opacity-60 transition-colors shrink-0"
                  >
                    {submitting ? 'Validating Enquiry...' : 'Submit Retailer Registration'}
                  </button>
                </div>
              </form>
            )}
          </div>
        </div>
      </section>

      {/* Retailer FAQs */}
      <section className="py-16 bg-white">
        <div className="max-w-4xl mx-auto px-4 sm:px-6">
          <h2 className="text-2xl font-extrabold text-[#1D1036] mb-6">
            Retailer Onboarding FAQs
          </h2>
          <div className="space-y-3">
            {retailerFaqs.map((faq) => {
              const isOpen = openFaq === faq.id;
              return (
                <div
                  key={faq.id}
                  className="rounded-xl border border-[#EAE8F3] bg-white overflow-hidden"
                >
                  <button
                    type="button"
                    onClick={() => setOpenFaq(isOpen ? null : faq.id)}
                    className="w-full flex items-center justify-between gap-4 px-5 py-4 text-left hover:bg-[#F7F5FB]/60"
                  >
                    <span className="text-sm font-semibold text-[#1D1036]">
                      {faq.question}
                    </span>
                    <ChevronDown
                      className={`h-4 w-4 text-[#7D3BED] shrink-0 transition-transform ${
                        isOpen ? 'rotate-180' : ''
                      }`}
                    />
                  </button>
                  {isOpen && (
                    <div className="px-5 pb-4 pt-1 text-sm text-[#5E5871] leading-relaxed border-t border-slate-100">
                      {faq.answer}
                    </div>
                  )}
                </div>
              );
            })}
          </div>
        </div>
      </section>
    </div>
  );
};
