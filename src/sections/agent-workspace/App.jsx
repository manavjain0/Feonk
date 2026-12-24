import React,{useEffect,useRef,useState} from 'react';
const clamp=(x,a=0,b=1)=>Math.min(b,Math.max(a,x));

const exchanges=[
 {prompt:'I run a local kirana & mobile shop. How do I start with FeonkPay?',reply:'Submit your shop details on the Become a Retailer form, complete secured PAN KYC with our onboarding team, and activate approved services like AePS, BBPS, and UPI QR.',duration:10000,think:'Checking onboarding steps…',delay:2400},
 {prompt:'Which daily financial services can I offer walk-in customers?',reply:'Once activated by regulated partners, offer AePS cash withdrawal, Micro ATM, IMPS/NEFT transfers, BBPS electricity & gas bills, recharges, travel bookings, and insurance assistance.',duration:11200,think:'Loading service suite…',delay:2600},
 {prompt:'Can I also onboard and manage multiple retail shops in my district?',reply:'Yes — apply as a FeonkPay Distributor to track retailer onboarding, monitor KYC approval queues, and support local outlets from one Distributor Dashboard.',duration:11500,think:'Opening distributor view…',delay:2500},
 {prompt:'Where can I reach support if a transaction is pending?',reply:'Contact our official desk anytime at +91 93290 31331 (Phone/WhatsApp) or info@feonkpay.com with your transaction reference ID.',duration:6000,think:'Connecting support info…',delay:1800},
];

function playback(time){
  let chapter=0,t=Math.min(time,38699);
  while(chapter<exchanges.length-1&&t>=exchanges[chapter].duration){t-=exchanges[chapter++].duration}
  const e=exchanges[chapter],sentAt=e.prompt.length*30+350,replyAt=sentAt+e.delay;
  return {
    chapter,
    typed:e.prompt.slice(0,Math.floor(t/30)),
    sent:t>=sentAt,
    reply:t>=replyAt,
    replyText:e.reply.slice(0,Math.floor(Math.max(0,t-replyAt)/22)),
    complete:t>=replyAt+e.reply.length*22,
    updating:chapter===1&&t>=sentAt&&t<replyAt,
    updated:chapter>1||(chapter===1&&t>=sentAt+e.delay*.55),
    published:chapter===3&&t>=replyAt,
  };
}

function Icon({kind}){
  return (
    <svg viewBox="0 0 16 16" fill="none" stroke="currentColor" strokeWidth="1.25" strokeLinecap="round" strokeLinejoin="round">
      {kind==='send'?<path d="M8 13V3m-4 4 4-4 4 4"/>:
       kind==='spark'?<><path d="m9 1 1.7 4.3L15 7l-4.3 1.7L9 13l-1.7-4.3L3 7l4.3-1.7ZM3 1v4M1 3h4m-2 8v4m-2-2h4"/></>:
       kind==='book'?<><path d="M8 14V4C6 1 2 2 1 2v10c3-1 5 0 7 2Zm0 0V4c2-3 6-2 7-2v10c-3-1-5 0-7 2Z"/></>:
       <><path d="M9 2H4a2 2 0 0 0-2 2v8a2 2 0 0 0 2 2h8a2 2 0 0 0 2-2V8M12 1v4m-2-2h4M3 13l6-6 5 4"/><circle cx="5" cy="5" r="1"/></>}
    </svg>
  );
}

