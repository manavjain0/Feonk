import React,{useState,useEffect,useRef} from 'react';
import './style.css';
import { WhiteContactOrbitButton } from '../../components/ui/microkit-white-contact-orbit-button';

const tabs=['Assisted Banking','Partner Infrastructure','Counter Analytics','BBPS & Recharges','Retail & Distribution'];
const titles=['AePS & Micro ATM Counter','Regulated partner rails','Portal overview (Sample)','BBPS & prepaid top-ups','Retailer & distributor tools'];
const durations=[7000,10000,7000,7000,10000];

function Spark(){return <svg viewBox='0 0 24 24' fill='none' stroke='currentColor' strokeWidth='1.6' strokeLinecap='round' strokeLinejoin='round'><path d='m11 3 2 6 6 2-6 2-2 6-2-6-6-2 6-2Z'/><path d='M19 2v5M16.5 4.5h5M4 18v4M2 20h4'/></svg>}

/* Exact official FeonkPay open FP monogram SVG */
function FeonkMonogram({white=false,className=''}){
  return (
    <svg viewBox='0 0 177 171' fill='none' className={className} aria-hidden='true' style={{width:'100%',height:'100%'}}>
      <path
        d='M16 14C12.6863 14 10 16.6863 10 20V157H39V42H73V157H102V114H116C145.823 114 168 92.2 168 64C168 35.8 145.823 14 116 14H16ZM102 42H115C129.359 42 139.5 51.4 139.5 64C139.5 76.6 129.359 86 115 86H102V42Z'
        fill={white?'#FFFFFF':'#7D3BED'}
        fillRule='evenodd'
        clipRule='evenodd'
      />
      <rect x='10' y='74' width='46' height='28' rx='1.5' fill='#5ECD9F'/>
    </svg>
  );
}

function Mark({className=''}){
  return (
    <span className={'mark '+className} style={{padding:'5px',display:'inline-flex',alignItems:'center',justifyContent:'center'}}>
      <FeonkMonogram white/>
    </span>
  );
}

function FeonkHeaderLogo(){
  return (
    <span style={{display:'inline-flex',alignItems:'center',gap:'9px',lineHeight:1}}>
      <span style={{width:'28px',height:'27px',display:'inline-block',flexShrink:0}}>
        <FeonkMonogram/>
      </span>
      <span style={{display:'flex',flexDirection:'column',lineHeight:1}}>
        <span style={{fontFamily:'Inter,sans-serif',fontWeight:700,fontSize:'19px',letterSpacing:'-0.035em',color:'#1C1136'}}>
          Feonk<span style={{color:'#7D3BED',fontWeight:600}}>Pay</span>
        </span>
        <span style={{fontFamily:'Inter,sans-serif',fontSize:'9px',fontWeight:400,color:'#5A546E',marginTop:'2px',letterSpacing:'0.005em'}}>
          Your Growth, Our Technology
        </span>
      </span>
    </span>
  );
}

const routeMap={
  'Aadhaar Enabled Payment System (AePS)':'/services/aeps',
  'Micro ATM':'/services/micro-atm',
  'Domestic Money Transfer':'/services/money-transfer',
  'Digital Payments & QR':'/services/digital-payments',
  'BBPS & Bill Payments':'/services/bbps-bill-payments',
  'Recharge Services':'/services/recharge',
  'Travel Services':'/services/travel',
  'Insurance Facilitation':'/services/insurance',
  'Additional Services':'/services/additional-services',
  'All Services Directory':'/services',
  'Become a Retailer':'/retailers',
  'Become a Distributor':'/distributors',
  'Why Choose FeonkPay':'/why-feonkpay',
  'About FeonkPay':'/about',
  'Retailer Dashboard UI':'/dashboard/retailer',
  'Distributor Dashboard UI':'/dashboard/distributor',
  'Help Center & Guides':'/resources',
  'Frequently Asked Questions':'/faq',
  'Contact Support':'/contact',
  'Terms & Conditions':'/legal/terms-and-conditions',
  'Privacy Policy':'/legal/privacy-policy',
  'Refund & Cancellation':'/legal/refund-cancellation-policy',
  'Grievance Redressal':'/legal/grievance-redressal',
  'Security Policy':'/legal/security-policy',
  'AML & Fraud Guidelines':'/legal/aml-fraud-prevention',
  'Data Protection Policy':'/legal/data-protection-policy',
  'Retailer Agreement':'/legal/retailer-agreement',
  'Distributor Agreement':'/legal/distributor-agreement',
  'Platform Disclaimer':'/legal/disclaimer',
};

function Link({children,to,...p}){
  const href=to||routeMap[children]||'/services';
  return <a href={href} {...p}>{children}</a>;
}

