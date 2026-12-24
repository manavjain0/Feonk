const shops = [
  {
    title: 'Kirana stores',
    text: 'Daily-needs shops customers visit every day.',
    image: '/images/hero-retail-banking.jpg',
    alt: 'A customer showing a completed phone payment at a grocery counter',
    position: '60% center',
  },
  {
    title: 'Mobile shops',
    text: 'Counters people already use for recharges.',
    image: '/images/retailer-counter.jpg',
    alt: 'A mobile shop owner holding a card machine behind his counter',
    position: '40% center',
  },
  {
    title: 'Neighbourhood retailers',
    text: 'Medical, stationery, general and other local shops.',
    image: '/images/feonkpay-hero-right.jpg',
    alt: 'A shopkeeper taking a card payment from a customer',
    position: '30% center',
  },
];

export default function App() {
  return (
    <section id="customer-stories" className="mfc" aria-labelledby="mfc-heading">
      <h2 id="mfc-heading">
        Made for the counter
        <br />
        you already run
      </h2>
      <p className="mfc-lead">
        If customers trust your shop with their daily needs, they can trust it with their money.
      </p>
      <div className="mfc-grid">
        {shops.map((shop) => (
          <article className="mfc-card" key={shop.title}>
            <img src={shop.image} alt={shop.alt} loading="lazy" style={{ objectPosition: shop.position }} />
            <h3>{shop.title}</h3>
            <p>{shop.text}</p>
          </article>
        ))}
      </div>
    </section>
  );
}
