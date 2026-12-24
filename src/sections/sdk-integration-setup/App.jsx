import React,{useState,useRef,useLayoutEffect} from 'react';

const retailerTabs=['1. Enquiry','2. Shop Info','3. Partner KYC','4. Activation'];
const retailerChecklists=[
  'Website:  https://feonkpay.com/retailers\nHelpline: +91 93290 31331 (Phone & WhatsApp)\nEmail:    info@feonkpay.com',
  'Business Name, Physical Shop Address & PIN Code\nBusiness Type: Kirana / Mobile / Medical / Service Counter\nActive Mobile Number & Valid Email Address',
  'Valid PAN Card (verified ONLY in secured partner KYC flow)\nActive Bank Account for Regulated Partner Settlements\nNote: Never share Aadhaar, OTPs, or PINs on public web forms',
  'Wait for Onboarding Review & Partner Approval\nActivate Eligible Services (AePS, Micro ATM, DMT, BBPS, QR)\nReceive Portal Credentials & Dedicated Support Access',
];

const distributorChecklists={
  'Eligibility':'// FeonkPay Regional Distributor Readiness\n- Indian citizen (18+) with local retail relationships\n- Experience in FMCG, telecom, or merchant networks\n- Operating district & city coverage plan\n- Commitment to transparent, ethical partner onboarding',
  'Responsibilities':'// Distributor Network Responsibilities\n- Identify genuine physical local retail outlets\n- Assist retailers with accurate onboarding guidance\n- Provide counter operational & receipt training\n- Coordinate local support with FeonkPay Desk',
  'Contact Desk':'// Official FeonkPay Partnership Desk\nPhone / WhatsApp : +91 93290 31331\nOfficial Email   : info@feonkpay.com\nPortal Preview   : /dashboard/distributor\nEnquiry Form     : /distributors',
};

function Spark(){return <svg viewBox="0 0 16 16" fill="none" aria-hidden="true"><path d="m6.4 3 1.9 4.4L13 9l-4.7 1.6L6.4 15l-1.6-4.4L.5 9l4.3-1.6L6.4 3ZM11 0v4M9 2h4m1 2v3m-1.5-1.5h3" stroke="currentColor" strokeWidth="1.2" strokeLinejoin="round"/></svg>}

function Tabs({items,value,onChange,label,kind=''}){
  const ref=useRef(),[slider,setSlider]=useState({});
  useLayoutEffect(()=>{
    const update=()=>{const b=ref.current?.children[value+1];if(b)setSlider({width:b.offsetWidth,transform:`translateX(${b.offsetLeft}px)`})};
    update();
    const observer=new ResizeObserver(update);
    observer.observe(ref.current);
    return()=>observer.disconnect();
  },[value,items]);
  return (
    <div role="tablist" aria-label={label} className={'tabs '+kind} ref={ref}>
      <span className="slider" style={slider}/>
      {items.map((item,i)=>(
        <button key={i} role="tab" aria-selected={i===value} tabIndex={i===value?0:-1} onClick={()=>onChange(i)} onKeyDown={e=>{let n;if(e.key==='ArrowRight')n=(value+1)%items.length;if(e.key==='ArrowLeft')n=(value+items.length-1)%items.length;if(e.key==='Home')n=0;if(e.key==='End')n=items.length-1;if(n!==undefined){e.preventDefault();onChange(n);ref.current.children[n+1].focus()}}}>
          {item}
        </button>
      ))}
    </div>
  );
}

function Copy({text}){
  const[copied,setCopied]=useState(false),timer=useRef();
  return (
    <button className="copy" aria-label={copied?'Copied':'Copy details'} onClick={async()=>{try{await navigator.clipboard.writeText(text)}catch{}setCopied(true);clearTimeout(timer.current);timer.current=setTimeout(()=>setCopied(false),2000)}}>
      {copied?<svg viewBox="0 0 16 16"><path d="m2 8 4 4 8-9"/></svg>:<svg viewBox="0 0 16 16"><rect x="2" y="4" width="10" height="11" rx="2"/><path d="M5 1h7a3 3 0 0 1 3 3v8"/></svg>}
    </button>
  );
}