function Window({name,title,p,front,setFront,visit,children}){
  const [pos,setPos]=useState({x:0,y:0});
  const drag=useRef(null);
  useEffect(()=>setPos({x:0,y:0}),[visit]);
  let style={};
  if(name==='chat'){const a=clamp((p-.28)/.5);style={width:486+74*a,transform:`translateX(${-37*a}px)`}}
  else if(name==='paywall'){const a=clamp((p-.08)/.56);style={transform:`translate(${398.55*a}px,${-155*a}px) scale(${1+.15*a})`}}
  else{const at=name==='analytics'?.23:.4,a=clamp((p-at)/.35);style={opacity:clamp((p-at)/.28),pointerEvents:p>at+.05?'auto':'none',transform:`translate(${18*(1-a)}cqw,${(name==='analytics'?50:-120)*(1-a)}px)`}}
  const handleKey=e=>{
    const d={ArrowLeft:[-10,0],ArrowRight:[10,0],ArrowUp:[0,-10],ArrowDown:[0,10]}[e.key];
    if(e.key==='Home'){e.preventDefault();setPos({x:0,y:0})}
    if(d){e.preventDefault();setPos(v=>({x:clamp(v.x+d[0],-240,240),y:clamp(v.y+d[1],-160,160)}))}
  };
  return (
    <div className={`window-position ${name}`} data-window={name} style={{...style,zIndex:front===name?5:name==='chat'?4:2}}>
      <div className="window" style={{transform:`translate(${pos.x}px,${pos.y}px)`}} onPointerDown={e=>{if(e.button!==0||innerWidth<1000)return;setFront(name);drag.current={x:e.clientX,y:e.clientY,px:pos.x,py:pos.y};e.currentTarget.setPointerCapture(e.pointerId)}} onPointerMove={e=>{if(drag.current){const d=drag.current;setPos({x:clamp(d.px+e.clientX-d.x,-240,240),y:clamp(d.py+e.clientY-d.y,-160,160)})}}} onPointerUp={()=>drag.current=null} onPointerCancel={()=>drag.current=null}>
        <button className={['analytics','campaigns'].includes(name)?'window-handle':'keyboard-handle'} aria-label={`Move ${title} window.`} onFocus={()=>setFront(name)} onKeyDown={handleKey}>
          {['analytics','campaigns'].includes(name)?<><span className="dots"><i/><i/><i/></span><span>{title}</span><span className="grip">⠿</span></>:<span>Move {title}</span>}
        </button>
        {children}
      </div>
    </div>
  );
}

function Phone({state}){
  const benefits=state.updated
    ?['AePS & Micro ATM Banking','IMPS / NEFT Money Transfer','BBPS Bills & FASTag Top-ups','UPI Static & Dynamic QR']
    :['Single Retailer Web Portal','5-Step Guided KYC Onboarding','Digital Receipts for Customers','Phone & WhatsApp Support'];
  return (
    <>
      <div className="phone">
        <div className="phone-metal"/><div className="side-button"/>
        <div className="phone-content">
          <div className={`paywall-screen ${state.updated?'updated':''}`}>
            <div className="portrait"><img src="/images/retailer-counter.jpg" alt="Indian retail counter with payment terminal"/></div>
            <h3>{state.updated?<>FeonkPay <em>Retailer</em><br/>Counter Ready</>:<>FeonkPay<br/>Partner App</>}</h3>
            <div className="plan"><span>Retailer</span><span>Distributor <b>Network</b></span></div>
            <div className="benefits">{benefits.map((b,i)=><div key={b}><span>{b}</span><i className={`orb orb-${i}`}/></div>)}</div>
            <div className="offer">Your Growth, Our Technology</div>
          </div>
        </div>
        <div className="island"><i/></div>
        {state.updating&&<div className="editing-beam"/>}
      </div>
      {(state.updated||state.updating)&&<div className={`paywall-status ${state.published?'live':''}`}>✓ {state.updating?'Loading services…':state.published?'Support: +91 93290 31331':'Sample Portal UI Preview'}</div>}
    </>
  );
}

function Chart({type='line',phase=0,large=false}){
  const vals=(type==='stack'?[54,56,60,62,65,68,74]:[25,42,49,66,60,72,78]).map((v,i)=>v+Math.sin(phase*Math.PI*2+i)*3);
  return (
    <svg className={`chart ${large?'large':''}`} viewBox="0 0 260 100" preserveAspectRatio="none">
      <g stroke="#e4e4e4" strokeDasharray="2 3" strokeWidth=".6">{[10,50,90].map(y=><path key={y} d={`M0 ${y}H260`}/>)}</g>
      {type==='bars'
        ?vals.map((v,i)=><g key={i}><rect x={i*36+4} y={100-v} width="12" height={v} fill="#7D3BED"/><rect x={i*36+17} y={100-v*.51} width="12" height={v*.51} fill="#5ECD9F"/></g>)
        :type==='stack'
        ?vals.map((v,i)=><g key={i}>{['#1D1036','#5B21C8','#7D3BED','#5ECD9F','#ECE8FD'].map((c,j)=><rect key={c} x={i*36+5} y={100-v+j*v/5} width="22" height={v/5} fill={c}/>)}</g>)
        :<><polygon points={`0,100 ${vals.map((v,i)=>`${i*43.3},${100-v}`).join(' ')} 260,100`} fill="#ece8fd"/><polygon points={`0,100 ${vals.map((v,i)=>`${i*43.3},${100-v*.49}`).join(' ')} 260,100`} fill="#e4f6f2"/><polyline points={vals.map((v,i)=>`${i*43.3},${100-v}`).join(' ')} fill="none" stroke="#7D3BED" strokeWidth="1.3"/><polyline points={vals.map((v,i)=>`${i*43.3},${100-v*.49}`).join(' ')} fill="none" stroke="#5ECD9F" strokeWidth="1.1"/></>}
    </svg>
  );
}

