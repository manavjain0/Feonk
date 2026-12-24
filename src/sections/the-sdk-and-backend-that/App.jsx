import React from 'react';

const serviceBadges=['AePS','mATM','DMT','UPI','BBPS'];
const languages=['AePS','Micro ATM','DMT','UPI & QR','BBPS','Recharge','Travel','Insurance'];

function Ping(){return <i className="ping"/>}

function FeonkSmallMark(){
  return (
    <svg viewBox='0 0 177 171' fill='none' style={{width:'16px',height:'16px',flexShrink:0}} aria-hidden='true'>
      <path d='M16 14C12.6863 14 10 16.6863 10 20V157H39V42H73V157H102V114H116C145.823 114 168 92.2 168 64C168 35.8 145.823 14 116 14H16ZM102 42H115C129.359 42 139.5 51.4 139.5 64C139.5 76.6 129.359 86 115 86H102V42Z' fill='#7D3BED' fillRule='evenodd' clipRule='evenodd'/>
      <rect x='10' y='74' width='46' height='28' rx='1.5' fill='#5ECD9F'/>
    </svg>
  );
}

function Beams({sdk=false}){
  const paths=sdk?[0,44.3,88.7,133,177.3].map(y=>`M .5 89.2 C 41 89.2 41 ${y} 81.5 ${y}`):[19.4,68.1,116.7,165.3,213.9].map(x=>`M ${x} 0 C ${x} 22 116.7 10 116.7 32.4`);
  return (
    <svg className={'beams '+(sdk?'sdk-beams':'state-beams')} viewBox={sdk?'0 0 82 178.34':'0 0 233.34 32.4'}>
      {paths.map((d,i)=>(
        <g key={i}>
          <path d={d} fill="none" stroke="transparent"/>
          <rect x="-7" y="-.7" width="14" height="1.5" rx=".7" fill={sdk?'#7D3BED':'#5ECD9F'} opacity="0">
            <animateMotion dur="5.4s" begin={sdk?'4s':'1.3s'} repeatCount="indefinite" path={d} rotate="auto" keyPoints="0;1;1" keyTimes="0;.4;1" calcMode="linear"/>
            <animate attributeName="opacity" values="0;1;1;0;0" keyTimes="0;.06;.32;.4;1" dur="5.4s" begin={sdk?'4s':'1.3s'} repeatCount="indefinite"/>
          </rect>
        </g>
      ))}
    </svg>
  );
}

function StateArt(){
  return (
    <div aria-hidden="true" className="art state-art">
      <div className="store-row">
        {serviceBadges.map(s=>(
          <div className="store" key={s} style={{fontSize:'8.5px',fontWeight:800,color:'#1D1036',textAlign:'center',padding:'2px',lineHeight:1.1}}>
            {s}
          </div>
        ))}
      </div>
      <img alt="" className="state-connect" src="https://assets.21st.dev/42nd/studio/6367e8cad3492c752e7961df863d0948420714ae391ec56e1482c4f89ccc8cd9/assets/state-connectors.svg"/>
      <Beams/>
      <div className="flow-pill validation">Biometric / PIN Partner Auth</div>
      <div className="short-line first"/>
      <div className="flow-pill subscription">Regulated Banking Rail</div>
      <div className="short-line second"/>
      <div className="user-panel">
        <div className="user-top">
          <b className="avatar-letter">F</b>
          <div><b>Retailer RET-1042</b><span>AePS Cash Withdrawal (Sample)</span></div>
          <label><em><Ping/></em>Verified</label>
        </div>
        <div className="user-bottom">
          <span>Ref #FP-89412</span>
          <span>Status: <b>Confirmed</b></span>
        </div>
      </div>
    </div>
  );
}

function EventsArt(){
  const rows=[
    ['AePS Withdrawal','₹3,500','Banking Rail'],
    ['Electricity Bill','₹1,840','BBPS'],
    ['Money Transfer','₹5,000','IMPS'],
    ['Micro ATM Cash','₹2,000','Debit Card'],
    ['Dynamic QR Pay','₹1,250','UPI'],
    ['Mobile Recharge','₹299','Prepaid'],
  ];
  return (
    <div aria-hidden="true" className="art events-art">
      <div className="event-window">
        <div className="events-title">Counter Log (Sample) <span><em><Ping/></em>Preview</span></div>
        <div className="event-labels"><span>Service</span><span>Amount</span><span>Channel</span></div>
        {rows.map((r,i)=>(
          <div className="event-row" key={i}>
            <span><i style={{background:['#7D3BED','#5ECD9F','#42bb74'][i%3]}}/>{r[0]}</span>
            <span>{r[1]}</span>
            <span>{r[2]}</span>
          </div>
        ))}
      </div>
      <div className="art-fade"/>
    </div>
  );
}