function Code({text,command=false}){
  return (
    <div className={command?'command-code':'snippet-code'} role="tabpanel">
      <pre key={text}>
        {text.split('\n').map((line,i)=>(
          <React.Fragment key={i}>
            <span className="code-line" style={{'--chars':line.length,'--duration':`${Math.max(10,line.length*11)}ms`,'--delay':`${120+i*60}ms`,'--steps':Math.max(1,line.length)}}>
              <span className="number">{command?'›':i+1}</span>
              <span style={{color:line.startsWith('//')?'#5ECD9F':line.includes('93290')||line.includes('feonkpay')?'#CBB6FA':'#ECE8FD'}}>{line}</span>
              {line&&<span className="type-mask"/>}
              {!line&&' '}
            </span>
            {i<text.split('\n').length-1?'\n':''}
          </React.Fragment>
        ))}
      </pre>
      <Copy text={text}/>
    </div>
  );
}

export default function App(){
  const[mode,setMode]=useState(0),[stepTab,setStepTab]=useState(0),[distTab,setDistTab]=useState(0);
  const distKeys=Object.keys(distributorChecklists);
  return (
    <main>
      <section id="get-started">
        <header>
          <p>Structured Onboarding</p>
          <h1>Get started with FeonkPay<br/>at your retail outlet</h1>
        </header>
        <div className="panel-wrap">
          <div className="switch">
            <svg
              className="switch-curve"
              viewBox="0 -2 492 74"
              width="492"
              height="74"
              shapeRendering="geometricPrecision"
              aria-hidden="true"
            >
              <path
                d="M0 -2 L0 0 A36 36 0 0 1 30.857 17.457 L53.143 54.543 A36 36 0 0 0 84 72 L408 72 A36 36 0 0 0 438.857 54.543 L461.143 17.457 A36 36 0 0 1 492 0 L492 -2 Z"
                fill="#070706"
              />
            </svg>
            <Tabs label="Onboarding path" kind="mode-tabs" value={mode} onChange={setMode} items={['For Retailers','For Distributors']}/>
          </div>
          <div className={'panel '+(mode?'manual':'agent')}>
            <div className="panel-bg"/>
            <div className="panel-live" aria-hidden="true"><div className="live-gradient"/><div className="live-columns"/><div className="live-pixels"/></div>
            {mode===0?(
              <div className="agent-rows">
                <div className="step">
                  <div className="step-copy">
                    <span className="badge">1</span>
                    <h2>Submit your retailer enquiry &amp; shop details</h2>
                    <p>Start online with your contact and store information. Our team guides you through every verification requirement cleanly.</p>
                    <a className="guide" href="/retailers">Open Retailer Registration Form <span className="arrow">›</span></a>
                  </div>
                  <div className="terminal">
                    <Tabs label="Retailer onboarding steps" kind="agent-tabs" value={stepTab} onChange={setStepTab} items={retailerTabs}/>
                    <Code text={retailerChecklists[stepTab]} command/>
                  </div>
                </div>
                <div className="step">
                  <div className="step-copy">
                    <span className="badge">2</span>
                    <h2>Complete secured partner KYC &amp; activate</h2>
                    <p className="muted">Once verified and approved by regulated partners, activate eligible banking, utility, recharge, and payment services.</p>
                  </div>
                  <div className="terminal">
                    <Code text="Support Desk: +91 93290 31331  |  Email: info@feonkpay.com" command/>
                  </div>
                </div>
              </div>
            ):(
              <div className="manual-content" key="manual">
                <div className="manual-intro">
                  <div>
                    <p>Build your regional financial services network with FeonkPay.</p>
                    <p>Onboard verified local shops across your district, coordinate training,<br/>and track network readiness from your Distributor Dashboard.</p>
                  </div>
                  <a className="guide" href="/distributors">Open Distributor Enquiry Form <span className="arrow">›</span></a>
                </div>
                <div className="snippet">
                  <Tabs label="Distributor info" kind="platform-tabs" value={distTab} onChange={setDistTab} items={distKeys}/>
                  <Code text={distributorChecklists[distKeys[distTab]]}/>
                </div>
              </div>
            )}
            <footer>
              <div>
                <h2>{mode?'Ready to build a regional retailer network?':'Ready to start offering digital financial services?'}</h2>
                <p>{mode?'Submit your district details for a direct partnership review call.':'No Aadhaar numbers, OTPs, or bank PINs are ever requested on public website forms.'}</p>
              </div>
              <div className="actions">
                <a className="secondary" href="/contact">Contact Support</a>
                <a className="primary" href={mode?'/distributors':'/retailers'}>{mode?'Apply as Distributor':'Become a Retailer'}</a>
              </div>
            </footer>
          </div>
        </div>
      </section>
    </main>
  );
}
