import { useEffect, useRef } from 'react'
import cardScanImg from '../assets/card-scan.jpg'
import cardOnboardImg from '../assets/card-onboard.jpg'
import cardPhoneImg from '../assets/card-phone.jpg'

/* Orbital config for the 5 floating cards:
   baseAngleDeg: starting polar angle around center (0° = right, 90° = down)
   radiusX / radiusY: elliptical orbital radii at scroll = 0
   deckX / deckY / deckRot: final stacked deck pose below the headline at scroll = 1 */
const ORBIT_CARDS = [
  {
    id: 'scan',
    baseAngleDeg: -34,
    radiusX: 430,
    radiusY: 255,
    orbitRot: 2,
    deckX: -12,
    deckY: 74,
    deckRot: -9,
    zDeck: 11,
  },
  {
    id: 'onboard',
    baseAngleDeg: 168,
    radiusX: 475,
    radiusY: 225,
    orbitRot: -3,
    deckX: -5,
    deckY: 78,
    deckRot: -4,
    zDeck: 12,
  },
  {
    id: 'charges',
    baseAngleDeg: 32,
    radiusX: 420,
    radiusY: 255,
    orbitRot: 2,
    deckX: 2,
    deckY: 77,
    deckRot: 2,
    zDeck: 13,
  },
  {
    id: 'chart',
    baseAngleDeg: -116,
    radiusX: 395,
    radiusY: 260,
    orbitRot: -2,
    deckX: 7,
    deckY: 81,
    deckRot: 7,
    zDeck: 14,
  },
  {
    id: 'payout',
    baseAngleDeg: 112,
    radiusX: 365,
    radiusY: 265,
    orbitRot: 0,
    deckX: 11,
    deckY: 84,
    deckRot: 11,
    zDeck: 15,
  },
]

const clamp01 = (v) => Math.max(0, Math.min(1, v))
const easeInOutCubic = (t) =>
  t < 0.5 ? 4 * t * t * t : 1 - Math.pow(-2 * t + 2, 3) / 2
const easeOutCubic = (t) => 1 - Math.pow(1 - t, 3)

