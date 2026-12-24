import React, {useEffect, useRef, useState} from 'react';

const titles=[
  'UPI & Static QR counter collections',
  'Amount-locked Dynamic QR per bill',
  'Shareable Payment Links & Gateway',
  'Consolidated merchant settlement log',
];

const descriptions=[
  <>Accept interoperable UPI payments from every major Indian app right at your shop counter via <a href="/services/digital-payments">FeonkPay Digital Payments</a>.</>,
  'Generate invoice-specific Dynamic QR codes with pre-filled amounts to prevent manual entry errors at checkout.',
  'Collect remote payments via SMS, WhatsApp, or email using shareable Payment Links, cards, net banking, and partner gateways.',
  'Review incoming UPI, QR, card, and link collections inside one clear reconciliation view with regulated partner settlement timelines.',
];

function Icon({i}){
  return (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round">
      {i===0?<><rect x="3" y="3" width="7" height="7" rx="1"/><rect x="14" y="3" width="7" height="7" rx="1"/><rect x="3" y="14" width="7" height="7" rx="1"/><path d="M14 14h3v3h-3zM18 18h3v3h-3z"/></>:
       i===1?<><path d="M10 21H5V3h12v4M8 3v3h6V3M17 10v12M21 12c-4-4-9 1-4 4s8 6 0 5l-3-1"/></>:
       i===2?<><path d="M10 13a5 5 0 0 0 7.54.54l3-3a5 5 0 0 0-7.07-7.07l-1.72 1.71"/><path d="M14 11a5 5 0 0 0-7.54-.54l-3 3a5 5 0 0 0 7.07 7.07l1.71-1.71"/></>:
       <><path d="M3 3v18h18M7 15l5-5 4 3 5-7M16 6h5v5"/></>}
    </svg>
  );
}

function Logo({style}){
  return (
    <div className="adapty-mark" style={{...style,display:'flex',alignItems:'center',justifyContent:'center',padding:'6px'}}>
      <svg viewBox="0 0 177 171" fill="none" style={{width:'100%',height:'100%'}} aria-hidden="true">
        <path d="M16 14C12.6863 14 10 16.6863 10 20V157H39V42H73V157H102V114H116C145.823 114 168 92.2 168 64C168 35.8 145.823 14 116 14H16ZM102 42H115C129.359 42 139.5 51.4 139.5 64C139.5 76.6 129.359 86 115 86H102V42Z" fill="#7D3BED" fillRule="evenodd" clipRule="evenodd"/>
        <rect x="10" y="74" width="46" height="28" rx="1.5" fill="#5ECD9F"/>
      </svg>
    </div>
  );
}

function Beams({kind}){
  let paths=kind==='attribute'
    ?['M116.63 68.01C116.63 94.03 283.31 85.9 283.31 111.92','M207.69 68.01C207.69 92.4 283.31 87.53 283.31 111.92','M301.19 68.01C301.19 92.4 283.31 87.53 283.31 111.92','M423.96 68.01C423.96 95.66 283.31 84.27 283.31 111.92','M283.31 144.44V157.45']
    :kind==='signals'
    ?['M233.8 189H254.8','M287.8 189C322.2 189 317.4 109 351.8 109','M287.8 189H351.8','M287.8 189C322.2 189 317.4 269 351.8 269']
    :['M262 178C300 178 304 150 341 150'];
  return (
    <svg className="beam-layer" viewBox="0 0 567 378">
      {paths.map((d,i)=><path key={i} d={d} pathLength="100" stroke="#7D3BED" strokeWidth="1.8" fill="none" strokeDasharray="8 92" className="beam" style={{animationDelay:`${kind==='attribute'?i===4?1100:i*120:i===0?0:900}ms`}}/>)}
    </svg>
  );
}

function Attribution(){
  return (
    <>
      <img className="lines" src="https://assets.21st.dev/42nd/studio/037b3a7e530a8912cd89882c35a80dca03d427c3b6427690d11bb5645ce37aac/assets/attribution-lines.svg" alt=""/>
      <Beams kind="attribute"/>
      <div className="providers">
        <span>UPI Apps</span>
        <span>Static QR</span>
        <span>Cards</span>
        <span className="purple">FeonkPay QR</span>
      </div>
      <Logo style={{left:266,top:112}}/>
      <div className="subscriber panel">
        <div className="subscriber-head"><b className="avatar">FP</b><span>Merchant Counter #1042</span><small className="green">• Sample UI</small></div>
        <div className="attributed"><div><small>UPI QR Received (Sample)</small><strong>₹1,250.00</strong></div><span className="meta-pill">Dynamic QR · Confirmed</span></div>
        <div className="subscription-row selected"><i/><b>QR Code Scanned</b><span>03:11 PM</span><span>UPI</span></div>
        <div className="subscription-row"><i/><span>Partner Authorized</span><span>03:11 PM</span><span>₹1,250</span></div>
        <div className="subscription-row faint"><i/><span>Logged for Settlement</span><span>Ledger</span><span>UTR</span></div>
      </div>
      <div className="fade attribution-fade"/>
    </>
  );
}

