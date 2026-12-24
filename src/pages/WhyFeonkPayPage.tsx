import React, { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { AnimatePresence, motion } from 'motion/react';

interface ProcessStep {
  num: number;
  title: string;
  description: string;
}

const STEPS: ProcessStep[] = [
  {
    num: 1,
    title: 'Register your retail counter',
    description:
      'Share your shop name, mobile number, and basic business details online or with a FeonkPay onboarding coordinator to start your partner application.',
  },
  {
    num: 2,
    title: 'Complete KYC & verification',
    description:
      'Submit standard identity and shop verification documents securely. Every partner profile is reviewed against regulated banking and payment partner requirements before activation.',
  },
  {
    num: 3,
    title: 'Activate everyday services',
    description:
      'Enable Aadhaar-enabled cash withdrawal (AePS), Micro ATM, BBPS bill payments, mobile & DTH recharges, domestic money transfers, and travel bookings from one counter dashboard.',
  },
  {
    num: 4,
    title: 'Serve customers with clear receipts',
    description:
      'Show the transaction amount and any applicable charge upfront before confirming, display live status on screen, and hand every customer a unique reference receipt.',
  },
  {
    num: 5,
    title: 'Track settlements & grow daily',
    description:
      'Monitor daily volume, transaction history, and partner settlements in real time—backed by FeonkPay operational support at +91 93290 31331 whenever your counter needs assistance.',
  },
];

export const WhyFeonkPayPage: React.FC = () => {
  const [activeIndex, setActiveIndex] = useState<number>(0);
  const [hoveredIndex, setHoveredIndex] = useState<number | null>(null);
  const [grain, setGrain] = useState<string>('');

  // Exact same 160x160 procedural grain tile used by PushpinTearFooter
  useEffect(() => {
    const c = document.createElement('canvas');
    c.width = 160;
    c.height = 160;
    const g = c.getContext('2d');
    if (!g) return;
    const img = g.createImageData(160, 160);
    let a = 1337 >>> 0;
    const nextRand = () => {
      a = (a + 0x6d2b79f5) >>> 0;
      let t = a;
      t = Math.imul(t ^ (t >>> 15), t | 1);
      t ^= t + Math.imul(t ^ (t >>> 7), t | 61);
      return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
    };
    for (let i = 0; i < img.data.length; i += 4) {
      const v = nextRand() < 0.5 ? 0 : 255;
      img.data[i] = img.data[i + 1] = img.data[i + 2] = v;
      img.data[i + 3] = Math.floor(nextRand() * 46);
    }
    g.putImageData(img, 0, 0);
    setGrain(c.toDataURL());
  }, []);

  return (
    <div
      className="relative w-full min-h-[calc(100vh-76px)] text-white flex flex-col justify-center overflow-hidden"
      style={{ backgroundColor: '#7D3BED' }}
    >
      {/* Matching footer top-edge sheen so page and footer merge seamlessly with zero seam */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0"
        style={{
          background:
            'linear-gradient(90deg, rgba(255,255,255,0.13) 0%, rgba(255,255,255,0.056) 100%)',
        }}
      />
      {/* Matching footer procedural paper grain texture */}
      {grain && (
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0"
          style={{
            backgroundImage: `url(${grain})`,
            backgroundRepeat: 'repeat',
            backgroundSize: '160px 160px',
            opacity: 0.5,
          }}
        />
      )}

      <section className="relative z-10 w-full max-w-[1320px] mx-auto px-6 sm:px-10 lg:px-14 py-14 sm:py-20">
        {/* Top-Left Heading & Intro */}
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
          className="max-w-lg"
        >
          <h1 className="text-4xl sm:text-5xl lg:text-[56px] font-semibold tracking-[-0.03em] text-white leading-[1.08]">
            How It Works
          </h1>
          <p className="mt-4 text-sm sm:text-base leading-relaxed text-white/80">
            Let us walk you through our straightforward onboarding and counter
            workflow—designed for transparency, speed, and everyday reliability
            across every retail shop.
          </p>
        </motion.div>

        {/* Desktop Horizontal Expanding Number Strip */}
        <div
          className="hidden lg:flex items-start gap-7 mt-12 sm:mt-14"
          role="tablist"
          aria-label="How FeonkPay works steps"
        >
          {STEPS.map((step, idx) => {
            const isActive = activeIndex === idx;
            const isHovered = hoveredIndex === idx && !isActive;

            return (
              <motion.button
                key={step.num}
                type="button"
                role="tab"
                aria-selected={isActive}
                onClick={() => setActiveIndex(idx)}
                onMouseEnter={() => setHoveredIndex(idx)}
                onMouseLeave={() => setHoveredIndex(null)}
                initial={{ opacity: 0, y: 24 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{
                  duration: 0.5,
                  delay: 0.08 + idx * 0.07,
                  ease: [0.22, 1, 0.36, 1],
                }}
                style={{
                  flex: isActive ? '3.5 1 0%' : '1 1 0%',
                  transition: 'flex 0.48s cubic-bezier(0.22, 1, 0.36, 1)',
                }}
                className="group relative flex flex-col items-start justify-start text-left pt-6 min-h-[240px] focus-visible:outline-none cursor-pointer overflow-hidden"
              >
                {/* Top Hairline */}
                <span
                  aria-hidden="true"
                  className="block absolute top-0 left-0 right-0 h-[1.5px] transition-colors duration-300"
                  style={{
                    backgroundColor: isActive
                      ? '#FFFFFF'
                      : isHovered
                        ? 'rgba(255, 255, 255, 0.72)'
                        : 'rgba(255, 255, 255, 0.28)',
                  }}
                />

                <div className="flex items-start gap-7 w-full">
                  {/* Giant Number (locked to top, never shifts vertically) */}
                  <span
                    className="shrink-0 font-normal leading-[0.88] tracking-[-0.04em] select-none transition-colors duration-300"
                    style={{
                      fontSize: 'clamp(112px, 11vw, 168px)',
                      color: isActive
                        ? '#FFFFFF'
                        : isHovered
                          ? 'rgba(255, 255, 255, 0.78)'
                          : 'rgba(255, 255, 255, 0.34)',
                    }}
                  >
                    {step.num}
                  </span>

                  {/* Fixed-width text block: never wraps/pushes height, pure smooth fade */}
                  <div
                    aria-hidden={!isActive}
                    className="w-[340px] shrink-0 pt-2 pr-4"
                    style={{
                      opacity: isActive ? 1 : 0,
                      transform: isActive ? 'translateY(0px)' : 'translateY(8px)',
                      transition: isActive
                        ? 'opacity 0.42s ease 0.14s, transform 0.42s ease 0.14s'
                        : 'opacity 0.16s ease 0s, transform 0.16s ease 0s',
                      pointerEvents: isActive ? 'auto' : 'none',
                    }}
                  >
                    <h2 className="text-xl xl:text-[22px] font-semibold tracking-[-0.02em] text-white leading-snug">
                      {step.title}
                    </h2>
                    <p className="mt-3 text-sm xl:text-[15px] leading-[1.65] text-white/85">
                      {step.description}
                    </p>
                  </div>
                </div>
              </motion.button>
            );
          })}
        </div>

        {/* Tablet / Mobile Vertical Accordion with Same Aesthetic */}
        <div className="flex flex-col gap-3 mt-10 lg:hidden">
          {STEPS.map((step, idx) => {
            const isActive = activeIndex === idx;
            return (
              <motion.button
                key={step.num}
                type="button"
                onClick={() => setActiveIndex(idx)}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{
                  duration: 0.45,
                  delay: 0.08 + idx * 0.06,
                  ease: [0.22, 1, 0.36, 1],
                }}
                className="w-full text-left pt-5 pb-3 border-t transition-colors duration-300 focus-visible:outline-none"
                style={{
                  borderColor: isActive
                    ? '#FFFFFF'
                    : 'rgba(255, 255, 255, 0.28)',
                }}
              >
                <div className="flex items-start gap-5">
                  <span
                    className="shrink-0 text-6xl sm:text-7xl font-normal leading-none tracking-[-0.04em] transition-colors duration-300"
                    style={{
                      color: isActive
                        ? '#FFFFFF'
                        : 'rgba(255, 255, 255, 0.36)',
                    }}
                  >
                    {step.num}
                  </span>
                  <div className="flex-1 pt-1">
                    <h2
                      className="text-lg sm:text-xl font-semibold tracking-[-0.015em] transition-colors duration-300"
                      style={{
                        color: isActive
                          ? '#FFFFFF'
                          : 'rgba(255, 255, 255, 0.72)',
                      }}
                    >
                      {step.title}
                    </h2>
                    <AnimatePresence initial={false}>
                      {isActive && (
                        <motion.p
                          initial={{ opacity: 0, height: 0, y: 6 }}
                          animate={{ opacity: 1, height: 'auto', y: 0 }}
                          exit={{ opacity: 0, height: 0, y: -4 }}
                          transition={{
                            duration: 0.32,
                            ease: [0.22, 1, 0.36, 1],
                          }}
                          className="overflow-hidden mt-2 text-sm sm:text-base leading-relaxed text-white/85"
                        >
                          {step.description}
                        </motion.p>
                      )}
                    </AnimatePresence>
                  </div>
                </div>
              </motion.button>
            );
          })}
        </div>

        {/* Bottom-Left Pill Buttons Matched to Purple Background */}
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, delay: 0.45, ease: [0.22, 1, 0.36, 1] }}
          className="mt-12 sm:mt-14 flex flex-wrap items-center gap-3.5"
        >
          <Link
            to="/retailers"
            className="inline-flex items-center justify-center rounded-full px-6 py-2.5 text-sm font-medium text-[#6A2BD9] bg-white border border-white/90 shadow-[inset_0_1px_0_rgba(255,255,255,1),0_6px_18px_rgba(29,16,54,0.18)] hover:bg-[#F5F0FF] transition-all duration-200"
          >
            Become a Retailer
          </Link>
          <Link
            to="/services"
            className="inline-flex items-center justify-center rounded-full px-6 py-2.5 text-sm font-medium text-white border border-white/35 bg-white/15 backdrop-blur-sm shadow-[inset_0_1px_0_rgba(255,255,255,0.28)] hover:bg-white/25 hover:border-white/55 transition-all duration-200"
          >
            Explore Services
          </Link>
        </motion.div>
      </section>
    </div>
  );
};
