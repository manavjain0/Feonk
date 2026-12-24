import React, {useState} from 'react';

const items=[
  {title:'Assisted Travel Bookings',description:'Offer domestic & international flights, authorized train bookings, intercity buses, hotel reservations, and curated holiday packages right at your counter.',link:'Explore Travel Services',href:'/services/travel'},
  {title:'Insurance Facilitation',description:'Help local families explore health, life, two-wheeler/car vehicle, personal accident, and travel coverage via licensed insurance partners.',link:'Explore Insurance Services',href:'/services/insurance'},
  {title:'Extended Retail Services',description:'Unlock partner-enabled Cash Deposit, UPI Cash Withdrawal, Aadhaar Pay, Account Opening Assistance, and enterprise Cash Collection (CMS).',link:'Explore Additional Services',href:'/services/additional-services'},
];

function Mark(){
  return (
    <span className="mark" style={{display:'inline-flex',alignItems:'center',justifyContent:'center',padding:'3px'}}>
      <svg viewBox="0 0 177 171" fill="none" style={{width:'100%',height:'100%'}} aria-hidden="true">
        <path d="M16 14C12.6863 14 10 16.6863 10 20V157H39V42H73V157H102V114H116C145.823 114 168 92.2 168 64C168 35.8 145.823 14 116 14H16ZM102 42H115C129.359 42 139.5 51.4 139.5 64C139.5 76.6 129.359 86 115 86H102V42Z" fill="#7D3BED" fillRule="evenodd" clipRule="evenodd"/>
        <rect x="10" y="74" width="46" height="28" rx="1.5" fill="#5ECD9F"/>
      </svg>
    </span>
  );
}

function Shell({className='',children,style}){return <div className={'shell '+className} style={style}><div className="paper">{children}</div></div>}

function TravelGraphic(){
  return (
    <div className="graphic ads" style={{'--fw':'376px','--fh':'376px','--sc':.5847,'--se':1,'--dc':'15.5px','--de':'0px'}}>
      <div className="drawing">
        <Shell className="ads-table">
          <header><Mark/><b>FeonkPay Travel</b><span className="apple" style={{fontSize:'10px',fontWeight:700,color:'#7D3BED'}}>PNR</span></header>
          <div className="table-head"><span>Booking Mode</span><span>Type</span><span>Receipt</span></div>
          {[['Domestic Flights','Airlines','Ticket'],['Intercity Buses','AC / Sleeper','Seat'],['Hotel Stays','Verified','Voucher']].map((r,i)=>(
            <div className={'table-row row-'+i} key={r[0]}><span><i/>{r[0]}</span><strong>{r[1]}</strong><strong>{r[2]}</strong></div>
          ))}
        </Shell>
        <i className="connector ads-connect-one"/>
        <Shell className="bid">
          <span className="slider-icon"><img src="https://assets.21st.dev/42nd/studio/ba5a2d35def39f1974fb7479845836c172106b2f22bb3da74fcef1fa93b3e003/assets/sliders.svg" alt=""/></span>
          <div><b>Transparent Fares</b><p>Compare routes → <strong>Instant Itinerary</strong></p></div>
        </Shell>
        <i className="connector ads-connect-two"/>
        <Shell className="bid-result">
          <span className="green-icon"><img src="https://assets.21st.dev/42nd/studio/ba5a2d35def39f1974fb7479845836c172106b2f22bb3da74fcef1fa93b3e003/assets/arrow-up-green.svg" alt=""/></span>
          <span>Train &amp; Holiday Desk</span>
          <small>Partner Authorized <strong>✓</strong></small>
        </Shell>
      </div>
    </div>
  );
}

function InsuranceGraphic(){
  return (
    <div className="graphic funnel" style={{'--fw':'232px','--fh':'274.3px','--sc':1,'--se':1.604,'--dc':'-1px','--de':'13px'}}>
      <div className="drawing">
        <img className="funnel-lines" src="https://assets.21st.dev/42nd/studio/ba5a2d35def39f1974fb7479845836c172106b2f22bb3da74fcef1fa93b3e003/assets/funnel-lines.svg" alt=""/>
        <Shell className="prompt">
          <Mark/>
          <div><span>Compare motor &amp; health plans<i/></span><span className="send"><img src="https://assets.21st.dev/42nd/studio/ba5a2d35def39f1974fb7479845836c172106b2f22bb3da74fcef1fa93b3e003/assets/send.svg" alt=""/></span></div>
        </Shell>
        <Shell className="flow">
          <div className="flow-line"/>
          {[['Health','https://assets.21st.dev/42nd/studio/ba5a2d35def39f1974fb7479845836c172106b2f22bb3da74fcef1fa93b3e003/assets/quiz.svg'],['Motor','https://assets.21st.dev/42nd/studio/ba5a2d35def39f1974fb7479845836c172106b2f22bb3da74fcef1fa93b3e003/assets/paywall.svg'],['Life','https://assets.21st.dev/42nd/studio/ba5a2d35def39f1974fb7479845836c172106b2f22bb3da74fcef1fa93b3e003/assets/checkout.svg']].map(([s,src])=>(
            <div className="step" key={s}><span><img src={src} alt=""/></span><small>{s}</small></div>
          ))}
        </Shell>
        <span className="badge web">Quotes</span>
        <Shell className="fitness">
          <span className="fitness-icon" style={{background:'#E4F6F2',color:'#17663E',display:'inline-flex',alignItems:'center',justifyContent:'center',fontWeight:800,fontSize:'12px'}}>✓</span>
          <div><b>Licensed Insurer</b><small>Digital policy delivered</small></div>
          <span className="status"><i/>Partner</span>
        </Shell>
        <span className="badge app">Policy</span>
      </div>
    </div>
  );
}

