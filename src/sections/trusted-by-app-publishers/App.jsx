import { CardFan } from '../../components/ui/card-fan';
import TextType from '../../components/ui/text-type';

function SmartToolTile({ title, description, image }) {
  return (
    <div
      style={{
        position: 'absolute',
        inset: 0,
        display: 'flex',
        flexDirection: 'column',
        background: '#ffffff',
        overflow: 'hidden',
      }}
    >
      <div
        style={{
          width: '100%',
          flex: '0 0 56%',
          background: '#F6F4FB',
          overflow: 'hidden',
          borderBottom: '1px solid #EFEAF8',
        }}
      >
        <img
          src={image}
          alt={title}
          draggable={false}
          style={{
            width: '100%',
            height: '100%',
            objectFit: 'cover',
            objectPosition: 'center top',
            display: 'block',
          }}
        />
      </div>
      <div
        style={{
          flex: 1,
          padding: '12px 14px 14px',
          display: 'flex',
          flexDirection: 'column',
          justifyContent: 'center',
          textAlign: 'left',
          gap: '5px',
          background: '#ffffff',
        }}
      >
        <span
          style={{
            fontSize: 'clamp(13px, 1.05vw, 15.5px)',
            fontWeight: 700,
            color: '#1D1036',
            letterSpacing: '-0.02em',
            lineHeight: 1.2,
          }}
        >
          {title}
        </span>
        <span
          style={{
            fontSize: 'clamp(10.5px, 0.78vw, 12px)',
            fontWeight: 400,
            color: '#5E5871',
            lineHeight: 1.4,
          }}
        >
          {description}
        </span>
      </div>
    </div>
  );
}

const SMART_TOOLS = [
  {
    key: 'earnings',
    note: 'Earnings & activity',
    title: 'Earnings and activity',
    description: 'View sales, recent transactions and settlement details in the retailer dashboard.',
    image: '/images/tool-earnings.png',
  },
  {
    key: 'guide',
    note: 'Service guide',
    title: 'Service guide',
    description: 'Find the right service for your counter and what you need to offer it.',
    image: '/images/tool-service-guide.png',
  },
  {
    key: 'receipts',
    note: 'Digital receipts',
    title: 'Digital receipts',
    description: 'Try a sample UPI payment and see how its receipt and reference match a sale.',
    image: '/images/tool-digital-receipts.png',
  },
  {
    key: 'fraud',
    note: 'Fraud protection',
    title: 'Fraud protection',
    description: 'Explore how sample risk flags and unusual transactions are reviewed.',
    image: '/images/tool-fraud-protection.png',
  },
];

// Repeat the 4 tools twice so CardFan's 5-card symmetric arc (-2..+2) stays full on both sides
const items = [0, 1].flatMap((cycle) =>
  SMART_TOOLS.map((tool) => ({
    id: `${tool.key}-${cycle}`,
    note: tool.note,
    label: tool.title,
    content: (
      <SmartToolTile
        title={tool.title}
        description={tool.description}
        image={tool.image}
      />
    ),
  }))
);

export default function App() {
  return (
    <main>
      <section className="trusted" aria-labelledby="trusted-heading">
        <div className="trusted-inner">
          <div className="intro">
            <h2 id="trusted-heading">
              Smart tools for{' '}
              <TextType
                as="span"
                text={['everyday decisions', 'earnings & settlements', 'digital receipts', 'fraud protection']}
                textColors={['#7D3BED']}
                cursorColor="#7D3BED"
                typingSpeed={75}
                pauseDuration={1700}
                deletingSpeed={50}
                deleteMode="backspace"
                typeEffect="fade"
                cursorStyle="bar"
                cursorGlide
                showCursor
                startOnVisible
              />
            </h2>
            <div className="reviews">
              <span className="dot" />
              <span>Find the right services, keep track of payments and review unusual activity.</span>
            </div>
          </div>
          <CardFan
            items={items}
            autoplay
            interval={3400}
            showLikes={false}
            watermark={false}
            background="plain"
            className="fan"
            style={{
              '--bg': 'transparent',
              '--grid': 'transparent',
              '--ink': '#6A2BD9',
              borderRadius: 0,
              WebkitMaskImage: 'linear-gradient(to right, transparent 0%, #000 18%, #000 82%, transparent 100%)',
              maskImage: 'linear-gradient(to right, transparent 0%, #000 18%, #000 82%, transparent 100%)',
            }}
          />
        </div>
      </section>
    </main>
  );
}
