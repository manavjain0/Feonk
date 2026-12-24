import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import {
  AlertTriangle,
  ArrowRight,
  BookOpen,
  FileText,
  HelpCircle,
  Layers,
  Scale,
  ShieldCheck,
  Store,
  Users,
} from 'lucide-react';
import { PageHeader } from '../components/PageHeader';
import { LEGAL_DOCUMENTS } from '../data/legalDocs';

type GuideTab =
  | 'help-center'
  | 'retailer-guide'
  | 'distributor-guide'
  | 'service-info'
  | 'security-guidelines'
  | 'important-notices';

const GUIDE_TABS: {
  id: GuideTab;
  title: string;
  subtitle: string;
  icon: React.ComponentType<{ className?: string }>;
}[] = [
  {
    id: 'help-center',
    title: 'Help Center',
    subtitle: 'Support channels, ticket etiquette & quick links',
    icon: HelpCircle,
  },
  {
    id: 'retailer-guide',
    title: 'Retailer Guide',
    subtitle: 'Counter readiness, KYC checklist & daily operations',
    icon: Store,
  },
  {
    id: 'distributor-guide',
    title: 'Distributor Guide',
    subtitle: 'Territory ethics, merchant onboarding & oversight',
    icon: Users,
  },
  {
    id: 'service-info',
    title: 'Service Information',
    subtitle: 'Partner dependencies & activation rules',
    icon: Layers,
  },
  {
    id: 'security-guidelines',
    title: 'Security Guidelines',
    subtitle: 'Credential hygiene & anti-fraud counter checklist',
    icon: ShieldCheck,
  },
  {
    id: 'important-notices',
    title: 'Important Notices',
    subtitle: 'Official platform disclosures & customer advisories',
    icon: AlertTriangle,
  },
];

