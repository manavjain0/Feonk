/*
 * Card styling: From Uiverse.io by Codewithvinay - https://uiverse.io/Codewithvinay/afraid-dodo-14
 * MIT License, Copyright (c) Codewithvinay (Anonymous)
 */
import React, { useEffect, useRef, useState } from 'react';
import { motion, useInView, useReducedMotion } from 'framer-motion';
import { Carousel_003 } from '../../components/ui/skiper49';
import retailerBg from '../../assets/pinterest-image-a567f832.jpg';
import customerBg from '../../assets/by-manufacturing-our-knitwear-solely-in-.jpg';
import distributorBg from '../../assets/best-wholesale-kurti-market-in-surat-for.jpg';

const cards = [
  {
    title: 'Retailers',
    text: 'Offer withdrawals, transfers, bills and recharges, and track your counter with receipts and references.',
    points: ['Kirana and general stores', 'Mobile and recharge shops', 'Pharmacies and other local shops'],
    gradient: 'linear-gradient(315deg, #ffbc00, #ff0058)',
    image: retailerBg,
  },
  {
    title: 'Distributors',
    text: 'Help retailers in your assigned area get started and keep their outlets running.',
    points: ['Assigned retailer network', 'Onboarding follow-ups', 'Outlet support'],
    gradient: 'linear-gradient(315deg, #5ecd9f, #0b6b4d)',
    image: distributorBg,
  },
  {
    title: 'Customers',
    text: 'Your neighbours, at a counter they already know.',
    points: ['Money is protected and accounted for', 'A status and receipt for every transaction'],
    gradient: 'linear-gradient(315deg, #9973fa, #4e1db3)',
    image: customerBg,
  },
];

const Check = () => (
  <svg viewBox="0 0 16 16" width="16" height="16" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
    <path d="M3 8.5l3.2 3.2L13 4.8" />
  </svg>
);

export default function App() {
  const heading = useRef(null);
  const [revealed, setRevealed] = useState(false);
  const reduceMotion = useReducedMotion();
  const carousel = useRef(null);
  const cardsInView = useInView(carousel, { once: true, amount: 0.3 });
  useEffect(() => {
    const observer = new IntersectionObserver(([entry]) => {
      if (entry.isIntersecting) {
        setRevealed(true);
        observer.disconnect();
      }
    }, { threshold: 0.25 });
    observer.observe(heading.current);
    return () => observer.disconnect();
  }, []);

  return (
    <main>
      <section id="recognition" aria-label="Solutions for everyone">
        <div className="container">
          <div className="heading-wrap">
            <h2 ref={heading}>
              <span className="highlight">Solutions for everyone<span aria-hidden="true" className={`highlight-bar${revealed ? ' revealed' : ''}`}><span className="highlight-fill" /></span></span>
              <span> One network, three kinds of people.</span>
            </h2>
          </div>
          <div ref={carousel}>
          <Carousel_003
            slideWidth={340}
            slideHeight={420}
            showPagination={false}
            loop
            autoplay={false}
            // The loop needs more than 3 slides to fill both sides, so the set is repeated.
            slides={[...cards, ...cards].map((card, index) => ({
              content: (
                <motion.div
                  initial={reduceMotion ? false : { opacity: 0, y: 90, scale: 0.82, rotateX: 28, filter: 'blur(12px)' }}
                  animate={cardsInView ? { opacity: 1, y: 0, scale: 1, rotateX: 0, filter: 'blur(0px)' } : undefined}
                  transition={{ duration: 0.9, delay: 0.15 + (index % cards.length) * 0.18, ease: [0.16, 1, 0.3, 1] }}
                  style={{
                    position: 'relative',
                    width: '100%',
                    height: '100%',
                    padding: '36px 30px 34px',
                    borderRadius: 24,
                    overflow: 'hidden',
                    color: '#fff',
                    display: 'flex',
                    flexDirection: 'column',
                    justifyContent: 'flex-end',
                    background: card.image
                      ? `linear-gradient(180deg, rgba(10,6,24,0) 0%, rgba(10,6,24,0) 38%, rgba(10,6,24,.55) 62%, rgba(10,6,24,.8) 100%), url(${card.image}) center / cover no-repeat`
                      : `linear-gradient(180deg, rgba(10,6,24,0) 0%, rgba(10,6,24,0) 38%, rgba(10,6,24,.4) 62%, rgba(10,6,24,.6) 100%), ${card.gradient}`,
                    boxShadow: '0 24px 50px -20px rgba(29,16,54,.45)',
                  }}
                >
                  <h3 style={{ margin: 0, fontSize: 30, fontWeight: 700, letterSpacing: '-0.02em', color: '#fff', textShadow: '0 1px 12px rgba(0,0,0,.25)' }}>{card.title}</h3>
                  <p style={{ margin: '10px 0 14px', fontSize: 14, lineHeight: 1.35, color: '#fff', textShadow: '0 1px 10px rgba(0,0,0,.25)' }}>{card.text}</p>
                  <ul style={{ margin: 0, padding: 0, listStyle: 'none', display: 'grid', gap: 6 }}>
                    {card.points.map((point) => (
                      <li key={point} style={{ display: 'flex', alignItems: 'flex-start', gap: 8, fontSize: 13, lineHeight: 1.25, color: '#fff', textShadow: '0 1px 8px rgba(0,0,0,.25)' }}>
                        <span style={{ flexShrink: 0, marginTop: 2, display: 'inline-flex' }}><Check /></span>{point}
                      </li>
                    ))}
                  </ul>
                </motion.div>
              ),
            }))}
          />
          </div>
        </div>
      </section>
    </main>
  );
}
