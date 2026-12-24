import { useRef } from 'react';
import { TimelineContent } from '@/components/ui/timeline-animation';

interface CounterVoice {
  initial: string;
  name: string;
  shop: string;
  location: string;
  quote: string;
}

const VOICES: CounterVoice[] = [
  {
    initial: 'R',
    name: 'Ramesh',
    shop: 'Kirana store',
    location: 'Sitapur, Uttar Pradesh',
    quote:
      "My customers don't travel to the city for cash any more, and they leave with a receipt.",
  },
  {
    initial: 'F',
    name: 'Farida',
    shop: 'Mobile shop',
    location: 'Bhagalpur, Bihar',
    quote:
      'I show the status and reference on screen, so nobody doubts a transfer.',
  },
  {
    initial: 'S',
    name: 'Sunil',
    shop: 'General store',
    location: 'Nashik, Maharashtra',
    quote:
      'People who come to pay bills buy their monthly rations too.',
  },
  {
    initial: 'L',
    name: 'Lakshmi',
    shop: 'Stationery shop',
    location: 'Salem, Tamil Nadu',
    quote:
      'I tell customers the charge before they pay. That is why they come back.',
  },
  {
    initial: 'I',
    name: 'Imran',
    shop: 'Medical store',
    location: 'Ajmer, Rajasthan',
    quote:
      'Elderly customers collect their pension here without a queue.',
  },
  {
    initial: 'G',
    name: 'Gurpreet',
    shop: 'Kirana store',
    location: 'Bathinda, Punjab',
    quote:
      'I match references to sales in minutes. No notebook needed.',
  },
  {
    initial: 'M',
    name: 'Meena',
    shop: 'Recharge and photocopy shop',
    location: 'Rewa, Madhya Pradesh',
    quote:
      'Once people trusted me, they came back every month to send money.',
  },
  {
    initial: 'J',
    name: 'Joseph',
    shop: 'General store',
    location: 'Kottayam, Kerala',
    quote:
      'If a payment is pending, I show it honestly instead of saying come back tomorrow.',
  },
];

function AvatarBadge({
  initial,
  tone,
}: {
  initial: string;
  tone: 'light' | 'accent' | 'dark';
}) {
  const styles =
    tone === 'accent'
      ? 'bg-white/15 text-white border border-white/25'
      : tone === 'dark'
        ? 'bg-[#7D3BED]/25 text-[#D8C5FF] border border-[#7D3BED]/40'
        : 'bg-white text-[#7D3BED] border border-[#E6E0F5] shadow-sm';

  return (
    <div
      className={`w-12 h-12 lg:w-14 lg:h-14 rounded-xl flex items-center justify-center font-bold text-lg shrink-0 ${styles}`}
      aria-hidden="true"
    >
      {initial}
    </div>
  );
}

