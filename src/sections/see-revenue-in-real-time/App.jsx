import React, {useState,useEffect,useRef} from 'react';

const colors=['#7D3BED','#5ECD9F','#4da5f9','#a280ea','#1D1036'];
const tabs=[
  ['Counter overview (Sample)','Illustrative view of daily transactions, wallet balance, and service mix.'],
  ['Filter & reconcile cleanly','Group and filter counter activity by AePS, DMT, BBPS, Micro ATM, or status.'],
  ['Track every status step','Follow transactions from initiation to partner confirmation and digital receipt.'],
  ['Settlement & reports view','Review historical partner settlements and downloadable ledger summaries.'],
];

function FeonkWhiteLogo(){
  return (
    <svg viewBox="0 0 177 171" fill="none" style={{width:'15px',height:'15px'}} aria-hidden="true">
      <path d="M16 14C12.6863 14 10 16.6863 10 20V157H39V42H73V157H102V114H116C145.823 114 168 92.2 168 64C168 35.8 145.823 14 116 14H16ZM102 42H115C129.359 42 139.5 51.4 139.5 64C139.5 76.6 129.359 86 115 86H102V42Z" fill="#FFFFFF" fillRule="evenodd" clipRule="evenodd"/>
      <rect x="10" y="74" width="46" height="28" rx="1.5" fill="#5ECD9F"/>
    </svg>
  );
}

function Chart({series=[[134,104,92,63,73,52,43]],fills=false,y=['₹4.5L','₹0'],x=['Aug','Oct','Dec'],small=false,dashed=false,positions}){
  return (
    <div className={'chart '+(small?'compact':'')}>
      <div className="yaxis">{y.map(v=><span key={v}>{v}</span>)}</div>
      <div className="plot">
        <svg viewBox="0 0 600 180" preserveAspectRatio="none">
          {[0,90,180].map(v=><line key={v} x1="0" x2="600" y1={v} y2={v} stroke="#e9e4ef" strokeDasharray="3 5"/>)}
          {series.map((s,i)=>{
            const pts=s.map((v,j)=>`${(positions?positions[j]:j*600/(s.length-1))},${v}`).join(' ');
            return <g key={i}>{fills&&<polygon points={'0,180 '+pts+' 600,180'} fill={i?'#e4f6f2':'#ece8fd'}/>}<polyline points={pts} fill="none" stroke={i===1&&small?'#5ECD9F':colors[i]} strokeWidth="2.3" vectorEffect="non-scaling-stroke" strokeDasharray={dashed?'5 5':undefined}/></g>;
          })}
        </svg>
        {x&&<div className="xaxis">{x.map(v=><span key={v}>{v}</span>)}</div>}
      </div>
    </div>
  );
}

function Legend({items=['AePS & ATM','DMT & BBPS'],values=['₹2.37L','₹1.88L']}){
  return <div className="legend">{items.map((v,i)=><span key={v}><i style={{background:i?'#5ECD9F':colors[0]}}/>{v} <b>{values[i]}</b></span>)}</div>;
}

function Head({name,value,delta,previous}){
  return <div className="metric-head"><span>{name}</span><strong>{value}</strong>{previous&&<span className="previous">Sample 6-mo view</span>}{delta&&<b className="delta">{delta}</b>}</div>;
}

function Bars({stack=false}){
  return (
    <>
      <div className="bar-chart">
        <div className="ticks"><span>{stack?'₹4.5L':'₹2.5L'}</span>{stack&&<span>₹2.2L</span>}<span>₹0</span></div>
        <div className={'bars '+(stack?'stacked':'')}>
          {[54,60,67,71,79,86,95].map((v,i)=>(
            <div key={i} style={stack?{height:(43.7+i*4.1)+'%', '--growth':1.004+i*.001}:undefined}>
              {stack
                ?[35,25,18,12,10].map((n,j)=><span key={j} style={{flex:n,background:['#7D3BED','#9A64F5','#5ECD9F','#a280ea','#cdc0f5'][j]}}/>)
                :<><span style={{height:v+'%','--growth':1.002+i*.002}}/><span style={{height:v*.49+'%','--growth':1.005+i*.002}}/></>}
            </div>
          ))}
        </div>
      </div>
      <div className="bar-axis"><span>Jul</span><span>Oct</span><span>Dec</span></div>
    </>
  );
}

