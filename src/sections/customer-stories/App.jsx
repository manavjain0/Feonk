import React, {useState, useRef, useEffect} from 'react';

const stories = [
 {company:'Kirana Stores',photo:'/images/hero-retail-banking.jpg',name:'Neighborhood Retail',role:'Grocery & General Counters',metric:'Assisted Banking',note:'AePS · Utility Bills · UPI QR',quote:'“Serve everyday neighborhood families with biometric cash withdrawals, electricity and gas bill payments, and simple UPI QR acceptance right beside daily essentials.”',href:'/retailers'},
 {company:'Mobile Shops',photo:'/images/retailer-counter.jpg',name:'Telecom Counters',role:'Mobile & Accessories Outlets',metric:'Fast Top-Ups',note:'Mobile · DTH · FASTag · Micro ATM',quote:'“Turn walk-in recharge traffic into a complete digital counter offering debit card Micro ATM withdrawals, domestic money transfers, and multi-operator recharges.”',href:'/services/recharge'},
 {company:'E-Seva Points',photo:'/images/financial-inclusion.jpg',name:'Community Centers',role:'Semi-Urban Digital Desks',metric:'BBPS & DMT',note:'IMPS/NEFT · Loan EMI · Insurance',quote:'“Provide clear printed digital receipts and human-assisted banking access for households preferring trusted in-person guidance over complex mobile apps.”',href:'/services/bbps-bill-payments'},
 {company:'Travel Desks',photo:'/images/retailer-counter.jpg',name:'Assisted Travel',role:'Local Ticketing Counters',metric:'5 Travel Modes',note:'Flights · Trains · Buses · Hotels',quote:'“Compare transparent fares and issue confirmed flight, bus, hotel, and authorized rail booking itineraries alongside utility and payment tools.”',href:'/services/travel'},
 {company:'Distributors',photo:'/images/financial-inclusion.jpg',name:'Regional Networks',role:'District Channel Partners',metric:'Scalable Model',note:'Onboard · Train · Support Outlets',quote:'“Develop and mentor a structured network of verified physical retail shops across your district with dedicated approval queues and operational guides.”',href:'/distributors'},
];

function Avatar({story}){return <span className="avatar"><img src={story.photo} alt="" draggable="false"/></span>}