function ClientFeedback() {
  const testimonialRef = useRef<HTMLDivElement>(null);

  const revealVariants = {
    visible: (i: number) => ({
      y: 0,
      opacity: 1,
      filter: 'blur(0px)',
      transition: {
        delay: i * 0.12,
        duration: 0.5,
      },
    }),
    hidden: {
      filter: 'blur(10px)',
      y: -18,
      opacity: 0,
    },
  };

  const [ramesh, farida, sunil, lakshmi, imran, gurpreet, meena, joseph] = VOICES;

  return (
    <div className="w-full bg-white" style={{ isolation: 'isolate' }}>
      <section
        className="relative max-w-[1260px] text-[#1D1036] mx-auto rounded-lg py-16 lg:py-20 bg-white"
        ref={testimonialRef}
        aria-labelledby="voices-from-counter-heading"
      >
        <article className="max-w-screen-md mx-auto text-center space-y-2.5 px-4">
          <TimelineContent
            as="h2"
            className="xl:text-5xl text-3xl font-bold tracking-tight text-[#1D1036]"
            animationNum={0}
            customVariants={revealVariants}
            timelineRef={testimonialRef}
          >
            <span id="voices-from-counter-heading">Voices from the counter</span>
          </TimelineContent>
          <TimelineContent
            as="p"
            className="mx-auto text-base lg:text-lg text-[#5E5871]"
            animationNum={1}
            customVariants={revealVariants}
            timelineRef={testimonialRef}
          >
            What changes when your shop becomes the money point.
          </TimelineContent>
          <TimelineContent
            as="p"
            className="mx-auto text-xs text-[#867F99]"
            animationNum={2}
            customVariants={revealVariants}
            timelineRef={testimonialRef}
          >
            Illustrative stories, shown until our first retailers share their own.
          </TimelineContent>
        </article>

        <div className="lg:grid lg:grid-cols-3 gap-3 flex flex-col w-full lg:py-12 pt-10 pb-8 lg:px-10 px-4">
          {/* Column 1 */}
          <div className="md:flex lg:flex-col lg:space-y-3 h-full lg:gap-0 gap-3">
            <TimelineContent
              animationNum={1}
              customVariants={revealVariants}
              timelineRef={testimonialRef}
              className="lg:flex-[6] flex-[6] flex flex-col justify-between relative bg-[#F6F4FB] text-[#1D1036] overflow-hidden rounded-xl border border-[#E6E0F5] p-6"
            >
              <div className="absolute inset-0 bg-[linear-gradient(to_right,#7d3bed14_1px,transparent_1px),linear-gradient(to_bottom,#7d3bed14_1px,transparent_1px)] bg-[size:48px_52px] [mask-image:radial-gradient(ellipse_80%_55%_at_50%_0%,#000_70%,transparent_110%)] pointer-events-none" />
              <article className="relative z-10 mt-auto flex flex-col justify-between h-full">
                <p className="text-lg lg:text-xl leading-relaxed font-medium text-[#1D1036]">
                  &ldquo;{ramesh.quote}&rdquo;
                </p>
                <div className="flex justify-between items-end pt-8 gap-3">
                  <div>
                    <h3 className="font-semibold lg:text-lg text-base text-[#1D1036]">
                      {ramesh.name} &middot; {ramesh.shop}
                    </h3>
                    <p className="text-sm text-[#5E5871]">{ramesh.location}</p>
                  </div>
                  <AvatarBadge initial={ramesh.initial} tone="light" />
                </div>
              </article>
            </TimelineContent>

            <TimelineContent
              animationNum={2}
              customVariants={revealVariants}
              timelineRef={testimonialRef}
              className="lg:flex-[4] flex-[4] flex flex-col justify-between relative bg-[#7D3BED] text-white overflow-hidden rounded-xl border border-[#6E30DC] p-6"
            >
              <article className="mt-auto">
                <p className="text-base lg:text-lg leading-relaxed">
                  &ldquo;{farida.quote}&rdquo;
                </p>
                <div className="flex justify-between items-end pt-6 gap-3">
                  <div>
                    <h3 className="font-semibold text-base lg:text-lg text-white">
                      {farida.name} &middot; {farida.shop}
                    </h3>
                    <p className="text-sm text-white/80">{farida.location}</p>
                  </div>
                  <AvatarBadge initial={farida.initial} tone="accent" />
                </div>
              </article>
            </TimelineContent>
          </div>

          {/* Column 2 */}
          <div className="lg:h-full md:flex lg:flex-col h-fit lg:space-y-3 lg:gap-0 gap-3">
            {[sunil, lakshmi, imran].map((voice, idx) => (
              <TimelineContent
                key={voice.name}
                animationNum={3 + idx}
                customVariants={revealVariants}
                timelineRef={testimonialRef}
                className="flex-1 flex flex-col justify-between relative bg-[#1D1036] text-white overflow-hidden rounded-xl border border-[#2F1E52] p-6"
              >
                <article className="mt-auto">
                  <p className="2xl:text-base text-sm leading-relaxed text-white/95">
                    &ldquo;{voice.quote}&rdquo;
                  </p>
                  <div className="flex justify-between items-end pt-5 gap-3">
                    <div>
                      <h3 className="font-semibold lg:text-lg text-base text-white">
                        {voice.name} &middot; {voice.shop}
                      </h3>
                      <p className="text-xs lg:text-sm text-[#BDB4D6]">{voice.location}</p>
                    </div>
                    <AvatarBadge initial={voice.initial} tone="dark" />
                  </div>
                </article>
              </TimelineContent>
            ))}
          </div>

          {/* Column 3 */}
          <div className="h-full md:flex lg:flex-col lg:space-y-3 lg:gap-0 gap-3">
            <TimelineContent
              animationNum={6}
              customVariants={revealVariants}
              timelineRef={testimonialRef}
              className="lg:flex-[3] flex-[3] flex flex-col justify-between relative bg-[#7D3BED] text-white overflow-hidden rounded-xl border border-[#6E30DC] p-6"
            >
              <article className="mt-auto">
                <p className="text-sm lg:text-base leading-relaxed">
                  &ldquo;{gurpreet.quote}&rdquo;
                </p>
                <div className="flex justify-between items-end pt-5 gap-3">
                  <div>
                    <h3 className="font-semibold text-base lg:text-lg text-white">
                      {gurpreet.name} &middot; {gurpreet.shop}
                    </h3>
                    <p className="text-xs lg:text-sm text-white/80">{gurpreet.location}</p>
                  </div>
                  <AvatarBadge initial={gurpreet.initial} tone="accent" />
                </div>
              </article>
            </TimelineContent>

            <TimelineContent
              animationNum={7}
              customVariants={revealVariants}
              timelineRef={testimonialRef}
              className="lg:flex-[3] flex-[3] flex flex-col justify-between relative bg-[#1D1036] text-white overflow-hidden rounded-xl border border-[#2F1E52] p-6"
            >
              <article className="mt-auto">
                <p className="text-sm lg:text-base leading-relaxed text-white/95">
                  &ldquo;{meena.quote}&rdquo;
                </p>
                <div className="flex justify-between items-end pt-5 gap-3">
                  <div>
                    <h3 className="font-semibold text-base lg:text-lg text-white">
                      {meena.name} &middot; {meena.shop}
                    </h3>
                    <p className="text-xs lg:text-sm text-[#BDB4D6]">{meena.location}</p>
                  </div>
                  <AvatarBadge initial={meena.initial} tone="dark" />
                </div>
              </article>
            </TimelineContent>

            <TimelineContent
              animationNum={8}
              customVariants={revealVariants}
              timelineRef={testimonialRef}
              className="lg:flex-[4] flex-[4] flex flex-col justify-between relative bg-[#F6F4FB] text-[#1D1036] overflow-hidden rounded-xl border border-[#E6E0F5] p-6"
            >
              <div className="absolute inset-0 bg-[linear-gradient(to_right,#7d3bed14_1px,transparent_1px),linear-gradient(to_bottom,#7d3bed14_1px,transparent_1px)] bg-[size:48px_52px] [mask-image:radial-gradient(ellipse_80%_55%_at_50%_0%,#000_70%,transparent_110%)] pointer-events-none" />
              <article className="relative z-10 mt-auto">
                <p className="text-base lg:text-lg leading-relaxed font-medium text-[#1D1036]">
                  &ldquo;{joseph.quote}&rdquo;
                </p>
                <div className="flex justify-between items-end pt-6 gap-3">
                  <div>
                    <h3 className="font-semibold text-base lg:text-lg text-[#1D1036]">
                      {joseph.name} &middot; {joseph.shop}
                    </h3>
                    <p className="text-sm text-[#5E5871]">{joseph.location}</p>
                  </div>
                  <AvatarBadge initial={joseph.initial} tone="light" />
                </div>
              </article>
            </TimelineContent>
          </div>
        </div>

        <div className="relative border-b-2 border-[#E6E0F5] mt-2 h-10 z-[2] md:w-full w-[90%] mx-auto">
          <div className="w-full h-full relative before:absolute before:-left-2 before:-bottom-2 before:w-4 before:h-4 before:bg-white before:shadow-sm before:border before:border-[#D5CCE8] after:absolute after:-right-2 after:-bottom-2 after:w-4 after:h-4 after:bg-white after:shadow-sm after:border after:border-[#D5CCE8]" />
        </div>
      </section>
    </div>
  );
}

export default ClientFeedback;
