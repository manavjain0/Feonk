import React from 'react';

export const AboutPage: React.FC = () => {
  return (
    <div
      className="w-full text-[#1D1036]"
      style={{ backgroundColor: '#F3F4F6' }}
    >
      {/* Top Centered Header & Intro */}
      <section className="pt-14 sm:pt-20 pb-10 sm:pb-12 px-5 sm:px-8">
        <div className="max-w-3xl mx-auto text-center">
          <h1 className="text-5xl sm:text-6xl lg:text-7xl font-extrabold tracking-tight text-[#6A2BD9] leading-[1.08]">
            About Us
          </h1>
          <p className="mt-7 sm:mt-8 text-base sm:text-lg leading-[1.78] text-[#2A223D] font-normal">
            FeonkPay (Feonk Payments) empowers local retailers, kirana stores,
            mobile shops, and regional distributors across India to become
            trusted digital financial service points. Through one streamlined
            technology platform, neighbourhood counters can offer assisted
            banking, bill payments, recharges, domestic money transfers, and
            everyday digital payment services with clear receipts and
            transparent status tracking. FeonkPay provides technology
            interfaces, onboarding coordination, and operational support, while
            regulated banking and payment partners process all applicable
            financial transactions.
          </p>
        </div>
      </section>

      {/* 3-Column Collage with Overlapping Center Card */}
      <section className="px-5 sm:px-8">
        <div className="max-w-5xl mx-auto grid grid-cols-1 md:grid-cols-3 gap-6 sm:gap-8 items-start">
          {/* Left Tall Rounded Image */}
          <div className="w-full h-[320px] sm:h-[400px] lg:h-[440px] rounded-[24px] overflow-hidden shadow-sm bg-white">
            <img
              src="/images/retailer-counter.jpg"
              alt="Local FeonkPay retailer counter serving customers"
              className="w-full h-full object-cover object-center"
            />
          </div>

          {/* Center Column: Call Now + Overlapping Framed Image */}
          <div className="flex flex-col items-center">
            <div className="py-5 sm:py-8 text-center">
              <p className="text-lg sm:text-xl font-normal text-[#1D1036] leading-snug">
                Call Now.
              </p>
              <a
                href="tel:+919329031331"
                className="mt-1 inline-block text-lg sm:text-xl font-medium text-[#1D1036] hover:text-[#6A2BD9] transition-colors tracking-tight"
              >
                +91 93290 31331
              </a>
            </div>

            {/* Overlapping Card with Thick Background-Colored Cutout Frame */}
            <div
              className="relative z-20 w-full h-[320px] sm:h-[380px] lg:h-[410px] rounded-[34px] overflow-hidden md:-mb-[165px] lg:-mb-[185px]"
              style={{
                border: '14px solid #F3F4F6',
                backgroundColor: '#F3F4F6',
              }}
            >
              <img
                src="/images/hero-retail-banking.jpg"
                alt="Digital financial transaction at a neighbourhood retail store"
                className="w-full h-full object-cover object-center rounded-[20px]"
              />
            </div>
          </div>

          {/* Right Tall Rounded Image */}
          <div className="w-full h-[320px] sm:h-[400px] lg:h-[440px] rounded-[24px] overflow-hidden shadow-sm bg-white">
            <img
              src="/images/feonkpay-hero-right.jpg"
              alt="FeonkPay technology and merchant network support"
              className="w-full h-full object-cover object-center"
            />
          </div>
        </div>
      </section>

      {/* Bottom Full-Width Panoramic Image */}
      <section className="relative z-10 mt-6 md:mt-8 w-full h-[280px] sm:h-[380px] lg:h-[460px] overflow-hidden">
        <img
          src="/images/financial-inclusion.jpg"
          alt="Financial inclusion and digital banking access across India"
          className="w-full h-full object-cover object-center"
        />
      </section>
    </div>
  );
};
