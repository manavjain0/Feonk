import './HeroRings.css';

const RING_RADII = [150, 270, 390, 510, 630, 750, 870, 990, 1110, 1230];

const RINGS = RING_RADII.map((r, index) => {
  const circumference = 2 * Math.PI * r;
  const segments = 6 + index * 2;
  const gap = index === 0 ? 14 : index < 3 ? 16 : 18;
  const dash = circumference / segments - gap;
  const duration = 30 + index * 6;
  const delay = -((index * 5.3) % duration);

  return {
    r,
    dashArray: `${dash.toFixed(2)} ${gap}`,
    duration: `${duration}s`,
    delay: `${delay.toFixed(2)}s`
  };
});

const HeroRings = () => (
  <div className="hero-rings" aria-hidden="true">
    <div className="hero-rings__canvas">
      {RINGS.map(ring => (
        <svg
          key={ring.r}
          className="hero-rings__layer"
          xmlns="http://www.w3.org/2000/svg"
          viewBox="0 0 1600 1600"
          shapeRendering="geometricPrecision"
          style={{
            animationDuration: ring.duration,
            animationDelay: ring.delay
          }}
        >
          <circle
            cx="800"
            cy="800"
            r={ring.r}
            fill="none"
            stroke="rgba(255, 255, 255, 0.46)"
            strokeWidth="1.5"
            strokeLinecap="round"
            strokeDasharray={ring.dashArray}
          />
        </svg>
      ))}
    </div>
  </div>
);

export default HeroRings;