function RefundArt(){
  return (
    <div aria-hidden="true" className="art refund-art">
      <div className="graph">
        <div className="graph-inner">
          {[29,77,124,172,220].map(n=><img alt="" key={n} className="grid-line" src="https://assets.21st.dev/42nd/studio/6367e8cad3492c752e7961df863d0948420714ae391ec56e1482c4f89ccc8cd9/assets/refund-grid.svg" style={{top:n}}/>)}
          <img alt="" className="area" src="https://assets.21st.dev/42nd/studio/6367e8cad3492c752e7961df863d0948420714ae391ec56e1482c4f89ccc8cd9/assets/refund-area.svg"/>
          <img alt="" className="chart-line" src="https://assets.21st.dev/42nd/studio/6367e8cad3492c752e7961df863d0948420714ae391ec56e1482c4f89ccc8cd9/assets/refund-line.svg"/>
          <img alt="" className="marker" src="https://assets.21st.dev/42nd/studio/6367e8cad3492c752e7961df863d0948420714ae391ec56e1482c4f89ccc8cd9/assets/refund-marker.svg"/>
          <div className="refund-badge">Auto-Reversal &amp; Dispute Tracking</div>
          <div className="graph-dot"><Ping/></div>
        </div>
      </div>
      <div className="art-fade"/>
    </div>
  );
}

function SdkArt(){
  return (
    <div aria-hidden="true" className="art sdk-art">
      <div className="sdk-window">
        <div className="sdk-title"><FeonkSmallMark/> One FeonkPay Portal</div>
        <div className="languages">{languages.map(n=><span key={n}>{n}</span>)}</div>
        <div className="code">FeonkPay.<span>unifiedPortal</span>(retailer)</div>
      </div>
      <img alt="" className="sdk-connect" src="https://assets.21st.dev/42nd/studio/6367e8cad3492c752e7961df863d0948420714ae391ec56e1482c4f89ccc8cd9/assets/sdk-connectors.svg"/>
      <Beams sdk/>
      <div className="sdk-stores">
        {['Banks','BBPS','UPI','Travel','Insure'].map(s=>(
          <div className="store" key={s} style={{fontSize:'9px',fontWeight:700,color:'#1D1036'}}>{s}</div>
        ))}
      </div>
    </div>
  );
}

function WinbackArt(){
  return (
    <div aria-hidden="true" className="art winback-art">
      <div className="message-window">
        <div className="message-title">✓ <b>Digital Receipt</b><span>Ready</span></div>
        <div className="message-editor">
          <div className="steps">❶ Verify <span>— ② Confirm</span></div>
          <label>Service</label>
          <div className="fake-field">Electricity Bill (BBPS)</div>
          <label>Receipt Note</label>
          <div className="fake-field body-field">Consumer #409182 · ₹1,840<br/>Processed via BBPS partner rail.</div>
          <div className="next">Print / Share <i/></div>
        </div>
        <div className="phone">
          <img alt="" className="phone-frame" src="https://assets.21st.dev/42nd/studio/6367e8cad3492c752e7961df863d0948420714ae391ec56e1482c4f89ccc8cd9/assets/winback-phone-front.svg"/>
          <div className="phone-screen">
            <div className="island"/>
            <div className="phone-copy" style={{paddingTop:'28px'}}>
              <h4>FeonkPay Receipt</h4>
              <p>Sample confirmation issued at local retail counter.</p>
              <div className="developer">
                <b>TRANSPARENT RECORD</b>
                <img alt="" src="/images/retailer-counter.jpg" style={{objectFit:'cover'}}/>
                <h5>Ref #FP-TXN-89411</h5>
                <p>Amount: ₹1,840.00 · Status: Confirmed (Sample)</p>
              </div>
            </div>
          </div>
        </div>
      </div>
      <div className="art-fade"/>
    </div>
  );
}

