import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import {
  AlertCircle,
  BookOpen,
  Briefcase,
  CheckCircle2,
  ClipboardCheck,
  Network,
  Users,
} from 'lucide-react';
import { PageHeader } from '../components/PageHeader';
import { useToast } from '../components/ToastContext';

const STATES = [
  'Andhra Pradesh',
  'Assam',
  'Bihar',
  'Chhattisgarh',
  'Delhi NCR',
  'Gujarat',
  'Haryana',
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

interface DistributorFormState {
  fullName: string;
  mobile: string;
  email: string;
  state: string;
  district: string;
  businessExperience: string;
  currentBusiness: string;
  expectedNetwork: string;
  message: string;
}

const INITIAL_DIST_FORM: DistributorFormState = {
  fullName: '',
  mobile: '',
  email: '',
  state: '',
  district: '',
  businessExperience: '',
  currentBusiness: '',
  expectedNetwork: '',
  message: '',
};

export const DistributorsPage: React.FC = () => {
  const { showToast } = useToast();
  const [form, setForm] = useState<DistributorFormState>(INITIAL_DIST_FORM);
  const [errors, setErrors] = useState<
    Partial<Record<keyof DistributorFormState, string>>
  >({});
  const [submitting, setSubmitting] = useState(false);
  const [refId, setRefId] = useState<string | null>(null);

  const validate = () => {
    const next: Partial<Record<keyof DistributorFormState, string>> = {};
    if (form.fullName.trim().length < 3) next.fullName = 'Enter your full name.';
    if (!/^[6-9]\d{9}$/.test(form.mobile.trim()))
      next.mobile = 'Enter a valid 10-digit Indian mobile number.';
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(form.email.trim()))
      next.email = 'Enter a valid email address.';
    if (!form.state) next.state = 'Select your operating state.';
    if (form.district.trim().length < 2)
      next.district = 'Enter your primary district.';
    if (!form.businessExperience)
      next.businessExperience = 'Select your experience level.';
    if (form.currentBusiness.trim().length < 2)
      next.currentBusiness = 'Describe your current business or activity.';
    if (!form.expectedNetwork)
      next.expectedNetwork = 'Select an estimated retailer network range.';
    setErrors(next);
    return Object.keys(next).length === 0;
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!validate()) {
      showToast(
        'Incomplete Distributor Enquiry',
        'Please complete all required fields highlighted below.',
        'warning'
      );
      return;
    }

    setSubmitting(true);
    window.setTimeout(() => {
      const code = `FP-DST-${Math.floor(100000 + Math.random() * 900000)}`;
      setSubmitting(false);
      setRefId(code);
      showToast(
        'Distributor Enquiry Recorded (Prototype)',
        `Enquiry reference ${code} validated locally.`,
        'success'
      );
    }, 700);
  };

  const inputClass = (field: keyof DistributorFormState) =>
    `w-full rounded-lg border px-3.5 py-2.5 text-sm text-[#1D1036] placeholder:text-slate-400 focus:outline-none focus:ring-2 transition-colors ${
      errors[field]
        ? 'border-red-500 bg-red-50/40 focus:ring-red-200'
        : 'border-[#D8D1EC] bg-white focus:border-[#7D3BED] focus:ring-[#7D3BED]/20'
    }`;

  return (
    <div className="bg-white">
      <PageHeader
        eyebrow="Become a Distributor"
        title="Build Your Regional Financial Services Network with FeonkPay"
        description="Lead structured merchant onboarding, operational training, and ongoing local retailer support across your district with a dedicated Distributor platform."
        breadcrumbs={[{ label: 'Become a Distributor' }]}
      >
        <div className="flex flex-wrap gap-3">
          <a
            href="#distributor-enquiry-form"
            className="inline-flex items-center gap-2 rounded-lg bg-white px-5 py-3 text-sm font-semibold text-[#1D1036] hover:bg-[#ECE8FD] transition-colors"
          >
            Submit Distributor Enquiry
          </a>
          <Link
            to="/dashboard/distributor"
            className="inline-flex items-center gap-2 rounded-lg border border-white/25 bg-white/5 px-5 py-3 text-sm font-semibold text-white hover:bg-white/10 transition-colors"
          >
            Preview Distributor UI
          </Link>
        </div>
      </PageHeader>

      {/* Opportunities, Business Model, Responsibilities */}
      <section className="py-16 border-b border-[#EAE8F3]/80">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 space-y-12">
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
            <div className="rounded-xl border border-[#EAE8F3] bg-white p-6 space-y-3">
              <div className="h-10 w-10 rounded-lg bg-[#ECE8FD] text-[#7D3BED] flex items-center justify-center">
                <Network className="h-5 w-5" />
              </div>
              <h2 className="text-lg font-bold text-[#1D1036]">
                Distributor Opportunities
              </h2>
              <p className="text-sm text-[#5E5871] leading-relaxed">
                Ideal for established regional distributors, telecom/FMCG
                channel partners, and local entrepreneurs with strong
                relationships across neighborhood kirana and mobile stores.
              </p>
            </div>

            <div className="rounded-xl border border-[#EAE8F3] bg-white p-6 space-y-3">
              <div className="h-10 w-10 rounded-lg bg-[#ECE8FD] text-[#5ECD9F] flex items-center justify-center">
                <Briefcase className="h-5 w-5" />
              </div>
              <h2 className="text-lg font-bold text-[#1D1036]">
                Structured Business Model
              </h2>
              <p className="text-sm text-[#5E5871] leading-relaxed">
                Distributors coordinate legitimate retailer expansion and active
                network health. Applicable commercial structures are shared
                transparently upon qualification—without exaggerated or
                guaranteed income claims.
              </p>
            </div>

            <div className="rounded-xl border border-[#EAE8F3] bg-white p-6 space-y-3">
              <div className="h-10 w-10 rounded-lg bg-[#ECE8FD] text-[#5ECD9F] flex items-center justify-center">
                <ClipboardCheck className="h-5 w-5" />
              </div>
              <h2 className="text-lg font-bold text-[#1D1036]">
                Key Responsibilities
              </h2>
              <p className="text-sm text-[#5E5871] leading-relaxed">
                Source genuine physical retail outlets, guide accurate KYC
                submissions, uphold ethical branding standards, and serve as a
                reliable local point of operational coordination.
              </p>
            </div>
          </div>

          {/* Retailer Network Development & Training */}
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
            <div className="rounded-2xl border border-[#EAE8F3] bg-[#F7F5FB] p-7 space-y-4">
              <div className="flex items-center gap-2.5">
                <Users className="h-5 w-5 text-[#7D3BED]" />
                <h3 className="text-lg font-bold text-[#1D1036]">
                  Retailer Network Development
                </h3>
              </div>
              <p className="text-sm text-[#5E5871] leading-relaxed">
                Build sustainable, compliant retail coverage across markets and
                town centers rather than unverified signups:
              </p>
              <ul className="space-y-2.5 text-sm text-[#1D1036]">
                {[
                  'Identify active physical retail counters with consistent customer footfall',
                  'Track onboarding status, KYC pending actions, and active outlets in one view',
                  'Monitor regional service adoption trends and merchant operational health',
                ].map((pt) => (
                  <li key={pt} className="flex items-start gap-2.5">
                    <CheckCircle2 className="h-4 w-4 text-[#5ECD9F] shrink-0 mt-0.5" />
                    <span>{pt}</span>
                  </li>
                ))}
              </ul>
            </div>

            <div className="rounded-2xl border border-[#EAE8F3] bg-[#F7F5FB] p-7 space-y-4">
              <div className="flex items-center gap-2.5">
                <BookOpen className="h-5 w-5 text-[#5ECD9F]" />
                <h3 className="text-lg font-bold text-[#1D1036]">
                  Training, Operations &amp; Support
                </h3>
              </div>
              <p className="text-sm text-[#5E5871] leading-relaxed">
                FeonkPay equips distributors with structured operational
                documentation and responsive team channels:
              </p>
              <ul className="space-y-2.5 text-sm text-[#1D1036]">
                {[
                  'Product walkthrough guides for AePS, Micro ATM, DMT, BBPS, and QR tools',
                  'Compliance checklists covering counter etiquette, receipts, and AML awareness',
                  'Dedicated support desk escalation via +91 93290 31331 and info@feonkpay.com',
                ].map((pt) => (
                  <li key={pt} className="flex items-start gap-2.5">
                    <CheckCircle2 className="h-4 w-4 text-[#7D3BED] shrink-0 mt-0.5" />
                    <span>{pt}</span>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </div>
      </section>

      {/* Registration Process */}
      <section className="py-14 bg-[#1D1036] text-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6">
          <h2 className="text-2xl font-extrabold mb-8">
            Distributor Registration Process
          </h2>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
            {[
              {
                n: '01',
                t: 'Submit Enquiry',
                d: 'Provide your district coverage, current business background, and expected retail network.',
              },
              {
                n: '02',
                t: 'Channel Review Call',
                d: 'Speak with our partnership desk to align on regional requirements and operational scope.',
              },
              {
                n: '03',
                t: 'KYC & Agreement',
                d: 'Complete distributor verification and review formal Distributor Agreement terms.',
              },
              {
                n: '04',
                t: 'Portal Activation',
                d: 'Receive Distributor dashboard access to start onboarding and supporting local retailers.',
              },
            ].map((s) => (
              <div
                key={s.n}
                className="rounded-xl bg-white/[0.05] border border-white/10 p-5"
              >
                <span className="text-xs font-bold text-[#5ECD9F] font-numeric">
                  STEP {s.n}
                </span>
                <h3 className="mt-2 text-base font-bold text-white">{s.t}</h3>
                <p className="mt-1.5 text-xs sm:text-sm text-slate-300 leading-relaxed">
                  {s.d}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Distributor Enquiry Form */}
      <section
        id="distributor-enquiry-form"
        className="py-16 lg:py-20 bg-[#F7F5FB] scroll-mt-24"
      >
        <div className="max-w-4xl mx-auto px-4 sm:px-6">
          <div className="rounded-2xl border border-[#EAE8F3] bg-white shadow-sm overflow-hidden">
            <div className="bg-[#1D1036] text-white px-6 sm:px-8 py-6">
              <p className="text-xs font-bold uppercase tracking-wider text-[#5ECD9F] mb-1">
                Regional Partnership Application
              </p>
              <h2 className="text-xl sm:text-2xl font-extrabold">
                Distributor Enquiry Form
              </h2>
              <p className="mt-1.5 text-xs sm:text-sm text-slate-300">
                Tell us about your territory and distribution experience. Our
                partnership team reviews all submissions individually.
              </p>
            </div>

            {refId ? (
              <div className="p-8 sm:p-10 text-center space-y-4">
                <div className="mx-auto h-14 w-14 rounded-full bg-[#17663E]/10 text-[#17663E] flex items-center justify-center">
                  <CheckCircle2 className="h-8 w-8" />
                </div>
                <h3 className="text-xl font-extrabold text-[#1D1036]">
                  Distributor Enquiry Logged
                </h3>
                <p className="text-sm text-[#5E5871] max-w-lg mx-auto">
                  Thank you, <strong className="text-[#1D1036]">{form.fullName}</strong>.
                  Your regional enquiry for{' '}
                  <strong className="text-[#1D1036]">
                    {form.district}, {form.state}
                  </strong>{' '}
                  received prototype reference{' '}
                  <span className="font-mono font-bold text-[#7D3BED]">
                    {refId}
                  </span>
                  .
                </p>
                <div className="max-w-lg mx-auto rounded-lg border border-[#D99A22]/35 bg-[#D99A22]/10 p-3.5 text-xs text-[#1D1036]">
                  <strong>Prototype Notice:</strong> Live backend delivery is not
                  connected in this UI prototype. For direct partnership
                  discussion, email{' '}
                  <a
                    href="mailto:info@feonkpay.com"
                    className="font-semibold text-[#7D3BED] underline"
                  >
                    info@feonkpay.com
                  </a>{' '}
                  or call <strong className="font-numeric">+91 93290 31331</strong>.
                </div>
                <button
                  type="button"
                  onClick={() => {
                    setForm(INITIAL_DIST_FORM);
                    setRefId(null);
                    setErrors({});
                  }}
                  className="rounded-lg border border-[#D8D1EC] bg-white px-5 py-2.5 text-sm font-semibold text-[#1D1036] hover:bg-[#F7F5FB]"
                >
                  Submit Another Enquiry
                </button>
              </div>
            ) : (
              <form
                onSubmit={handleSubmit}
                noValidate
                className="p-6 sm:p-8 space-y-5"
              >
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div className="sm:col-span-2">
                    <label
                      htmlFor="dist-name"
                      className="block text-xs font-semibold text-[#1D1036] mb-1.5"
                    >
                      Full Name <span className="text-red-600">*</span>
                    </label>
                    <input
                      id="dist-name"
                      type="text"
                      value={form.fullName}
                      onChange={(e) =>
                        setForm({ ...form, fullName: e.target.value })
                      }
                      placeholder="Enter your full name"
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
                      htmlFor="dist-mobile"
                      className="block text-xs font-semibold text-[#1D1036] mb-1.5"
                    >
                      Mobile Number <span className="text-red-600">*</span>
                    </label>
                    <input
                      id="dist-mobile"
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
                      htmlFor="dist-email"
                      className="block text-xs font-semibold text-[#1D1036] mb-1.5"
                    >
                      Email Address <span className="text-red-600">*</span>
                    </label>
                    <input
                      id="dist-email"
                      type="email"
                      value={form.email}
                      onChange={(e) =>
                        setForm({ ...form, email: e.target.value })
                      }
                      placeholder="you@company.com"
                      className={inputClass('email')}
                    />
                    {errors.email && (
                      <p className="mt-1 text-xs text-red-600 flex items-center gap-1">
                        <AlertCircle className="h-3.5 w-3.5" />
                        {errors.email}
                      </p>
                    )}
                  </div>

                  <div>
                    <label
                      htmlFor="dist-state"
                      className="block text-xs font-semibold text-[#1D1036] mb-1.5"
                    >
                      State / UT <span className="text-red-600">*</span>
                    </label>
                    <select
                      id="dist-state"
                      value={form.state}
                      onChange={(e) =>
                        setForm({ ...form, state: e.target.value })
                      }
                      className={inputClass('state')}
                    >
                      <option value="">Select state</option>
                      {STATES.map((st) => (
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
                      htmlFor="dist-district"
                      className="block text-xs font-semibold text-[#1D1036] mb-1.5"
                    >
                      District <span className="text-red-600">*</span>
                    </label>
                    <input
                      id="dist-district"
                      type="text"
                      value={form.district}
                      onChange={(e) =>
                        setForm({ ...form, district: e.target.value })
                      }
                      placeholder="Primary district of operations"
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
                      htmlFor="dist-exp"
                      className="block text-xs font-semibold text-[#1D1036] mb-1.5"
                    >
                      Business Experience <span className="text-red-600">*</span>
                    </label>
                    <select
                      id="dist-exp"
                      value={form.businessExperience}
                      onChange={(e) =>
                        setForm({ ...form, businessExperience: e.target.value })
                      }
                      className={inputClass('businessExperience')}
                    >
                      <option value="">Select experience</option>
                      <option value="Under 1 year">Under 1 year</option>
                      <option value="1 - 3 years">1 - 3 years</option>
                      <option value="3 - 5 years">3 - 5 years</option>
                      <option value="5+ years">5+ years</option>
                    </select>
                    {errors.businessExperience && (
                      <p className="mt-1 text-xs text-red-600 flex items-center gap-1">
                        <AlertCircle className="h-3.5 w-3.5" />
                        {errors.businessExperience}
                      </p>
                    )}
                  </div>

                  <div>
                    <label
                      htmlFor="dist-net"
                      className="block text-xs font-semibold text-[#1D1036] mb-1.5"
                    >
                      Expected Retailer Network{' '}
                      <span className="text-red-600">*</span>
                    </label>
                    <select
                      id="dist-net"
                      value={form.expectedNetwork}
                      onChange={(e) =>
                        setForm({ ...form, expectedNetwork: e.target.value })
                      }
                      className={inputClass('expectedNetwork')}
                    >
                      <option value="">Select estimated outlets</option>
                      <option value="10 - 25 retailers">10 - 25 retailers</option>
                      <option value="25 - 50 retailers">25 - 50 retailers</option>
                      <option value="50 - 100 retailers">50 - 100 retailers</option>
                      <option value="100+ retailers">100+ retailers</option>
                    </select>
                    {errors.expectedNetwork && (
                      <p className="mt-1 text-xs text-red-600 flex items-center gap-1">
                        <AlertCircle className="h-3.5 w-3.5" />
                        {errors.expectedNetwork}
                      </p>
                    )}
                  </div>

                  <div className="sm:col-span-2">
                    <label
                      htmlFor="dist-current"
                      className="block text-xs font-semibold text-[#1D1036] mb-1.5"
                    >
                      Current Business <span className="text-red-600">*</span>
                    </label>
                    <input
                      id="dist-current"
                      type="text"
                      value={form.currentBusiness}
                      onChange={(e) =>
                        setForm({ ...form, currentBusiness: e.target.value })
                      }
                      placeholder="e.g., FMCG distribution, telecom agency, retail wholesale"
                      className={inputClass('currentBusiness')}
                    />
                    {errors.currentBusiness && (
                      <p className="mt-1 text-xs text-red-600 flex items-center gap-1">
                        <AlertCircle className="h-3.5 w-3.5" />
                        {errors.currentBusiness}
                      </p>
                    )}
                  </div>

                  <div className="sm:col-span-2">
                    <label
                      htmlFor="dist-msg"
                      className="block text-xs font-semibold text-[#1D1036] mb-1.5"
                    >
                      Additional Message (Optional)
                    </label>
                    <textarea
                      id="dist-msg"
                      rows={3}
                      value={form.message}
                      onChange={(e) =>
                        setForm({ ...form, message: e.target.value })
                      }
                      placeholder="Share details about your territory, team capacity, or specific questions..."
                      className={inputClass('message')}
                    />
                  </div>
                </div>

                <div className="pt-2 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
                  <p className="text-[11px] text-[#5E5871]">
                    By submitting, you acknowledge our{' '}
                    <Link
                      to="/legal/distributor-agreement"
                      className="text-[#7D3BED] font-semibold underline"
                    >
                      Distributor Agreement
                    </Link>{' '}
                    and{' '}
                    <Link
                      to="/legal/privacy-policy"
                      className="text-[#7D3BED] font-semibold underline"
                    >
                      Privacy Policy
                    </Link>
                    .
                  </p>
                  <button
                    type="submit"
                    disabled={submitting}
                    className="inline-flex items-center justify-center rounded-lg bg-[#1D1036] px-7 py-3 text-sm font-semibold text-white hover:bg-[#6A2BD9] disabled:opacity-60 transition-colors shrink-0"
                  >
                    {submitting ? 'Submitting...' : 'Submit Distributor Enquiry'}
                  </button>
                </div>
              </form>
            )}
          </div>
        </div>
      </section>
    </div>
  );
};