function Header(){
  const[menu,setMenu]=useState(''),[sub,setSub]=useState('Services');
  const nav=useRef();
  useEffect(()=>{
    const close=e=>{if(e.key==='Escape'||(e.type==='pointerdown'&&!nav.current?.contains(e.target)))setMenu('')};
    document.addEventListener('keydown',close);
    document.addEventListener('pointerdown',close);
    return()=>{document.removeEventListener('keydown',close);document.removeEventListener('pointerdown',close)};
  },[]);

  const groups=menu==='Compliance'
    ?[['CORE POLICIES','Terms & Conditions','Privacy Policy','Refund & Cancellation','Platform Disclaimer','Grievance Redressal'],['SECURITY & AML','Security Policy','AML & Fraud Guidelines','Data Protection Policy'],['PARTNER AGREEMENTS','Retailer Agreement','Distributor Agreement']]
    :menu==='Resources'
    ?[['GUIDES & HELP','Help Center & Guides','Frequently Asked Questions','About FeonkPay','Why Choose FeonkPay'],['PORTAL PREVIEWS','Retailer Dashboard UI','Distributor Dashboard UI'],['DIRECT SUPPORT','Contact Support']]
    :sub==='Services'
    ?[['BANKING & TRANSFERS','Aadhaar Enabled Payment System (AePS)','Micro ATM','Domestic Money Transfer','Additional Services'],['PAYMENTS & UTILITIES','Digital Payments & QR','BBPS & Bill Payments','Recharge Services'],['ASSISTED COMMERCE','Travel Services','Insurance Facilitation','All Services Directory']]
    :sub==='Partners'
    ?[['FOR RETAILERS','Become a Retailer','Retailer Dashboard UI','Retailer Agreement'],['FOR DISTRIBUTORS','Become a Distributor','Distributor Dashboard UI','Distributor Agreement'],['WHY FEONKPAY','Why Choose FeonkPay','About FeonkPay']]
    :[['HELPLINE','Contact Support'],['SELF-SERVICE','Frequently Asked Questions','Help Center & Guides','Grievance Redressal']];

  return (
    <header className='site-header' ref={nav} onMouseLeave={()=>setMenu('')}>
      <nav>
        <a href='/' aria-label='FeonkPay Home' style={{textDecoration:'none'}}>
          <FeonkHeaderLogo/>
        </a>
        <a className='lang' href='tel:+919329031331' style={{textDecoration:'none',fontSize:'12px',fontWeight:600}}>
          +91 93290 31331
        </a>
        <div className='nav-items'>
          {['Services','Resources','Compliance'].map(n=>(
            <button key={n} className={menu===n?'open':''} aria-expanded={menu===n} onMouseEnter={()=>setMenu(n)} onClick={()=>setMenu(menu===n?'':n)}>
              {n}<span className='chevron'>⌄</span>
            </button>
          ))}
          <Link to='/retailers'>Retailers</Link>
          <Link to='/distributors'>Distributors</Link>
          <Link to='/faq'>FAQs</Link>
          <Link to='/contact' className='web2app' style={{color:'#7D3BED'}}>Contact</Link>
        </div>
        <div className='accounts'>
          <Link to='/login'>Log in</Link>
          <Link className='button small' to='/distributors'>Distributor</Link>
          <Link className='button primary small' to='/retailers'>Become a Retailer</Link>
        </div>
        <button className='mobile-menu' aria-label='Open menu' onClick={()=>setMenu(menu?'':'Services')}>☰</button>
      </nav>

      {menu&&(
        <div className={'mega '+(menu==='Services'?'product-menu':'')}>
          {menu==='Services'&&(
            <aside>
              {['Services','Partners','Support'].map(n=>(
                <button key={n} className={sub===n?'selected':''} onMouseEnter={()=>setSub(n)} onClick={()=>setSub(n)}>
                  {n}<span>›</span>
                </button>
              ))}
            </aside>
          )}
          <div className='menu-content'>
            {menu==='Services'&&(
              <div className='menu-top'>
                <Link to='/about'>About FeonkPay</Link>
                <Link to='/why-feonkpay'>Why Choose FeonkPay</Link>
                <Link to='/services'>All 9 Service Categories</Link>
              </div>
            )}
            <div className='menu-columns'>
              {groups.map((g,i)=>(
                <div key={i} className='menu-column'>
                  {g.map((n,j)=>
                    j===0||n===n.toUpperCase()
                      ?<small key={j}>{n}</small>
                      :<Link key={j}>
                        {n}
                        {n==='Aadhaar Enabled Payment System (AePS)'&&<em>core</em>}
                      </Link>
                  )}
                </div>
              ))}
            </div>
          </div>
        </div>
      )}
    </header>
  );
}

