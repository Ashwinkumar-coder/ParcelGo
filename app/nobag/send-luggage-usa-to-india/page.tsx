import type { Metadata } from 'next'

export const metadata: Metadata = {
  title: 'Send Luggage from USA to India | NoBag by ParcelGo Global',
  description: 'Flying from the USA to India with extra luggage? Send eligible bags separately with NoBag by ParcelGo Global. Travel lighter with door-to-door baggage logistics.',
  alternates: {
    canonical: 'https://www.parcelgoglobal.com/nobag/send-luggage-usa-to-india/',
  },
  openGraph: {
    title: 'Send Luggage from USA to India | NoBag by ParcelGo Global',
    description: "Flying to India? Don't carry every extra bag. Send eligible luggage separately with NoBag by ParcelGo Global.",
    url: 'https://www.parcelgoglobal.com/nobag/send-luggage-usa-to-india/',
    type: 'website',
    siteName: 'ParcelGo Global',
  },
  twitter: {
    card: 'summary_large_image',
    title: 'Send Luggage from USA to India | NoBag',
    description: "Travel lighter. Send eligible luggage separately from the USA to India with NoBag by ParcelGo Global.",
  },
  robots: {
    index: true,
    follow: true,
    'max-image-preview': 'large',
    'max-snippet': -1,
    'max-video-preview': -1,
  },
}

