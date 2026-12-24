import React from 'react';
import { Link } from 'react-router-dom';
import { ChevronRight } from 'lucide-react';

interface BreadcrumbItem {
  label: string;
  to?: string;
}

interface PageHeaderProps {
  eyebrow: string;
  title: string;
  description: string;
  breadcrumbs?: BreadcrumbItem[];
  children?: React.ReactNode;
}

export const PageHeader: React.FC<PageHeaderProps> = ({
  eyebrow,
  title,
  description,
  breadcrumbs,
  children,
}) => {
  return (
    <section className="px-4 sm:px-6 pt-6 pb-4 bg-white">
      <div className="relative max-w-7xl mx-auto rounded-[28px] bg-[#1D1036] text-white overflow-hidden px-6 sm:px-10 lg:px-14 py-12 sm:py-16">
        <div className="absolute inset-0 bg-feonk-dark-grid opacity-55 pointer-events-none" />
        <div
          className="absolute inset-0 pointer-events-none"
          style={{
            background:
              'radial-gradient(ellipse 65% 80% at 88% 15%, rgba(125,59,237,0.38), transparent 65%), radial-gradient(circle at 12% 90%, rgba(94,205,159,0.16), transparent 45%)',
          }}
        />
        <div className="relative z-10">
          {breadcrumbs && breadcrumbs.length > 0 && (
            <nav
              aria-label="Breadcrumb"
              className="flex flex-wrap items-center gap-1.5 text-xs text-[#C7BFDC] mb-5"
            >
              <Link to="/" className="hover:text-white transition-colors">
                Home
              </Link>
              {breadcrumbs.map((crumb, idx) => (
                <React.Fragment key={idx}>
                  <ChevronRight className="h-3.5 w-3.5 text-[#8A80A7]" />
                  {crumb.to ? (
                    <Link
                      to={crumb.to}
                      className="hover:text-white transition-colors"
                    >
                      {crumb.label}
                    </Link>
                  ) : (
                    <span className="text-white font-semibold">{crumb.label}</span>
                  )}
                </React.Fragment>
              ))}
            </nav>
          )}

          <div className="max-w-3xl animate-hero-rise">
            <p className="inline-flex items-center gap-2 rounded-full bg-white/10 border border-white/15 px-3.5 py-1 text-xs font-semibold uppercase tracking-[0.11em] text-[#5ECD9F] mb-4">
              <span className="h-1.5 w-1.5 rounded-full bg-[#5ECD9F]" />
              {eyebrow}
            </p>
            <h1 className="text-3xl sm:text-4xl lg:text-[44px] font-bold tracking-[-0.035em] leading-[1.12] text-white">
              {title}
            </h1>
            <p className="mt-4 text-base sm:text-lg text-[#D5CEE8] leading-relaxed">
              {description}
            </p>
            {children && <div className="mt-7">{children}</div>}
          </div>
        </div>
      </div>
    </section>
  );
};