function Pixels(){
  let ref=useRef();
  useEffect(()=>{
    let c=ref.current,ctx=c.getContext('2d'),frame=0,last=0,w=0,h=0,a=[],visible=true;
    const resize=()=>{w=c.width=c.parentElement.clientWidth;h=c.height=844;a=Array.from({length:Math.ceil(w/8)*Math.ceil(h/8)},()=>Math.random()*.65)};
    resize();
    let obs=new ResizeObserver(resize);
    obs.observe(c.parentElement);
    let io=new IntersectionObserver(([e])=>{
      visible=e.isIntersecting;
      if(visible&&!frame)frame=requestAnimationFrame(draw);
    },{rootMargin:'120px'});
    io.observe(c);
    function draw(t){
      frame=0;
      if(!visible||document.hidden)return;
      if(t-last>75){
        let dt=(t-last)/1000;last=t;ctx.clearRect(0,0,w,h);
        let rows=Math.ceil(h/8);
        for(let i=0;i<a.length;i++){
          if(Math.random()<.12*Math.min(dt,1))a[i]=Math.random()*.65;
          ctx.fillStyle=`rgba(255,255,255,${a[i]})`;
          ctx.fillRect(Math.floor(i/rows)*8,(i%rows)*8,2,2);
        }
      }
      frame=requestAnimationFrame(draw);
    }
    frame=requestAnimationFrame(draw);
    return()=>{cancelAnimationFrame(frame);obs.disconnect();io.disconnect()};
  },[]);
  return <div className='pixels'><canvas ref={ref}/></div>;
}

const conversations=[
  [
    ['Walk-in customer needs ₹3,500 cash withdrawal via AePS.','Regulated banking rail ready. Verify customer presence on certified RD biometric device.'],
    ['Generate a clear confirmation receipt for the customer.','Sample receipt issued with bank reference ID and updated counter log.'],
  ],
  [
    ['Did today’s counter transfers and bill payments sync?','Yes. Every transaction status is logged with partner reference UTRs inside your portal.'],
    ['How is a pending IMPS transfer tracked?','Pending statuses appear in Settlement & Ticket logs with partner reconciliation guidance.'],
    ['Are sensitive card PINs or biometrics stored on web forms?','Never. Authentication occurs strictly on certified partner devices and rails.'],
  ],
  [
    ['Show this month’s illustrative counter activity summary.','Sample preview shows 342 transactions across AePS, DMT, BBPS, Micro ATM, and Recharges.'],
    ['Which categories drive daily neighborhood footfall?','Utility bill payments (BBPS) and assisted AePS banking lead repeat local visits.'],
    ['Where do retailers review settlement payouts?','Every partner payout schedule and reference ID is tracked in Settlement History.'],
  ],
  [
    ['Fetch customer electricity bill via BBPS consumer number.','Bill fetched from participating utility board. Confirm payable amount with customer.'],
    ['Process FASTag and prepaid mobile recharge next.','Both top-up modules are accessible from the same single FeonkPay portal screen.'],
    ['Provide printed or WhatsApp receipt confirmation?','Ready — standardized transaction reference receipt generated for customer records.'],
  ],
  [
    ['Onboard a verified kirana shop in Indore district.','Preliminary shop details logged. Secured partner KYC link prepared for applicant.'],
    ['Review distributor network approval queue.','Active and Pending KYC outlets appear side by side in the Distributor Workspace.'],
    ['Need onboarding support for a new retail counter?','Direct support desk available at +91 93290 31331 and info@feonkpay.com.'],
  ],
];

function Agent({tab,time}){
  let stage=tab===1?Math.min(2,Math.floor(time/3000)):tab===2?Math.min(2,Math.floor(time/3000)):tab===3?Math.min(2,Math.floor(time/2700)):Math.min(2,Math.floor(time/3500));
  let items=tab===0?conversations[0].slice(0,time>4500?2:1):tab===4?conversations[4].slice(0,stage+1):[conversations[tab][stage]];
  return (
    <div className='agent'>
      <div className='agent-head'>FeonkPay Guide<span><i/>Partner Desk</span></div>
      <div className={'conversation '+(tab===2?'analytics-conversation':'')}>
        {items.map((m,i)=>(
          <div key={m[0]} className='exchange'>
            <div className='prompt'>{m[0]}</div>
            <div className={'reply '+((time>800||i>0)?'shown':'')}>
              {tab!==0&&<span className='check'>✓</span>}
              <span>{m[1]}</span>
            </div>
            {tab===0&&i===0&&(
              <div className='checklist'>
                {['Retailer KYC Verified','RD Device Connected','Digital Receipt Ready'].map((n,j)=>(
                  <div key={n} className={time>1100+j*650?'done':''}><i>✓</i>{n}</div>
                ))}
              </div>
            )}
          </div>
        ))}
      </div>
      <div className='composer'>Support: +91 93290 31331<span>→</span></div>
    </div>
  );
}

