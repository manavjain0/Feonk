import React, { useEffect, useState } from 'react';
import { Outlet, useLocation } from 'react-router-dom';
import { MessageSquare } from 'lucide-react';
import { Navbar } from './Navbar';
import { Footer } from './Footer';

export const PublicLayout: React.FC = () => {
  const { pathname, hash } = useLocation();
  const [showFloatingWa, setShowFloatingWa] = useState(false);

  useEffect(() => {
    const onScroll = () => setShowFloatingWa(window.scrollY > 280);
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  useEffect(() => {
    if (hash) {
      const target = document.getElementById(hash.slice(1));
      if (target) {
        target.scrollIntoView({ behavior: 'smooth' });
        return;
      }
    }
    window.scrollTo({ top: 0, behavior: 'auto' });
  }, [pathname, hash]);

  return (
    <div className="min-h-screen flex flex-col bg-white text-[#1D1036]">
      <Navbar />
      <main className="flex-1 animate-page-enter" key={pathname}>
        <Outlet />
      </main>
      <Footer />

      {/* Subtle Floating WhatsApp Action (appears cleanly after scrolling past hero) */}
      <a
        href="https://wa.me/919329031331?text=Hello%20FeonkPay%20Team%2C%20I%20would%20like%20to%20enquire%20about%20your%20services."
        target="_blank"
        rel="noopener noreferrer"
        aria-label="Contact FeonkPay on WhatsApp"
        className={`pill-btn fixed bottom-5 right-5 z-40 inline-flex items-center gap-2 rounded-full bg-[#1D1036] text-white border border-white/15 px-4 py-2.5 text-xs font-semibold shadow-xl shadow-[#1D1036]/25 hover:bg-[#7D3BED] transition-all duration-300 no-print ${
          showFloatingWa
            ? 'opacity-100 translate-y-0 pointer-events-auto'
            : 'opacity-0 translate-y-3 pointer-events-none'
        }`}
      >
        <MessageSquare className="h-4 w-4 text-[#5ECD9F]" />
        <span className="hidden sm:inline">WhatsApp Support</span>
      </a>
    </div>
  );
};
