import React,{useEffect,useRef} from 'react';

const routes={
  journey:'/services',
  ab:'/services/bbps-bill-payments',
  target:'/services/money-transfer',
  price:'/services/recharge',
  ai:'/retailers',
};

function Arrow(){return <span className="corner"><svg viewBox="0 0 12 12"><path d="M3 9L9 3M9 7V3H5"/></svg></span>}

function Card({type,title,description,children}){
  return (
    <a className={'card '+type} href={routes[type]} onPointerMove={e=>{const r=e.currentTarget.getBoundingClientRect();e.currentTarget.style.setProperty('--mx',`${e.clientX-r.left}px`);e.currentTarget.style.setProperty('--my',`${e.clientY-r.top}px`)}}>
      <div className="surface"><div className="art" aria-hidden="true">{children}</div></div>
      <div className="caption"><p>{title}</p><p>{description}</p></div>
      <Arrow/>
    </a>
  );
}

function Pixels(){
  const ref=useRef(null);
  useEffect(()=>{
    const c=ref.current,ctx=c.getContext('2d');let timer,values=[],visible=false;
    const draw=()=>{
      if(!visible||document.hidden){timer=setTimeout(draw,180);return;}
      let w=c.clientWidth,h=c.clientHeight;
      if(c.width!==w||c.height!==h){c.width=w;c.height=h;values=[]}
      ctx.clearRect(0,0,w,h);
      for(let x=0,i=0;x<w;x+=8)for(let y=0;y<h;y+=8,i++){
        if(values[i]===undefined||Math.random()<.02)values[i]=Math.random()*.4;
        ctx.fillStyle=`rgba(255,255,255,${values[i]})`;
        ctx.fillRect(x,y,1.8,1.8);
      }
      timer=setTimeout(draw,85);
    };
    const io=new IntersectionObserver(([e])=>{visible=e.isIntersecting},{rootMargin:'120px'});
    io.observe(c);
    draw();
    return()=>{clearTimeout(timer);io.disconnect()};
  },[]);
  return <canvas ref={ref} className="pixels"/>;
}

function Phone({variant}){
  return (
    <div className={'phone '+variant}>
      <div className="screen">
        {variant==='fitness'?(
          <>
            <img className="phone-photo" src="/images/hero-retail-banking.jpg" alt="Retail banking counter"/>
            <div className="fitness-content">
              <h3>FeonkPay<br/>Retail Counter</h3>
              <small>◉ Assisted AePS &amp; Micro ATM<br/>◉ Regulated Partner Rails</small>
              <div className="plan selected"><i/><span>AePS Cash<small>Biometric RD</small></span><b>₹3,500</b><em>SAMPLE</em></div>
              <div className="plan"><i/><span>Micro ATM</span><b>₹2,000</b></div>
              <div className="phone-button purple">Process via Partner</div>
              <footer>Transparent Digital Receipt</footer>
            </div>
          </>
        ):variant==='quiz'?(
          <div className="quiz-content">
            <div className="progress">‹ <span/><small>4/9</small></div>
            <h3>Choose a daily<br/>retail service</h3>
            <p>Unified inside one FeonkPay portal.</p>
            <div className="answers">
              {['AePS & Micro ATM','Domestic Transfer','BBPS Utility Bills','Mobile & FASTag'].map((t,i)=>(
                <div className={'answer '+(!i?'selected':'')} key={t}>
                  <i style={{fontSize:'11px',fontWeight:700,color:'#7D3BED'}}>{i+1}</i>
                  <span>{t}</span>
                  {!i&&<b>✓</b>}
                </div>
              ))}
            </div>
            <div className="phone-button">Continue</div>
          </div>
        ):(
          <>
            <img className="phone-photo" src="/images/retailer-counter.jpg" alt="Retailer shop setup"/>
            <div className="trial-content">
              <small className="stars" style={{color:'#17663E'}}>● <span>5-Step Guided Onboarding</span></small>
              <h3>Start with<br/>clear verification.</h3>
              {[['1','Submit Details','Basic shop & contact enquiry'],['2','Secured KYC','PAN verification via partner flow'],['3','Activate Services','Offer approved modules']].map(([i,t,d])=>(
                <div className="trial-step" key={t}><i>{i}</i><span>{t}<small>{d}</small></span></div>
              ))}
              <div className="phone-button">Become a Retailer</div>
              <footer>No Aadhaar/PIN on web forms</footer>
            </div>
          </>
        )}
        <span className="island"/><span className="home-bar"/>
      </div>
    </div>
  );
}