function Phone({i,time}){
  return (
    <div className={'flow-node node-'+i+' '+(time>i*700?'visible':'')}>
      <div className='node-label'><span>0{i+1}</span>{['Retail Counter','Service Select','Digital Receipt'][i]}</div>
      <div className={'phone '+(i===2&&time>3500?'highlight':'')}>
        <div className='phone-status'><span>9:41</span><span>••• ▰</span></div>
        {i===0?(
          <>
            <div className='welcome-art'>
              <img src='/images/hero-retail-banking.jpg' alt='Indian retail counter digital banking'/>
              <span>✓ Verified Outlet</span>
            </div>
            <div className='phone-body'>
              <small className='eyebrow'>FEONKPAY RETAILER</small>
              <h3>Neighborhood financial desk.</h3>
              <p>Offer assisted banking, bills, and recharges from one counter.</p>
              <div className='phone-cta'>Open Counter <span>→</span></div>
            </div>
          </>
        ):i===1?(
          <div className='phone-body personalize'>
            <div className='step-dots'><i/><i/><i/></div>
            <h3>Select daily service.</h3>
            <p>Choose a partner-enabled module:</p>
            <div className='portraits'>
              <div>
                <img src='/images/retailer-counter.jpg' alt='Retailer POS counter'/>
                <span>AePS Cash <b>✓</b></span>
              </div>
              <div>
                <img src='/images/financial-inclusion.jpg' alt='Regional partner onboarding'/>
                <span>Micro ATM</span>
              </div>
            </div>
            <div className='choice'>BBPS Utility &amp; DMT <span>→</span></div>
            <div className='phone-cta'>Continue <span>→</span></div>
          </div>
        ):(
          <div className='phone-body paywall'>
            <div className='spark'><Spark/></div>
            <h3>Receipt <em>Con-<wbr/>firmed.</em></h3>
            <p>Illustrative Sample Preview</p>
            <div className='benefits'>✓ AePS Cash Withdrawal<br/>✓ Partner Ref #FP-89412</div>
            <div className={'plan '+(time>5500?'trial':'')}>
              {time>5500&&<small>Sample UI</small>}
              <strong>Amount</strong>
              <span>₹3,500.00</span>
              <i>●</i>
            </div>
            <div className='monthly'>Mode <span>Biometric RD</span></div>
            <div className='phone-cta'>{time>5500?'Share Receipt':'Processing...'} <span>→</span></div>
            <small className='terms'>Processed via regulated banking partner</small>
          </div>
        )}
      </div>
      {i<2&&<span className='flow-arrow'>→</span>}
    </div>
  );
}

function Builder({time}){
  return (
    <div className='builder-canvas'>
      <div className='rail'>
        <span><img src='https://assets.21st.dev/42nd/studio/d269a2a40f0efd56cff436c0b2022ad58c9ddf6a94e1b85c3b7e01bb5d1881ee/assets/plus.svg' alt=''/></span>
        <span><img src='https://assets.21st.dev/42nd/studio/d269a2a40f0efd56cff436c0b2022ad58c9ddf6a94e1b85c3b7e01bb5d1881ee/assets/layers.svg' alt=''/></span>
        <span><img src='https://assets.21st.dev/42nd/studio/d269a2a40f0efd56cff436c0b2022ad58c9ddf6a94e1b85c3b7e01bb5d1881ee/assets/product.svg' alt=''/></span>
        <span><img src='https://assets.21st.dev/42nd/studio/d269a2a40f0efd56cff436c0b2022ad58c9ddf6a94e1b85c3b7e01bb5d1881ee/assets/palette.svg' alt=''/></span>
      </div>
      <div className='canvas-tools'>
        <span><img src='https://assets.21st.dev/42nd/studio/d269a2a40f0efd56cff436c0b2022ad58c9ddf6a94e1b85c3b7e01bb5d1881ee/assets/cursor.svg' alt=''/></span>
        <span><img src='https://assets.21st.dev/42nd/studio/d269a2a40f0efd56cff436c0b2022ad58c9ddf6a94e1b85c3b7e01bb5d1881ee/assets/flow.svg' alt=''/></span>
        <span>FP</span>
      </div>
      <div className='flow'>{[0,1,2].map(i=><Phone key={i} i={i} time={time}/>)}</div>
      <footer><span><i/>{time>5500?'Sample counter flow ready':'Preparing service flow'}</span><span>Sample UI · 100%</span></footer>
    </div>
  );
}