const paymentModes=['Static Merchant QR','Dynamic Invoice QR','Shareable Payment Link','Cards & Net Banking'];

function Match(){
  return (
    <>
      <div className="fade"/>
      <div className="campaigns panel">
        <div className="campaign-head"><b>Payment modes</b><small><em/>Unified</small></div>
        {paymentModes.map((n,i)=>(
          <div className={'campaign-row '+(i===1?'selected':'')} key={n}>
            <span className="brand-badge" style={{fontSize:'11px',fontWeight:800,color:'#7D3BED'}}>₹</span>
            <span>{n}<small>{['Shop counter standee','Pre-filled exact amount','WhatsApp / SMS remote pay','Partner gateway modes'][i]}</small></span>
            {i===1&&<b className="matched">✓ Active</b>}
          </div>
        ))}
      </div>
      <div className="phone">
        <div className="island"/>
        <div className="phone-title">FeonkPay Dynamic QR <span>×</span></div>
        <img className="gym" src="/images/retailer-counter.jpg" alt="Merchant QR counter"/>
        <div className="choose">Exact invoice locked <b>Sample</b></div>
        <div className="plans"><div>Mode<strong>UPI QR</strong></div><div>Amount<strong>₹1,250</strong></div></div>
        <div className="continue">Confirm Receipt</div>
      </div>
      <img className="match-curve" src="https://assets.21st.dev/42nd/studio/037b3a7e530a8912cd89882c35a80dca03d427c3b6427690d11bb5645ce37aac/assets/match-curve.svg" alt=""/>
      <Beams kind="match"/>
    </>
  );
}

function Earnings(){
  return (
    <>
      <div className="fade"/>
      <div className="earnings panel">
        <div className="earnings-head"><b>Collections by mode (Sample)</b><span>Illustrative</span></div>
        <div className="table-head"><span>Channel</span><span>Sample Vol.</span><span>Orders</span></div>
        {['UPI & Dynamic QR','Payment Links','Debit / Credit Cards','Net Banking & Wallets'].map((n,i)=>(
          <div className={'earnings-row '+(!i?'selected':'')} key={n}>
            <span className="brand-badge" style={{fontSize:'11px',fontWeight:800,color:'#7D3BED'}}>₹</span>
            <span className="campaign-name">{n}<small>{['Counter Scan','Remote Link','Partner Acquirer','Gateway'][i]}</small></span>
            <b>{['₹84,200','₹32,450','₹21,800','₹14,900'][i]}</b>
            <small>{[148,42,19,14][i]}</small>
          </div>
        ))}
        <div className="ltv">
          <span><small>Partner Settlement Cycle</small><strong>Tracked in Portal</strong></span>
          <img src="https://assets.21st.dev/42nd/studio/037b3a7e530a8912cd89882c35a80dca03d427c3b6427690d11bb5645ce37aac/assets/ltv-chart.svg" alt=""/>
        </div>
      </div>
      <div className="fade earnings-fade"/>
    </>
  );
}

function Signals(){
  return (
    <>
      <div className="fade"/>
      <img className="lines" src="https://assets.21st.dev/42nd/studio/037b3a7e530a8912cd89882c35a80dca03d427c3b6427690d11bb5645ce37aac/assets/signals-lines.svg" alt=""/>
      <Beams kind="signals"/>
      <div className="events panel">
        <div className="events-head"><b>Collection events</b><span className="green">• Sample</span></div>
        {['UPI QR received','Payment link paid','Settlement logged'].map((s,i)=>(
          <div key={s} className={'event '+(!i?'selected':'')}>{s}<small>{['₹1,250','₹890','₹18.5K'][i]}</small></div>
        ))}
      </div>
      <Logo style={{left:254,top:173}}/>
      {['Retailer Ledger','Customer Receipt','Settlement Log'].map((n,i)=>(
        <div className="destination panel" style={{top:83+i*80}} key={n}>
          <span className="brand-badge" style={{fontSize:'11px',fontWeight:800,color:'#17663E'}}>✓</span>
          <span><b>{n}</b><small>Synced</small></span>
          <b className="money">Verified</b>
        </div>
      ))}
    </>
  );
}

const scenes=[Attribution,Match,Earnings,Signals];

