import React, { useMemo, useState } from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight, CheckCircle2, Info, Search } from 'lucide-react';
import { SERVICE_CATEGORIES, SERVICE_DISCLAIMER } from '../data/services';
import { PageHeader } from '../components/PageHeader';
import { ServiceIcon } from '../components/ServiceIcon';
import { Reveal } from '../components/Reveal';

export const ServicesPage: React.FC = () => {
  const [selectedLabel, setSelectedLabel] = useState<string>('All');
  const [query, setQuery] = useState('');

  const categoryLabels = useMemo(
    () => ['All', ...SERVICE_CATEGORIES.map((s) => s.categoryLabel)],
    []
  );

  const filteredServices = useMemo(() => {
    const q = query.trim().toLowerCase();
    return SERVICE_CATEGORIES.filter((service) => {
      const matchesCat =
        selectedLabel === 'All' || service.categoryLabel === selectedLabel;
      if (!matchesCat) return false;
      if (!q) return true;
      return (
        service.title.toLowerCase().includes(q) ||
        service.shortDescription.toLowerCase().includes(q) ||
        service.subServices.some(
          (sub) =>
            sub.name.toLowerCase().includes(q) ||
            sub.description.toLowerCase().includes(q)
        )
      );
    });
  }, [selectedLabel, query]);

  return (
    <div className="bg-white">
      <PageHeader
        eyebrow="Services Directory"
        title="Complete Digital Financial & Retail Service Suite"
        description="Explore all nine partner-powered service categories available on the FeonkPay platform—from assisted banking and domestic remittances to utility bill payments, recharges, travel, and insurance."
        breadcrumbs={[{ label: 'Services' }]}
      />

      {/* Filter & Search Bar */}
      <section className="border-b border-[#EAE8F3] bg-[#F7F5FB] sticky top-[72px] z-30">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 py-4 flex flex-col lg:flex-row lg:items-center justify-between gap-4">
          <div className="flex items-center gap-2 overflow-x-auto pb-1 lg:pb-0">
            {categoryLabels.map((label) => (
              <button
                key={label}
                type="button"
                onClick={() => setSelectedLabel(label)}
                className={`whitespace-nowrap rounded-full px-4 py-2 text-xs font-semibold transition-all ${
                  selectedLabel === label
                    ? 'bg-[#7D3BED] text-white shadow-sm'
                    : 'bg-white border border-[#EAE8F3] text-[#1D1036] hover:border-[#7D3BED]'
                }`}
              >
                {label}
              </button>
            ))}
          </div>

          <div className="relative w-full lg:w-72 shrink-0">
            <Search className="h-4 w-4 text-slate-400 absolute left-3.5 top-1/2 -translate-y-1/2" />
            <input
              type="text"
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              placeholder="Search AePS, BBPS, FASTag, QR..."
              aria-label="Search services"
              className="w-full rounded-lg border border-[#D8D1EC] bg-white pl-10 pr-4 py-2 text-sm text-[#1D1036] placeholder:text-slate-400 focus:border-[#7D3BED] focus:outline-none focus:ring-2 focus:ring-[#7D3BED]/20"
            />
          </div>
        </div>
      </section>

      {/* Services Grid */}
      <section className="py-14 lg:py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6">
          {filteredServices.length === 0 ? (
            <div className="rounded-xl border border-[#EAE8F3] bg-[#F7F5FB] p-12 text-center">
              <p className="text-base font-bold text-[#1D1036]">
                No matching services found
              </p>
              <p className="mt-1.5 text-sm text-[#5E5871]">
                Try clearing your search filter or exploring all nine service
                categories.
              </p>
              <button
                type="button"
                onClick={() => {
                  setQuery('');
                  setSelectedLabel('All');
                }}
                className="mt-4 rounded-lg bg-[#1D1036] px-4 py-2 text-xs font-semibold text-white hover:bg-[#6A2BD9]"
              >
                Reset Filters
              </button>
            </div>
          ) : (
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              {filteredServices.map((service) => (
                <Reveal key={service.id}>
                  <article className="bento-hover h-full rounded-3xl border border-[#EAE8F3] bg-white p-6 flex flex-col justify-between hover:border-[#7D3BED]/50 hover:shadow-[0_18px_40px_rgba(29,16,54,0.07)]">
                    <div>
                      <div className="flex items-center justify-between gap-2 mb-5">
                        <div className="h-12 w-12 rounded-xl bg-[#ECE8FD] text-[#7D3BED] flex items-center justify-center">
                          <ServiceIcon name={service.iconName} className="h-6 w-6" />
                        </div>
                        <span className="inline-flex items-center gap-1.5 rounded-md bg-[#F7F5FB] border border-[#EAE8F3] px-2.5 py-1 text-[11px] font-semibold text-[#1D1036]">
                          <span className="text-[#7D3BED] font-bold">
                            {service.code}.
                          </span>
                          {service.categoryLabel}
                        </span>
                      </div>

                      <h2 className="text-xl font-bold text-[#1D1036]">
                        {service.title}
                      </h2>
                      <p className="mt-2 text-sm text-[#5E5871] leading-relaxed">
                        {service.shortDescription}
                      </p>

                      {/* Sub-services list */}
                      <div className="mt-5 pt-4 border-t border-slate-100">
                        <p className="text-[11px] font-bold uppercase tracking-wider text-[#5E5871] mb-2.5">
                          Included Capabilities ({service.subServices.length})
                        </p>
                        <ul className="space-y-1.5">
                          {service.subServices.map((sub) => (
                            <li
                              key={sub.name}
                              className="flex items-center gap-2 text-xs font-medium text-[#1D1036]"
                            >
                              <CheckCircle2 className="h-3.5 w-3.5 text-[#5ECD9F] shrink-0" />
                              <span>{sub.name}</span>
                            </li>
                          ))}
                        </ul>
                      </div>
                    </div>

                    <div className="mt-6 pt-4 border-t border-slate-100 flex items-center justify-between">
                      <Link
                        to={`/services/${service.slug}`}
                        className="pill-btn inline-flex items-center gap-1.5 rounded-full bg-[#7D3BED] px-4 py-2.5 text-xs font-semibold text-white hover:bg-[#6A2BD9]"
                      >
                        Explore Service
                        <ArrowRight className="h-3.5 w-3.5" />
                      </Link>
                      <Link
                        to="/retailers"
                        className="text-xs font-semibold text-[#7D3BED] hover:text-[#1D1036]"
                      >
                        Enquire
                      </Link>
                    </div>
                  </article>
                </Reveal>
              ))}
            </div>
          )}

          {/* Mandatory Service Availability Disclaimer */}
          <div className="mt-12 rounded-xl border border-[#7D3BED]/20 bg-[#ECE8FD]/60 p-5 sm:p-6 flex items-start gap-3.5">
            <Info className="h-5 w-5 text-[#7D3BED] shrink-0 mt-0.5" />
            <div className="text-sm text-[#1D1036] leading-relaxed">
              <p className="font-bold">Service Eligibility &amp; Partner Activation Notice</p>
              <p className="mt-1 text-xs sm:text-sm text-[#1D1036]">
                {SERVICE_DISCLAIMER}
              </p>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
};