function Chart({multi=false}){
  return (
    <svg className='chart' viewBox='0 0 320 140' preserveAspectRatio='none'>
      <g stroke='#eeeaf7' strokeWidth='1'>{[15,65,115].map(y=><path key={y} d={'M25 '+y+'H315'}/>)}</g>
      <g fontSize='7' fill='#958b9c'>
        <text x='0' y='9'>{multi?'₹2L':'₹4.5L'}</text>
        <text x='0' y='65'>{multi?'₹1L':'₹2.2L'}</text>
        <text x='0' y='118'>₹0</text>
        <text x='27' y='135'>Aug</text>
        <text x='100' y='135'>Sep</text>
        <text x='175' y='135'>Oct</text>
        <text x='245' y='135'>Dec</text>
      </g>
      {multi
        ?['#7D3BED','#5ECD9F','#4da5f9','#e69e4b','#1D1036'].map((c,i)=><path key={c} d={'M28 '+(60+i*8)+' L100 '+(47+i*10)+' L175 '+(45+i*9)+' L245 '+(33+i*11)+' L315 '+(27+i*12)} fill='none' stroke={c} strokeWidth='1.7'/>)
        :<>
          <path d='M28 68 L90 62 L150 56 L210 50 L257 40 V115 H28Z' fill='#f6f2ff'/>
          <path className='draw-line' d='M28 68 L90 62 L150 56 L210 50 L257 40' fill='none' stroke='#7D3BED' strokeWidth='2'/>
          <path d='M257 40 L315 29' fill='none' stroke='#5ECD9F' strokeWidth='2' strokeDasharray='5 4'/>
          <path d='M257 15V115' stroke='#e2d9f4' strokeDasharray='3 4'/>
        </>}
    </svg>
  );
}

function Analytics({time}){
  return (
    <div className='analytics-grid'>
      <div className='metric-card'>
        <h4>Monthly Volume (Sample)</h4>
        <div className='metric-number'>₹4.48L <small>illustrative sample <em>prototype</em></small></div>
        <div className='legend'>━ Sample Counter Volume　┄ Trend</div>
        <Chart/>
      </div>
      <div className='metric-card'>
        <h4>Service Mix (Sample)</h4>
        <div className='country-legend'>{['AePS','DMT','BBPS','Micro ATM','Recharge'].map((n,i)=><span key={n}><i style={{background:['#7D3BED','#5ECD9F','#4da5f9','#e69e4b','#1D1036'][i]}}/>{n}</span>)}</div>
        <Chart multi/>
      </div>
      <div className={'metric-card '+(time>3000&&time<6000?'focused':'')}>
        <h4>Sample Counter Mix</h4>
        <div className='metric-number'>342 <small>illustrative monthly transactions</small></div>
        <div className='funnel-chart'>{[['AePS','112','Cash/Bal',100],['DMT','74','IMPS/NEFT',70],['BBPS','68','Utilities',62],['Top-up','88','QR/Rech',78]].map(x=><div key={x[0]}><small>{x[0]}</small><b>{x[1]}</b><small>{x[2]}</small><i style={{height:(x[3]*0.9)+'px'}}/></div>)}</div>
      </div>
      <div className={'metric-card '+(time>6000?'focused':'')}>
        <h4>Recent Log <span>✦ Sample UI</span></h4>
        <small>Illustrative entries · Non-live preview</small>
        <table className='cohort'>
          <thead><tr>{['Service','Mode','Amount','Status'].map(t=><th key={t}>{t}</th>)}</tr></thead>
          <tbody>
            {[['AePS Cash','RD Bio','₹3,500','Success'],['Elec Bill','BBPS','₹1,840','Success'],['Money Trf','IMPS','₹5,000','Review']].map(r=><tr key={r[0]}>{r.map((n,i)=><td key={i}>{n}</td>)}</tr>)}
          </tbody>
        </table>
      </div>
    </div>
  );
}

