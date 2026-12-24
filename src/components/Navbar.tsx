import React, { useEffect, useLayoutEffect, useRef, useState } from 'react';
import {
  ChevronDown,
  Menu,
  Phone,
  X,
} from 'lucide-react';
import { BrandLogo } from './BrandLogo';
import {
  LANGUAGES,
  applyLanguageAndReload,
  getSavedLanguage,
} from '../lib/language';

type NavItem = { label: string; href: string };

const NAV_ITEMS: NavItem[] = [
  { label: 'Services', href: '/services' },
  { label: 'How it works', href: '/why-feonkpay' },
  { label: 'About', href: '/about' },
  { label: 'FAQ', href: '/faq' },
  { label: 'Contact us', href: '/contact' },
];

const WHATSAPP_URL =
  'https://wa.me/919329031331?text=Hello%20FeonkPay%20Team%2C%20I%20would%20like%20to%20enquire%20about%20becoming%20a%20retailer.';

const IndiaFlag: React.FC = () => (
  <svg width="24" height="18" viewBox="0 0 24 18" aria-hidden="true" className="rounded-[2px] shrink-0">
    <rect width="24" height="6" fill="#FF9933" />
    <rect y="6" width="24" height="6" fill="#FFFFFF" />
    <rect y="12" width="24" height="6" fill="#138808" />
    <circle cx="12" cy="9" r="2" fill="none" stroke="#000080" strokeWidth="0.8" />
    <circle cx="12" cy="9" r="0.5" fill="#000080" />
  </svg>
);