export default function App(){
 const [active,setActive]=useState(0),[mobile,setMobile]=useState(false),[slide,setSlide]=useState(0),[drag,setDrag]=useState(null),[offset,setOffset]=useState(0),[ease,setEase]=useState('cubic-bezier(.42,0,.58,1)'),[,setSize]=useState(0);
 const row=useRef(null),pointer=useRef(null),suppress=useRef(false);
 useEffect(()=>{const m=matchMedia('(max-width:1023px)');const update=()=>setMobile(m.matches);update();m.addEventListener('change',update);return()=>m.removeEventListener('change',update)},[]);
 useEffect(()=>{const observer=new ResizeObserver(()=>setSize(n=>n+1));if(row.current)observer.observe(row.current);return()=>observer.disconnect()},[]);
 const slideWidth=mobile?Math.min((row.current?.clientWidth||390)-60,440):0;
 const step=slideWidth+12;
 function go(n,velocity=0){const to=Math.max(0,Math.min(4,n));const delta=-(to-slide)*step-offset;const speed=Math.max(0,750*velocity/delta)||0;const x=speed?Math.min(.42,1/speed):.42;setEase(`cubic-bezier(${x},${Math.min(1,x*speed)},.58,1)`);setSlide(Math.max(0,Math.min(4,n)));setOffset(0)}
 function down(e){if(!mobile||e.button!==0)return;pointer.current={id:e.pointerId,x:e.clientX,y:e.clientY,started:false,samples:[]};}
 function move(e){const p=pointer.current;if(!p)return;const dx=e.clientX-p.x,dy=e.clientY-p.y;if(!p.started){if(Math.max(Math.abs(dx),Math.abs(dy))<8)return;if(Math.abs(dy)>=Math.abs(dx)){pointer.current=null;return}p.started=true;p.x=e.clientX;e.currentTarget.setPointerCapture(e.pointerId);setDrag(true);suppress.current=true;return}let d=e.clientX-p.x;const target=-slide*step+d;if(target>0)d*=.3;if(target< -4*step)d=(4-slide)*-step+(target+4*step)*.3;p.samples.push({x:e.clientX,t:e.timeStamp});p.samples=p.samples.filter(a=>e.timeStamp-a.t<80);setOffset(d)}
 function up(e){if(!pointer.current)return;if(pointer.current.started){const samples=pointer.current.samples;const first=samples[0],last=samples.at(-1);const velocity=first&&last&&last.t>first.t&&e.timeStamp-last.t<=80?(last.x-first.x)/(last.t-first.t):0;go(slide+(velocity<-.3?1:velocity>.3?-1:offset< -step/2?1:offset>step/2?-1:0),velocity);setDrag(false);setTimeout(()=>suppress.current=false,0)}pointer.current=null}
 return (
  <main>
   <section id="stories" aria-labelledby="stories-heading">
    <div className="container">
     <header>
      <div className="heading">
       <p className="eyebrow">Retail Use Cases</p>
       <h2 id="stories-heading">How Indian local businesses use FeonkPay</h2>
      </div>
      <a className="explore" href="/about">Why choose FeonkPay <svg viewBox="0 0 10 10" width="10" height="10" aria-hidden="true"><path className="arrow-line" d="M0 5h7"/><path className="arrow-tip" d="M1 1l4 4-4 4"/></svg></a>
     </header>
     <div className="stories-row" ref={row} role={mobile?'region':undefined} aria-roledescription={mobile?'carousel':undefined} aria-label="Retail use cases" onPointerDown={down} onPointerMove={move} onPointerUp={up} onPointerCancel={up} onDragStart={e=>e.preventDefault()} onKeyDown={e=>{if(mobile&&['ArrowLeft','ArrowRight'].includes(e.key)){e.preventDefault();go(slide+(e.key==='ArrowRight'?1:-1))}}}>
      <div className={'stories-grid'+(drag?' dragging':'')} style={mobile?{'--slide-ease':ease,transform:`translate3d(${-slide*step+offset}px,0,0)`}:{gridTemplateColumns:stories.map((_,i)=>i===active?'495fr':'135.75fr').join(' ')}}>
       {stories.map((s,i)=>{
        const open=active===i;
        const distance=mobile?Math.min(1,Math.abs(i-slide-offset/step)):0;
        return (
         <article key={s.company} className={'story-card'+(open?' open':'')} style={{'--logo-w':'128px','--logo-h':'24px','--logo-dy':'0px',...(mobile?{transform:`translateX(${-Math.sign(i-slide-offset/step)*(1-(1-.08*distance))*slideWidth/2}px) scale(${1-.08*distance})`,opacity:1-.45*distance}:{})}} onClickCapture={e=>{if(mobile&&(suppress.current||i!==slide)){e.preventDefault();e.stopPropagation();if(!suppress.current)go(i)}}} onFocusCapture={()=>{if(mobile&&i!==slide)go(i)}}>
          <div className="cover">
           <img className="cover-bg" src="https://assets.21st.dev/42nd/studio/382e53ad953785596714d5c624173e9e5772ffccc49ffb649399c2abf6ca3a2d/assets/story-cover.avif" alt="" draggable="false"/>
          </div>
          <div className="story-layer" aria-hidden={!mobile&&!open} inert={!mobile&&!open?true:undefined}>
           <div className="card-top">
            <span className="logo-placeholder" style={{width:128}}/>
            <div className="metric"><strong className="story-in" style={{'--k':0}}>{s.metric}</strong><span className="story-in" style={{'--k':1}}>{s.note}</span></div>
           </div>
           <figure>
            <blockquote className="story-in" style={{'--k':2}}>{s.quote}</blockquote>
            <div className="bottom-row">
             <figcaption><span className="author-placeholder"><Avatar story={s}/></span><span className="author-info"><span className="author-name-placeholder">{s.name}</span><span className="role story-in" style={{'--k':3}}>{s.role}</span></span></figcaption>
             <a className="read story-in" style={{'--k':4}} href={s.href}>Explore path</a>
            </div>
           </figure>
          </div>
          <span className="shared logo" style={{fontFamily:'Inter,sans-serif',fontWeight:800,fontSize:'17px',letterSpacing:'-0.025em',color:open?'#1D1036':'#FFFFFF',whiteSpace:'nowrap'}}>{s.company}</span>
          <span className="shared shared-avatar"><Avatar story={s}/></span>
          <span className="shared shared-name">{s.name}</span>
          {!open&&<button className="open-story" aria-label={`Inspect ${s.company}`} aria-expanded="false" onClick={()=>setActive(i)}/>}
         </article>
        );
       })}
      </div>
     </div>
    </div>
   </section>
  </main>
 );
}