export default function OrbitalStackHero() {
  const trackRef = useRef(null)
  const headlineRef = useRef(null)
  const cardRefs = useRef([])

  useEffect(() => {
    let rafId = 0
    let currentP = 0
    let targetP = 0

    const updateTarget = () => {
      const track = trackRef.current
      if (!track) return
      const rect = track.getBoundingClientRect()
      const scrollable = Math.max(1, rect.height - window.innerHeight)
      targetP = clamp01(-rect.top / scrollable)
    }

    const tick = () => {
      updateTarget()
      currentP += (targetP - currentP) * 0.14
      if (Math.abs(targetP - currentP) < 0.0004) {
        currentP = targetP
      }

      // Responsive orbital scale so cards always fit viewport cleanly
      const vwScale = Math.min(1, Math.max(0.48, window.innerWidth / 1280))
      const vhScale = Math.min(1, Math.max(0.68, window.innerHeight / 720))
      const spaceScale = Math.min(vwScale, vhScale)

      // Orbit wide around the headline first, then spiral inward as headline lifts
      const orbitT = easeInOutCubic(clamp01(currentP / 0.86))
      const deckT = easeOutCubic(clamp01((currentP - 0.56) / 0.4))
      const headlineLiftT = easeInOutCubic(clamp01((currentP - 0.34) / 0.54))

      const sweepRad = (orbitT * 255 * Math.PI) / 180
      const radiusFactor = 1 - Math.pow(orbitT, 1.45) * 0.94

      if (headlineRef.current) {
        const liftY = -headlineLiftT * (108 * vhScale)
        headlineRef.current.style.transform = `translate3d(0, ${liftY.toFixed(2)}px, 0)`
      }

      ORBIT_CARDS.forEach((cfg, idx) => {
        const el = cardRefs.current[idx]
        if (!el) return

        const theta = (cfg.baseAngleDeg * Math.PI) / 180 + sweepRad
        const orbitX = Math.cos(theta) * cfg.radiusX * radiusFactor * spaceScale
        const orbitY = Math.sin(theta) * cfg.radiusY * radiusFactor * spaceScale

        // Blend seamlessly from spiral endpoint into the exact fanned deck position
        const x = orbitX * (1 - deckT) + cfg.deckX * deckT
        const y = orbitY * (1 - deckT) + cfg.deckY * vhScale * deckT
        const rot = cfg.orbitRot * (1 - deckT) + cfg.deckRot * deckT

        // Scale down from full floating cards to compact stacked deck cards
        const baseCardScale = Math.min(1, Math.max(0.68, window.innerWidth / 1180))
        const targetDeckScale = 0.58 * Math.min(1, Math.max(0.75, window.innerWidth / 1000))
        const scale = baseCardScale * (1 - deckT) + targetDeckScale * deckT

        const behindCenter = Math.hypot(x, y) < 110 && deckT < 0.35
        el.style.zIndex = deckT > 0.45 ? String(cfg.zDeck) : '10'
        el.style.opacity = behindCenter ? '0.92' : '1'
        el.style.transform = `translate3d(${x.toFixed(2)}px, ${y.toFixed(2)}px, 0) rotate(${rot.toFixed(2)}deg) scale(${scale.toFixed(4)})`
      })

      rafId = requestAnimationFrame(tick)
    }

    updateTarget()
    rafId = requestAnimationFrame(tick)
    window.addEventListener('resize', updateTarget)
    return () => {
      cancelAnimationFrame(rafId)
      window.removeEventListener('resize', updateTarget)
    }
  }, [])

  return (
    <section ref={trackRef} className="orbital-scroll-track" aria-label="Payments stack overview">
      <div className="orbital-sticky-stage">
        {/* Soft diffused organic green glows + ultra-subtle orbital guide arcs */}
        <div className="bg-glow bg-glow-tl" aria-hidden="true" />
        <div className="bg-glow bg-glow-bl" aria-hidden="true" />
        <div className="bg-glow bg-glow-tr" aria-hidden="true" />
        <div className="orbital-arc orbital-arc-outer" aria-hidden="true" />
        <div className="orbital-arc orbital-arc-inner" aria-hidden="true" />

        {/* Center Headline */}
        <h1 ref={headlineRef} className="orbital-headline">
          The whole
          <br />
          payments stack,
          <br />
          on one platform.
        </h1>

        {/* 5 Orbiting -> Stacking Cards */}
        <div className="orbital-cards-layer">
          {/* 1. Scan & Pay Lifestyle Card */}
          <article
            ref={(el) => {
              cardRefs.current[0] = el
            }}
            className="stack-card stack-card-photo"
          >
            <img src={cardScanImg} alt="Customer scanning UPI payment" className="stack-card-img" />
            <div className="scan-badges" aria-hidden="true">
              <span className="pay-chip pay-chip-purple">PhonePe</span>
              <span className="pay-chip pay-chip-dark">RuPay</span>
              <span className="pay-chip pay-chip-blue">UPI</span>
            </div>
          </article>

          {/* 2. Welcome Onboard Photo Card */}
          <article
            ref={(el) => {
              cardRefs.current[1] = el
            }}
            className="stack-card stack-card-photo"
          >
            <img src={cardOnboardImg} alt="Merchant onboarded on platform" className="stack-card-img" />
            <div className="onboard-overlay">
              <span className="onboard-pill">Welcome onboard</span>
              <span className="onboard-subpill">Start your global payouts</span>
            </div>
          </article>

          {/* 3. No Hidden Charges Card */}
          <article
            ref={(el) => {
              cardRefs.current[2] = el
            }}
            className="stack-card stack-card-charges"
          >
            <img src={cardPhoneImg} alt="Transparent mobile checkout" className="stack-card-img" />
            <div className="charges-text-top">No Hidden</div>
            <div className="charges-text-bottom">Charges</div>
          </article>

          {/* 4. In-Line Payment Transactions Chart Card */}
          <article
            ref={(el) => {
              cardRefs.current[3] = el
            }}
            className="stack-card stack-card-chart"
          >
            <div className="chart-header">
              <div className="chart-label">
                In-Line Payment
                <br />
                Transactions
              </div>
              <div className="chart-metric">
                <span className="chart-value">2,847</span>
                <span className="chart-delta">+18%</span>
              </div>
            </div>
            <svg className="chart-svg" viewBox="0 0 200 95" fill="none" aria-hidden="true">
              <defs>
                <linearGradient id="txAreaGrad" x1="0" y1="0" x2="0" y2="1">
                  <stop offset="0%" stopColor="#22c55e" stopOpacity="0.48" />
                  <stop offset="100%" stopColor="#22c55e" stopOpacity="0.02" />
                </linearGradient>
              </defs>
              <path
                d="M0 78 C24 72, 38 66, 56 64 C74 62, 82 42, 102 44 C122 46, 134 24, 152 20 C168 16, 182 12, 200 10 L200 95 L0 95 Z"
                fill="url(#txAreaGrad)"
              />
              <path
                d="M0 78 C24 72, 38 66, 56 64 C74 62, 82 42, 102 44 C122 46, 134 24, 152 20 C168 16, 182 12, 200 10"
                stroke="#16a34a"
                strokeWidth="3"
                strokeLinecap="round"
              />
            </svg>
          </article>

          {/* 5. Dark Forest Green Payout Card */}
          <article
            ref={(el) => {
              cardRefs.current[4] = el
            }}
            className="stack-card stack-card-payout"
          >
            <div className="payout-top">
              <div className="payout-user">
                <span className="payout-avatar">A</span>
                <div>
                  <div className="payout-name">Abhishek</div>
                  <div className="payout-tag">Payout Sent</div>
                </div>
              </div>
              <div className="payout-amount">₹1,000.00</div>
            </div>

            <div className="payout-rail">
              <span className="payout-flag" aria-hidden="true">
                🇮🇳
              </span>
              <span className="payout-currency">INR</span>
              <span className="payout-dots" aria-hidden="true">
                • • •
              </span>
              <div className="payout-rails-icons">
                <span className="rail-dot rail-g">G</span>
                <span className="rail-dot rail-p">P</span>
                <span className="rail-dot rail-u">UPI</span>
              </div>
            </div>
          </article>
        </div>
      </div>
    </section>
  )
}
