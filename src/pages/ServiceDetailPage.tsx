import React from 'react';
import { Link, useParams } from 'react-router-dom';
import {
  ArrowLeft,
  ArrowRight,
  CheckCircle2,
  ShieldAlert,
  Workflow,
} from 'lucide-react';
import { SERVICE_CATEGORIES, SERVICE_DISCLAIMER } from '../data/services';
import { PageHeader } from '../components/PageHeader';
import { ServiceIcon } from '../components/ServiceIcon';

export const ServiceDetailPage: React.FC = () => {
  const { slug } = useParams<{ slug: string }>();
  const service = SERVICE_CATEGORIES.find((item) => item.slug === slug);

  if (!service) {
    return (
      <div className="max-w-3xl mx-auto px-4 sm:px-6 py-24 text-center">
        <h1 className="text-2xl font-extrabold text-[#1D1036]">
          Service Category Not Found
        </h1>
        <p className="mt-3 text-sm text-[#5E5871]">
          The requested service page does not exist. Explore our complete
          directory to view available categories.
        </p>
        <Link
          to="/services"
          className="mt-6 inline-flex items-center gap-2 rounded-lg bg-[#1D1036] px-5 py-2.5 text-sm font-semibold text-white hover:bg-[#6A2BD9]"
        >
          <ArrowLeft className="h-4 w-4" />
          Back to Services Directory
        </Link>
      </div>
    );
  }

  const otherServices = SERVICE_CATEGORIES.filter((s) => s.slug !== service.slug);

  return (
    <div className="bg-white">
      <PageHeader
        eyebrow={`Category ${service.code} · ${service.categoryLabel}`}
        title={service.title}
        description={service.longDescription}
        breadcrumbs={[
          { label: 'Services', to: '/services' },
          { label: service.shortTitle },
        ]}
      >
        <div className="flex flex-wrap gap-3">
          <Link
            to="/retailers"
            className="inline-flex items-center gap-2 rounded-lg bg-white px-5 py-3 text-sm font-semibold text-[#1D1036] hover:bg-[#ECE8FD] transition-colors"
          >
            Apply to Activate Service
            <ArrowRight className="h-4 w-4" />
          </Link>
          <Link
            to="/contact"
            className="inline-flex items-center gap-2 rounded-lg border border-white/25 bg-white/5 px-5 py-3 text-sm font-semibold text-white hover:bg-white/10 transition-colors"
          >
            Speak with Support
          </Link>
        </div>
      </PageHeader>

      <section className="py-14 lg:py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 grid grid-cols-1 lg:grid-cols-12 gap-10">
          {/* Main Column */}
          <div className="lg:col-span-8 space-y-10">
            {/* Sub-services breakdown */}
            <div>
              <h2 className="text-2xl font-extrabold text-[#1D1036] mb-5">
                Capabilities Included in {service.shortTitle}
              </h2>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                {service.subServices.map((sub) => (
                  <div
                    key={sub.name}
                    className="rounded-xl border border-[#EAE8F3] bg-white p-5 hover:border-[#7D3BED]/40 transition-colors"
                  >
                    <div className="flex items-center gap-2.5 mb-2">
                      <CheckCircle2 className="h-4 w-4 text-[#5ECD9F] shrink-0" />
                      <h3 className="text-sm font-bold text-[#1D1036]">
                        {sub.name}
                      </h3>
                    </div>
                    <p className="text-xs sm:text-sm text-[#5E5871] leading-relaxed">
                      {sub.description}
                    </p>
                  </div>
                ))}
              </div>
            </div>

            {/* Operational Workflow */}
            <div className="rounded-2xl border border-[#EAE8F3] bg-[#F7F5FB] p-6 sm:p-8">
              <div className="flex items-center gap-2.5 mb-5">
                <Workflow className="h-5 w-5 text-[#7D3BED]" />
                <h2 className="text-xl font-bold text-[#1D1036]">
                  How {service.shortTitle} Operates at Your Outlet
                </h2>
              </div>
              <ol className="space-y-4">
                {service.operationalWorkflow.map((step, idx) => (
                  <li key={idx} className="flex items-start gap-3.5">
                    <span className="h-7 w-7 rounded-lg bg-[#1D1036] text-white text-xs font-bold flex items-center justify-center shrink-0 font-numeric">
                      {idx + 1}
                    </span>
                    <p className="text-sm text-[#1D1036] leading-relaxed pt-0.5">
                      {step}
                    </p>
                  </li>
                ))}
              </ol>
            </div>

            {/* Retailer Benefits */}
            <div>
              <h2 className="text-xl font-bold text-[#1D1036] mb-4">
                Practical Value for Local Retailers
              </h2>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3.5">
                {service.retailerBenefits.map((benefit) => (
                  <div
                    key={benefit}
                    className="flex items-start gap-2.5 rounded-xl border border-[#EAE8F3] bg-white p-4 text-sm text-[#1D1036]"
                  >
                    <CheckCircle2 className="h-4 w-4 text-[#7D3BED] shrink-0 mt-0.5" />
                    <span>{benefit}</span>
                  </div>
                ))}
              </div>
            </div>

            {/* Compliance Notice */}
            <div className="rounded-xl border border-[#5ECD9F]/40 bg-[#5ECD9F]/10 p-5 flex items-start gap-3.5">
              <ShieldAlert className="h-5 w-5 text-[#9A7426] shrink-0 mt-0.5" />
              <div className="space-y-1.5 text-xs sm:text-sm text-[#1D1036] leading-relaxed">
                <p className="font-bold text-[#1D1036]">
                  Partner Compliance &amp; Eligibility Disclosure
                </p>
                <p>{service.complianceNote}</p>
                <p className="text-xs text-[#5E5871]">{SERVICE_DISCLAIMER}</p>
              </div>
            </div>
          </div>

          {/* Sidebar Navigation */}
          <aside className="lg:col-span-4 space-y-6">
            <div className="rounded-xl border border-[#EAE8F3] bg-[#1D1036] text-white p-6 space-y-4">
              <div className="h-11 w-11 rounded-lg bg-white/10 text-[#5ECD9F] flex items-center justify-center">
                <ServiceIcon name={service.iconName} className="h-5 w-5" />
              </div>
              <h3 className="text-lg font-bold">
                Offer {service.shortTitle} at Your Shop
              </h3>
              <p className="text-xs sm:text-sm text-slate-300 leading-relaxed">
                Submit your retailer registration enquiry to begin structured
                onboarding and KYC review for eligible services.
              </p>
              <Link
                to="/retailers"
                className="w-full inline-flex items-center justify-center gap-2 rounded-lg bg-white px-4 py-2.5 text-sm font-semibold text-[#1D1036] hover:bg-[#ECE8FD] transition-colors"
              >
                Start Retailer Registration
                <ArrowRight className="h-4 w-4" />
              </Link>
            </div>

            <div className="rounded-xl border border-[#EAE8F3] bg-white p-5">
              <h3 className="text-xs font-bold uppercase tracking-wider text-[#5E5871] mb-3">
                Explore Other Services
              </h3>
              <ul className="space-y-1">
                {otherServices.map((item) => (
                  <li key={item.id}>
                    <Link
                      to={`/services/${item.slug}`}
                      className="flex items-center justify-between rounded-lg px-3 py-2 text-sm font-medium text-[#1D1036] hover:bg-[#ECE8FD]/70 hover:text-[#7D3BED] transition-colors"
                    >
                      <span>{item.shortTitle}</span>
                      <ArrowRight className="h-3.5 w-3.5 text-slate-400" />
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
          </aside>
        </div>
      </section>
    </div>
  );
};