export const ResourcesPage: React.FC = () => {
  const [activeTab, setActiveTab] = useState<GuideTab>('help-center');

  return (
    <div className="bg-white">
      <PageHeader
        eyebrow="Resources & Documentation"
        title="Partner Guides, Security Standards & Legal Documentation"
        description="Structured documentation designed to help retailers, distributors, and customers operate transparently and safely on the FeonkPay platform."
        breadcrumbs={[{ label: 'Resources' }]}
      />

      {/* Document-Style Interactive Reader */}
      <section className="py-14 lg:py-16 border-b border-[#EAE8F3]/80">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 grid grid-cols-1 lg:grid-cols-12 gap-8">
          {/* Left Guide Navigation */}
          <aside className="lg:col-span-4 space-y-2">
            <p className="text-xs font-bold uppercase tracking-wider text-[#5E5871] px-1 mb-2">
              Documentation Library
            </p>
            {GUIDE_TABS.map((tab) => {
              const Icon = tab.icon;
              const isActive = activeTab === tab.id;
              return (
                <button
                  key={tab.id}
                  type="button"
                  onClick={() => setActiveTab(tab.id)}
                  className={`w-full text-left rounded-xl border p-4 flex items-start gap-3.5 transition-all ${
                    isActive
                      ? 'border-[#7D3BED] bg-[#ECE8FD]/60 shadow-sm'
                      : 'border-[#EAE8F3] bg-white hover:bg-[#F7F5FB]'
                  }`}
                >
                  <div
                    className={`h-9 w-9 rounded-lg flex items-center justify-center shrink-0 ${
                      isActive
                        ? 'bg-[#1D1036] text-white'
                        : 'bg-[#F7F5FB] text-[#7D3BED]'
                    }`}
                  >
                    <Icon className="h-4 w-4" />
                  </div>
                  <div>
                    <p className="text-sm font-bold text-[#1D1036]">
                      {tab.title}
                    </p>
                    <p className="text-xs text-[#5E5871] mt-0.5">
                      {tab.subtitle}
                    </p>
                  </div>
                </button>
              );
            })}
          </aside>

          {/* Right Document Content */}
          <div className="lg:col-span-8">
            <div className="rounded-2xl border border-[#EAE8F3] bg-white p-6 sm:p-9 shadow-sm space-y-6">
              {activeTab === 'help-center' && (
                <>
                  <div className="pb-5 border-b border-[#EAE8F3]">
                    <span className="text-xs font-bold uppercase tracking-wider text-[#7D3BED]">
                      Resource 01
                    </span>
                    <h2 className="mt-1 text-2xl font-extrabold text-[#1D1036]">
                      FeonkPay Help Center
                    </h2>
                    <p className="mt-2 text-sm text-[#5E5871]">
                      Official support channels and structured troubleshooting
                      steps for partners and end customers.
                    </p>
                  </div>
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <div className="rounded-xl bg-[#F7F5FB] border border-[#EAE8F3] p-5">
                      <p className="text-xs font-bold uppercase text-[#7D3BED]">
                        Direct Helpline &amp; WhatsApp
                      </p>
                      <p className="mt-1 text-lg font-extrabold text-[#1D1036] font-numeric">
                        +91 93290 31331
                      </p>
                      <p className="mt-1.5 text-xs text-[#5E5871]">
                        Available for onboarding guidance, service queries, and
                        support ticket tracking.
                      </p>
                    </div>
                    <div className="rounded-xl bg-[#F7F5FB] border border-[#EAE8F3] p-5">
                      <p className="text-xs font-bold uppercase text-[#5ECD9F]">
                        Support &amp; Escalation Email
                      </p>
                      <p className="mt-1 text-lg font-extrabold text-[#1D1036]">
                        info@feonkpay.com
                      </p>
                      <p className="mt-1.5 text-xs text-[#5E5871]">
                        Include your reference ID, date, and service name for
                        faster reconciliation.
                      </p>
                    </div>
                  </div>
                  <div className="space-y-2.5 text-sm text-[#1D1036] leading-relaxed">
                    <h3 className="font-bold text-[#1D1036]">
                      Before Raising a Transaction Support Ticket
                    </h3>
                    <ul className="list-disc pl-5 space-y-1.5 text-[#5E5871]">
                      <li>
                        Verify the current status in your Portal Transactions
                        log before retrying a pending transaction.
                      </li>
                      <li>
                        Keep the FeonkPay Reference ID / UTR number and
                        transaction timestamp ready.
                      </li>
                      <li>
                        Allow standard partner bank clearing windows for
                        timed-out debit auto-reversals.
                      </li>
                    </ul>
                  </div>
                  <div className="pt-2 flex flex-wrap gap-3">
                    <Link
                      to="/faq"
                      className="inline-flex items-center gap-1.5 rounded-lg bg-[#1D1036] px-4 py-2.5 text-xs font-semibold text-white hover:bg-[#6A2BD9]"
                    >
                      Search Full FAQ Library
                      <ArrowRight className="h-3.5 w-3.5" />
                    </Link>
                    <Link
                      to="/contact"
                      className="inline-flex items-center gap-1.5 rounded-lg border border-[#D8D1EC] px-4 py-2.5 text-xs font-semibold text-[#1D1036] hover:bg-[#F7F5FB]"
                    >
                      Open Contact Desk
                    </Link>
                  </div>
                </>
              )}

              {activeTab === 'retailer-guide' && (
                <>
                  <div className="pb-5 border-b border-[#EAE8F3]">
                    <span className="text-xs font-bold uppercase tracking-wider text-[#7D3BED]">
                      Resource 02
                    </span>
                    <h2 className="mt-1 text-2xl font-extrabold text-[#1D1036]">
                      Retailer Operations Guide
                    </h2>
                    <p className="mt-2 text-sm text-[#5E5871]">
                      Practical readiness checklist for setting up and running a
                      transparent retail financial service counter.
                    </p>
                  </div>
                  <ol className="space-y-4 text-sm text-[#1D1036]">
                    {[
                      {
                        t: '1. Counter Readiness',
                        d: 'Ensure a stable internet connection, an updated browser on desktop or mobile, and clear counter display of customer service hours.',
                      },
                      {
                        t: '2. Certified Hardware Only',
                        d: 'For AePS or Micro ATM services, procure only partner-approved registered biometric scanners (RD-service enabled) or certified PCI Micro ATM devices.',
                      },
                      {
                        t: '3. Transparent Customer Confirmation',
                        d: 'Always read back beneficiary bank details, biller consumer IDs, and transaction amounts before finalizing submission.',
                      },
                      {
                        t: '4. Mandatory Digital Receipts',
                        d: 'Provide every customer with a printed or digital confirmation showing the Reference ID, amount, and transaction status.',
                      },
                    ].map((step) => (
                      <li
                        key={step.t}
                        className="rounded-xl border border-[#EAE8F3] bg-[#F7F5FB]/60 p-4"
                      >
                        <p className="font-bold text-[#1D1036]">{step.t}</p>
                        <p className="mt-1 text-xs sm:text-sm text-[#5E5871] leading-relaxed">
                          {step.d}
                        </p>
                      </li>
                    ))}
                  </ol>
                </>
              )}

              {activeTab === 'distributor-guide' && (
                <>
                  <div className="pb-5 border-b border-[#EAE8F3]">
                    <span className="text-xs font-bold uppercase tracking-wider text-[#7D3BED]">
                      Resource 03
                    </span>
                    <h2 className="mt-1 text-2xl font-extrabold text-[#1D1036]">
                      Distributor Network Guide
                    </h2>
                    <p className="mt-2 text-sm text-[#5E5871]">
                      Standards for regional merchant sourcing, ethical
                      representation, and ongoing retailer mentorship.
                    </p>
                  </div>
                  <div className="space-y-4 text-sm text-[#5E5871] leading-relaxed">
                    <p>
                      Distributors serve as local operational mentors across
                      their assigned districts. High-trust financial networks
                      depend on quality merchant selection rather than
                      unverified signups.
                    </p>
                    <ul className="list-disc pl-5 space-y-2 text-[#1D1036]">
                      <li>
                        Visit and verify that every referred retailer maintains
                        a genuine, operating commercial counter.
                      </li>
                      <li>
                        Explain clearly that FeonkPay is a technology platform
                        working with regulated partners—never market outlets as
                        bank branches.
                      </li>
                      <li>
                        Never quote guaranteed monthly incomes or unauthorized
                        commission promises.
                      </li>
                      <li>
                        Assist newly activated retailers during their initial
                        transactions and guide them on grievance and AML
                        protocols.
                      </li>
                    </ul>
                  </div>
                </>
              )}

              {activeTab === 'service-info' && (
                <>
                  <div className="pb-5 border-b border-[#EAE8F3]">
                    <span className="text-xs font-bold uppercase tracking-wider text-[#7D3BED]">
                      Resource 04
                    </span>
                    <h2 className="mt-1 text-2xl font-extrabold text-[#1D1036]">
                      Service Information &amp; Activation Matrix
                    </h2>
                    <p className="mt-2 text-sm text-[#5E5871]">
                      Understanding how individual service modules are enabled
                      and governed.
                    </p>
                  </div>
                  <div className="overflow-x-auto rounded-xl border border-[#EAE8F3]">
                    <table className="w-full text-left border-collapse text-xs sm:text-sm">
                      <thead>
                        <tr className="bg-[#1D1036] text-white">
                          <th className="py-3 px-4">Service Module</th>
                          <th className="py-3 px-4">Prerequisite</th>
                          <th className="py-3 px-4">Execution Layer</th>
                        </tr>
                      </thead>
                      <tbody className="divide-y divide-slate-200">
                        <tr>
                          <td className="py-3 px-4 font-semibold text-[#1D1036]">
                            AePS &amp; Aadhaar Pay
                          </td>
                          <td className="py-3 px-4 text-[#5E5871]">
                            Retailer KYC + Certified RD Biometric Device
                          </td>
                          <td className="py-3 px-4 text-[#5E5871]">
                            Regulated Banking Partner
                          </td>
                        </tr>
                        <tr>
                          <td className="py-3 px-4 font-semibold text-[#1D1036]">
                            Micro ATM
                          </td>
                          <td className="py-3 px-4 text-[#5E5871]">
                            Retailer KYC + Approved Micro ATM Terminal
                          </td>
                          <td className="py-3 px-4 text-[#5E5871]">
                            Acquiring Partner Network
                          </td>
                        </tr>
                        <tr>
                          <td className="py-3 px-4 font-semibold text-[#1D1036]">
                            DMT &amp; Digital Payments
                          </td>
                          <td className="py-3 px-4 text-[#5E5871]">
                            Merchant KYC &amp; Underwriting Approval
                          </td>
                          <td className="py-3 px-4 text-[#5E5871]">
                            Regulated Payment / Remittance Partner
                          </td>
                        </tr>
                        <tr>
                          <td className="py-3 px-4 font-semibold text-[#1D1036]">
                            BBPS &amp; Recharges
                          </td>
                          <td className="py-3 px-4 text-[#5E5871]">
                            Verified Retailer Account
                          </td>
                          <td className="py-3 px-4 text-[#5E5871]">
                            BBPOU / Operator Aggregator
                          </td>
                        </tr>
                        <tr>
                          <td className="py-3 px-4 font-semibold text-[#1D1036]">
                            Travel &amp; Insurance
                          </td>
                          <td className="py-3 px-4 text-[#5E5871]">
                            Service-Specific Partner Eligibility / Certification
                          </td>
                          <td className="py-3 px-4 text-[#5E5871]">
                            Authorized Travel / Licensed Insurance Partner
                          </td>
                        </tr>
                      </tbody>
                    </table>
                  </div>
                </>
              )}

              {activeTab === 'security-guidelines' && (
                <>
                  <div className="pb-5 border-b border-[#EAE8F3]">
                    <span className="text-xs font-bold uppercase tracking-wider text-[#5ECD9F]">
                      Resource 05
                    </span>
                    <h2 className="mt-1 text-2xl font-extrabold text-[#1D1036]">
                      Security &amp; Fraud Prevention Guidelines
                    </h2>
                    <p className="mt-2 text-sm text-[#5E5871]">
                      Mandatory hygiene practices protecting retailers,
                      distributors, and local customers.
                    </p>
                  </div>
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    {[
                      {
                        t: 'Never Share Credentials',
                        d: 'Do not share portal passwords, MPINs, or OTPs with callers, technicians, or unofficial WhatsApp numbers.',
                      },
                      {
                        t: 'Physical Customer Presence',
                        d: 'Biometric AePS transactions must only be performed with the actual account holder present at your counter.',
                      },
                      {
                        t: 'Avoid Remote Access Apps',
                        d: 'Never install screen-sharing applications at the request of unverified callers claiming to resolve failed transactions.',
                      },
                      {
                        t: 'Verify Official Domain',
                        d: 'Always check that your browser URL is https://feonkpay.com before signing in or resetting credentials.',
                      },
                    ].map((card) => (
                      <div
                        key={card.t}
                        className="rounded-xl border border-[#EAE8F3] bg-[#F7F5FB] p-4"
                      >
                        <p className="text-sm font-bold text-[#1D1036]">
                          {card.t}
                        </p>
                        <p className="mt-1 text-xs text-[#5E5871] leading-relaxed">
                          {card.d}
                        </p>
                      </div>
                    ))}
                  </div>
                </>
              )}

              {activeTab === 'important-notices' && (
                <>
                  <div className="pb-5 border-b border-[#EAE8F3]">
                    <span className="text-xs font-bold uppercase tracking-wider text-[#5ECD9F]">
                      Resource 06
                    </span>
                    <h2 className="mt-1 text-2xl font-extrabold text-[#1D1036]">
                      Important Public Notices &amp; Advisories
                    </h2>
                  </div>
                  <div className="space-y-4">
                    <div className="rounded-xl border border-[#5ECD9F]/40 bg-[#5ECD9F]/10 p-5">
                      <p className="text-sm font-bold text-[#1D1036]">
                        1. Official Communication Channels Only
                      </p>
                      <p className="mt-1.5 text-xs sm:text-sm text-[#1D1036] leading-relaxed">
                        Official FeonkPay communications are conducted solely
                        via <strong>https://feonkpay.com</strong>, email{' '}
                        <strong>info@feonkpay.com</strong>, and official phone /
                        WhatsApp <strong>+91 93290 31331</strong>. Be cautious
                        of lookalike domains or unauthorized intermediaries.
                      </p>
                    </div>
                    <div className="rounded-xl border border-[#EAE8F3] bg-[#F7F5FB] p-5">
                      <p className="text-sm font-bold text-[#1D1036]">
                        2. Regulated Partner Model Reminder
                      </p>
                      <p className="mt-1.5 text-xs sm:text-sm text-[#5E5871] leading-relaxed">
                        FeonkPay does not accept deposits or operate as a bank.
                        Regulated financial services are delivered strictly
                        through approved partner institutions subject to
                        applicable Indian regulations.
                      </p>
                    </div>
                  </div>
                </>
              )}
            </div>
          </div>
        </div>
      </section>

      {/* Complete Legal & Policy Directory */}
      <section className="py-16 bg-[#F7F5FB]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6">
          <div className="flex items-center gap-2.5 mb-2">
            <Scale className="h-5 w-5 text-[#7D3BED]" />
            <p className="text-xs font-bold uppercase tracking-[0.14em] text-[#7D3BED]">
              Legal, Compliance &amp; Trust Center
            </p>
          </div>
          <h2 className="text-2xl sm:text-3xl font-extrabold text-[#1D1036] mb-8">
            Published Corporate Policies &amp; Partner Agreements
          </h2>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
            {LEGAL_DOCUMENTS.map((doc) => (
              <Link
                key={doc.slug}
                to={`/legal/${doc.slug}`}
                className="group rounded-xl border border-[#EAE8F3] bg-white p-5 hover:border-[#7D3BED] hover:shadow-md transition-all flex flex-col justify-between"
              >
                <div>
                  <div className="flex items-center justify-between gap-2 mb-3">
                    <span className="inline-flex items-center gap-1.5 text-[11px] font-semibold text-[#7D3BED] bg-[#ECE8FD] px-2.5 py-0.5 rounded-md">
                      <FileText className="h-3 w-3" />
                      {doc.category}
                    </span>
                    <span className="text-[11px] font-mono text-slate-400">
                      {doc.documentCode}
                    </span>
                  </div>
                  <h3 className="text-base font-bold text-[#1D1036] group-hover:text-[#7D3BED]">
                    {doc.title}
                  </h3>
                  <p className="mt-1.5 text-xs text-[#5E5871] leading-relaxed">
                    {doc.summary}
                  </p>
                </div>
                <div className="mt-4 pt-3 border-t border-slate-100 flex items-center justify-between text-xs">
                  <span className="text-slate-400">
                    Updated {doc.lastUpdated}
                  </span>
                  <span className="font-semibold text-[#7D3BED] inline-flex items-center gap-1">
                    Read
                    <BookOpen className="h-3.5 w-3.5" />
                  </span>
                </div>
              </Link>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
};