function Overview(){
  const [tick,setTick]=useState(0);
  const gridRef=useRef(null);
  useEffect(()=>{
    let visible=false;
    const io=new IntersectionObserver(([e])=>{visible=e.isIntersecting},{rootMargin:'100px'});
    if(gridRef.current)io.observe(gridRef.current);
    let t=setInterval(()=>{if(visible&&!document.hidden)setTick(v=>v+1)},220);
    return()=>{clearInterval(t);io.disconnect()};
  },[]);
  let n=Math.sin(tick*.06)*.4;
  return (
    <div className="overview-grid" ref={gridRef}>
      <div className="widget">
        <Head name="Sample Volume" value={'₹'+(4.48+n*0.02).toFixed(2)+'L'}/>
        <Chart small fills series={[[134,104,92,63,73,52,43].map((v,i)=>v-n*i*.4),[164,144,137,128,132,117,113].map((v,i)=>v-n*i*.2)]}/>
        <Legend items={['Banking Rails','Bills & Top-up']} values={['₹3.62L','₹86.3K']}/>
      </div>
      <div className="widget">
        <Head name="Wallet (Sample)" value="₹48,250" delta="Prototype"/>
        <Bars/>
        <Legend/>
      </div>
      <div className="widget">
        <Head name="Sample Txns" value="342"/>
        <div className="subscription">
          <svg viewBox="0 0 100 100">
            <circle cx="50" cy="50" r="36" fill="none" stroke="#ece8fd" strokeWidth="12"/>
            <circle cx="50" cy="50" r="36" fill="none" stroke="#7D3BED" strokeWidth="12" strokeDasharray="216 226.19" transform="rotate(-90 50 50)"/>
            <text x="50" y="54" textAnchor="middle">96%</text>
          </svg>
          <div className="split">
            <div><span>Success</span><b>328</b><small>Sample</small></div>
            <div><span>Pending</span><b>6</b><small>Review</small></div>
          </div>
        </div>
      </div>
      <div className="widget arr">
        <Head name="Service Mix (Sample)" value="9 Categories" previous delta="Unified"/>
        <div className="arr-body">
          <div className="arr-plot"><Bars stack/></div>
          <div className="countries">
            <div className="search-line">Search service <span>9/9</span></div>
            <small>✓ All sample modules</small>
            {['AePS Banking','Money Transfer','BBPS Bills','Micro ATM','Recharges'].map((v,i)=>(
              <div key={v}><i style={{background:colors[i]}}/>{v}<b>{['₹1.86L','₹1.24L','₹64.2K','₹51.8K','₹22.1K'][i]}</b></div>
            ))}
          </div>
        </div>
      </div>
      <div className="trends">
        <div className="widget mini">
          <Head name="Sample Comm." value="₹6,420"/>
          <Chart small x={null} y={['₹8K','₹0']} series={[[72,64,68,56,53,49,42,39,32],[108,104,107,100,96,100,93,90,86]]}/>
          <Legend items={['AePS/ATM','Bills/DMT']} values={['₹3,180','₹3,240']}/>
        </div>
        <div className="widget mini">
          <Head name="Settlements" value="3 Logged"/>
          <Chart small x={null} y={['100%','0%']} fills series={[[180,82,87,78,84,74,69]]}/>
        </div>
      </div>
    </div>
  );
}

const sampleCats=['AePS Banking','Domestic DMT','BBPS Bills'];

function Breakdown(){
  return (
    <>
      <div className="filters">
        <span className="filter active">Filter: Service Category ﹀</span>
        <span className="filter active">Status: All (Sample)</span>
        <span className="filter">＋ Export CSV</span>
        <div className="switch muted"><span>daily</span><span className="chosen">monthly</span></div>
      </div>
      <div className="break-work">
        <div className="filter-menu">
          {['AePS','Micro ATM','Money Transfer','Digital QR','BBPS Bills','Recharges','Travel','Insurance','Settlements','Tickets'].map((v,i)=>(
            <div className={i===0?'chosen':''} key={v}><span>{v}</span>{i===0?<span>✓</span>:i===1?<small>1</small>:null}</div>
          ))}
        </div>
        <Chart positions={[0,11.48,22.95,45.9,100,150.82,300,600]} series={[[180,161.55,138.6,115.65,92.7,71.55,51.3,34.2],[180,166.5,148.5,130.5,112.5,99,90,81.9],[180,171,157.5,144,130.5,119.25,112.5,107.55]]} y={['₹2L','₹1L','₹0']} x={['Jul','Oct','Dec']}/>
        <div className="break-countries">
          <div className="search-box">⌕ Search</div>
          <small>Sample</small>
          {[...sampleCats,'Micro ATM','Recharge'].map((v,i)=>(
            <div key={v}><i style={i<3?{background:colors[i]}:{}}>{i<3?'✓':''}</i>{v} <b>{['₹1.86L','₹1.24L','₹64.2K'][i]}</b></div>
          ))}
        </div>
      </div>
      <table className="break-table">
        <thead><tr>{['Service (Sample)','Aug','Sep','Nov','Dec'].map(v=><th key={v}>{v}</th>)}</tr></thead>
        <tbody>
          {sampleCats.map((v,i)=>(
            <tr key={v}>
              <th><i className="dot" style={{background:colors[i]}}/>{v}</th>
              {[['₹1.12L','₹1.38L','₹1.64L','₹1.86L'],['₹78K','₹94K','₹1.10L','₹1.24L'],['₹41K','₹49K','₹57K','₹64K']][i].map((n,j)=>(
                <td key={j} style={{background:`rgba(125,59,237,${.08+j*.04})`}}>{n}</td>
              ))}
            </tr>
          ))}
        </tbody>
      </table>
    </>
  );
}