function Analytics({phase}){
  return (
    <div className="analytics-art">
      <div className="analytics-board">
        <header>Retailer Dashboard (Sample UI) <span>◌　 <b>Jul</b>　Sep　Nov　Dec</span></header>
        <div className="analytics-grid">
          <div className="metric"><label>Sample Volume</label><strong><small>₹</small>4.48L</strong><Chart phase={phase}/><div className="axis">Jul <span>Sep</span><span>Nov</span>Dec</div><footer>▪ AePS <b>₹1.86L</b> · DMT <b>₹1.24L</b></footer></div>
          <div className="metric"><label>Sample Wallet</label><strong><small>₹</small>48,250 <em>Sample</em></strong><Chart type="bars" phase={phase}/><div className="axis">Jul <span>Sep</span><span>Nov</span>Dec</div><footer>▪ Verified Prototype</footer></div>
          <div className="metric"><label>Sample Txns</label><strong>342</strong><div className="split"><div>▪ Success 328<br/><br/>▪ Pending 6</div><div className="donut"><b>96%<small>Sample</small></b></div></div></div>
          <div className="metric wide"><div className="arr"><label>Service Category Split (Sample)</label><strong><small>Illustrative </small>9 Modules</strong><Chart type="stack" large phase={phase}/><div className="axis">Jul <span>Aug</span><span>Sep</span><span>Nov</span>Dec</div></div><div className="countries"><div>⌕ Services</div><p>9/9 active</p>{['AePS Banking','Money Transfer','BBPS Bills','Micro ATM','Recharges'].map((c,i)=><p key={c}><i>✓</i> {c}<span>{['112','74','68','41','47'][i]}</span></p>)}</div></div>
          <div className="metric right-metric"><label>Sample Comm.</label><strong><small>₹</small>6,420</strong><Chart phase={phase}/><label>Settlements</label><strong>3 Logged</strong><Chart type="bars" phase={phase}/></div>
        </div>
      </div>
    </div>
  );
}

function Campaigns({phase,state}){
  const active=Math.sin(phase*Math.PI*2)>0;
  return (
    <>
      <div className="campaign-art">
        <div className="campaign-board">
          <header>Distributor Network (Sample) <span>District View</span></header>
          <div className="campaign-cols">Retail Outlet <span>Sample Vol.　 Status</span></div>
          {[['Shree Ganesh Digital','Indore','₹4.48L','Active'],['Patel Mobile & Services','Ujjain','₹3.72L','Active'],['Narmada Kirana & Seva','Dewas','₹2.95L','Active']].map((r,i)=>(
            <div className={`campaign-row ${active&&i===0||!active&&i===1?'highlight':''}`} key={r[0]}>
              <i className={`brand brand-${i}`}>FP</i>
              <div>{r[0]}<small>{r[1]}</small></div>
              <b>{r[2]}</b><b>{r[3]}</b>
            </div>
          ))}
          <div className="ltv">
            <span>Distributor Portal · Sample UI<strong>Approval Queue</strong></span>
            <svg viewBox="0 0 220 35"><path d="M0 32 40 28 80 25 120 17 160 13 220 3" fill="none" stroke="#7D3BED" strokeWidth="2"/></svg>
          </div>
        </div>
      </div>
      <div className="keyword-status">
        <span>FeonkPay Distributor Desk</span>
        <strong className={state.published?'live':''}>✓ Sample UI Prototype</strong>
      </div>
    </>
  );
}

