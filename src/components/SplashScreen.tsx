import React, { useEffect } from 'react';
import './SplashScreen.css';

interface SplashScreenProps {
  onComplete: () => void;
}

const WORDMARK_CHARS = 'FeonkPay'.split('');

export const SplashScreen: React.FC<SplashScreenProps> = ({ onComplete }) => {
  useEffect(() => {
    const reduce =
      typeof window !== 'undefined' &&
      window.matchMedia('(prefers-reduced-motion: reduce)').matches;

    if (reduce) {
      onComplete();
      return;
    }

    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';

    // Stage lifts 3.0s -> 4.0s, trailing purple curtain lifts 3.14s -> 4.14s
    const unlockTimer = window.setTimeout(() => {
      document.body.style.overflow = prevOverflow;
    }, 3200);

    const doneTimer = window.setTimeout(() => {
      onComplete();
    }, 4250);

    return () => {
      window.clearTimeout(unlockTimer);
      window.clearTimeout(doneTimer);
      document.body.style.overflow = prevOverflow;
    };
  }, [onComplete]);

  return (
    <div className="fp-intro-root" role="presentation" aria-label="FeonkPay Intro">
      <div className="fp-intro-stage">
        <div className="fp-intro-glow" aria-hidden="true" />
        <div className="fp-intro-glow fp-intro-g2" aria-hidden="true" />

        <div className="fp-intro-bgtxt fp-intro-t1" aria-hidden="true">
          <span>FEONKPAY</span>
          <span>भरोसा</span>
          <span>TRUST THAT MOVES</span>
        </div>
        <div className="fp-intro-bgtxt fp-intro-t2" aria-hidden="true">
          <span>ਭਰੋਸਾ</span>
          <span>FEONKPAY</span>
          <span>বিশ্বাস</span>
        </div>

        <div className="fp-intro-lockup">
          <svg className="fp-intro-mark" viewBox="0 0 72 70" aria-label="FeonkPay logo">
            <circle className="fp-intro-ring" cx="36" cy="35" r="30" />
            <circle className="fp-intro-ring fp-intro-r2" cx="36" cy="35" r="30" />
            <path className="fp-intro-s fp-intro-s1" pathLength={100} d="M6 0V70" />
            <path className="fp-intro-s fp-intro-s2" pathLength={100} d="M0 6H48A18 18 0 0 1 48 42H34" />
            <path className="fp-intro-s fp-intro-s3" pathLength={100} d="M34 0V70" />
            <rect className="fp-intro-teal" x="0" y="28" width="20" height="14" />
          </svg>

          <div className="fp-intro-word">
            <div className="fp-intro-row">
              <b className="fp-intro-wm" aria-label="FeonkPay">
                {WORDMARK_CHARS.map((char, idx) => (
                  <span
                    key={idx}
                    aria-hidden="true"
                    className={idx >= 5 ? 'fp-intro-p' : undefined}
                    style={{ '--fp-i': idx } as React.CSSProperties}
                  >
                    {char}
                  </span>
                ))}
              </b>
            </div>
            <div className="fp-intro-tag">Your Growth, Our Technology</div>
          </div>
        </div>
      </div>

      <div className="fp-intro-curtain" aria-hidden="true" />
    </div>
  );
};