function MobileCard({Scene}){
  const ref=useRef(),[scale,setScale]=useState(1);
  useEffect(()=>{const o=new ResizeObserver(()=>setScale(ref.current.clientWidth/567));o.observe(ref.current);return()=>o.disconnect()},[]);
  return (
    <div className="art-card" ref={ref}>
      <div className="scene-canvas" style={{transform:`scale(${scale})`}}>
        <div className="scene visible" aria-hidden="true">
          <img className="backdrop" src="https://assets.21st.dev/42nd/studio/037b3a7e530a8912cd89882c35a80dca03d427c3b6427690d11bb5645ce37aac/assets/card-bg.webp" alt=""/>
          <Scene/>
        </div>
      </div>
    </div>
  );
}

export default function App(){
  const [active,setActive]=useState(0),[progress,setProgress]=useState(0),[scale,setScale]=useState(1);
  const area=useRef(),card=useRef();
  useEffect(()=>{
    let tick=()=>{if(innerWidth<900||matchMedia('(prefers-reduced-motion: reduce)').matches)return;let box=area.current.getBoundingClientRect(),pin=60,range=area.current.offsetHeight-543;let p=Math.min(.99999,Math.max(0,(scrollY-(box.top+scrollY-pin))/range));setActive(Math.floor(p*4));setProgress(p*4%1)};
    let resize=()=>{setScale(card.current.clientWidth/567);tick()};
    let ro=new ResizeObserver(resize);ro.observe(card.current);addEventListener('scroll',tick,{passive:true});resize();
    return()=>{ro.disconnect();removeEventListener('scroll',tick)};
  },[]);
  useEffect(()=>{if(innerWidth>=900||matchMedia('(prefers-reduced-motion: reduce)').matches)return;const timer=setTimeout(()=>setActive(a=>(a+1)%4),7000);return()=>clearTimeout(timer)},[active]);
  function select(i){if(innerWidth<900||matchMedia('(prefers-reduced-motion: reduce)').matches){setActive(i);setProgress(1);return}let top=area.current.getBoundingClientRect().top+scrollY;scrollTo({top:top-60+(i+.5)/4*(area.current.offsetHeight-543),behavior:'smooth'})}
  return (
    <main>
      <section id="acquisition">
        <div className="container">
          <div className="scroll-area" ref={area}>
            <div className="pin">
              <div className="section-header">
                <div>
                  <p className="eyebrow">Digital Payments &amp; Merchant Acceptance</p>
                  <h1>Accept every modern<br/> Indian payment mode</h1>
                </div>
                <div className="intro">
                  <p>Equip your shop with UPI, Static &amp; Dynamic QR, Payment Links, cards, net banking, wallets, and payment gateway onboarding via approved partners.</p>
                  <a className="explore" href="/services/digital-payments">Explore Digital Payments <span>›</span></a>
                </div>
              </div>
              <div className="mobile-features">
                {scenes.map((Scene,i)=>(
                  <article key={i}>
                    <div className={'mobile-reveal '+(active===i?'open':'')}><div><div className="mobile-art-space"><MobileCard Scene={Scene}/></div></div></div>
                    <button className="mobile-title" onClick={()=>select(i)} aria-expanded={active===i}>
                      <span className={'icon '+(active===i?'active':'')}><Icon i={i}/>{active===i&&<svg key={active} className="ring mobile-ring" viewBox="0 0 46 46"><rect x=".5" y=".5" width="45" height="45" rx="7.5" pathLength="1"/></svg>}</span>
                      <h2>{titles[i]}</h2>
                    </button>
                    <div className={'description '+(active===i?'open':'')}><div><p>{descriptions[i]}</p></div></div>
                  </article>
                ))}
              </div>
              <div className="showcase">
                <ul className="accordion">
                  {titles.map((t,i)=>(
                    <li key={t}>
                      <button onClick={()=>select(i)} aria-expanded={active===i} aria-controls={'desc-'+i}>
                        <span className={'icon '+(active===i?'active':'')}><Icon i={i}/>{active===i&&<svg className="ring" viewBox="0 0 46 46"><rect x=".5" y=".5" width="45" height="45" rx="7.5" pathLength="1" strokeDasharray={`${progress} 1`}/></svg>}</span>
                        <h2>{t}</h2>
                      </button>
                      <div className={'description '+(active===i?'open':'')} id={'desc-'+i}><div><p>{descriptions[i]}</p></div></div>
                    </li>
                  ))}
                </ul>
                <div className="art-card" ref={card}>
                  <div className="scene-canvas" style={{transform:`scale(${scale})`}}>
                    {scenes.map((Scene,i)=>(
                      <div className={'scene '+(active===i?'visible':'')} key={i} aria-hidden="true">
                        <img className="backdrop" src="https://assets.21st.dev/42nd/studio/037b3a7e530a8912cd89882c35a80dca03d427c3b6427690d11bb5645ce37aac/assets/card-bg.webp" alt=""/>
                        <Scene/>
                      </div>
                    ))}
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>
    </main>
  );
}