function Funnel(){
  let vals=[100,98,96,96,95];
  return (
    <div className="funnel">
      <div className="funnel-steps">
        {['Counter Request','Biller / Bank Check','Partner Auth','Receipt Issued','Reconciled'].map((v,i)=>(
          <div className="funnel-step" key={v}>
            <span>{v}</span>
            <strong>Step {i+1}</strong>
            <small>{['Customer present','Details confirmed','Certified device','Reference ID','Ledger logged'][i]}</small>
            <div className="funnel-plot">
              <div className="funnel-bar" style={{height:vals[i]+'%',background:i===2||i===3?'#7D3BED':undefined}}/>
              {i<4&&<div className="slope" style={{height:vals[i]+'%',clipPath:`polygon(0 0,100% ${100-vals[i+1]/vals[i]*100}%,100% 100%,0 100%)`}}/>}
            </div>
          </div>
        ))}
      </div>
      <div className="funnel-insights">
        <div className="focus"><span>UI Prototype Notice</span><strong>Sample Flow</strong><small>Live execution via regulated partners</small></div>
        <div className="result"><span>Support Desk</span><strong>+91 93290 31331</strong></div>
      </div>
    </div>
  );
}

const settlementRows=[
  ['STL-1216','16 Dec 2026','IMPS (Sample)','₹18,500','Completed'],
  ['STL-1214','14 Dec 2026','NEFT (Sample)','₹24,000','Completed'],
  ['STL-1211','11 Dec 2026','IMPS (Sample)','₹12,200','Processing'],
  ['STL-1208','08 Dec 2026','NEFT (Sample)','₹19,800','Completed'],
];

function Cohorts({ltv}){
  return (
    <>
      <table className="cohort-table">
        <thead><tr>{['Settlement Ref','Date','Mode','Sample Amount','Status'].map(v=><th key={v}>{v}</th>)}</tr></thead>
        <tbody>
          {settlementRows.map((row,i)=>(
            <tr key={row[0]}>
              <th><div><i className="dot" style={{background:colors[i]}}/>{row[0]}</div><small>Prototype log</small></th>
              {row.slice(1).map((v,j)=><td key={j} style={j===2?{background:'rgba(125,59,237,0.12)',fontWeight:600}:undefined}>{v}</td>)}
            </tr>
          ))}
        </tbody>
      </table>
      <div className="cohort-chart">
        <div className="cohort-heading">
          <strong>Illustrative {ltv?'Distributor Network':'Retailer Settlement'} Trend</strong>
          <div><span>― sample logged</span><span>╌ partner schedule</span></div>
        </div>
        <Chart y={['₹50K','₹0']} x={['Wk 1','Wk 2','Wk 3','Wk 4']}/>
      </div>
    </>
  );
}

function ReportPanel({tab,ltv,setLtv,outgoing=false}){
  return (
    <div className={'report '+(tab===0?'overview':'')+(outgoing?' outgoing':'')} aria-hidden={outgoing||undefined} role="tabpanel" id={outgoing?undefined:"report-panel"} aria-labelledby={'tab-'+tab}>
      <div className="report-header">
        <span className="mark"><FeonkWhiteLogo/></span>
        <strong>{['Retailer Dashboard (Sample)','Service Breakdown (Sample)','Transaction Lifecycle','Settlement History (Sample)'][tab]}</strong>
        <div className="header-aside">
          {tab===0?<><i className="status"/>Sample UI</>:tab===1?'Illustrative Data':tab===2?'Partner Verified':(
            <div className="switch">
              {['Retailer','Distributor'].map((v,i)=>(
                <label key={v}><input type="radio" name="metric" checked={ltv===!!i} onChange={()=>setLtv(!!i)}/><span className={ltv===!!i?'chosen':''}>{v}</span></label>
              ))}
            </div>
          )}
        </div>
      </div>
      <div className="report-body">{tab===0?<Overview/>:tab===1?<Breakdown/>:tab===2?<Funnel/>:<Cohorts ltv={ltv}/>}</div>
    </div>
  );
}