function Journey(){
  return (
    <>
      <img className="gradient base" src="https://assets.21st.dev/42nd/studio/49f7c778ce0428dc998ac2b09364b0d02769caa91efda4ee33fb8826510b81ce/assets/card-gradient.avif" alt=""/>
      <img className="gradient glint one" src="https://assets.21st.dev/42nd/studio/49f7c778ce0428dc998ac2b09364b0d02769caa91efda4ee33fb8826510b81ce/assets/card-gradient.avif" alt=""/>
      <img className="gradient glint two" src="https://assets.21st.dev/42nd/studio/49f7c778ce0428dc998ac2b09364b0d02769caa91efda4ee33fb8826510b81ce/assets/card-gradient.avif" alt=""/>
      <div className="dot-glow">
        <img src="https://assets.21st.dev/42nd/studio/49f7c778ce0428dc998ac2b09364b0d02769caa91efda4ee33fb8826510b81ce/assets/card-glow-wide.avif" alt=""/>
        <Pixels/>
      </div>
      <div className="journey-scene">
        <Phone variant="fitness"/>
        <Phone variant="quiz"/>
        <Phone variant="trial"/>
        <img className="wire wire1" src="https://assets.21st.dev/42nd/studio/49f7c778ce0428dc998ac2b09364b0d02769caa91efda4ee33fb8826510b81ce/assets/line-1.svg" alt=""/>
        <img className="wire wire2" src="https://assets.21st.dev/42nd/studio/49f7c778ce0428dc998ac2b09364b0d02769caa91efda4ee33fb8826510b81ce/assets/line-2.svg" alt=""/>
      </div>
    </>
  );
}

function AB(){
  return (
    <>
      <div className="ab-panel">
        <b>BBPS Utility Bills (Sample) ▾</b>
        <div className="chart">
          <img src="https://assets.21st.dev/42nd/studio/49f7c778ce0428dc998ac2b09364b0d02769caa91efda4ee33fb8826510b81ce/assets/ab-chart.svg" alt=""/>
          <span className="predicted">✦ Auto Bill Fetch</span>
          <i className="chart-ping"/>
        </div>
        <div className="ab-heading"><span>Utility Category</span><span>Mode</span></div>
        <div className="ab-row"><span><i>✓</i>Electricity · Water · Gas</span><strong>BBPS</strong></div>
        <div className="ab-row second"><span><i>✓</i>Broadband · Loan EMI · Cards</span><span>BBPS</span></div>
      </div>
      <div className="ab-fade"/>
    </>
  );
}

function Target(){
  return (
    <div className="target-scene">
      <div className="chips">
        <div><span>IMPS Transfer</span><span>NEFT</span><span>IFSC Verify</span></div>
        <div><span className="active">Domestic Money Transfer</span><span>Digital Receipt</span></div>
      </div>
      <svg className="connect" viewBox="0 0 332 215">
        <path d="M94 86C94 100 166 93 166 108M166 140V168"/>
        <circle r="2" fill="#7D3BED"><animateMotion dur="5.4s" repeatCount="indefinite" path="M94 86C94 100 166 93 166 108" keyTimes="0;0.15;1" keyPoints="0;1;1" calcMode="linear"/><animate attributeName="opacity" values="0;1;0;0" keyTimes="0;.03;.15;1" dur="5.4s" repeatCount="indefinite"/></circle>
        <circle r="2" fill="#5ECD9F"><animateMotion begin="1s" dur="5.4s" repeatCount="indefinite" path="M166 140V168" keyTimes="0;.15;1" keyPoints="0;1;1" calcMode="linear"/><animate attributeName="opacity" values="0;1;0;0" keyTimes="0;.03;.15;1" dur="5.4s" begin="1s" repeatCount="indefinite"/></circle>
      </svg>
      <span className="match"><img src="https://assets.21st.dev/42nd/studio/49f7c778ce0428dc998ac2b09364b0d02769caa91efda4ee33fb8826510b81ce/assets/match.svg" alt=""/>UTR Logged</span>
      <div className="gym">
        <span className="gym-icon" style={{background:'#1D1036',display:'inline-flex',alignItems:'center',justifyContent:'center',color:'#5ECD9F',fontWeight:800,fontSize:'14px'}}>₹</span>
        <span><b>Bank Account Transfer</b><small><i/>IMPS &amp; NEFT · Partner Rail</small></span>
      </div>
    </div>
  );
}

const rechargeItems=[
  ['Mobile Prepaid','All Operators','Live Plans'],
  ['DTH Top-ups','Major Providers','Fast'],
  ['FASTag Recharge','Issuing Banks','Transit'],
  ['Data Cards','Wireless Packs','Prepaid'],
  ['OTT Vouchers','Streaming','Digital'],
];