function Chat({state,p}){
  const history=useRef(null);
  useEffect(()=>{if(history.current)history.current.scrollTop=history.current.scrollHeight},[state.chapter,state.sent,state.reply,state.replyText,p]);
  return (
    <>
      <div className="prompt-glow"/>
      <div className="chat-panel" style={{height:104+296*clamp((p-.28)/.5)}}>
        <div className="chat-history" ref={history} style={{opacity:clamp((p-.4)/.38)}}>
          {exchanges.slice(0,state.chapter+1).map((e,i)=>{
            const past=i<state.chapter;
            if(!past&&!state.sent)return null;
            return (
              <div className="exchange" key={i}>
                <div className="user-message"><p>{e.prompt}</p></div>
                <div className="agent-message">
                  <span className="agent-mark"><Icon kind="spark"/></span>
                  {past||state.reply?(
                    <div className="reply">
                      <p>{past?e.reply:<>{state.replyText}<span className="untyped">{e.reply.slice(state.replyText.length)}</span></>}</p>
                      {i===1&&(past||state.complete)&&<span className="preview-label">9 Service Categories Ready ↗</span>}
                      {i===3&&state.complete&&<div className="complete">✓ Official Desk: +91 93290 31331</div>}
                    </div>
                  ):<div className="thinking">{e.think}<span><i/><i/><i/></span></div>}
                </div>
              </div>
            );
          })}
        </div>
        <div className="prompt">
          <div className="prompt-text">
            {state.sent?<span className="placeholder">Ask about Retailer or Distributor onboarding…</span>:<>{state.typed}<span className="untyped">{exchanges[state.chapter].prompt.slice(state.typed.length)}</span></>}
          </div>
          <div className="toolbar">
            <div><span><Icon/></span><i/><span><Icon kind="book"/></span></div>
            <button aria-label="Send message" tabIndex="-1" disabled={state.sent||!state.typed} className={!state.sent&&state.typed.length===exchanges[state.chapter].prompt.length?'sending':''}><Icon kind="send"/></button>
          </div>
        </div>
      </div>
    </>
  );
}

export default function App(){
  const section=useRef(null),[frame,setFrame]=useState({p:0,time:0,phase:0}),[front,setFront]=useState('chat'),[visit,setVisit]=useState(0);
  useEffect(()=>{
    let id=0,last=performance.now(),p=0,velocity=0,time=0,started=false,hadProgress=false,lastCommit=0;
    function tick(now){
      const dt=Math.min((now-last)/1000,.032);last=now;
      const box=section.current.getBoundingClientRect(),mobile=innerWidth<1000;
      const visible=box.bottom>-120&&box.top<innerHeight+120;
      if(visible&&!document.hidden){
        const target=mobile?1:clamp(-box.top/(innerHeight*1.2));
        velocity+=(180*(target-p)-30*velocity)/.7*dt;
        p=clamp(p+velocity*dt);
        if(Math.abs(target-p)<.0001&&Math.abs(velocity)<.001)p=target;
        hadProgress||=p>.28;
        if(p<=.005&&hadProgress){time=0;started=false;hadProgress=false;setVisit(v=>v+1);setFront('chat')}
        if(started||p>=.78||mobile){started=true;time=Math.min(38700,time+dt*1000)}
        else time=Math.max(time,Math.min(time+dt*1000,exchanges[0].prompt.length*30*clamp(p/.64)));
        if(now-lastCommit>=28){lastCommit=now;setFrame({p,time,phase:(now%12000)/12000});}
      }
      id=requestAnimationFrame(tick);
    }
    id=requestAnimationFrame(tick);
    return()=>cancelAnimationFrame(id);
  },[]);
  const state=playback(frame.time);
  return (
    <main>
      <section id="agents" ref={section}>
        <div className="showcase">
          <div className="sticky">
            <div className="heading">
              <p className="eyebrow">Dedicated Partner Portals</p>
              <h2>Separate workspaces for<br/>Retailers &amp; Distributors</h2>
              <p className="subtitle">Manage daily counter transactions, settlement logs, retailer approvals,<br/>and support tickets from clean role-based dashboards.</p>
            </div>
            <div className="scene" data-agent-scene data-chapter={state.chapter} data-updated={state.updated} data-published={state.published}>
              {[
                ['analytics','Retailer Dashboard (Sample)',<Analytics phase={frame.phase}/>],
                ['campaigns','Distributor Network (Sample)',<Campaigns phase={frame.phase} state={state}/>],
                ['paywall','FeonkPay Counter Preview',<Phone state={state}/>],
                ['chat','FeonkPay Onboarding Desk',<Chat state={state} p={frame.p}/>],
              ].map(([name,title,children])=>(
                <Window key={name} name={name} title={title} p={frame.p} front={front} setFront={setFront} visit={visit}>{children}</Window>
              ))}
            </div>
          </div>
        </div>
      </section>
    </main>
  );
}
