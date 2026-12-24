import React from 'react';
import './style.css';

const serviceTiles = [
  {name:'AePS Banking',code:'AePS',glow:'#7D3BED'},
  {name:'Micro ATM',code:'mATM',glow:'#5ECD9F'},
  {name:'IMPS & NEFT',code:'DMT',glow:'#7D3BED'},
  {name:'UPI & Smart QR',code:'UPI',glow:'#5ECD9F'},
  {name:'Payment Links',code:'LINK',glow:'#7D3BED'},
  {name:'BBPS Electricity',code:'BBPS',glow:'#5ECD9F'},
  {name:'Water & Gas Bills',code:'BILL',glow:'#7D3BED'},
  {name:'Mobile & DTH',code:'TOPUP',glow:'#5ECD9F'},
  {name:'FASTag Recharge',code:'TAG',glow:'#7D3BED'},
  {name:'Flights & Trains',code:'TRVL',glow:'#5ECD9F'},
  {name:'Insurance Desk',code:'INS',glow:'#7D3BED'},
  {name:'Aadhaar Pay & CMS',code:'CMS',glow:'#5ECD9F'},
];

function IntegrationTile({item,duplicate}) {
  return (
    <li className="wall-tile" aria-hidden={duplicate||undefined} style={{'--tile-glow':item.glow}}>
      <span className="tile-halo" />
      <span className="tile-lift">
        <span className="tile-ink"/>
        <span className="tile-core"/>
        <span style={{position:'relative',zIndex:2,fontFamily:'Inter,sans-serif',fontWeight:800,fontSize:'22px',letterSpacing:'-0.03em',color:'#FFFFFF'}}>
          {item.code}
        </span>
      </span>
      <span className="tile-pill">{item.name}</span>
    </li>
  );
}

export default function App(){
  return (
    <main>
      <section id="integrations" aria-labelledby="integrations-heading">
        <div className="container">
          <div className="heading-block">
            <div className="intro">
              <div className="title">
                <p className="eyebrow">Complete Service Ecosystem</p>
                <h2 id="integrations-heading">Every essential retail service,<br/> unified on FeonkPay</h2>
              </div>
              <div className="subtitle">
                <p>Availability depends on approved regulated partners, eligibility, and completed retailer activation.</p>
                <a href="/services">Explore <span>all 9 categories<svg width="10" height="10" viewBox="0 0 10 10" aria-hidden="true"><path className="arrow-line" d="M0 5h7"/><path className="arrow-tip" d="M1 1l4 4-4 4"/></svg></span></a>
              </div>
            </div>
          </div>
          <div className="wall">
            <ul className="wall-lane">
              {[0,1].flatMap(copy=>serviceTiles.map(item=><IntegrationTile key={`${copy}-${item.name}`} item={item} duplicate={copy===1}/>))}
            </ul>
            <span className="fade left"/><span className="fade right"/>
          </div>
        </div>
      </section>
    </main>
  );
}