function Infra({time}){
  return (
    <div className='infra-scene'>
      <svg className='wires' viewBox='0 0 740 450'>
        <g fill='none' stroke='#d4c6ff' strokeWidth='1.4'>
          {[0,5,10].map(n=>(
            <g key={n}>
              <path d={'M170 '+(165+n)+'H210Q220 '+(165+n)+' 230 '+(155+n)+'L250 '+(145+n)+'H290'}/>
              <path d={'M450 '+(145+n)+'H480L510 '+(165+n)+'H560'}/>
              <path d={'M170 '+(210+n)+'H210L230 '+(195+n)+'H290'}/>
              <path d={'M450 '+(195+n)+'H480L510 '+(210+n)+'H560'}/>
              <path d={'M330 240V265Q330 275 320 275H130Q120 275 120 285V325'}/>
              <path d={'M400 240V265L420 275H490L510 290V325'}/>
            </g>
          ))}
        </g>
        <circle r='3' fill='#7D3BED'><animateMotion dur='3s' repeatCount='indefinite' path='M170 165H210L250 145H290'/></circle>
        <circle r='3' fill='#5ECD9F'><animateMotion dur='4s' repeatCount='indefinite' path='M450 145H480L510 165H560'/></circle>
      </svg>
      <div className='infra-top'>
        <div className='infra-card app-card'>
          <h4>▣ Local Retail Shop</h4>
          <small>Single FeonkPay Portal <em>✓ KYC Ready</em></small>
          <code>FeonkPay Counter UI</code>
          <div className='sdk-list'>
            {['AePS','Micro ATM','IMPS/NEFT','UPI QR','BBPS','Recharge','Travel','Insurance'].map(s=>(
              <span key={s}>{s}</span>
            ))}
          </div>
        </div>
        <div className='adapty-chip'>
          <span style={{width:'24px',height:'24px',display:'inline-block'}}><FeonkMonogram/></span>
          <span>✓ Onboarding &amp; KYC</span>
          <span>✓ Unified Counter UI</span>
          <span>✓ Receipts &amp; Support</span>
          <small>• Technology Platform</small>
        </div>
        <div className='infra-card stores'>
          <h4>Regulated Partners</h4>
          {['Banking Partners','BBPS Operating Unit','Payment Aggregators','Travel APIs','Licensed Insurers'].map((s,i)=>(
            <div key={s} className={i===0?'active':''}>{s}<span>✓</span></div>
          ))}
        </div>
      </div>
      <div className='infra-labels'><span>ONE UNIFIED PORTAL ⠿</span><span>REGULATED PARTNER EXECUTION ⠿</span></div>
      <div className='infra-bottom'>
        <div className='infra-card server'>
          <h4>▤ Counter Ledger</h4>
          <small>Reference IDs · Receipts · Reconciliation</small>
          {['aeps_withdrawal_receipt','bbps_bill_confirmed','dmt_utr_logged'].map(s=>(
            <div key={s}><code>{s}</code><span>✓ Logged</span></div>
          ))}
        </div>
        <div className='infra-card tools'>
          <h4>Daily Service Modules <small>9 categories</small></h4>
          <div>
            {['Electricity','Water Bill','Piped Gas','Broadband','FASTag','Mobile/DTH','Flights','Motor Ins.'].map(s=>(
              <span key={s}>{s}</span>
            ))}
          </div>
        </div>
      </div>
      <span className={'signal '+(time>8000?'billing':'')}>
        {time>10000?'Grievance Redressal active':time>5000?'Regulated partner rails':'FeonkPay technology layer'}
      </span>
    </div>
  );
}

function Experiments({time}){
  let s=Math.min(2,Math.floor(time/2700));
  return (
    <div className='experiment' key={s}>
      <h2>{['BBPS Bill Fetch & Pay','Prepaid & FASTag Top-ups','Transparent Customer Receipt'][s]}</h2>
      <p>{['Electricity · Water · Gas · Broadband · EMI','Mobile · DTH · Data Card · OTT · FASTag','Standardized Reference ID on Every Order'][s]}</p>
      {s===0?(
        <>
          <div className='price-pair'>
            <div><small>Biller Category</small><strong>Electricity</strong><span>Auto Bill Fetch</span></div>
            <b>→</b>
            <div className='new-price'><small>Sample Due</small><strong>₹1,840</strong><span>Verified Consumer</span><em>✓ Ready</em></div>
          </div>
          <div className='pushed'>Processed via authorized BBPS Operating Unit <span>Sample Preview</span></div>
          <div className='store-pair'><span>✓ Electricity &amp; Water <small>BBPS</small></span><span>✓ Loan EMI &amp; Cards <small>BBPS</small></span></div>
        </>
      ):s===1?(
        <div className='audience'>
          <h3>🇮🇳 All-India Prepaid Coverage <em>Unified Wallet</em></h3>
          <div className='audience-labels'>Category<span>Mode</span></div>
          {['Mobile & DTH Recharges','FASTag & OTT Vouchers'].map((n,i)=>(
            <div className='split' key={n}><b>{i?'B':'A'}</b>{n}<span>Partner API</span></div>
          ))}
          <div className='other-users'>Plan summaries displayed prior to confirmation <span>Zero guesswork</span></div>
        </div>
      ):(
        <>
          <div className='prediction-label'>✓ Customer Confidence <span>Digital Records</span></div>
          <small>Clear breakdown before and after confirmation</small>
          <div className='probability'>
            <div><b>1</b>Consumer &amp; Biller Verified<strong>100%</strong></div>
            <div className='winner'><b>2</b>Reference Receipt Issued<strong>Instant UI</strong></div>
            <i/>
          </div>
          <div className='recommend'>✓ Dedicated Support Desk for Pending Queries<small>+91 93290 31331 · info@feonkpay.com</small></div>
        </>
      )}
    </div>
  );
}

