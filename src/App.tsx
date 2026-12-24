import { useCallback, useEffect, useState } from 'react';
import { BrowserRouter, Navigate, Route, Routes, useLocation } from 'react-router-dom';
import { SplashScreen } from './components/SplashScreen';
import { SmoothScroll } from './components/SmoothScroll';
import { Navbar } from './components/Navbar';
import { Footer as SiteFooter } from './components/Footer';
import { PublicLayout } from './components/PublicLayout';
import { ToastProvider } from './components/ToastContext';
import { AboutPage } from './pages/AboutPage';
import { ServiceDetailPage } from './pages/ServiceDetailPage';
import ServicePayPage from './sections/servicepay/App.jsx';
import { DistributorsPage } from './pages/DistributorsPage';
import { WhyFeonkPayPage } from './pages/WhyFeonkPayPage';
import { ContactPage } from './pages/ContactPage';
import { FaqPage } from './pages/FaqPage';
import { ResourcesPage } from './pages/ResourcesPage';
import { LegalDocumentPage } from './pages/LegalDocumentPage';
import { PrivacyPolicyPage } from './pages/PrivacyPolicyPage';
import { TermsAndConditionsPage } from './pages/TermsAndConditionsPage';
import { LoginPage } from './pages/LoginPage';
import { ForgotPasswordPage } from './pages/ForgotPasswordPage';
import { RetailerDashboardPage } from './pages/RetailerDashboardPage';
import { DistributorDashboardPage } from './pages/DistributorDashboardPage';

import RevenueosForSubscription from './sections/revenueos-for-subscription/App.jsx';
import './sections/revenueos-for-subscription/style.css';
import ScrollExpandHero from './sections/scroll-expand-hero/App.jsx';
import './sections/scroll-expand-hero/style.css';
import ScrollFloatIntro from './sections/scroll-float-intro/App.jsx';
import './sections/scroll-float-intro/style.css';
import TrustedByAppPublishers from './sections/trusted-by-app-publishers/App.jsx';
import './sections/trusted-by-app-publishers/style.css';
import StatsBand from './components/ui/stats-band';
import { StaggerTestimonials } from './components/ui/stagger-testimonials';
import CustomerSuccessStories from './sections/customer-success-stories/App.jsx';
import './sections/customer-success-stories/style.css';
import IndustryRecognitionAnd from './sections/industry-recognition-and/App.jsx';
import './sections/industry-recognition-and/style.css';
import GlamAiTestimonial from './sections/glam-ai-testimonial/App.jsx';
import './sections/glam-ai-testimonial/style.css';
import AgentWorkspace from './sections/agent-workspace/App.jsx';
import './sections/agent-workspace/style.css';
import CustomerStories from './sections/customer-stories/App.jsx';
import './sections/customer-stories/style.css';
import Footer from './sections/footer/App.jsx';
import './sections/footer/style.css';
import './sober.css';

function CapturedFeonkLanding() {
  return (
    <>
      <Navbar fixed />
      <div className="captured-landing">
        <div className="revenueos-for-subscription-root"><RevenueosForSubscription /></div>
      <div className="scroll-expand-hero-root"><ScrollExpandHero /></div>
      <div className="scroll-float-intro-root"><ScrollFloatIntro /></div>
      <div className="customer-success-stories-root"><CustomerSuccessStories /></div>
      <div className="industry-recognition-and-root"><IndustryRecognitionAnd /></div>
      <div className="glam-ai-testimonial-root"><GlamAiTestimonial /></div>
      <div className="trusted-by-app-publishers-root"><TrustedByAppPublishers /></div>
      <div className="feonk-stats-band-root">
        <StatsBand
          layout="divided"
          title="Feonk in numbers"
          description="Simple, transparent essentials designed for every local retail counter across India."
        />
      </div>
      <div className="feonk-voices-root"><StaggerTestimonials /></div>
      <div className="agent-workspace-root"><AgentWorkspace /></div>
      <div className="customer-stories-root"><CustomerStories /></div>
      <div className="footer-root"><Footer /></div>
      </div>
    </>
  );
}

function ServicesExperiencePage() {
  return (
    <div className="min-h-screen flex flex-col bg-white text-[#1D1036]">
      <Navbar />
      <main className="flex-1">
        <div className="servicepay-page-root">
          <ServicePayPage />
        </div>
      </main>
      <SiteFooter />
    </div>
  );
}

function ContactSupportRoute() {
  return (
    <div className="min-h-screen flex flex-col bg-[#7f3fe6]">
      <Navbar />
      <main className="flex-1">
        <ContactPage />
      </main>
    </div>
  );
}

function ScrollToTopOnRoute() {
  const { pathname } = useLocation();
  useEffect(() => {
    window.scrollTo({ top: 0, left: 0, behavior: 'auto' });
  }, [pathname]);
  return null;
}

export default function App() {
  const [showSplash, setShowSplash] = useState<boolean>(
    () => typeof window !== 'undefined' && window.location.pathname === '/'
  );
  const handleSplashComplete = useCallback(() => setShowSplash(false), []);

  return (
    <ToastProvider>
      <SmoothScroll />
      {showSplash && <SplashScreen onComplete={handleSplashComplete} />}
      <BrowserRouter>
        <ScrollToTopOnRoute />
        <Routes>
          {/* Main FeonkPay Landing Page */}
          <Route path="/" element={<CapturedFeonkLanding />} />

          {/* Interactive Services Page (ServicePay Orbital Stack + Bento) */}
          <Route path="/services" element={<ServicesExperiencePage />} />

          {/* Contact Support Page (standalone without footer) */}
          <Route path="/contact" element={<ContactSupportRoute />} />

          {/* Dedicated Full-Featured FeonkPay Inner Pages */}
          <Route element={<PublicLayout />}>
            <Route path="/about" element={<AboutPage />} />
            <Route path="/services/:slug" element={<ServiceDetailPage />} />
            <Route path="/distributors" element={<DistributorsPage />} />
            <Route path="/why-feonkpay" element={<WhyFeonkPayPage />} />
            <Route path="/faq" element={<FaqPage />} />
            <Route path="/resources" element={<ResourcesPage />} />
            <Route path="/legal/:doc" element={<LegalDocumentPage />} />
            <Route path="/privacy-policy" element={<PrivacyPolicyPage />} />
            <Route path="/terms-and-conditions" element={<TermsAndConditionsPage />} />
          </Route>

          {/* Auth & Role-Based Partner Dashboards */}
          <Route path="/retailers" element={<LoginPage initialMode="up" />} />
          <Route path="/login" element={<LoginPage />} />
          <Route path="/signup" element={<LoginPage initialMode="up" />} />
          <Route path="/forgot-password" element={<ForgotPasswordPage />} />
          <Route path="/dashboard/retailer" element={<RetailerDashboardPage />} />
          <Route path="/dashboard/distributor" element={<DistributorDashboardPage />} />

          <Route path="*" element={<Navigate to="/" replace />} />
        </Routes>
      </BrowserRouter>
    </ToastProvider>
  );
}