function Pricing(){
  return (
    <>
      <div className="pricing-panel">
        <div className="pricing-title"><b>Recharge Services</b><span><i/>Unified</span></div>
        <div className="price-head"><span>Category</span><span>Coverage</span><span>Status</span></div>
        {rechargeItems.map(([cat,cov,st])=>(
          <div className="price-row" key={cat}>
            <span>{cat}</span>
            <span>{cov}</span>
            <span>{st}<img src="https://assets.21st.dev/42nd/studio/49f7c778ce0428dc998ac2b09364b0d02769caa91efda4ee33fb8826510b81ce/assets/price-check.svg" alt=""/></span>
          </div>
        ))}
      </div>
      <div className="price-fade"/>
    </>
  );
}

function AI(){
  return (
    <div className="ai-scene">
      <div className="rings"><i/><i/><i/></div>
      <div className="ai-pill">5-Step Guided KYC<span/></div>
      <span className="orb chart-orb"><img src="https://assets.21st.dev/42nd/studio/49f7c778ce0428dc998ac2b09364b0d02769caa91efda4ee33fb8826510b81ce/assets/ap-chart.svg" alt=""/></span>
      <span className="orb clock-orb"><img src="https://assets.21st.dev/42nd/studio/49f7c778ce0428dc998ac2b09364b0d02769caa91efda4ee33fb8826510b81ce/assets/ap-clock.svg" alt=""/></span>
      <div className="notice audit"><i><img src="https://assets.21st.dev/42nd/studio/49f7c778ce0428dc998ac2b09364b0d02769caa91efda4ee33fb8826510b81ce/assets/ap-plus.svg" alt=""/></i><span><b>Shop Info Verified</b><small>Secured KYC workflow</small></span></div>
      <div className="notice live"><i><img src="https://assets.21st.dev/42nd/studio/49f7c778ce0428dc998ac2b09364b0d02769caa91efda4ee33fb8826510b81ce/assets/ap-calendar.svg" alt=""/></i><span><b>Services Activated</b><small><em/>Partner approval based</small></span></div>
    </div>
  );
}

export default function App(){
  return (
    <main>
      <section id="paywalls">
        <div className="container">
          <header>
            <div>
              <p className="eyebrow">Retail services, bills &amp; onboarding</p>
              <h1>Offer banking, bills &amp; recharges from one clean counter</h1>
            </div>
            <aside>
              <p>Bring essential daily financial services closer to walk-in customers with straightforward counter tools and dedicated support.</p>
              <a href={routes.journey}>Explore All 9 Service Categories <span className="inline-arrow">›</span></a>
            </aside>
          </header>

          <div className="cards">
            <div className="top-row">
              <Card type="journey" title="Unified local retail service journey" description={<>Operate AePS, Micro ATM, utility payments, and digital collections<br/>through one organized FeonkPay web portal.</>}><Journey/></Card>
              <Card type="ab" title="BBPS & recurring household utility bills" description="Fetch and process electricity, water, piped gas, broadband, postpaid, loan EMI, credit card bills, and insurance premiums."><AB/></Card>
            </div>
            <div className="bottom-row">
              <Card type="target" title="Domestic Money Transfer (IMPS & NEFT)" description="Assist walk-in customers with reliable bank-to-bank domestic transfers across India with saved beneficiaries and UTR receipts."><Target/></Card>
              <Card type="price" title="Fast prepaid & FASTag recharges" description="Process mobile, DTH, data card, OTT subscription vouchers, and FASTag toll top-ups from a single wallet workflow."><Pricing/></Card>
              <Card type="ai" title="Simplified, compliant retailer onboarding" description={<>Submit shop details online and complete<br className="desktop"/> PAN KYC strictly through secured partner<br className="desktop"/> verification channels.</>}><AI/></Card>
            </div>
          </div>

          <div className="story">
            <div className="philips" style={{background:'#1D1036',color:'#FFFFFF'}}>
              <span style={{fontWeight:800,fontSize:'18px',letterSpacing:'-0.03em',color:'#FFFFFF'}}>Feonk<span style={{color:'#5ECD9F'}}>Pay</span></span>
              <span style={{color:'#C9C1DF'}}>Retailer Network</span>
            </div>
            <figure>
              <blockquote>“Local kirana stores, mobile shops, and neighborhood service points already hold community trust — FeonkPay equips them with modern digital financial technology.”</blockquote>
              <figcaption>
                <span>FeonkPay Onboarding Desk<small>Retailer &amp; Distributor Support · +91 93290 31331</small></span>
              </figcaption>
            </figure>
            <div className="stat">
              <b>5 Steps</b>
              <p>from online enquiry<br/>to verified service activation</p>
              <a href="/retailers">Start Retailer Registration <span className="inline-arrow">›</span></a>
            </div>
          </div>
        </div>
      </section>
    </main>
  );
}