export const Navbar: React.FC<{ fixed?: boolean }> = ({ fixed = false }) => {
  const [hovered, setHovered] = useState<string | null>(null);
  const [langOpen, setLangOpen] = useState(false);
  const [lang, setLang] = useState<string>(() => getSavedLanguage());
  const [mobileOpen, setMobileOpen] = useState(false);
  const [indicator, setIndicator] = useState({ left: 0, width: 0, opacity: 0 });

  const headerRef = useRef<HTMLElement | null>(null);
  const listRef = useRef<HTMLUListElement | null>(null);

  const currentPath = typeof window !== 'undefined' ? window.location.pathname : '/';
  const isActive = (item: NavItem) =>
    item.href === '/services'
      ? currentPath.startsWith('/services')
      : currentPath === item.href;

  const closeAll = () => {
    setHovered(null);
    setLangOpen(false);
    setMobileOpen(false);
  };

  useEffect(() => {
    const onOutside = (e: MouseEvent) => {
      if (headerRef.current && !headerRef.current.contains(e.target as Node)) {
        setHovered(null);
        setLangOpen(false);
      }
    };
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') closeAll();
    };
    document.addEventListener('mousedown', onOutside);
    document.addEventListener('keydown', onKey);
    return () => {
      document.removeEventListener('mousedown', onOutside);
      document.removeEventListener('keydown', onKey);
    };
  }, []);

  useEffect(() => {
    if (!mobileOpen) return;
    const prev = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    return () => {
      document.body.style.overflow = prev;
    };
  }, [mobileOpen]);

  // Sliding hover pill behind desktop links
  useLayoutEffect(() => {
    const index = NAV_ITEMS.findIndex((i) => i.label === hovered);
    const el = listRef.current?.querySelectorAll<HTMLElement>(':scope > li')[index];
    if (el) setIndicator({ left: el.offsetLeft, width: el.offsetWidth, opacity: 1 });
    else setIndicator((v) => ({ ...v, opacity: 0 }));
  }, [hovered]);

  const enter = (item: NavItem) => {
    setHovered(item.label);
    setLangOpen(false);
  };
  const leaveList = () => {
    setHovered(null);
  };

  const linkBase =
    'relative z-10 inline-flex items-center gap-1 h-9 px-2.5 text-[14px] font-normal whitespace-nowrap transition-colors';

  return (
    <header
      ref={headerRef}
      className={`${fixed ? 'fixed top-0 inset-x-0' : 'sticky top-0'} z-[60] w-full no-print`}
      style={{
        fontFamily:
          '"IBM Plex Sans", "Segoe UI", Calibri, -apple-system, BlinkMacSystemFont, sans-serif',
      }}
    >
      {/* Thin soft-lavender top strip */}
      <div className="h-1.5 w-full bg-[#E6DEFC]" aria-hidden="true" />

      {mobileOpen && (
        <div
          className="lg:hidden fixed inset-0 top-[62px] bg-[#1D1036]/30 backdrop-blur-[2px] animate-fade-in-fast"
          onClick={closeAll}
        />
      )}

      <div className="relative bg-white">
        <div className="mx-auto w-full max-w-[1320px] px-5 sm:px-8 h-14 lg:h-[60px] flex items-center gap-4 lg:gap-6">
          {/* Logo */}
          <a
            href="/"
            aria-label="FeonkPay Home"
            className="shrink-0 whitespace-nowrap rounded-lg focus:outline-none focus-visible:ring-2 focus-visible:ring-[#7D3BED]/40"
            style={{ textDecoration: 'none' }}
          >
            <BrandLogo variant="dark" size="md" showTagline />
          </a>

          {/* Desktop navigation — sits right next to the logo */}
          <nav className="hidden lg:block" aria-label="Primary Navigation">
            <ul ref={listRef} className="relative flex items-center" onMouseLeave={leaveList}>
              <span
                aria-hidden="true"
                className="absolute top-1/2 -translate-y-1/2 h-9 rounded-full bg-[#7D3BED]/[0.08] pointer-events-none transition-[left,width,opacity] duration-300 ease-[cubic-bezier(0.22,1,0.36,1)]"
                style={indicator}
              />
              {NAV_ITEMS.map((item) => {
                const active = isActive(item);
                return (
                  <li key={item.label} className="relative" onMouseEnter={() => enter(item)}>
                    <a
                      href={item.href}
                      onFocus={() => enter(item)}
                      className={`${linkBase} ${active ? 'text-[#7D3BED]' : 'text-[#1D1036]'}`}
                      style={{ textDecoration: 'none' }}
                    >
                      {item.label}
                    </a>
                  </li>
                );
              })}
            </ul>
          </nav>

          {/* Desktop right cluster: language · Login · CTA */}
          <div className="hidden lg:flex items-center gap-2.5 ml-auto shrink-0">
            <div className="relative">
              <button
                type="button"
                aria-expanded={langOpen}
                aria-label="Select language"
                onClick={() => {
                  setLangOpen((v) => !v);
                  setHovered(null);
                }}
                className="inline-flex items-center gap-1.5 h-9 px-2 rounded-lg hover:bg-[#7D3BED]/[0.06] transition-colors"
              >
                <IndiaFlag />
                <ChevronDown
                  className={`h-4 w-4 text-[#1D1036] transition-transform duration-200 ${
                    langOpen ? 'rotate-180' : ''
                  }`}
                />
              </button>
              {langOpen && (
                <div className="notranslate absolute right-0 top-full mt-3 w-48 rounded-2xl border border-[#EAE8F3] bg-white p-1.5 shadow-[0_24px_56px_rgba(29,16,54,0.12)] animate-dropdown">
                  {LANGUAGES.map((l) => (
                    <button
                      key={l.code}
                      type="button"
                      onClick={() => {
                        setLang(l.code);
                        setLangOpen(false);
                        applyLanguageAndReload(l.code);
                      }}
                      className={`w-full text-left rounded-lg px-3 py-2 text-[13px] font-medium transition-colors ${
                        lang === l.code
                          ? 'bg-[#ECE8FD] text-[#7D3BED] font-semibold'
                          : 'text-[#1D1036] hover:bg-[#F7F5FB]'
                      }`}
                    >
                      {l.label}
                    </button>
                  ))}
                </div>
              )}
            </div>

            <a
              href="/login"
              className="inline-flex items-center justify-center h-9 rounded-lg border border-[#7D3BED] bg-white px-4 text-[14px] font-medium text-[#7D3BED] hover:bg-[#F7F5FB] transition-colors whitespace-nowrap"
              style={{ textDecoration: 'none' }}
            >
              Login
            </a>

            <a
              href="/retailers"
              className="pill-btn inline-flex items-center justify-center h-9 rounded-lg bg-[#7D3BED] px-4 text-[14px] font-medium text-white hover:bg-[#6A2BD9] whitespace-nowrap"
              style={{ textDecoration: 'none' }}
            >
              Become a retailer
            </a>
          </div>

          {/* Mobile controls */}
          <div className="flex lg:hidden items-center gap-2 ml-auto">
            <a
              href="/retailers"
              className="hidden sm:inline-flex items-center justify-center h-10 rounded-lg bg-[#7D3BED] px-4 text-[13px] font-medium text-white whitespace-nowrap"
              style={{ textDecoration: 'none' }}
            >
              Become a retailer
            </a>
            <button
              type="button"
              onClick={() => {
                setMobileOpen((v) => !v);
              }}
              aria-label={mobileOpen ? 'Close navigation menu' : 'Open navigation menu'}
              aria-expanded={mobileOpen}
              aria-controls="mobile-nav"
              className="inline-flex items-center justify-center h-10 w-10 rounded-lg border border-[#EAE8F3] bg-white text-[#1D1036]"
            >
              {mobileOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
            </button>
          </div>
        </div>

        {/* Mobile drawer */}
        {mobileOpen && (
          <nav
            id="mobile-nav"
            aria-label="Mobile Navigation"
            className="lg:hidden absolute inset-x-0 top-full h-[calc(100dvh-62px)] overflow-hidden bg-white animate-dropdown"
          >
            <div className="absolute inset-0 overflow-y-auto px-5 py-4 flex flex-col">
              <ul className="divide-y divide-[#EAE8F3]">
                {NAV_ITEMS.map((item) => (
                  <li key={item.label}>
                    <a
                      href={item.href}
                      className="block py-4 text-[17px] text-[#1D1036]"
                      style={{ textDecoration: 'none' }}
                    >
                      {item.label}
                    </a>
                  </li>
                ))}
                <li>
                  <a
                    href="/contact"
                    className="block py-4 text-[17px] text-[#1D1036]"
                    style={{ textDecoration: 'none' }}
                  >
                    Contact Us
                  </a>
                </li>
              </ul>

              <div className="notranslate pt-5">
                <p className="text-xs font-semibold uppercase tracking-wider text-[#5E5871] mb-2">
                  Language
                </p>
                <div className="flex flex-wrap gap-2">
                  {LANGUAGES.map((l) => (
                    <button
                      key={l.code}
                      type="button"
                      onClick={() => {
                        setLang(l.code);
                        setMobileOpen(false);
                        applyLanguageAndReload(l.code);
                      }}
                      className={`rounded-lg px-3 py-1.5 text-xs font-medium border transition-colors ${
                        lang === l.code
                          ? 'bg-[#ECE8FD] border-[#7D3BED]/30 text-[#7D3BED] font-semibold'
                          : 'bg-white border-[#EAE8F3] text-[#1D1036]'
                      }`}
                    >
                      {l.label}
                    </button>
                  ))}
                </div>
              </div>

              <div className="mt-auto pt-6 pb-6 space-y-3">
                <div className="grid grid-cols-2 gap-3">
                  <a
                    href="/login"
                    className="flex items-center justify-center h-12 rounded-lg border border-[#7D3BED] bg-white text-[15px] font-medium text-[#7D3BED]"
                    style={{ textDecoration: 'none' }}
                  >
                    Login
                  </a>
                  <a
                    href="/retailers"
                    className="flex items-center justify-center h-12 rounded-lg bg-[#7D3BED] text-[15px] font-medium text-white"
                    style={{ textDecoration: 'none' }}
                  >
                    Become a retailer
                  </a>
                </div>
                <div className="flex items-center justify-between text-[13px] text-[#5E5871] pt-1">
                  <a
                    href="tel:+919329031331"
                    className="inline-flex items-center gap-1.5"
                    style={{ textDecoration: 'none', color: 'inherit' }}
                  >
                    <Phone className="h-3.5 w-3.5" />
                    <strong className="font-semibold text-[#1D1036] font-numeric">
                      +91 93290 31331
                    </strong>
                  </a>
                  <a
                    href={WHATSAPP_URL}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="font-semibold text-[#17663E]"
                    style={{ textDecoration: 'none' }}
                  >
                    WhatsApp
                  </a>
                </div>
              </div>
            </div>
          </nav>
        )}
      </div>
    </header>
  );
};