const cards=[
  {title:'Aadhaar Enabled Payment System (AePS)',desc:'Enable biometric cash withdrawal, balance enquiry, and mini statements at your counter strictly through approved regulated banking partners.',url:'/services/aeps',art:<StateArt/>,dark:true},
  {title:'Real-time transaction & status log',desc:'Every AePS, Micro ATM, DMT, BBPS, and recharge order is logged clearly with reference IDs, timestamps, and live partner status.',url:'/dashboard/retailer',art:<EventsArt/>},
  {title:'Clear reversal & grievance handling',desc:<>Failed or timed-out debits follow regulated partner auto-reversal timelines.<br/>Track disputes transparently with our support desk.</>,url:'/legal/grievance-redressal',art:<RefundArt/>},
  {title:'Nine service categories. One unified portal.',desc:<>From assisted banking and domestic money transfer to utility bills, recharges, travel bookings, and insurance facilitation — manage everyday retail finance from one clean workspace.</>,url:'/services',art:<SdkArt/>},
  {title:'Transparent digital receipts on every order',desc:'Build neighborhood trust by issuing clear printable or shareable transaction confirmations with reference UTR numbers on every completed service.',url:'/resources',art:<WinbackArt/>},
];

function Card({card,index}){
  return (
    <a className={'card '+(card.dark?'dark ':'')+(index>2?'wide':'')} href={card.url} onPointerMove={e=>{const r=e.currentTarget.getBoundingClientRect();e.currentTarget.style.setProperty('--mx',`${e.clientX-r.left}px`);e.currentTarget.style.setProperty('--my',`${e.clientY-r.top}px`)}}>
      <div className="surface">
        <div className="ring"/>
        {card.dark&&<>
          <img alt="" className="gradient-bg" src="https://assets.21st.dev/42nd/studio/6367e8cad3492c752e7961df863d0948420714ae391ec56e1482c4f89ccc8cd9/assets/card-gradient.avif"/>
          <img alt="" className="gradient-glint" src="https://assets.21st.dev/42nd/studio/6367e8cad3492c752e7961df863d0948420714ae391ec56e1482c4f89ccc8cd9/assets/card-gradient.avif"/>
          <img alt="" className="pixels" src="https://assets.21st.dev/42nd/studio/6367e8cad3492c752e7961df863d0948420714ae391ec56e1482c4f89ccc8cd9/assets/card-glow-narrow.avif"/>
        </>}
      </div>
      {card.art}
      <span className="arrow"><svg viewBox="0 0 12 12"><path d="M3 9L9 3M9 7V3H5"/></svg></span>
      <div className="caption"><h3>{card.title}</h3><p>{card.desc}</p></div>
    </a>
  );
}

export default function App(){
  return (
    <main>
      <section id="infrastructure">
        <div className="container">
          <div className="section-heading">
            <div>
              <p className="eyebrow">Core financial infrastructure</p>
              <h2>One technology platform<br/>backed by regulated partners</h2>
            </div>
            <p className="intro">
              FeonkPay provides partner technology, structured onboarding, and operational support — while regulated banking and payment partners process applicable financial transactions.
            </p>
          </div>
          <div className="cards">{cards.map((card,i)=><Card card={card} index={i} key={card.title}/>)}</div>
          <div className="testimonial">
            <div className="hubx" style={{display:'flex',alignItems:'center',justifyContent:'center',background:'#1D1036',borderRadius:'16px',padding:'20px'}}>
              <div style={{width:'54px',height:'52px'}}><FeonkSmallMark/></div>
            </div>
            <figure>
              <blockquote>“FeonkPay provides technology, onboarding, and support — while regulated banking and payment partners process applicable financial transactions.”</blockquote>
              <figcaption>
                <div>FeonkPay Transparency Commitment<span>Technology &amp; Partner Platform · Not a Bank</span></div>
              </figcaption>
            </figure>
            <div className="stat">
              <strong>9 categories</strong>
              <p>unified inside one<br/>retail technology portal</p>
              <a href="/about">Read About FeonkPay <span>›</span></a>
            </div>
          </div>
        </div>
      </section>
    </main>
  );
}
