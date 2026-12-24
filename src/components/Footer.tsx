import React from 'react';
import PushpinTearFooter from './ui/pushpin-tear-footer';

const FeonkMark = () => (
  <span style={{ display: 'inline-flex', alignItems: 'center', gap: '0.42em' }}>
    <svg viewBox="0 0 177 171" fill="none" style={{ width: '1.3em', height: '1.25em', display: 'block' }} aria-hidden="true">
      <path
        d="M16 14C12.6863 14 10 16.6863 10 20V157H39V42H73V157H102V114H116C145.823 114 168 92.2 168 64C168 35.8 145.823 14 116 14H16ZM102 42H115C129.359 42 139.5 51.4 139.5 64C139.5 76.6 129.359 86 115 86H102V42Z"
        fill="#FFFFFF"
        fillRule="evenodd"
        clipRule="evenodd"
      />
      <rect x="10" y="74" width="46" height="28" rx="1.5" fill="#5ECD9F" />
    </svg>
    <span style={{ fontWeight: 700, fontSize: '0.88em', letterSpacing: '-0.03em' }}>
      Feonk<span style={{ opacity: 0.85, fontWeight: 600 }}>Pay</span>
    </span>
  </span>
);

export const Footer: React.FC = () => {
  return (
    <div className="w-full no-print" style={{ background: '#7D3BED' }}>
      <PushpinTearFooter
        brand="FeonkPay."
        name="Your Growth, Our Technology"
        logoHref="/"
        logo={<FeonkMark />}
        sheet="#7D3BED"
        paper="#F5F4F8"
        sheetInk="#FFFFFF"
        paperInk="#1D1036"
        seed={23}
        height="100svh"
        fontSans='"Inter", "Manrope", system-ui, sans-serif'
        email="info@feonkpay.com"
        newsletter={{
          label: 'partner updates & platform releases',
          placeholder: 'your@email.com',
        }}
        status={{
          label: 'onboarding retailers & distributors across India',
          href: '/retailers',
        }}
        mark="FP / INDIA"
        timeZone="Asia/Kolkata"
        timeLabel="IST"
        socials={[
          { icon: 'chat', label: 'WhatsApp +91 93290 31331', href: 'https://wa.me/919329031331' },
          { icon: 'globe', label: 'feonkpay.com', href: 'https://feonkpay.com' },
          { icon: 'mail', label: 'Email info@feonkpay.com', href: 'mailto:info@feonkpay.com' },
        ]}
        columns={[
          {
            title: 'platform',
            links: [
              { label: 'Services', href: '/services' },
              { label: 'Retailers', href: '/retailers' },
              { label: 'About Us', href: '/about' },
            ],
            cta: { label: 'services.', href: '/services' },
          },
          {
            title: 'support',
            links: [
              { label: 'Help & FAQs', href: '/faq' },
              { label: 'Partner Login', href: '/login' },
              { label: '+91 93290 31331', href: 'tel:+919329031331' },
            ],
            cta: { label: 'contact.', href: '/contact' },
          },
        ]}
        sideLinks={[
          { icon: 'shield', label: 'privacy', href: '/legal/privacy-policy' },
          { icon: 'doc', label: 'terms', href: '/legal/terms-and-conditions' },
        ]}
        chat={{ label: 'support', href: '/contact' }}
        copyright={`© ${new Date().getFullYear()} FeonkPay (Feonk Payments)`}
        credit="technology platform · regulated partner rails"
        handle={{ label: 'feonkpay.com', href: 'https://feonkpay.com' }}
      />
    </div>
  );
};
