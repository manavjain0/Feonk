import {useEffect,useRef} from 'react';

const quote='FeonkPay gives local shops the technology to serve [growth] their communities. [launch] Assisted banking, bills, [analytics] and digital payments [abtest] — all in one transparent platform backed by regulated partners.';

const icons={
  growth:{i:0,tilt:.55,colors:['#e4f6f2','#17663e','#5ecd9f','#a8e8cd','rgba(23,102,62,.45)'],inner:['rgba(168,232,205,.95)','rgba(23,102,62,.92)'],src:'https://assets.21st.dev/42nd/studio/3a0e43b5ca527e27bc9915f8d2a60e2aa6c1989810665c8a2d5aee7fed4fcb0e/assets/glyph-0.svg'},
  launch:{i:1,tilt:-2.23,colors:['#ece8fd','#5b21c8','#7d3bed','#cbb6fa','rgba(125,59,237,.5)'],inner:['rgba(203,182,250,.92)','rgba(125,59,237,.92)'],src:'https://assets.21st.dev/42nd/studio/3a0e43b5ca527e27bc9915f8d2a60e2aa6c1989810665c8a2d5aee7fed4fcb0e/assets/glyph-1.svg'},
  analytics:{i:2,tilt:-6.07,colors:['#f9e4ad','#bd820c','#eea317','#ffd57e','rgba(189,130,12,.5)'],inner:['rgba(249,228,173,.9)','rgba(238,163,23,.9)'],src:'https://assets.21st.dev/42nd/studio/3a0e43b5ca527e27bc9915f8d2a60e2aa6c1989810665c8a2d5aee7fed4fcb0e/assets/glyph-2.svg'},
  abtest:{i:3,tilt:4.05,colors:['#e4f6f2','#1d1036','#7d3bed','#5ecd9f','rgba(125,59,237,.45)'],inner:['rgba(94,205,159,.92)','rgba(29,16,54,.92)'],src:'https://assets.21st.dev/42nd/studio/3a0e43b5ca527e27bc9915f8d2a60e2aa6c1989810665c8a2d5aee7fed4fcb0e/assets/glyph-3.svg'},
};

function Tile({name}){
  const d=icons[name],c=d.colors;
  return (
    <span className="tile" style={{transform:`rotate(${d.tilt}deg)`,background:`linear-gradient(180deg,${c[0]} 0%,${c[1]} 43.147%,${c[0]} 100%) padding-box,linear-gradient(180deg,${c[2]},${c[3]}) border-box`,boxShadow:`0 13px 16px ${d.i===3?'-6px':'0px'} ${c[4]}`}}>
      <span className="tile-face" style={{background:`linear-gradient(180deg,${d.inner[0]},${d.inner[1]})`}}>
        <img src={d.src} alt=""/>
      </span>
    </span>
  );
}

function Words(){
  let index=0;
  return quote.split(/(\[[a-z]+\]|[ \u00a0])/).filter(Boolean).map((word,i)=>{
    if(/^[ \u00a0]$/.test(word))return word;
    if(word[0]==='[')return <span key={i} className="quote-icon" style={{'--c':index++}}><Tile name={word.slice(1,-1)}/></span>;
    return <span key={i} className="word">{[...word].map((c,k)=><span key={k} style={{'--c':index++}}>{c}</span>)}</span>;
  });
}

export default function App(){
  const section=useRef(),block=useRef(),caption=useRef();
  useEffect(()=>{
    let raf=0,last=performance.now(),current=null,target=0;
    const reduced=matchMedia('(prefers-reduced-motion: reduce)');
    function measure(){
      const h=innerHeight,small=innerWidth<900||reduced.matches;
      const trackTop=section.current.offsetTop+60;
      const pinTop=64+Math.max(0,(h-64-434)/2);
      const start=trackTop+64-.65*h;
      const mid=Math.max(start+1,trackTop-pinTop);
      const end=Math.max(mid+.55*h,mid+1);
      let y=scrollY;
      target=small?1:y<=start?0:y>=end?1:y<mid?.5*(y-start)/(mid-start):.5+.5*(y-mid)/(end-mid);
      block.current.style.setProperty('--reveal-raw',target);
      caption.current.style.setProperty('--quote-caption',target);
      if(current===null)current=target;
      if(!raf){last=performance.now();raf=requestAnimationFrame(tick)}
    }
    function tick(now){
      let dt=Math.min(64,now-last||16);last=now;
      current+=(target-current)*(1-Math.exp(-dt/130));
      if(Math.abs(target-current)<.0005)current=target;
      block.current.style.setProperty('--reveal',current);
      raf=current===target?0:requestAnimationFrame(tick);
    }
    measure();
    window.addEventListener('scroll',measure,{passive:true});
    window.addEventListener('resize',measure);
    return()=>{cancelAnimationFrame(raf);window.removeEventListener('scroll',measure);window.removeEventListener('resize',measure)};
  },[]);

  return (
    <main>
      <section id="quote" ref={section} aria-label="FeonkPay Financial Inclusion Mission">
        <div className="quote-track">
          <div className="quote-stick">
            <figure>
              <blockquote ref={block} className="quote-reveal" style={{'--quote-chars':178}}>
                <Words/>
              </blockquote>
              <figcaption ref={caption}>
                <span className="author" style={{display:'inline-flex',alignItems:'center',gap:'10px'}}>
                  <svg viewBox="0 0 177 171" fill="none" style={{width:'28px',height:'27px'}} aria-hidden="true">
                    <path d="M16 14C12.6863 14 10 16.6863 10 20V157H39V42H73V157H102V114H116C145.823 114 168 92.2 168 64C168 35.8 145.823 14 116 14H16ZM102 42H115C129.359 42 139.5 51.4 139.5 64C139.5 76.6 129.359 86 115 86H102V42Z" fill="#7D3BED" fillRule="evenodd" clipRule="evenodd"/>
                    <rect x="10" y="74" width="46" height="28" rx="1.5" fill="#5ECD9F"/>
                  </svg>
                  <span style={{fontWeight:700,color:'#1C1136'}}>Feonk<span style={{color:'#7D3BED'}}>Pay</span></span>
                </span>
                <i/>
                <span className="role">Your Growth, Our Technology</span>
                <i/>
                <span style={{fontSize:'14px',fontWeight:600,color:'#17663E',background:'#E4F6F2',padding:'4px 12px',borderRadius:'999px'}}>Financial Inclusion across India</span>
              </figcaption>
            </figure>
          </div>
        </div>
      </section>
    </main>
  );
}