function CoinStack(){
  return (
    <svg className='coin-art' viewBox='0 0 120 100'>
      <g stroke='#5ECD9F' strokeWidth='1'>
        <path d='M60 25v53c0 12 52 12 52 0V25' fill='#7D3BED'/>
        {[36,46,56,66,77].map(y=><path key={y} d={'M60 '+y+'c0 12 52 12 52 0'} fill='none'/>)}
        <ellipse cx='86' cy='25' rx='26' ry='9' fill='#9E6BFF'/>
        <ellipse cx='86' cy='25' rx='20' ry='5' fill='none'/>
        <path d='M6 66v15c0 13 59 13 59 0V66' fill='#5ECD9F'/>
        <path d='M6 74c0 13 59 13 59 0' fill='none'/>
        <ellipse cx='35.5' cy='66' rx='29.5' ry='10' fill='#9AE8C6'/>
        <ellipse cx='35.5' cy='66' rx='23' ry='6' fill='none'/>
        <ellipse cx='85' cy='76' rx='17' ry='22' fill='#1D1036'/>
        <ellipse cx='85' cy='76' rx='13' ry='17' fill='#7D3BED'/>
      </g>
      <text x='85' y='84' textAnchor='middle' fontSize='22' fill='#FFFFFF'>₹</text>
    </svg>
  );
}

function Acquisition({time}){
  return (
    <div className='acquisition-grid'>
      <div className='acq-card match'>
        <h3>Turn your shop into a service point</h3>
        <div className='match-pair'>
          <div>
            <small>Local Outlet</small>
            <img src='/images/retailer-counter.jpg' alt='Retailer shop counter'/>
            <small>Kirana / Mobile Shop</small>
          </div>
          <b>→</b>
          <div className={time>1300?'matched':''}>
            <strong>FeonkPay Digital Desk</strong>
            <img src='/images/hero-retail-banking.jpg' alt='Customer digital payment'/>
            <span className='tiny-cta'>9 Service Categories</span>
          </div>
        </div>
      </div>
      <div className='acq-card finance'>
        <h3>✓ Digital Collections</h3>
        <p>Accept UPI, Static QR, Dynamic QR &amp; Payment Links.</p>
        <div className='money'><small>Sample QR Preview</small><strong>₹1,250</strong><small>Dynamic UPI QR</small></div>
        <CoinStack/>
      </div>
      <div className='acq-card fox'>
        <h3><span>◆</span> Guided Onboarding</h3>
        <p>5-step structured KYC &amp; service activation.</p>
        <div className='web-funnel'>
          <div><img src='/images/financial-inclusion.jpg' alt='Onboarding'/><i/><i/><b/><small>Enquiry</small></div>
          <span>→</span>
          <div><strong>KYC</strong><i/><i/><b>✓</b><small>Verify</small></div>
          <span>→</span>
          <div><em>FP</em><i/><i/><small>Active</small></div>
        </div>
      </div>
      <div className='acq-card ads'>
        <h3>◆ Distributor Desk <small>Sample</small></h3>
        <table>
          <thead><tr><th>City</th><th>Outlets</th><th>Status</th></tr></thead>
          <tbody>
            {[['Indore','Active','Verified'],['Ujjain','Active','Verified'],['Bhopal','Pending','KYC']].map(r=>(
              <tr key={r[0]}>{r.map((n,i)=><td key={i}>{n}</td>)}</tr>
            ))}
          </tbody>
        </table>
        <small className={time>8000?'optimized':''}>✓ Regional network tracking</small>
      </div>
      <div className='attribution'>
        <b>✦ FeonkPay Support</b>
        <span>Direct onboarding &amp; operational desk across India.</span>
        <strong><small>Official Helpline</small>+91 93290 31331</strong>
      </div>
    </div>
  );
}

