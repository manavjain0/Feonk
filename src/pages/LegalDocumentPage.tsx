import React from 'react';
import { Link, useParams } from 'react-router-dom';
import {
  AlertTriangle,
  Calendar,
  FileText,
  Mail,
  Phone,
  Printer,
  ChevronRight,
} from 'lucide-react';
import { getLegalDocument, LEGAL_DOCUMENTS } from '../data/legalDocs';
import { useToast } from '../components/ToastContext';
import { PrivacyPolicyPage } from './PrivacyPolicyPage';
import { TermsAndConditionsPage } from './TermsAndConditionsPage';

export const LegalDocumentPage: React.FC = () => {
  const { doc: slug } = useParams<{ doc: string }>();
  const { showToast } = useToast();

  if (slug === 'privacy-policy') {
    return <PrivacyPolicyPage />;
  }

  if (slug === 'terms-and-conditions') {
    return <TermsAndConditionsPage />;
  }

  const documentData = getLegalDocument(slug ?? 'terms-and-conditions');

  if (!documentData) {
    return (
      <div className="max-w-3xl mx-auto px-4 sm:px-6 py-24 text-center">
        <h1 className="text-2xl font-extrabold text-[#1D1036]">
          Policy Document Not Found
        </h1>
        <p className="mt-2 text-sm text-[#5E5871]">
          Select a valid legal or compliance policy from our Resources library.
        </p>
        <Link
          to="/resources"
          className="mt-6 inline-flex items-center rounded-lg bg-[#1D1036] px-5 py-2.5 text-sm font-semibold text-white hover:bg-[#6A2BD9]"
        >
          Go to Resources &amp; Legal Center
        </Link>
      </div>
    );
  }

  const handlePrint = () => {
    showToast(
      'Preparing Document for Print / PDF',
      'Use your browser print dialog to save as PDF or print a clean copy.',
      'info'
    );
    window.print();
  };

  return (
    <div className="bg-white min-h-screen">
      {/* Clean Corporate Document Header */}
      <section className="bg-[#F7F5FB] border-b border-[#EAE8F3]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 py-10 sm:py-12">
          <nav
            aria-label="Breadcrumb"
            className="flex flex-wrap items-center gap-1.5 text-xs text-[#5E5871] mb-4 no-print"
          >
            <Link to="/" className="hover:text-[#1D1036]">
              Home
            </Link>
            <ChevronRight className="h-3.5 w-3.5 text-slate-400" />
            <Link to="/resources" className="hover:text-[#1D1036]">
              Legal &amp; Compliance
            </Link>
            <ChevronRight className="h-3.5 w-3.5 text-slate-400" />
            <span className="text-[#1D1036] font-semibold">
              {documentData.shortTitle}
            </span>
          </nav>

          <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6">
            <div className="max-w-3xl">
              <div className="flex flex-wrap items-center gap-2.5 mb-3">
                <span className="rounded-md bg-[#1D1036] text-white px-2.5 py-1 text-[11px] font-semibold uppercase tracking-wider">
                  {documentData.category}
                </span>
                <span className="rounded-md border border-[#D8D1EC] bg-white px-2.5 py-1 text-[11px] font-mono text-[#1D1036]">
                  Doc ID: {documentData.documentCode}
                </span>
              </div>
              <h1 className="text-3xl sm:text-4xl font-extrabold text-[#1D1036] tracking-tight">
                {documentData.title}
              </h1>
              <p className="mt-3 text-sm sm:text-base text-[#5E5871] leading-relaxed">
                {documentData.summary}
              </p>

              <div className="mt-5 flex flex-wrap items-center gap-x-6 gap-y-2 text-xs text-[#5E5871]">
                <span className="inline-flex items-center gap-1.5">
                  <Calendar className="h-3.5 w-3.5 text-[#7D3BED]" />
                  <strong className="text-[#1D1036]">Effective Date:</strong>{' '}
                  {documentData.effectiveDate}
                </span>
                <span className="inline-flex items-center gap-1.5">
                  <FileText className="h-3.5 w-3.5 text-[#5ECD9F]" />
                  <strong className="text-[#1D1036]">Last Updated:</strong>{' '}
                  {documentData.lastUpdated}
                </span>
              </div>
            </div>

            <div className="no-print shrink-0">
              <button
                type="button"
                onClick={handlePrint}
                className="inline-flex items-center gap-2 rounded-lg border border-[#D8D1EC] bg-white px-4 py-2.5 text-xs sm:text-sm font-semibold text-[#1D1036] hover:border-[#1D1036] hover:bg-[#ECE8FD]/50 transition-colors"
              >
                <Printer className="h-4 w-4 text-[#7D3BED]" />
                Print / Save PDF
              </button>
            </div>
          </div>
        </div>
      </section>

      {/* Main Legal Body Layout */}
      <section className="py-12 lg:py-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 grid grid-cols-1 lg:grid-cols-12 gap-10">
          {/* Left Sticky Table of Contents & Document Switcher */}
          <aside className="lg:col-span-3 space-y-6 no-print">
            <div className="rounded-xl border border-[#EAE8F3] bg-white p-5 lg:sticky lg:top-24 space-y-6">
              {/* TOC */}
              <div>
                <p className="text-xs font-bold uppercase tracking-wider text-[#5E5871] mb-3">
                  Table of Contents
                </p>
                <ul className="space-y-2 text-xs sm:text-sm">
                  {documentData.sections.map((sec) => (
                    <li key={sec.id}>
                      <a
                        href={`#${sec.id}`}
                        className="flex items-start gap-2 text-[#1D1036] hover:text-[#7D3BED] transition-colors"
                      >
                        <span className="font-bold text-[#7D3BED] font-numeric">
                          {sec.number}.
                        </span>
                        <span>{sec.title}</span>
                      </a>
                    </li>
                  ))}
                </ul>
              </div>

              {/* Switch Document */}
              <div className="pt-5 border-t border-[#EAE8F3]">
                <p className="text-xs font-bold uppercase tracking-wider text-[#5E5871] mb-2.5">
                  All Legal Policies ({LEGAL_DOCUMENTS.length})
                </p>
                <nav className="space-y-1 max-h-72 overflow-y-auto pr-1">
                  {LEGAL_DOCUMENTS.map((doc) => {
                    const active = doc.slug === documentData.slug;
                    return (
                      <Link
                        key={doc.slug}
                        to={`/legal/${doc.slug}`}
                        className={`block rounded-md px-2.5 py-1.5 text-xs font-medium transition-colors ${
                          active
                            ? 'bg-[#ECE8FD] text-[#1D1036] font-bold'
                            : 'text-[#5E5871] hover:bg-[#F7F5FB] hover:text-[#1D1036]'
                        }`}
                      >
                        {doc.shortTitle}
                      </Link>
                    );
                  })}
                </nav>
              </div>
            </div>
          </aside>

          {/* Document Content Column */}
          <article className="lg:col-span-9 print-full space-y-8">
            {/* Important Notice Box */}
            <div className="rounded-xl border border-[#7D3BED]/25 bg-[#ECE8FD]/55 p-5 flex items-start gap-3.5">
              <AlertTriangle className="h-5 w-5 text-[#7D3BED] shrink-0 mt-0.5" />
              <div className="text-sm text-[#1D1036] leading-relaxed">
                <p className="font-bold">Important Notice</p>
                <p className="mt-1 text-xs sm:text-sm text-[#1D1036]">
                  {documentData.importantNotice}
                </p>
              </div>
            </div>

            {/* Numbered Sections */}
            <div className="divide-y divide-slate-200">
              {documentData.sections.map((section) => (
                <section
                  key={section.id}
                  id={section.id}
                  className="py-7 first:pt-2 scroll-mt-24 space-y-4"
                >
                  <h2 className="text-xl font-extrabold text-[#1D1036] flex items-baseline gap-2.5">
                    <span className="text-[#7D3BED] font-numeric">
                      {section.number}.
                    </span>
                    <span>{section.title}</span>
                  </h2>

                  {section.paragraphs.map((para, i) => (
                    <p
                      key={i}
                      className="text-sm sm:text-[15px] text-[#1D1036] leading-7"
                    >
                      {para}
                    </p>
                  ))}

                  {section.bullets && (
                    <ul className="list-disc pl-5 space-y-2 text-sm sm:text-[15px] text-[#1D1036] leading-relaxed">
                      {section.bullets.map((bullet, idx) => (
                        <li key={idx}>{bullet}</li>
                      ))}
                    </ul>
                  )}

                  {section.table && (
                    <div className="overflow-x-auto rounded-xl border border-[#EAE8F3] mt-4">
                      <table className="w-full text-left border-collapse text-xs sm:text-sm min-w-[520px]">
                        <thead>
                          <tr className="bg-[#F7F5FB] border-b border-[#EAE8F3] text-[#1D1036]">
                            {section.table.headers.map((header) => (
                              <th
                                key={header}
                                className="py-3 px-4 font-bold uppercase tracking-wider text-xs"
                              >
                                {header}
                              </th>
                            ))}
                          </tr>
                        </thead>
                        <tbody className="divide-y divide-slate-200">
                          {section.table.rows.map((row, rIdx) => (
                            <tr key={rIdx}>
                              {row.map((cell, cIdx) => (
                                <td
                                  key={cIdx}
                                  className={`py-3.5 px-4 align-top leading-relaxed ${
                                    cIdx === 0
                                      ? 'font-semibold text-[#1D1036] w-1/3'
                                      : 'text-[#5E5871]'
                                  }`}
                                >
                                  {cell}
                                </td>
                              ))}
                            </tr>
                          ))}
                        </tbody>
                      </table>
                    </div>
                  )}
                </section>
              ))}
            </div>

            {/* Official Legal Contact Block */}
            <div className="rounded-xl border border-[#EAE8F3] bg-[#F7F5FB] p-6 space-y-3">
              <h3 className="text-sm font-bold uppercase tracking-wider text-[#1D1036]">
                Policy &amp; Compliance Contact Details
              </h3>
              <p className="text-xs sm:text-sm text-[#5E5871] leading-relaxed">
                For questions regarding this policy, partner compliance, or
                formal grievance redressal, please reach FeonkPay through our
                official channels:
              </p>
              <div className="flex flex-wrap gap-6 pt-1 text-sm font-semibold text-[#1D1036]">
                <a
                  href="mailto:info@feonkpay.com"
                  className="inline-flex items-center gap-2 hover:text-[#7D3BED]"
                >
                  <Mail className="h-4 w-4 text-[#7D3BED]" />
                  info@feonkpay.com
                </a>
                <a
                  href="tel:+919329031331"
                  className="inline-flex items-center gap-2 hover:text-[#7D3BED] font-numeric"
                >
                  <Phone className="h-4 w-4 text-[#5ECD9F]" />
                  +91 93290 31331
                </a>
              </div>
              <p className="text-[11px] text-slate-500 pt-2 border-t border-[#EAE8F3]">
                Legal Governance Note: Policy text is structured for FeonkPay
                corporate operations and should be formally reviewed and updated
                with verified corporate registration particulars (CIN, GSTIN,
                and registered office address) upon official legal publication.
              </p>
            </div>
          </article>
        </div>
      </section>
    </div>
  );
};