export default function App(){
  const [tab,setTab]=useState(0),[epoch,setEpoch]=useState(0),[paused,setPaused]=useState(false),[ltv,setLtv]=useState(false),[previous,setPrevious]=useState(null),[inView,setInView]=useState(false);
  const clock=useRef(0),last=useRef(performance.now()),secRef=useRef(null);
  useEffect(()=>{
    if(!secRef.current)return;
    const io=new IntersectionObserver(([e])=>setInView(e.isIntersecting),{rootMargin:'100px'});
    io.observe(secRef.current);return()=>io.disconnect();
  },[]);
  useEffect(()=>{if(previous===null)return;let t=setTimeout(()=>setPrevious(null),500);return()=>clearTimeout(t)},[previous,epoch]);
  const choose=(n)=>{if(n!==tab)setPrevious(tab);setTab(n);setEpoch(v=>v+1);clock.current=0};
  useEffect(()=>{if(!inView)return;last.current=performance.now();let timer=setInterval(()=>{let now=performance.now();if(!paused&&!document.hidden)clock.current+=now-last.current;last.current=now;if(clock.current>=7000)choose((tab+1)%4)},180);return()=>clearInterval(timer)},[paused,tab,epoch,inView]);
  return (
    <main>
      <section id="analytics" ref={secRef}>
        <div className="container">
          <div className="heading">
            <p className="eyebrow">Retailer &amp; Distributor Portal Preview</p>
            <h1>Track transactions &amp; settlements with complete clarity</h1>
            <a href="/dashboard/retailer">Open Interactive Dashboard Prototype <span className="arrow">›</span></a>
          </div>
          <div className="stage-shell" onMouseEnter={()=>setPaused(true)} onMouseLeave={()=>setPaused(false)} onFocusCapture={()=>setPaused(true)} onBlurCapture={()=>setPaused(false)}>
            <div className="analytics-stage">
              {previous!==null&&<ReportPanel tab={previous} ltv={ltv} setLtv={setLtv} outgoing/>}
              <ReportPanel key={epoch} tab={tab} ltv={ltv} setLtv={setLtv}/>
            </div>
          </div>
          <div className="tabs" role="tablist" aria-label="Portal capabilities">
            {tabs.map(([title,desc],i)=>(
              <button key={i} id={'tab-'+i} role="tab" aria-selected={tab===i} aria-controls="report-panel" tabIndex={tab===i?0:-1} onClick={()=>choose(i)} onKeyDown={e=>{let n=e.key==='ArrowRight'?(i+1)%4:e.key==='ArrowLeft'?(i+3)%4:e.key==='Home'?0:e.key==='End'?3:null;if(n!==null){e.preventDefault();choose(n);document.getElementById('tab-'+n).focus()}}}>
                {tab===i&&<span key={epoch} className="progress" style={{animationPlayState:paused?'paused':'running'}}/>}
                <p>{title}</p>
                <small>{desc}</small>
              </button>
            ))}
          </div>
          <div className="testimonial">
            <div className="rule"/>
            <div className="story">
              <div className="quiet" style={{background:'#F7F5FB',border:'1px solid #EAE8F3',borderRadius:'14px',display:'flex',alignItems:'center',justifyContent:'center',padding:'16px',fontWeight:800,color:'#1D1036',fontSize:'18px'}}>
                Feonk<span style={{color:'#7D3BED'}}>Pay</span>
              </div>
              <figure>
                <blockquote>“All dashboard figures shown above are illustrative sample prototypes. Once onboarded and KYC-verified, retailers view real partner-synced transaction logs and settlement history.”</blockquote>
                <figcaption>
                  <div>FeonkPay Portal Architecture<span>Retailer &amp; Distributor Workspaces</span></div>
                </figcaption>
              </figure>
              <div className="stat">
                <strong>2 Portals</strong>
                <p>dedicated UI for Retailers<br/>and Regional Distributors</p>
                <a href="/dashboard/distributor">Preview Distributor UI <span className="arrow">›</span></a>
              </div>
            </div>
          </div>
        </div>
      </section>
    </main>
  );
}