function Showcase(){
  const [tab,setTab]=useState(0),[manual,setManual]=useState(false),[time,setTime]=useState(0),[inView,setInView]=useState(true);
  const start=useRef(performance.now()),swipe=useRef(null),boxRef=useRef(null);
  useEffect(()=>{
    const el=boxRef.current;if(!el)return;
    const io=new IntersectionObserver(([e])=>setInView(e.isIntersecting),{rootMargin:'120px'});
    io.observe(el);return()=>io.disconnect();
  },[]);
  useEffect(()=>{if(!inView)return;start.current=performance.now();setTime(0);let timer=setInterval(()=>setTime(performance.now()-start.current),250);return()=>clearInterval(timer)},[tab,inView]);
  useEffect(()=>{if(manual||!inView)return;let timer=setTimeout(()=>setTab(t=>(t+1)%5),durations[tab]);return()=>clearTimeout(timer)},[tab,manual,inView]);
  const select=i=>{setManual(true);setTab(i)};
  return (
    <div ref={boxRef} className='showcase' style={{'--duration':durations[tab]+'ms'}}>
      <div className='tablist' role='tablist' aria-label='FeonkPay platform features'>
        {tabs.map((n,i)=>(
          <button key={n} role='tab' aria-selected={tab===i} className={tab===i?'active':''} onClick={()=>select(i)} onKeyDown={e=>{if(e.key==='ArrowRight')select((tab+1)%5);if(e.key==='ArrowLeft')select((tab+4)%5)}}>
            {n}{tab===i&&<i key={manual?'manual':tab} className={manual?'full':'progress'}/>}
          </button>
        ))}
      </div>
      <div className='panel' role='tabpanel' onPointerDown={e=>{if(e.pointerType==='touch')swipe.current={x:e.clientX,y:e.clientY}}} onPointerUp={e=>{let p=swipe.current;if(p&&Math.abs(e.clientX-p.x)>40&&Math.abs(e.clientX-p.x)>Math.abs(e.clientY-p.y)*2)select((tab+(e.clientX<p.x?1:4))%5);swipe.current=null}}>
        <div className='windows' key={tab}>
          <Agent tab={tab} time={time}/>
          <div className={'dashboard dashboard-'+tab}>
            <div className='dashboard-head'>
              <Mark/>
              <span className='muted'>FeonkPay /</span>
              <strong>{titles[tab]}</strong>
              <span className='live'>• Sample Preview</span>
            </div>
            {tab===0?<Builder time={time}/>:tab===1?<Infra time={time}/>:tab===2?<Analytics time={time}/>:tab===3?<Experiments time={time}/>:<Acquisition time={time}/>}
          </div>
        </div>
      </div>
    </div>
  );
}

export default function App(){
  return (
    <>
      <main id='revenue-hero'>
        {/* Behind-layer FeonkPay visual on right half with smooth right-side fade */}
        <div className='feonk-hero-bg-visual' aria-hidden='true'>
          <img
            src='/images/feonkpay-hero-right.jpg'
            alt='FeonkPay retail shopkeeper assisting a customer with digital payment'
          />
          <span className='feonk-hero-right-fade' />
        </div>

        <div className='hero-copy'>
          <Link className='announcement' to='/about' data-grid-avoid>
            <span>FeonkPay</span>Your Growth, Our Technology <i>›</i>
          </Link>
          <div className='intro'>
            <div className='intro-left'>
              <h1 data-grid-avoid>
                Digital Financial OS<br/>
                <span className='gradient'>for local</span>
                <span className='hero-icon'><Mark/></span>
                <span className='apps'>businesses</span>
              </h1>
              <div className='hero-support'>
                <ul className='hero-points' data-grid-avoid>
                  <li>No extra staff</li>
                  <li>Start in 3 steps</li>
                  <li>Earn on every service</li>
                </ul>
                <p data-grid-avoid>Help your customers withdraw cash, send money home and pay bills at the counter they already know.</p>
              </div>
              <div className='hero-actions flex-wrap'>
                <WhiteContactOrbitButton href='/retailers'>Become a Retailer</WhiteContactOrbitButton>
                <WhiteContactOrbitButton href='/services'>KNOW MORE</WhiteContactOrbitButton>
              </div>
            </div>
          </div>
        </div>
      </main>
      <div
        className='viewport-frost'
        aria-hidden='true'
        style={{
          height: '64px',
          background: 'transparent',
          backdropFilter: 'blur(10px)',
          WebkitBackdropFilter: 'blur(10px)',
          maskImage: 'linear-gradient(to bottom, transparent 0%, rgba(0,0,0,0.45) 55%, #000 100%)',
          WebkitMaskImage: 'linear-gradient(to bottom, transparent 0%, rgba(0,0,0,0.45) 55%, #000 100%)',
        }}
      />
    </>
  );
}
