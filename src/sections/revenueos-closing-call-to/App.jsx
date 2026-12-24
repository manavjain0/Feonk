import React from 'react';

function BrandTile() {
  return (
    <span className="brand-tile" aria-hidden="true" style={{padding:'12px',display:'inline-flex',alignItems:'center',justifyContent:'center'}}>
      <svg viewBox="0 0 177 171" fill="none" style={{width:'100%',height:'100%'}}>
        <path
          d="M16 14C12.6863 14 10 16.6863 10 20V157H39V42H73V157H102V114H116C145.823 114 168 92.2 168 64C168 35.8 145.823 14 116 14H16ZM102 42H115C129.359 42 139.5 51.4 139.5 64C139.5 76.6 129.359 86 115 86H102V42Z"
          fill="#FFFFFF"
          fillRule="evenodd"
          clipRule="evenodd"
        />
        <rect x="10" y="74" width="46" height="28" rx="1.5" fill="#5ECD9F" />
      </svg>
    </span>
  );
}

function AnimatedRing() {
  return (
    <div className="ring-art" aria-hidden="true">
      <img className="plate-ring centered" src="https://assets.21st.dev/42nd/studio/b893547474fd3e727e829905b0e017b558caa569b57e35f93aa5a428d6046aed/assets/plate-ring.svg" alt="" draggable="false"/>
      <img className="ring-ticks centered" src="https://assets.21st.dev/42nd/studio/b893547474fd3e727e829905b0e017b558caa569b57e35f93aa5a428d6046aed/assets/plate-ring-ticks@1x.avif" alt="" draggable="false"/>
      <div className="ring-stage centered">
        <div className="light-band"><div className="light-band-inner"><img className="lit-ticks" src="https://assets.21st.dev/42nd/studio/b893547474fd3e727e829905b0e017b558caa569b57e35f93aa5a428d6046aed/assets/plate-ring-ticks-lit@1x.avif" alt="" draggable="false"/></div></div>
        <div className="light-band"><div className="light-band-inner"><img className="plate-ring-lit centered" src="https://assets.21st.dev/42nd/studio/b893547474fd3e727e829905b0e017b558caa569b57e35f93aa5a428d6046aed/assets/plate-ring-lit.svg" alt="" draggable="false"/></div></div>
      </div>
    </div>
  );
}

export default function App() {
  return (
    <main>
      <section id="banner" aria-labelledby="cta-heading">
        <div className="cta-band">
          <div className="glow" aria-hidden="true">
            <img src="https://assets.21st.dev/42nd/studio/b893547474fd3e727e829905b0e017b558caa569b57e35f93aa5a428d6046aed/assets/cta-glow.avif" alt="" draggable="false"/>
            <div className="glow-fade"/>
          </div>
          <div className="container">
            <div className="cta-card">
              <AnimatedRing/>
              <div className="cta-content">
                <BrandTile/>
                <div className="cta-copy">
                  <h2 id="cta-heading">Your Growth, Our Technology</h2>
                  <p>Transform your retail store into a trusted digital financial service point.<br/>Connect with FeonkPay at +91 93290 31331 or info@feonkpay.com.</p>
                </div>
                <div className="cta-actions">
                  <a className="button primary" href="/retailers">Become a Retailer</a>
                  <a className="button secondary" href="/contact">Contact Support</a>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>
    </main>
  );
}
