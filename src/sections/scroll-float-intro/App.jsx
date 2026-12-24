import { Check } from 'lucide-react';
import ScrollFloat from '../../components/ui/ScrollFloat';
import ItalicSweepScrollText from '../../components/ui/italic-sweep-scroll-text';

const GUARANTEES = [
  {
    title: 'Protected',
    text: 'Customer details are confirmed at the counter before any money moves.',
  },
  {
    title: 'Accounted for',
    text: 'Each transaction gets its own reference, so a sale matches a payment.',
  },
  {
    title: 'Clear status',
    text: 'Successful, pending or failed: merchant and customer see the same result.',
  },
  {
    title: 'Charges shown first',
    text: 'The amount and any charge are shown before confirming, and again on the receipt.',
  },
];

export default function App() {
  return (
    <section className="sfi-section" aria-label="Transaction protection and accountability">
      <div className="sfi-backdrop" aria-hidden="true" />
      <div className="sfi-container">
        <ScrollFloat
          effect="float"
          splitBy="chars"
          direction="up"
          order="start"
          fromColor="#7D3BED"
          animationDuration={1}
          ease="back.inOut(2)"
          scrollStart="center bottom+=50%"
          scrollEnd="bottom bottom-=40%"
          stagger={0.025}
          distance={120}
          stretch={2.3}
          smoothing={0.2}
          containerClassName="sfi-heading"
          textClassName="sfi-heading-text"
        >
          Always protected. Always accounted for.
        </ScrollFloat>

        <div className="sfi-rule" aria-hidden="true" />

        <div className="sfi-split">
          {/* Left: Looping animation video */}
          <div className="sfi-left-space" data-slot="left-space">
            <div className="sfi-video-wrap">
              <video
                className="sfi-video"
                src="/videos/animated.mp4"
                autoPlay
                loop
                muted
                playsInline
                preload="auto"
                aria-label="FeonkPay transaction protection animation"
              />
            </div>
          </div>

          {/* Right: ItalicSweep lead + 4 protection pillars */}
          <div className="sfi-paragraph-slot" data-slot="extra-paragraph">
            <ItalicSweepScrollText
              text="Built to [] *bank standards,* so a customer never has to [] doubt a transaction."
              height="132px"
              scrollLength="132px"
              range={[0.06, 0.54, 0.85, 1]}
              smoothing={0.14}
              exit={false}
              sweep
              glyphLoop
              align="left"
              className="sfi-italic-sweep"
            />

            <ul className="sfi-guarantees">
              {GUARANTEES.map((item) => (
                <li className="sfi-guarantee-item" key={item.title}>
                  <span className="sfi-check" aria-hidden="true">
                    <Check size={16} strokeWidth={2.4} />
                  </span>
                  <div className="sfi-guarantee-copy">
                    <h3>{item.title}</h3>
                    <p>{item.text}</p>
                  </div>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </div>
    </section>
  );
}
