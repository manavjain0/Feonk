import { useEffect, useRef, useState } from 'react';
import { NotchedProjectCard } from '../../components/ui/notched-project-card';

const stories = [
  { tag: 'Kirana stores', image: '/images/hero-retail-banking.jpg', href: '/retailers', text: 'Daily-needs shops customers visit every day.', tags: ['AePS', 'UPI QR', 'Bill pay'], accent: '#e0566c' },
  { tag: 'Mobile shops', image: '/images/retailer-counter.jpg', href: '/retailers', text: 'Counters people already use for recharges.', tags: ['Recharge', 'DTH', 'Micro ATM'], accent: '#3fb98c' },
  { tag: 'Neighbourhood retailers', image: '/images/feonkpay-hero-right.jpg', href: '/retailers', text: 'Medical, stationery, general and other local shops.', tags: ['Cards', 'Transfers', 'Travel'], accent: '#5d86e8' },
];

export default function App() {
  const highlight = useRef(null);
  const [entered, setEntered] = useState(false);
  useEffect(() => {
    const observer = new IntersectionObserver(([entry]) => {
      if (entry.isIntersecting) { setEntered(true); observer.disconnect(); }
    });
    observer.observe(highlight.current);
    return () => observer.disconnect();
  }, []);
  return <main>
    <section id="customer-stories" aria-labelledby="stories-heading">
      <div className="container">
        <header className="intro">
          <h2 id="stories-heading">Made for the counter</h2>
          <h2><span ref={highlight} className="highlight">&nbsp;you already run<span aria-hidden="true" className={`highlight-bar ${entered ? 'entered' : ''}`}><span /></span></span></h2>
          <p>If customers trust your shop with their daily needs, they can trust it with their money.</p>
        </header>
        <div className="stories-grid">
          {stories.map((story, idx) => <NotchedProjectCard
            key={story.tag}
            href={story.href}
            title={story.tag}
            description={story.text}
            image={story.image}
            tags={story.tags}
            accent={story.accent}
            surface="#ffffff"
            parallax={idx === 1 ? 38 : 28}
          />)}
        </div>
      </div>
    </section>
  </main>;
}
