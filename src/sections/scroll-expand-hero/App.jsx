import { useState } from 'react';
import ScrollExpand from './ScrollExpand';
import BlurText from './BlurText';
import HeroRings from './HeroRings';
import aadhaarGif from './assets/mobile-wallet.gif';
import transferGif from './assets/phone-contact.gif';
import billGif from './assets/bill.gif';
import mobileGif from './assets/mobile.gif';
import flightGif from './assets/airplane.gif';

const SERVICE_LOGOS = [
  { label: 'Aadhaar cash withdrawals', icon: mobileGif },
  { label: 'Money transfers', icon: aadhaarGif },
  { label: 'Bill payments', icon: billGif },
  { label: 'Mobile recharges', icon: transferGif },
  { label: 'Flight bookings', icon: flightGif }
];

export default function ScrollExpandHero() {
  const [revealed, setRevealed] = useState(false);

  return (
    <ScrollExpand
      customMedia={<HeroRings />}
      alt="Product hero"
      logoSrc="/scroll-hero-logo.png"
      logoAlt="FP logo"
      startShape="circle"
      endWidth={86}
      endHeight={82}
      endRadius={36}
      mediaZoom={1.15}
      scrollDistance={1.2}
      smoothing={0.18}
      overlayScrim={0.18}
      onRevealChange={setRevealed}
      useWindowScroll
    >
      <div className="service-logos-row" aria-label="Services">
        {SERVICE_LOGOS.map((item, idx) => (
          <div className="service-logo-item" key={item.label} style={{ '--delay': `${idx * 0.06}` }}>
            <div className="service-logo-tile">
              <img src={item.icon} alt={item.label} draggable={false} />
            </div>
            {revealed ? (
              <BlurText
                text={item.label}
                effect="blur"
                animateBy="words"
                direction="bottom"
                staggerFrom="start"
                trigger="load"
                delay={60 + idx * 45}
                stepDuration={0.44}
                blur={5}
                distance={16}
                className="service-logo-label"
              />
            ) : (
              <span className="service-logo-label service-logo-label--hidden" aria-hidden="true">{item.label}</span>
            )}
          </div>
        ))}
      </div>
    </ScrollExpand>
  );
}