function AdditionalGraphic(){
  return (
    <div className="graphic finance" style={{'--fw':'233.43px','--fh':'171.24px','--sc':1,'--se':1.679,'--dc':'-7.5px','--de':'0px'}}>
      <div className="drawing">
        <Shell className="finance-panel">
          <header><Mark/><b>Extended Modules</b><span className="status">Modular</span></header>
          <div className="payout"><span>Aadhaar Pay &amp; UPI Cash</span><b>Assisted</b></div>
          <div className="bar slow"><i/></div>
          <div className="payout faster"><b>Cash Collection (CMS)</b><strong>Partner Led</strong></div>
          <div className="bar fast"><i/></div>
          <div className="advance"><span>Account Opening Assistance</span><b>Verified KYC</b></div>
        </Shell>
        <img className="finance-left" src="https://assets.21st.dev/42nd/studio/ba5a2d35def39f1974fb7479845836c172106b2f22bb3da74fcef1fa93b3e003/assets/finance-line-left.svg" alt=""/>
        <img className="finance-right" src="https://assets.21st.dev/42nd/studio/ba5a2d35def39f1974fb7479845836c172106b2f22bb3da74fcef1fa93b3e003/assets/finance-line-right.svg" alt=""/>
        <Shell className="finance-apple"><span className="tiny-icon" style={{color:'#7D3BED',fontWeight:800}}>₹</span><span>Cash Deposit</span><strong>Partner</strong></Shell>
        <Shell className="finance-meta"><span className="tiny-icon" style={{color:'#17663E',fontWeight:800}}>✓</span><span>CMS Drop</span><strong>Active</strong></Shell>
      </div>
    </div>
  );
}

export default function App(){
  const [active,setActive]=useState(0),[visit,setVisit]=useState(0),[hover,setHover]=useState(null);
  const select=i=>{if(i!==active){setActive(i);setVisit(v=>v+1)}};
  const [drag,setDrag]=useState(null),[dragOffset,setDragOffset]=useState(0);
  return (
    <main>
      <section id="more-ways">
        <div className="container">
          <div className="heading">
            <p>More services to grow</p>
            <h1>Expand beyond banking.<br/>Serve every daily need.</h1>
          </div>
          <div className="slider" onDragStart={e=>e.preventDefault()} onPointerDown={e=>{if(innerWidth<1024){setDrag(e.clientX);e.currentTarget.setPointerCapture(e.pointerId)}}} onPointerMove={e=>{if(drag!==null)setDragOffset(e.clientX-drag)}} onPointerCancel={()=>{setDrag(null);setDragOffset(0)}} onPointerUp={e=>{if(innerWidth<1024&&drag!==null&&Math.abs(e.clientX-drag)>40)select((active+(e.clientX<drag?1:2))%3);setDrag(null);setDragOffset(0)}}>
            <div className={'track active-'+active} style={{'--drag-offset':dragOffset+'px',transition:drag!==null?'none':undefined}}>
              {items.map((item,i)=>(
                <article key={item.title} data-expanded={active===i} onPointerEnter={e=>e.pointerType==='mouse'&&setHover(i)} onPointerLeave={()=>setHover(null)} onFocus={e=>e.target.matches(':focus-visible')&&setHover(i)} onBlur={()=>setHover(null)}>
                  <div className="art" aria-hidden="true">
                    <img className="glow" src="https://assets.21st.dev/42nd/studio/ba5a2d35def39f1974fb7479845836c172106b2f22bb3da74fcef1fa93b3e003/assets/glow.avif" alt=""/>
                    {i===0?<TravelGraphic/>:i===1?<InsuranceGraphic/>:<AdditionalGraphic/>}
                  </div>
                  <div className="details">
                    <div className="rule"/>
                    {active===i&&<div key={visit} className="progress" style={{animationPlayState:hover===i?'paused':'running'}} onAnimationEnd={()=>{setActive(a=>(a+1)%3);setVisit(v=>v+1)}}/>}
                    <h2>{item.title}</h2>
                    <div className="description">
                      <p>{item.description}</p>
                      <a href={item.href}>{item.link}<svg viewBox="0 0 10 10"><path className="arrow-line" d="M0 5h7"/><path className="arrow-tip" d="m2 1 4 4-4 4"/></svg></a>
                    </div>
                  </div>
                  <button className="select" aria-label={item.title} aria-expanded={active===i} onClick={()=>select(i)}/>
                </article>
              ))}
            </div>
          </div>
        </div>
      </section>
    </main>
  );
}
