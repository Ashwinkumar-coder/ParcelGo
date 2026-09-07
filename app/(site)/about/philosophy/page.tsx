
import React from 'react';
import Head from 'next/head';

export const metadata = {
  title: 'ParcelGo — Core Philosophy',
  description: 'Our core philosophy and approach to global logistics.',
};

export default function PhilosophyPage() {
  return (
    <div className="philosophy-wrapper">
      <style dangerouslySetInnerHTML={{ __html: `
        
  @import url('https://fonts.googleapis.com/css2?family=Fraunces:ital,opsz,wght@0,9..144,400;0,9..144,500;0,9..144,600;1,9..144,400;1,9..144,500&family=Inter:wght@400;500;600;700&family=display=swap');

  :root{
    --navy: #0B1A2E;
    --navy-2: #12233c;
    --navy-3: #1b3050;
    --paper: #ECE5D6;
    --paper-2: #E1D8C4;
    --ink: #1B2430;
    --slate: #5B6675;
    --slate-light: #8b95a3;
    --gold: #C9A84C;
    --gold-2: #e0c079;
    --emerald: #1DB07A;
    --emerald-2: #17915F;
    --rule: rgba(11,26,46,0.12);
    --rule-dark: rgba(255,255,255,0.14);
    --measure: 640px;
  }

  .philosophy-wrapper * {box-sizing:border-box;}
  .philosophy-wrapper {scroll-behavior:smooth;}

  @media (prefers-reduced-motion: reduce){
    .philosophy-wrapper {scroll-behavior:auto;}
    .philosophy-wrapper * {animation-duration:0.001ms !important; animation-iteration-count:1 !important; transition-duration:0.001ms !important;}
  }

  .philosophy-wrapper {
    margin:0;
    background:var(--paper);
    color:var(--ink);
    font-family:'Inter', sans-serif;
    -webkit-font-smoothing:antialiased;
    line-height:1.6;
  }

  a{color:inherit;}
  .philosophy-wrapper :focus-visible {outline:2px solid var(--emerald); outline-offset:3px;}

  .philosophy-wrapper h1, .philosophy-wrapper h2, .philosophy-wrapper h3 {
    font-family:'Fraunces', serif;
    font-weight:500;
    margin:0;
    color:inherit;
  }

  .wrap{
    max-width:1160px;
    margin:0 auto;
    padding:0 32px;
  }

  .measure{max-width:var(--measure);}

  /* ---------- Header ---------- */
  .site-header{
    display:flex;
    align-items:center;
    justify-content:space-between;
    padding:28px 32px;
    max-width:1160px;
    margin:0 auto;
  }
  .logo{
    display:block;
    height:32px;
    width:auto;
  }
  .logo img{
    display:block;
    height:100%;
    width:auto;
  }
  .logo--invert img{
    filter:brightness(0) invert(1);
  }
  .header-tag{
    font-size:13px;
    color:var(--slate);
    letter-spacing:0.02em;
  }

  /* ---------- Hero ---------- */
  .hero{
    background:var(--navy);
    color:#F4F1E8;
    padding:64px 0 96px;
    position:relative;
    overflow:hidden;
  }
  .hero .wrap{
    display:grid;
    grid-template-columns:1.1fr 0.9fr;
    gap:56px;
    align-items:center;
  }
  .hero h1{
    font-style:italic;
    font-weight:400;
    font-size:clamp(40px, 5.6vw, 76px);
    line-height:1.06;
    color:#F7F4EA;
    max-width:11ch;
  }
  .hero-sub{
    margin-top:28px;
    font-size:18px;
    color:#C7CDD9;
    max-width:46ch;
  }
  .hero-verticals{
    margin-top:36px;
    font-size:14px;
    color:var(--gold-2);
    letter-spacing:0.01em;
  }
  .route-figure{
    width:100%;
    height:auto;
  }
  .route-figure text{
    font-family:'Inter', sans-serif;
    font-size:13px;
    fill:#9FAAB9;
  }
  .route-figure .node-label{
    fill:#F4F1E8;
    font-size:14px;
    font-weight:500;
  }

  /* ---------- Generic sections ---------- */
  .section{
    padding:96px 0;
    border-bottom:1px solid var(--rule);
  }
  .section--dark{
    background:var(--navy-2);
    color:#E7E2D4;
    border-bottom:1px solid var(--rule-dark);
  }
  .section--dark h2{color:#F4F1E8;}
  .section--dark .slate{color:#A9B3C2;}
  .slate{color:var(--slate);}

  .section h2{
    font-size:clamp(28px, 3.2vw, 40px);
    line-height:1.15;
    max-width:16ch;
  }
  .section .kicker-p{
    margin-top:20px;
    font-size:17px;
    max-width:var(--measure);
    color:var(--slate);
  }
  .section--dark .kicker-p{color:#B9C1CD;}

  /* ---------- Section 1: problem/solution pairs ---------- */
  .pairs{
    margin-top:56px;
    display:flex;
    flex-direction:column;
    border-top:1px solid var(--rule);
  }
  .pair-row{
    display:grid;
    grid-template-columns:1fr 40px 1fr;
    align-items:center;
    gap:0 24px;
    padding:22px 0;
    border-bottom:1px solid var(--rule);
  }
  .pair-problem{
    color:var(--slate);
    font-size:16px;
  }
  .pair-arrow{
    color:var(--emerald-2);
    font-size:18px;
    text-align:center;
  }
  .pair-solution{
    font-family:'Fraunces', serif;
    font-size:19px;
    font-weight:500;
    color:var(--navy);
  }

  /* ---------- Section 2: hub diagram ---------- */
  .hub-outer{
    margin-top:64px;
    display:flex;
    justify-content:center;
  }
  .hub-wrap{
    position:relative;
    width:560px;
    height:560px;
    max-width:100%;
  }
  .hub-lines{position:absolute; inset:0; width:100%; height:100%;}
  .hub-lines line{stroke:rgba(255,255,255,0.18); strokeWidth:1;}
  .hub-center{
    position:absolute;
    top:50%; left:50%;
    transform:translate(-50%,-50%);
    width:126px; height:126px;
    border-radius:50%;
    background:var(--gold);
    color:var(--navy);
    display:flex;
    align-items:center;
    justify-content:center;
    text-align:center;
    font-family:'Fraunces', serif;
    font-weight:600;
    font-size:16px;
    padding:8px;
    box-shadow:0 0 0 1px rgba(255,255,255,0.15), 0 18px 40px rgba(0,0,0,0.35);
  }
  .hub-node{
    position:absolute;
    top:50%; left:50%;
    transform:translate(-50%,-50%);
    text-align:center;
    width:150px;
  }
  .hub-node .dot{
    width:9px; height:9px;
    border-radius:50%;
    background:var(--emerald);
    margin:0 auto 10px;
  }
  .hub-node .label{
    font-size:14px;
    color:#E7E2D4;
    line-height:1.3;
  }
  .hub-list-mobile{display:none;}

  @media (max-width: 760px){
    .hub-outer{display:none;}
    .hub-list-mobile{
      display:grid;
      grid-template-columns:1fr 1fr;
      gap:14px;
      margin-top:48px;
    }
    .hub-list-mobile div{
      border:1px solid var(--rule-dark);
      border-radius:4px;
      padding:14px 16px;
      font-size:14px;
      color:#E7E2D4;
    }
  }

  /* ---------- Section 3: chain collapse ---------- */
  .chain{
    margin-top:64px;
    display:flex;
    align-items:center;
    flex-wrap:wrap;
    gap:10px 8px;
  }
  .chain-tag{
    font-size:13px;
    color:var(--slate);
    border:1px solid var(--rule);
    border-radius:3px;
    padding:7px 12px;
    background:var(--paper-2);
  }
  .chain-arrow{
    color:var(--slate-light);
    font-size:16px;
    margin:0 2px;
  }
  .chain-result{
    font-size:14px;
    border-radius:3px;
    padding:9px 18px;
    background:var(--emerald);
    color:#fff;
    font-weight:600;
  }
  .chain-quote{
    margin-top:40px;
    font-family:'Fraunces', serif;
    font-style:italic;
    font-size:22px;
    color:var(--navy);
    max-width:var(--measure);
  }

  /* ---------- Section 4: promise list ---------- */
  .promise-list{
    margin-top:56px;
    border-top:1px solid var(--rule-dark);
  }
  .promise-row{
    display:grid;
    grid-template-columns:280px 1fr;
    gap:24px;
    padding:26px 0;
    border-bottom:1px solid var(--rule-dark);
  }
  .promise-q{
    font-family:'Fraunces', serif;
    font-size:19px;
    color:#F4F1E8;
  }
  .promise-a{
    color:#A9B3C2;
    font-size:15px;
    align-self:center;
  }
  @media (max-width:640px){
    .promise-row{grid-template-columns:1fr;}
  }

  /* ---------- Section 5: pull quote ---------- */
  .pullquote-section{
    background:var(--navy);
    padding:120px 0;
    text-align:center;
  }
  .pullquote{
    font-family:'Fraunces', serif;
    font-style:italic;
    font-weight:400;
    font-size:clamp(28px, 4.4vw, 48px);
    line-height:1.2;
    color:#F7F4EA;
    max-width:20ch;
    margin:0 auto;
  }
  .pullquote-sub{
    margin-top:28px;
    font-size:15px;
    color:var(--gold-2);
  }

  /* ---------- Section 6: growth ladder ---------- */
  .ladder{
    margin-top:64px;
    display:flex;
    align-items:flex-start;
    gap:0;
    overflow-x:auto;
    padding-bottom:8px;
  }
  .ladder-step{
    flex:1 0 150px;
    position:relative;
    padding:0 18px 0 0;
  }
  .ladder-step .num{
    font-family:'Fraunces', serif;
    font-size:14px;
    color:var(--emerald-2);
  }
  .ladder-step .name{
    margin-top:10px;
    font-size:15px;
    color:var(--navy);
    font-weight:500;
  }
  .ladder-rule{
    height:1px;
    background:var(--rule);
    margin-top:8px;
    position:relative;
  }
  .ladder-rule::after{
    content:'';
    position:absolute;
    right:0; top:-3px;
    width:7px; height:7px;
    border-radius:50%;
    background:var(--emerald);
  }
  .ladder-step:last-child .ladder-rule::after{display:none;}

  /* ---------- Section 7: language ---------- */
  .lang-old{
    color:var(--slate-light);
    font-size:15px;
    text-decoration:line-through;
    text-decoration-color:var(--rule);
  }
  .lang-block{margin-top:56px;}
  .lang-row{
    display:flex;
    align-items:baseline;
    gap:16px;
    padding:18px 0;
    border-bottom:1px solid var(--rule);
  }
  .lang-row .arrow{color:var(--emerald-2);}
  .lang-row .new{
    font-family:'Fraunces', serif;
    font-size:19px;
    color:var(--navy);
  }
  .lang-house{
    margin-top:28px;
    border-left:3px solid var(--emerald);
    padding:18px 0 18px 22px;
    display:flex;
    align-items:baseline;
    justify-content:space-between;
    gap:16px;
    flex-wrap:wrap;
  }
  .lang-house .new{font-size:23px;}
  .lang-house .flag{
    font-size:12px;
    color:var(--emerald-2);
    letter-spacing:0.02em;
  }

  /* ---------- Closing manifesto ---------- */
  .manifesto{
    background:var(--navy);
    color:#F4F1E8;
    padding:120px 0 90px;
    text-align:center;
  }
  .manifesto p{
    font-family:'Fraunces', serif;
    font-size:clamp(20px, 2.6vw, 27px);
    line-height:1.5;
    max-width:26ch;
    margin:0 auto;
    color:#EFEAE0;
  }
  .manifesto .logo{
    margin:56px auto 0;
    height:38px;
    width:fit-content;
  }
  .manifesto .tagline{
    margin-top:10px;
    font-size:14px;
    color:var(--gold-2);
  }

  footer{
    padding:28px 32px;
    text-align:center;
    font-size:13px;
    color:var(--slate);
    background:var(--paper);
  }

  @media (max-width:820px){
    .hero .wrap{grid-template-columns:1fr; gap:40px;}
    .pair-row{grid-template-columns:1fr 24px 1fr; }
  }
  @media (max-width:560px){
    .pair-row{grid-template-columns:1fr; gap:6px; text-align:left;}
    .pair-arrow{display:none;}
  }

      `}} />
      

<header className="site-header">
  <div className="logo"><img src="data:image/png;base64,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" alt="ParcelGo" /></div>
  <div className="header-tag">Core philosophy</div>
</header>

<!-- HERO -->
<section className="hero">
  <div className="wrap">
    <div>
      <h1>We make logistics disappear.</h1>
      <p className="hero-sub">The customer's problem was never how something gets from A to B. It's only that it needs to. Say what has to move — ParcelGo handles everything between.</p>
      <p className="hero-verticals">Airport &amp; luggage · Express · Domestic · International · Railway · Lost &amp; found · Business</p>
    </div>
    <div>
      <svg className="route-figure" viewBox="0 0 480 320" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="A curved route connecting a pickup point to a delivery point">
        <defs>
          <path id="route-path" d="M 60 240 C 140 60, 320 260, 420 90" fill="none"/>
        </defs>
        <path d="M 60 240 C 140 60, 320 260, 420 90" fill="none" stroke="rgba(201,168,76,0.55)" strokeWidth="1.5" strokeDasharray="2 8" strokeLinecap="round"/>
        <circle cx="60" cy="240" r="6" fill="#E7E2D4"/>
        <circle cx="420" cy="90" r="6" fill="#E7E2D4"/>
        <text x="40" y="266" className="node-label">Pickup</text>
        <text x="392" y="72" className="node-label">Delivered</text>
        <circle r="5" fill="#1DB07A" id="travelling-dot" />
          <animateMotion dur="6s" repeatCount="indefinite" rotate="auto" />
            <mpath href="#route-path"/>
          </animateMotion>
        </circle>
      </svg>
    </div>
  </div>
</section>

<!-- 1. FROM MOVEMENT TO SOLUTIONS -->
<section className="section">
  <div className="wrap">
    <h2>We don't sell transportation. We sell solutions.</h2>
    <p className="kicker-p">Nobody wakes up wanting a courier. They wake up with a problem that happens to involve moving something — and ParcelGo solves the problem behind the shipment.</p>
    <div className="pairs">
      <div className="pair-row">
        <div className="pair-problem">Luggage stuck at arrivals</div>
        <div className="pair-arrow">→</div>
        <div className="pair-solution">Luggage delivered to your door</div>
      </div>
      <div className="pair-row">
        <div className="pair-problem">A document that has to be signed today</div>
        <div className="pair-arrow">→</div>
        <div className="pair-solution">An urgent document, delivered</div>
      </div>
      <div className="pair-row">
        <div className="pair-problem">Stock that has to reach a client on time</div>
        <div className="pair-arrow">→</div>
        <div className="pair-solution">A business shipment, moved</div>
      </div>
      <div className="pair-row">
        <div className="pair-problem">Something left behind at the gate</div>
        <div className="pair-arrow">→</div>
        <div className="pair-solution">A lost item, returned</div>
      </div>
      <div className="pair-row">
        <div className="pair-problem">A gift that has to cross a border</div>
        <div className="pair-arrow">→</div>
        <div className="pair-solution">A parcel, delivered internationally</div>
      </div>
      <div className="pair-row">
        <div className="pair-problem">Something that can't be allowed to warm up</div>
        <div className="pair-arrow">→</div>
        <div className="pair-solution">A temperature-sensitive product, protected</div>
      </div>
    </div>
  </div>
</section>

<!-- 2. ONE BRAND, MULTIPLE NEEDS -->
<section className="section section--dark">
  <div className="wrap">
    <h2>One logistics partner. Every journey.</h2>
    <p className="kicker-p">Traditionally, logistics splits by need — a courier for parcels, an agent for cargo, a desk for lost property. ParcelGo holds every one of those needs under a single relationship, so the customer never has to work out who to call.</p>

    <div className="hub-outer">
      <div className="hub-wrap">
        <svg className="hub-lines" viewBox="0 0 560 560">
          <g>
            <line x1="280" y1="280" x2="280" y2="50"/>
            <line x1="280" y1="280" x2="443" y2="117"/>
            <line x1="280" y1="280" x2="510" y2="280"/>
            <line x1="280" y1="280" x2="443" y2="443"/>
            <line x1="280" y1="280" x2="280" y2="510"/>
            <line x1="280" y1="280" x2="117" y2="443"/>
            <line x1="280" y1="280" x2="50" y2="280"/>
            <line x1="280" y1="280" x2="117" y2="117"/>
          </g>
        </svg>
        <div className="hub-center">ParcelGo</div>
        <div className="hub-node" style={{"transform":"translate(calc(-50% + 0px), calc(-50% + -230px))"}}><span className="dot"></span><span className="label">Airport &amp; luggage</span></div>
        <div className="hub-node" style={{"transform":"translate(calc(-50% + 163px), calc(-50% + -163px))"}}><span className="dot"></span><span className="label">Express delivery</span></div>
        <div className="hub-node" style={{"transform":"translate(calc(-50% + 230px), calc(-50% + 0px))"}}><span className="dot"></span><span className="label">Domestic shipping</span></div>
        <div className="hub-node" style={{"transform":"translate(calc(-50% + 163px), calc(-50% + 163px))"}}><span className="dot"></span><span className="label">International shipping</span></div>
        <div className="hub-node" style={{"transform":"translate(calc(-50% + 0px), calc(-50% + 230px))"}}><span className="dot"></span><span className="label">Railway logistics</span></div>
        <div className="hub-node" style={{"transform":"translate(calc(-50% + -163px), calc(-50% + 163px))"}}><span className="dot"></span><span className="label">Lost &amp; found</span></div>
        <div className="hub-node" style={{"transform":"translate(calc(-50% + -230px), calc(-50% + 0px))"}}><span className="dot"></span><span className="label">Temperature-controlled logistics</span></div>
        <div className="hub-node" style={{"transform":"translate(calc(-50% + -163px), calc(-50% + -163px))"}}><span className="dot"></span><span className="label">Business logistics</span></div>
      </div>
    </div>

    <div className="hub-list-mobile">
      <div>Airport &amp; luggage</div>
      <div>Express delivery</div>
      <div>Domestic shipping</div>
      <div>International shipping</div>
      <div>Railway logistics</div>
      <div>Lost &amp; found</div>
      <div>Temperature-controlled logistics</div>
      <div>Business logistics</div>
    </div>
  </div>
</section>

<!-- 3. MAKE LOGISTICS ACCESSIBLE -->
<section className="section">
  <div className="wrap">
    <h2>You shouldn't need to understand logistics to use logistics.</h2>
    <p className="kicker-p">Rates, paperwork, packaging, pickup, transport, tracking, delivery — a normal shipment asks the customer to think about all seven. ParcelGo collapses them into one.</p>
    <div className="chain">
      <span className="chain-tag">Rates</span><span className="chain-arrow">＋</span>
      <span className="chain-tag">Paperwork</span><span className="chain-arrow">＋</span>
      <span className="chain-tag">Packaging</span><span className="chain-arrow">＋</span>
      <span className="chain-tag">Pickup</span><span className="chain-arrow">＋</span>
      <span className="chain-tag">Transport</span><span className="chain-arrow">＋</span>
      <span className="chain-tag">Tracking</span><span className="chain-arrow">＋</span>
      <span className="chain-tag">Delivery</span>
      <span className="chain-arrow" style={{"margin":"0 6px"}}>=</span>
      <span className="chain-result">Handled</span>
    </div>
    <p className="chain-quote">"You shouldn't need to understand logistics to use logistics."</p>
  </div>
</section>

<!-- 4. TIME IS A DELIVERY PROMISE -->
<section className="section section--dark">
  <div className="wrap">
    <h2>Speed, reliability, visibility, care.</h2>
    <p className="kicker-p">We don't compete on price alone. We compete on what the customer knows, and when they know it — the same four questions, answered before they're asked.</p>
    <div className="promise-list">
      <div className="promise-row">
        <div className="promise-q">Where is my shipment?</div>
        <div className="promise-a">Live tracking, from pickup to delivery — not a status page updated once a day.</div>
      </div>
      <div className="promise-row">
        <div className="promise-q">When will it arrive?</div>
        <div className="promise-a">A time window we commit to, not an estimate we hope you don't check.</div>
      </div>
      <div className="promise-row">
        <div className="promise-q">Who is responsible?</div>
        <div className="promise-a">One partner, start to finish — never a chain of hand-offs to chase.</div>
      </div>
      <div className="promise-row">
        <div className="promise-q">What happens if something goes wrong?</div>
        <div className="promise-a">We step in before you have to ask, with a resolution, not an apology.</div>
      </div>
    </div>
  </div>
</section>

<!-- 5. TRUST IS THE PRODUCT -->
<section className="pullquote-section">
  <div className="wrap">
    <p className="pullquote">Once it's with ParcelGo, you don't have to worry about it.</p>
    <p className="pullquote-sub">The parcel is only one part of the business. Peace of mind is the product.</p>
  </div>
</section>

<!-- 6. LONG-TERM VISION -->
<section className="section">
  <div className="wrap">
    <h2>Built to grow beyond courier.</h2>
    <p className="kicker-p">We position ParcelGo as a technology-enabled logistics ecosystem connecting people, businesses and destinations seamlessly across India and the world — with room to grow well past today's courier business.</p>
    <div className="ladder">
      <div className="ladder-step"><div className="num">01</div><div className="name">B2B logistics</div><div className="ladder-rule"></div></div>
      <div className="ladder-step"><div className="num">02</div><div className="name">Airport logistics</div><div className="ladder-rule"></div></div>
      <div className="ladder-step"><div className="num">03</div><div className="name">Railway</div><div className="ladder-rule"></div></div>
      <div className="ladder-step"><div className="num">04</div><div className="name">International</div><div className="ladder-rule"></div></div>
      <div className="ladder-step"><div className="num">05</div><div className="name">Specialized logistics</div><div className="ladder-rule"></div></div>
      <div className="ladder-step"><div className="num">06</div><div className="name">Technology platform</div><div className="ladder-rule"></div></div>
    </div>
  </div>
</section>

<!-- 7. THE LANGUAGE WE USE -->
<section className="section">
  <div className="wrap">
    <h2>How we talk about it.</h2>
    <p className="kicker-p"><span className="lang-old">"We deliver parcels."</span> undersells what's actually on offer. The language should carry the same weight as the promise.</p>
    <div className="lang-block">
      <div className="lang-row"><span className="arrow">→</span><span className="new">We move what matters.</span></div>
      <div className="lang-row"><span className="arrow">→</span><span className="new">You move forward. We move everything else.</span></div>
      <div className="lang-house">
        <span className="new">Wherever it needs to go. We make it happen.</span>
        <span className="flag">House line</span>
      </div>
    </div>
  </div>
</section>

<!-- CLOSING MANIFESTO -->
<section className="manifesto">
  <div className="wrap">
    <p>At ParcelGo, we believe logistics should never stand between people, businesses and what they need. We simplify the complex, connect the disconnected and move what matters — quickly, reliably and responsibly.</p>
    <div className="logo logo--invert"><img src="data:image/png;base64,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" alt="ParcelGo" /></div>
    <div className="tagline">Wherever it needs to go. We make it happen.</div>
  </div>
</section>

<footer>ParcelGo Global · Core philosophy</footer>




    </div>
  );
}