export default function USAtoIndiaPage() {
  return (
    <>
      <style dangerouslySetInnerHTML={{ __html: `
    :root{
      --navy:#071d49;
      --navy-2:#0c2d67;
      --blue:#0e4fa8;
      --ink:#101828;
      --muted:#667085;
      --line:#e6eaf0;
      --soft:#f6f8fb;
      --white:#ffffff;
      --shadow:0 18px 50px rgba(7,29,73,.10);
      --radius:22px;
      --max:1180px;
    }

    *{box-sizing:border-box}
    html{scroll-behavior:smooth}
    body{
      margin:0;
      font-family:Inter,ui-sans-serif,system-ui,-apple-system,BlinkMacSystemFont,"Segoe UI",Roboto,Arial,sans-serif;
      color:var(--ink);
      background:var(--white);
      line-height:1.65;
    }
    a{color:inherit}
    img{max-width:100%;display:block}
    .wrap{width:min(var(--max),calc(100% - 36px));margin:auto}

    .topbar{
      background:var(--navy);
      color:#fff;
      font-size:14px;
      text-align:center;
      padding:9px 16px;
      letter-spacing:.01em;
    }

    header{
      position:sticky;
      top:0;
      z-index:40;
      background:rgba(255,255,255,.96);
      backdrop-filter:blur(12px);
      border-bottom:1px solid rgba(230,234,240,.9);
    }
    .nav{
      min-height:76px;
      display:flex;
      align-items:center;
      justify-content:space-between;
      gap:28px;
    }
    .brand{
      text-decoration:none;
      color:var(--navy);
      line-height:1;
    }
    .brand-logo{
      width:174px;
      height:auto;
      display:block;
      object-fit:contain;
    }
    .footer-logo{
      width:174px;
      filter:none;
    }
    .brand-sub{
      display:block;
      margin-top:6px;
      font:700 9px/1.1 Inter,Arial,sans-serif;
      text-transform:uppercase;
      letter-spacing:.22em;
      color:#667085;
    }
    .navlinks{display:flex;align-items:center;gap:26px}
    .navlinks a{
      text-decoration:none;
      color:#344054;
      font-size:14px;
      font-weight:650;
    }
    .btn{
      display:inline-flex;
      align-items:center;
      justify-content:center;
      min-height:50px;
      padding:0 24px;
      border-radius:999px;
      text-decoration:none;
      font-weight:800;
      border:1px solid transparent;
      transition:.2s ease;
    }
    .btn:hover{transform:translateY(-1px)}
    .btn-primary{background:var(--navy);color:#fff;box-shadow:0 10px 28px rgba(7,29,73,.18)}
    .btn-light{background:#fff;color:var(--navy)}
    .btn-outline{border-color:#cad3df;background:#fff;color:var(--navy)}
    .btn-wide{min-width:220px}

    .hero{
      overflow:hidden;
      position:relative;
      background:
        radial-gradient(circle at 78% 20%,rgba(255,255,255,.13),transparent 25%),
        linear-gradient(135deg,#06183d 0%,#0b2a61 65%,#0d4388 100%);
      color:#fff;
      padding:92px 0 82px;
    }
    .hero:after{
      content:"";
      position:absolute;
      right:-120px;
      bottom:-180px;
      width:520px;
      height:520px;
      border:1px solid rgba(255,255,255,.12);
      border-radius:50%;
      box-shadow:0 0 0 70px rgba(255,255,255,.025),0 0 0 140px rgba(255,255,255,.02);
    }
    .hero-grid{
      position:relative;
      z-index:2;
      display:grid;
      grid-template-columns:1.15fr .85fr;
      gap:68px;
      align-items:center;
    }
    .eyebrow{
      display:inline-block;
      padding:8px 13px;
      border-radius:999px;
      background:rgba(255,255,255,.10);
      border:1px solid rgba(255,255,255,.18);
      font-size:12px;
      font-weight:800;
      text-transform:uppercase;
      letter-spacing:.16em;
    }
    h1{
      font-size:clamp(42px,6vw,76px);
      line-height:1.02;
      letter-spacing:-.045em;
      margin:22px 0 24px;
      max-width:840px;
    }
    .hero p{
      font-size:20px;
      color:#d8e2f3;
      max-width:720px;
      margin:0 0 30px;
    }
    .hero-actions{display:flex;flex-wrap:wrap;gap:12px}
    .trustline{
      margin-top:26px;
      display:flex;
      flex-wrap:wrap;
      gap:12px 22px;
      color:#c8d7ed;
      font-size:14px;
      font-weight:650;
    }
    .hero-card{
      background:#fff;
      color:var(--ink);
      border-radius:26px;
      padding:28px;
      box-shadow:0 30px 80px rgba(0,0,0,.20);
    }
    .hero-card .mini{font-size:12px;color:var(--blue);font-weight:850;letter-spacing:.13em;text-transform:uppercase}
    .hero-card h2{font-size:27px;line-height:1.15;margin:8px 0 10px;color:var(--navy)}
    .route{
      display:flex;
      gap:14px;
      align-items:center;
      justify-content:space-between;
      background:var(--soft);
      border:1px solid var(--line);
      padding:17px;
      border-radius:16px;
      margin:20px 0;
    }
    .route strong{display:block;color:var(--navy);font-size:18px}
    .route small{display:block;color:var(--muted)}
    .arrow{font-size:22px;color:var(--blue);font-weight:800}

    section{padding:84px 0}
    section.alt{background:var(--soft)}
    .section-head{max-width:820px;margin-bottom:42px}
    .kicker{
      color:var(--blue);
      font-size:12px;
      font-weight:900;
      text-transform:uppercase;
      letter-spacing:.15em;
      margin-bottom:12px;
    }
    h2{
      color:var(--navy);
      font-size:clamp(31px,4vw,48px);
      line-height:1.12;
      letter-spacing:-.035em;
      margin:0 0 18px;
    }
    h3{color:var(--navy);font-size:21px;line-height:1.3;margin:0 0 10px}
    .lead{font-size:19px;color:#475467;max-width:850px;margin:0}
    .grid-3{display:grid;grid-template-columns:repeat(3,1fr);gap:20px}
    .grid-2{display:grid;grid-template-columns:repeat(2,1fr);gap:24px}
    .card{
      background:#fff;
      border:1px solid var(--line);
      border-radius:var(--radius);
      padding:28px;
      box-shadow:0 7px 30px rgba(16,24,40,.035);
    }
    .icon{
      width:48px;height:48px;border-radius:14px;background:#edf3fb;
      display:grid;place-items:center;margin-bottom:18px;font-size:23px
    }
    .card p{color:#667085;margin:0}
    .clean-list{list-style:none;margin:22px 0 0;padding:0;display:grid;gap:12px}
    .clean-list li{padding-left:28px;position:relative;color:#475467}
    .clean-list li:before{content:"✓";position:absolute;left:0;color:var(--blue);font-weight:900}

    .quote{
      border-left:4px solid var(--blue);
      padding:8px 0 8px 24px;
      margin:30px 0;
      font-size:27px;
      line-height:1.35;
      color:var(--navy);
      font-weight:800;
    }

    .steps{counter-reset:step;display:grid;grid-template-columns:repeat(5,1fr);gap:14px}
    .step{
      position:relative;
      background:#fff;
      border:1px solid var(--line);
      border-radius:18px;
      padding:22px;
      min-height:190px;
    }
    .step:before{
      counter-increment:step;
      content:"0" counter(step);
      display:block;
      color:var(--blue);
      font-size:12px;
      font-weight:900;
      letter-spacing:.12em;
      margin-bottom:15px;
    }
    .step p{color:var(--muted);font-size:14px;margin:0}

    .destination-cloud{display:flex;flex-wrap:wrap;gap:10px;margin-top:25px}
    .destination-cloud span{
      padding:10px 15px;border-radius:999px;background:#fff;border:1px solid var(--line);
      color:#344054;font-weight:700;font-size:14px
    }

    .decision{
      display:grid;
      grid-template-columns:1fr 1fr;
      overflow:hidden;
      border-radius:26px;
      border:1px solid var(--line);
      background:#fff;
      box-shadow:var(--shadow);
    }
    .decision > div{padding:38px}
    .decision .b{background:var(--navy);color:#fff}
    .decision .b h3,.decision .b p{color:#fff}
    .decision h3{font-size:27px}
    .decision p{color:#667085}

    .faq{max-width:920px}
    details{
      border-bottom:1px solid var(--line);
      padding:19px 0;
    }
    summary{
      cursor:pointer;
      list-style:none;
      font-weight:800;
      color:var(--navy);
      font-size:17px;
      padding-right:30px;
      position:relative;
    }
    summary::-webkit-details-marker{display:none}
    summary:after{content:"+";position:absolute;right:0;font-size:24px;top:-4px;color:var(--blue)}
    details[open] summary:after{content:"–"}
    details p{color:#667085;margin:13px 0 4px}

    .cta{
      background:linear-gradient(135deg,#071d49,#0b3474);
      color:#fff;
      border-radius:30px;
      padding:54px;
      display:flex;
      align-items:center;
      justify-content:space-between;
      gap:40px;
      box-shadow:0 24px 60px rgba(7,29,73,.16);
    }
    .cta h2{color:#fff;margin-bottom:10px}
    .cta p{color:#d7e2f2;margin:0;font-size:18px;max-width:690px}

    footer{background:#061632;color:#b9c7db;padding:52px 0 28px;margin-top:84px}
    .foot{
      display:grid;
      grid-template-columns:1.2fr .8fr .8fr;
      gap:38px;
    }
    footer h4{color:#fff;margin:0 0 12px}
    footer a{color:#d6e1f0;text-decoration:none}
    footer ul{list-style:none;margin:0;padding:0;display:grid;gap:8px}
    .legal{border-top:1px solid rgba(255,255,255,.1);margin-top:38px;padding-top:22px;font-size:13px;color:#91a3bd}

    @media (max-width:900px){
      .navlinks a:not(.nav-cta){display:none}
      .hero{padding:68px 0}
      .hero-grid,.grid-3,.grid-2,.decision,.foot{grid-template-columns:1fr}
      .steps{grid-template-columns:1fr 1fr}
      .cta{display:block;padding:36px}
      .cta .btn{margin-top:22px}
    }
    @media (max-width:560px){
      .wrap{width:min(var(--max),calc(100% - 24px))}
      .brand-logo{width:155px}
      .nav{min-height:68px}
      .hero{padding:54px 0}
      .hero p{font-size:18px}
      section{padding:62px 0}
      .steps{grid-template-columns:1fr}
      .hero-card{padding:22px}
      .route{align-items:flex-start}
      .cta{border-radius:22px}
    }
  ` }} />
      <div dangerouslySetInnerHTML={{ __html: `

  <div class="topbar">NoBag by ParcelGo Global · Travel light. We handle the rest.</div>

  <header>
    <div class="wrap nav">
      <a class="brand" href="https://www.parcelgoglobal.com/" aria-label="ParcelGo Global home">
        <img class="brand-logo" src="/nobag/send-luggage-usa-to-india/assets/parcelgo-logo.png" alt="ParcelGo Global" width="435" height="126">
        <span class="brand-sub">Global Travel Logistics</span>
      </a>
      <nav class="navlinks" aria-label="Primary navigation">
        <a href="#how-it-works">How it works</a>
        <a href="#who-it-is-for">Who it's for</a>
        <a href="#faq">FAQs</a>
        <a class="btn btn-primary nav-cta" href="https://www.parcelgoglobal.com/nobag" rel="noopener">Book NoBag</a>
      </nav>
    </div>
  </header>

  <main>
    <section class="hero">
      <div class="wrap hero-grid">
        <div>
          <span class="eyebrow">USA → INDIA · NOBAG</span>
          <h1>Send luggage from the USA to India.</h1>
          <p>Flying to India with more luggage than you want to carry? Send eligible bags separately with NoBag by ParcelGo Global — and make the journey lighter.</p>
          <div class="hero-actions">
            <a class="btn btn-light btn-wide" href="https://www.parcelgoglobal.com/nobag">Book NoBag →</a>
            <a class="btn btn-outline" style="color:#fff;border-color:rgba(255,255,255,.38);background:transparent" href="#plan">Plan your luggage</a>
          </div>
          <div class="trustline">
            <span>✓ Door-to-door logistics</span>
            <span>✓ International shipping</span>
            <span>✓ ParcelGo support</span>
          </div>
        </div>

        <aside class="hero-card" aria-label="NoBag route overview">
          <div class="mini">Your luggage can travel separately</div>
          <h2>You take the flight.<br>Your extra bags don't have to.</h2>
          <div class="route">
            <div><small>From</small><strong>United States</strong></div>
            <div class="arrow">→</div>
            <div><small>To</small><strong>India</strong></div>
          </div>
          <p style="color:#667085">Start with your actual journey and luggage details. The live NoBag booking page handles the order.</p>
          <a class="btn btn-primary" style="width:100%;margin-top:10px" href="https://www.parcelgoglobal.com/nobag">Get started →</a>
        </aside>
      </div>
    </section>

    <section>
      <div class="wrap">
        <div class="section-head">
          <div class="kicker">The travel problem</div>
          <h2>Going to India often means carrying more than a holiday suitcase.</h2>
          <p class="lead">Gifts for family. Clothes for a wedding. Children's things. Shopping. Items your parents asked you to bring. What starts as a normal trip can quickly become a luggage-planning exercise.</p>
        </div>

        <div class="grid-3">
          <div class="card"><div class="icon">🎁</div><h3>Gifts & family items</h3><p>Trips home often come with things for parents, relatives and friends — adding weight long before departure day.</p></div>
          <div class="card"><div class="icon">🧳</div><h3>Extra bags</h3><p>The baggage problem usually appears after the ticket is booked, when the packing actually begins.</p></div>
          <div class="card"><div class="icon">✈️</div><h3>Multiple flight sectors</h3><p>An international journey followed by a separate domestic flight in India can make baggage planning more complicated.</p></div>
        </div>

        <div class="quote">The better question isn't “How do I fit everything into my suitcase?” It's “What actually needs to travel with me?”</div>
      </div>
    </section>

    <section class="alt" id="who-it-is-for">
      <div class="wrap">
        <div class="section-head">
          <div class="kicker">Built around the traveller</div>
          <h2>Who uses NoBag?</h2>
          <p class="lead">NoBag is for travellers who would rather separate the movement of themselves from the movement of everything they own.</p>
        </div>

        <div class="grid-2">
          <div class="card"><h3>Indian families living in the USA</h3><p>Children have their bags, adults have theirs — and then come the gifts. NoBag gives families another way to handle the extras.</p></div>
          <div class="card"><h3>NRIs travelling home</h3><p>When “going home” means taking things for several people, the luggage requirement can grow quickly. Plan it before it becomes an airport problem.</p></div>
          <div class="card"><h3>Wedding & festival travellers</h3><p>Traditional clothing, gifts, accessories and multiple-event outfits can transform the packing list. Eligible items that are not needed in-flight can travel separately.</p></div>
          <div class="card"><h3>Students & young professionals</h3><p>Returning after months or years abroad often means accumulated personal belongings. Not everything has to become checked airline baggage.</p></div>
        </div>
      </div>
    </section>

    <section id="plan">
      <div class="wrap">
        <div class="section-head">
          <div class="kicker">Plan smarter</div>
          <h2>Divide your luggage into three simple groups.</h2>
          <p class="lead">Doing this before departure helps distinguish what must stay with you from what can be handled separately.</p>
        </div>

        <div class="grid-3">
          <div class="card">
            <div class="icon">01</div>
            <h3>Carry</h3>
            <p>Travel documents, essential medication where appropriate, valuables and anything you need during the journey.</p>
          </div>
          <div class="card">
            <div class="icon">02</div>
            <h3>Check</h3>
            <p>Things that need to travel with you and fit within your airline's applicable baggage arrangement.</p>
          </div>
          <div class="card">
            <div class="icon">03</div>
            <h3>Send</h3>
            <p>Eligible belongings you don't need during the journey and would rather not carry through airports and connections.</p>
          </div>
        </div>
      </div>
    </section>

    <section class="alt">
      <div class="wrap">
        <div class="section-head">
          <div class="kicker">USA → INDIA</div>
          <h2>Think about the complete journey — not only your first flight.</h2>
          <p class="lead">A traveller may fly from the United States into a major Indian gateway and then continue to another city. The luggage plan should account for the entire route.</p>
        </div>

        <div class="decision">
          <div>
            <h3>Your travel route</h3>
            <p><strong>Example:</strong> USA → Mumbai → Ahmedabad</p>
            <p>Your international sector and onward domestic journey may have different baggage conditions. Check the applicable airline rules for your itinerary before departure.</p>
          </div>
          <div class="b">
            <h3>Your luggage route</h3>
            <p>The extra belongings you do not need during the flight can potentially follow a separate logistics journey with NoBag, subject to serviceability and shipping rules.</p>
          </div>
        </div>

        <div class="destination-cloud" aria-label="Popular India destinations">
          <span>Mumbai</span><span>Delhi</span><span>Ahmedabad</span><span>Hyderabad</span><span>Bengaluru</span><span>Chennai</span><span>Kochi</span><span>Pune</span><span>Kolkata</span><span>Other destinations</span>
        </div>
      </div>
    </section>

    <section id="how-it-works">
      <div class="wrap">
        <div class="section-head">
          <div class="kicker">How NoBag works</div>
          <h2>Five steps to a lighter journey.</h2>
          <p class="lead">The order itself is completed through the original NoBag booking page.</p>
        </div>

        <div class="steps">
          <div class="step"><h3>Tell us your journey</h3><p>Start with where the luggage is moving from and where it needs to go.</p></div>
          <div class="step"><h3>Add luggage details</h3><p>Provide the required shipment information accurately.</p></div>
          <div class="step"><h3>Review the price</h3><p>The booking flow determines the applicable service and charges from the details entered.</p></div>
          <div class="step"><h3>Book NoBag</h3><p>Complete your order through ParcelGo's original NoBag booking system.</p></div>
          <div class="step"><h3>Travel lighter</h3><p>Your eligible luggage can move separately while you focus on the journey.</p></div>
        </div>

        <div style="margin-top:32px">
          <a class="btn btn-primary" href="https://www.parcelgoglobal.com/nobag">Book on the NoBag page →</a>
        </div>
      </div>
    </section>

    <section class="alt">
      <div class="wrap">
        <div class="section-head">
          <div class="kicker">Before the airport</div>
          <h2>The best time to solve a luggage problem is before departure day.</h2>
          <p class="lead">Once you are standing at the airline counter, your options are narrower. Looking at your luggage earlier gives you more time to decide what really needs to fly with you.</p>
        </div>

        <div class="grid-2">
          <div class="card">
            <h3>Consider sending</h3>
            <ul class="clean-list">
              <li>Additional clothing</li>
              <li>Personal belongings</li>
              <li>Eligible gifts</li>
              <li>Shoes and accessories</li>
              <li>Festival or wedding items</li>
              <li>Other permitted non-urgent belongings</li>
            </ul>
          </div>
          <div class="card">
            <h3>Keep essential items with you</h3>
            <ul class="clean-list">
              <li>Passport and travel documents</li>
              <li>Items required during transit</li>
              <li>Important medication as appropriate</li>
              <li>Valuables that should remain in your personal custody</li>
              <li>Anything unsuitable or prohibited for shipment</li>
            </ul>
          </div>
        </div>

        <p style="margin-top:24px;color:#667085"><strong>Important:</strong> All shipments remain subject to applicable customs requirements, prohibited/restricted-item rules, carrier conditions, destination regulations and ParcelGo serviceability. When in doubt, confirm an item before booking.</p>
      </div>
    </section>

    <section id="faq">
      <div class="wrap faq">
        <div class="section-head">
          <div class="kicker">Quick answers</div>
          <h2>USA to India luggage shipping FAQs</h2>
        </div>

        <details open>
          <summary>Can I send luggage from the USA to India instead of carrying it on my flight?</summary>
          <p>NoBag is designed for travellers who want to move eligible luggage separately from their own air journey. Enter your journey and luggage details on the NoBag booking page to check the available option for your shipment.</p>
        </details>
        <details>
          <summary>Can I send luggage to a city different from where I land?</summary>
          <p>Enter the final destination in the booking process so serviceability and applicable charges can be determined for the required route.</p>
        </details>
        <details>
          <summary>Can families use NoBag?</summary>
          <p>Yes. Families can explore NoBag when they have additional eligible luggage or belongings they would prefer to move separately.</p>
        </details>
        <details>
          <summary>Is NoBag only for NRIs?</summary>
          <p>No. The service is built around the luggage need, not nationality. Travellers heading to India can explore NoBag where the route and shipment are serviceable.</p>
        </details>
        <details>
          <summary>Can I use NoBag for wedding or festival travel?</summary>
          <p>Yes, subject to the items being permitted for shipment. Wedding clothing, gifts and additional personal belongings can make these journeys especially luggage-heavy.</p>
        </details>
        <details>
          <summary>Should I book before reaching the airport?</summary>
          <p>Planning ahead is recommended. Available options depend on your route, destination, luggage, timing and applicable shipment rules.</p>
        </details>
        <details>
          <summary>Can I send anything I want?</summary>
          <p>No. All shipments are subject to applicable restrictions, prohibited-item rules, customs requirements and service conditions. Confirm questionable items before booking.</p>
        </details>
        <details>
          <summary>How do I get my NoBag price?</summary>
          <p>Use the original ParcelGo NoBag booking page and enter the required journey and luggage information.</p>
        </details>
      </div>
    </section>

    <section style="padding-bottom:0">
      <div class="wrap">
        <div class="cta">
          <div>
            <div class="kicker" style="color:#9fc3f1">Ready to travel lighter?</div>
            <h2>Your flight should carry you. Your extra luggage doesn't have to.</h2>
            <p>Plan the luggage before you reach the airport. Book through the original NoBag order page.</p>
          </div>
          <a class="btn btn-light btn-wide" href="https://www.parcelgoglobal.com/nobag">Book NoBag →</a>
        </div>
      </div>
    </section>
  </main>

  <footer>
    <div class="wrap">
      <div class="foot">
        <div>
          <a class="brand" href="https://www.parcelgoglobal.com/" style="color:white">
            <img class="brand-logo footer-logo" src="/nobag/send-luggage-usa-to-india/assets/parcelgo-logo.png" alt="ParcelGo Global" width="435" height="126">
            <span class="brand-sub" style="color:#9fb1ca">Global Travel Logistics</span>
          </a>
          <p style="max-width:470px">International and domestic express delivery with travel-focused logistics services from ParcelGo Global.</p>
        </div>
        <div>
          <h4>NoBag</h4>
          <ul>
            <li><a href="https://www.parcelgoglobal.com/nobag">Book NoBag</a></li>
            <li><a href="#how-it-works">How it works</a></li>
            <li><a href="#faq">FAQs</a></li>
          </ul>
        </div>
        <div>
          <h4>ParcelGo Global</h4>
          <ul>
            <li><a href="https://www.parcelgoglobal.com/">Home</a></li>
            <li><a href="https://www.parcelgoglobal.com/services">Services</a></li>
            <li><a href="mailto:corporate@parcelgoglobal.com">corporate@parcelgoglobal.com</a></li>
            <li><a href="tel:+918976323555">+91 89763 23555</a></li>
          </ul>
        </div>
      </div>
      <div class="legal">
        © 2026 ParcelGo Global · Neelam Integrated Business Solutions Pvt. Ltd. · 26, Horniman Circle Chambers, SA Brelvi Road, Fort, Mumbai 400001.<br><br>
        Service availability, pricing, transit time, customs treatment and permitted items depend on the shipment route and applicable carrier, customs and regulatory requirements.
      </div>
    </div>
  </footer>

` }} />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: "{\n    \"@context\":\"https://schema.org\",\n    \"@graph\":[\n      {\n        \"@type\":\"WebPage\",\n        \"@id\":\"https://www.parcelgoglobal.com/nobag/send-luggage-usa-to-india/#webpage\",\n        \"url\":\"https://www.parcelgoglobal.com/nobag/send-luggage-usa-to-india/\",\n        \"name\":\"Send Luggage from USA to India | NoBag by ParcelGo Global\",\n        \"description\":\"A travel-focused guide and booking pathway for sending eligible luggage separately from the USA to India with NoBag by ParcelGo Global.\",\n        \"isPartOf\":{\"@id\":\"https://www.parcelgoglobal.com/#website\"},\n        \"about\":{\"@id\":\"https://www.parcelgoglobal.com/#organization\"}\n      },\n      {\n        \"@type\":\"Organization\",\n        \"@id\":\"https://www.parcelgoglobal.com/#organization\",\n        \"name\":\"ParcelGo Global\",\n        \"url\":\"https://www.parcelgoglobal.com/\",\n        \"email\":\"corporate@parcelgoglobal.com\",\n        \"telephone\":\"+91-89763-23555\",\n        \"address\":{\n          \"@type\":\"PostalAddress\",\n          \"streetAddress\":\"26, Horniman Circle Chambers, SA Brelvi Road, Fort\",\n          \"addressLocality\":\"Mumbai\",\n          \"postalCode\":\"400001\",\n          \"addressCountry\":\"IN\"\n        }\n      },\n      {\n        \"@type\":\"FAQPage\",\n        \"mainEntity\":[\n          {\n            \"@type\":\"Question\",\n            \"name\":\"Can I send luggage from the USA to India instead of carrying it on my flight?\",\n            \"acceptedAnswer\":{\"@type\":\"Answer\",\"text\":\"NoBag is designed for travellers who want to move eligible luggage separately from their own air journey. Enter your journey and luggage details on the NoBag booking page to check the available option for your shipment.\"}\n          },\n          {\n            \"@type\":\"Question\",\n            \"name\":\"Can I send luggage to a city different from where I land?\",\n            \"acceptedAnswer\":{\"@type\":\"Answer\",\"text\":\"Enter the destination during the NoBag booking process so serviceability and applicable charges can be determined.\"}\n          },\n          {\n            \"@type\":\"Question\",\n            \"name\":\"Is NoBag only for NRIs?\",\n            \"acceptedAnswer\":{\"@type\":\"Answer\",\"text\":\"No. NoBag is designed around the luggage problem, not nationality. Travellers to India who need an eligible luggage-forwarding solution can explore the service.\"}\n          },\n          {\n            \"@type\":\"Question\",\n            \"name\":\"Should I book NoBag before reaching the airport?\",\n            \"acceptedAnswer\":{\"@type\":\"Answer\",\"text\":\"Planning ahead is recommended because available options depend on the journey, destination, luggage and timing.\"}\n          },\n          {\n            \"@type\":\"Question\",\n            \"name\":\"Can I send anything I want?\",\n            \"acceptedAnswer\":{\"@type\":\"Answer\",\"text\":\"No. Shipments remain subject to applicable restrictions, prohibited-item rules, customs requirements and service conditions.\"}\n          }\n        ]\n      },\n      {\n        \"@type\":\"BreadcrumbList\",\n        \"itemListElement\":[\n          {\"@type\":\"ListItem\",\"position\":1,\"name\":\"Home\",\"item\":\"https://www.parcelgoglobal.com/\"},\n          {\"@type\":\"ListItem\",\"position\":2,\"name\":\"NoBag\",\"item\":\"https://www.parcelgoglobal.com/nobag\"},\n          {\"@type\":\"ListItem\",\"position\":3,\"name\":\"Send Luggage from USA to India\",\"item\":\"https://www.parcelgoglobal.com/nobag/send-luggage-usa-to-india/\"}\n        ]\n      }\n    ]\n  }"
        }}
      />
    </>
  )
}
