import type { Metadata } from 'next';
import RazorpayBookingForm from '@/components/RazorpayBookingForm';
import WhatsAppFloat from '@/components/WhatsAppFloat';

export const metadata: Metadata = {
  title: 'Excess Baggage Shipping to India from Middle East | ParcelGo',
  description: "Flying home from the Gulf? Don't pay heavy airline excess baggage fees. Safely send gifts, shopping & extra luggage separately with door delivery pan-India.",
};

export default function MiddleEastPage() {
  return (
    <>
      <style dangerouslySetInnerHTML={{ __html: `
:root{
 --navy:#071b45;--navy2:#0d2d63;--blue:#1456a0;--gold:#e9b949;
 --cream:#fff9eb;--soft:#f4f7fb;--ink:#172238;--muted:#657087;
 --line:#dfe5ee;--white:#fff;--green:#176b4a;
}
*{box-sizing:border-box}
html{scroll-behavior:smooth}
body{margin:0;font-family:Inter,Arial,Helvetica,sans-serif;color:var(--ink);background:#fff}
.container{width:min(1160px,92%);margin:auto}
header{background:var(--navy);color:#fff;position:sticky;top:0;z-index:20;border-bottom:1px solid rgba(255,255,255,.12)}
.nav{min-height:76px;display:flex;align-items:center;justify-content:space-between;gap:24px}
.logo-img{height:58px;width:auto;display:block}
nav a{color:#fff;text-decoration:none;font-size:14px;font-weight:800;margin-left:22px}
.hero{background:radial-gradient(circle at 85% 15%,#214f91 0,#0d2d63 32%,#071b45 72%);color:#fff;padding:86px 0 78px;overflow:hidden}
.eyebrow{color:#f6cf69;letter-spacing:.16em;font-size:13px;font-weight:900;text-transform:uppercase}
h1{font-size:clamp(45px,6.3vw,78px);line-height:.98;max-width:980px;margin:18px 0 24px;letter-spacing:-.035em}
.hero p{font-size:21px;line-height:1.65;max-width:880px;color:#e9eff8}
.actions{display:flex;flex-wrap:wrap;gap:12px;margin-top:26px}
.cta,.cta2{display:inline-block;padding:16px 24px;border-radius:10px;text-decoration:none;font-weight:900}
.cta{background:var(--gold);color:#111}
.cta2{border:1px solid rgba(255,255,255,.45);color:#fff}
.statbar{background:#fff;box-shadow:0 14px 35px rgba(7,27,69,.12);border-radius:18px;margin-top:-30px;position:relative;z-index:2}
.stats{display:grid;grid-template-columns:repeat(4,1fr)}
.stat{padding:25px;border-right:1px solid var(--line)}
.stat:last-child{border:0}.stat b{display:block;font-size:27px;color:var(--navy)}.stat span{font-size:13px;color:var(--muted)}
.section{padding:72px 0}
.section.alt{background:var(--soft)}
.section.cream{background:var(--cream)}
h2{font-size:40px;line-height:1.1;color:var(--navy);margin:0 0 18px;letter-spacing:-.02em}
h3{font-size:23px;color:var(--navy);margin:28px 0 10px}
p{line-height:1.78}
.lead{font-size:19px;color:#3e4a60;max-width:920px}
.grid{display:grid;grid-template-columns:repeat(3,1fr);gap:20px;margin-top:30px}
.card{background:#fff;border:1px solid var(--line);border-radius:16px;padding:27px;box-shadow:0 7px 25px rgba(7,27,69,.05)}
.card strong{display:block;font-size:19px;color:var(--navy);margin-bottom:9px}
.pills{display:flex;flex-wrap:wrap;gap:9px;margin:20px 0}
.pill{background:#eaf0f8;color:var(--navy);padding:9px 13px;border-radius:999px;font-weight:800;font-size:13px}
.callout{background:var(--cream);border-left:5px solid var(--gold);padding:24px;border-radius:10px;margin:25px 0;line-height:1.75}
.columns{display:grid;grid-template-columns:1.15fr .85fr;gap:45px;align-items:start}
.booking{background:#fff;border:1px solid var(--line);border-radius:20px;padding:28px;box-shadow:0 14px 40px rgba(7,27,69,.10);position:sticky;top:98px}
.booking h2{font-size:29px}
.formgrid{display:grid;grid-template-columns:1fr 1fr;gap:14px}
.field{margin-bottom:12px}.field.full{grid-column:1/-1}
label{display:block;font-size:12px;font-weight:900;color:var(--navy);margin-bottom:6px;text-transform:uppercase;letter-spacing:.05em}
input,select,textarea{width:100%;padding:13px 12px;border:1px solid #cfd7e4;border-radius:9px;font:inherit;background:#fff;color:var(--ink)}
textarea{min-height:85px;resize:vertical}
.bookbtn{width:100%;border:0;background:var(--gold);padding:16px;border-radius:10px;font-weight:900;font-size:16px;cursor:pointer}
.small{font-size:12px;color:var(--muted);line-height:1.55}
.currency{display:flex;gap:8px;margin:7px 0 13px}.currency button{flex:1;border:1px solid var(--line);background:#fff;border-radius:8px;padding:9px;font-weight:800;cursor:pointer}.currency button.active{background:var(--navy);color:#fff}
.routegrid{display:grid;grid-template-columns:repeat(6,1fr);gap:10px;margin-top:25px}
.route{background:#fff;border:1px solid var(--line);border-radius:12px;padding:15px;text-align:center;font-weight:900;color:var(--navy)}
ul{line-height:1.9;padding-left:22px}
.faq{border-top:1px solid var(--line);padding:20px 0}.faq h3{margin:0 0 7px;font-size:19px}
footer{background:var(--navy);color:#dce6f5;padding:42px 0}
footer a{color:#fff}
@media(max-width:850px){.grid{grid-template-columns:1fr 1fr}.columns{grid-template-columns:1fr}.booking{position:static}.stats{grid-template-columns:1fr 1fr}.routegrid{grid-template-columns:repeat(3,1fr)}nav{display:none}}
@media(max-width:560px){.grid{grid-template-columns:1fr}.stats{grid-template-columns:1fr}.stat{border-right:0;border-bottom:1px solid var(--line)}.formgrid{grid-template-columns:1fr}.field.full{grid-column:auto}.routegrid{grid-template-columns:1fr 1fr}h2{font-size:33px}}

.hero-booking{margin-top:30px;background:#fff;color:var(--ink);border-radius:18px;padding:18px;max-width:1000px;box-shadow:0 16px 45px rgba(0,0,0,.22)}
.hero-booking-head{display:flex;justify-content:space-between;align-items:center;gap:15px;margin-bottom:14px}
.hero-booking-head strong{display:block;color:var(--navy);font-size:20px}.hero-booking-head span{font-size:12px;color:var(--muted)}
.hero-form{display:grid;grid-template-columns:1.1fr 1fr 1fr .85fr auto;gap:9px}
.hero-form input,.hero-form select{padding:13px;border:1px solid var(--line);border-radius:8px}
.hero-form button{border:0;background:var(--gold);color:#111;border-radius:8px;padding:13px 18px;font-weight:900;cursor:pointer}
.currency-toggle{display:flex;gap:5px}.currency-toggle button{border:1px solid #cbd4e2;background:#fff;color:var(--navy);border-radius:7px;padding:8px 13px;font-weight:900;cursor:pointer}.currency-toggle button.active{background:var(--navy);color:#fff}
.hero-payment-note{font-size:11px;color:var(--muted);margin-top:9px}
.compare-table{border:1px solid var(--line);border-radius:15px;overflow:hidden;margin-top:28px;background:#fff}
.compare-row{display:grid;grid-template-columns:1.1fr 1fr 1fr}.compare-row>div{padding:17px;border-right:1px solid var(--line);border-bottom:1px solid var(--line);line-height:1.55}.compare-row>div:last-child{border-right:0}.compare-row:last-child>div{border-bottom:0}.compare-head{background:var(--navy);color:#fff;font-weight:900}
.calculator{margin-top:25px;background:var(--cream);border:1px solid #ead99e;border-radius:15px;padding:25px}.calculator h3{margin-top:0}.calc-grid{display:grid;grid-template-columns:1fr 1fr auto;gap:12px;align-items:end}.calc-grid label{display:block}.calc-grid input{padding:13px}.calc-grid button{border:0;background:var(--navy);color:#fff;padding:13px 20px;border-radius:8px;font-weight:900;cursor:pointer}.calc-result{font-weight:900;color:var(--navy);min-height:20px}.payment-microcopy{font-size:11px;line-height:1.45;color:var(--muted);margin:6px 0 0}
@media(max-width:850px){.hero-form{grid-template-columns:1fr 1fr}.hero-form button{grid-column:1/-1}.compare-row{grid-template-columns:1fr}.compare-row>div{border-right:0}.compare-head{display:none}.calc-grid{grid-template-columns:1fr 1fr}.calc-grid button{grid-column:1/-1}}
@media(max-width:560px){.hero-booking-head{align-items:flex-start;flex-direction:column}.hero-form{grid-template-columns:1fr}.hero-form button{grid-column:auto}.calc-grid{grid-template-columns:1fr}}

.weight-calculator{margin-top:28px;background:#fff;border:1px solid var(--line);border-radius:20px;padding:28px;box-shadow:0 12px 35px rgba(7,27,69,.08)}
.calc-controls{display:grid;grid-template-columns:1fr 1fr;gap:18px}.calc-field label,.form-grid label{display:block;font-weight:800;margin-bottom:7px}.calc-field input,.calc-field select,.form-grid input,.form-grid select,.form-grid textarea{width:100%;box-sizing:border-box;padding:13px;border:1px solid var(--line);border-radius:9px;background:#fff;font:inherit}.calc-field small,.booking-wrap .small{display:block;color:var(--muted);font-size:12px;margin-top:7px}.input-unit{display:flex}.input-unit input{border-radius:9px 0 0 9px}.input-unit span{display:flex;align-items:center;padding:0 14px;border:1px solid var(--line);border-left:0;border-radius:0 9px 9px 0;font-weight:800;background:#f5f7fa}
.comparison-result{display:grid;grid-template-columns:repeat(4,1fr);gap:10px;margin-top:22px}.result-card{background:#f7f9fc;border:1px solid var(--line);border-radius:12px;padding:18px}.result-card span{display:block;font-size:12px;color:var(--muted);font-weight:700}.result-card strong{display:block;font-size:25px;color:var(--navy);margin-top:5px}.result-card small{display:block;color:var(--muted);margin-top:4px}.result-card.saving{background:var(--cream);border-color:#e6d28c}.calc-message{margin-top:18px;padding:14px 16px;border-radius:10px;background:var(--navy);color:#fff;font-weight:800}
.booking-wrap{max-width:1050px;margin-top:28px;background:#fff;border:1px solid var(--line);border-radius:20px;padding:30px;box-shadow:0 14px 40px rgba(7,27,69,.08)}.form-section{padding:0 0 25px;margin-bottom:25px;border-bottom:1px solid var(--line)}.form-section h3{margin:0 0 18px;color:var(--navy)}.form-grid{display:grid;grid-template-columns:1fr 1fr;gap:17px}.form-grid .full{grid-column:1/-1}.form-grid textarea{min-height:80px;resize:vertical}.booking-currency{display:flex;gap:8px}.booking-currency button{flex:1;border:1px solid var(--line);background:#fff;border-radius:8px;padding:10px;font-weight:900;cursor:pointer}.booking-currency button.active{background:var(--navy);color:#fff}.booking-summary{display:grid;grid-template-columns:1fr 1fr 1.3fr;gap:10px;margin:10px 0 18px}.booking-summary>div{padding:16px;background:#f7f9fc;border:1px solid var(--line);border-radius:10px}.booking-summary span{display:block;font-size:11px;color:var(--muted)}.booking-summary strong{display:block;color:var(--navy);margin-top:5px}.booking-submit{border:0;cursor:pointer}.booking-message{font-weight:800;color:#176b4a;margin:12px 0 0}
@media(max-width:850px){.comparison-result{grid-template-columns:1fr 1fr}.calc-controls,.form-grid,.booking-summary{grid-template-columns:1fr}.form-grid .full{grid-column:auto}}

.calc-currency-bar{display:flex;align-items:center;gap:12px;flex-wrap:wrap;margin:20px 0 5px;padding:12px 14px;background:#f7f9fc;border:1px solid var(--line);border-radius:10px;font-weight:800}
.calc-currency-bar .currency{display:flex;gap:6px}.calc-currency-bar button{border:1px solid var(--line);background:#fff;border-radius:7px;padding:7px 14px;font-weight:900;cursor:pointer}.calc-currency-bar button.active{background:var(--navy);color:#fff}.currency-note{font-size:11px;color:var(--muted);font-weight:500}
.weight-options{display:grid;grid-template-columns:repeat(2,1fr);gap:10px}.weight-option{display:flex!important;align-items:flex-start;gap:10px;padding:15px;border:1px solid var(--line);border-radius:10px;background:#fff;cursor:pointer}.weight-option:has(input:checked){border-color:var(--navy);box-shadow:0 0 0 2px rgba(8,35,82,.08);background:#f8faff}.weight-option input{width:auto!important;margin-top:3px}.weight-option span{display:block}.weight-option strong{display:block;color:var(--navy)}.weight-option small{display:block;color:var(--muted);font-size:12px;margin-top:4px}.weight-help{font-size:12px;color:var(--muted);margin-top:8px}
.payment-tip{margin-top:10px;padding:12px 14px;border-radius:9px;background:#fff8e7;border:1px solid #ead69a;font-size:12px;line-height:1.55}.payment-tip ul{margin:7px 0 0;padding-left:20px}.payment-tip li{margin:3px 0}
@media(max-width:700px){.weight-options{grid-template-columns:1fr}}

.weight-option span{display:flex!important;flex-direction:column;gap:4px;line-height:1.3}
.weight-option strong{display:block!important}
.weight-option small{display:block!important;margin-top:0!important}
.booking-summary strong{min-height:1.3em}
` }} />
      <div dangerouslySetInnerHTML={{ __html: `
        
<header>
<div class="container nav">
<img src="/logo.svg" class="logo-img" alt="ParcelGo Global">
<nav>
<a href="#why">WHY PARCELGO</a><a href="#gcc">GCC</a><a href="#how">HOW IT WORKS</a><a href="#book">BOOK</a>
</nav>
</div>
</header>

<section class="hero">
<div class="container">
<div class="eyebrow">PARCELGO GCC · INDIA-BOUND TRAVEL LOGISTICS</div>
<h1>Don’t let excess baggage fees ruin your trip home.</h1>
<p><strong>Going home to India from the Gulf?</strong> Send eligible gifts, festive clothes, shopping and extra belongings separately — and keep your flight luggage lighter.</p>
<p>Choose your GCC origin, Indian destination and travel details. Get your ParcelGo quote, choose <strong>USD or INR</strong>, and book online.</p>

<div class="hero-booking">
<div class="hero-booking-head">
<div><strong>Plan your shipment</strong><span>Start with your journey details</span></div>
<div class="currency-toggle" role="group" aria-label="Payment currency">
<button type="button" class="hero-currency active" data-currency="USD">USD</button>
<button type="button" class="hero-currency" data-currency="INR">INR</button>
</div>
</div>
<div class="hero-form">
<select aria-label="Origin country"><option>Select GCC country</option><option>United Arab Emirates</option><option>Saudi Arabia</option><option>Qatar</option><option>Kuwait</option><option>Oman</option><option>Bahrain</option></select>
<input aria-label="Origin city or airport" placeholder="Origin city / airport">
<input aria-label="India destination" placeholder="India destination / PIN">
<input aria-label="Travel date" type="date">
<button type="button" >GET MY QUOTE →</button>
</div>
<div class="hero-payment-note" id="heroPaymentNote">Selected currency: USD · Pay by credit/debit card or UPI where available.</div>
</div>

<div class="actions">
<a class="cta" href="#book">BOOK YOUR SHIPMENT →</a>
<a class="cta2" href="#comparison">COMPARE YOUR OPTIONS</a>
</div>
</div>
</section>

<div class="container">
<div class="statbar">
<div class="stats">
<div class="stat"><b>6 GCC markets</b><span>UAE · Saudi Arabia · Qatar · Kuwait · Oman · Bahrain</span></div>
<div class="stat"><b>9.95M+</b><span>Indian nationals across the six GCC states, based on MEA data through March 2026</span></div>
<div class="stat"><b>India-bound</b><span>Built around the travel journey back to India</span></div>
<div class="stat"><b>Book online</b><span>Origin, destination, flight and shipment details in one place</span></div>
</div>
</div>
</div>

<section class="section" id="why">
<div class="container">
<div class="columns">
<div>
<div class="eyebrow" style="color:#b18417">THE PROBLEM WE SOLVE</div>
<h2>The suitcase is not the whole journey.</h2>
<p class="lead">For the Indian diaspora in the Gulf, a trip to India can involve far more than personal luggage: Diwali gifts, wedding clothes, children's belongings, shopping, family presents, personal effects and purchases made over weeks or months.</p>
<p>That creates a familiar decision at the end of the packing process: <strong>carry everything, pay for more baggage, leave something behind — or send eligible items separately?</strong></p>
<p>ParcelGo is built to give travellers another option to consider before they reach the airport.</p>
<div class="callout"><strong>Think of ParcelGo as the logistics layer around your journey.</strong><br>What you need for the flight travels with you. Eligible items that do not need to travel in your suitcase can be planned as a separate shipment to the intended destination in India.</div>
</div>
<div>
<div class="card">
<strong>Designed for India-bound travellers</strong>
<ul>
<li>Diwali and festival travel</li>
<li>Family visits and reunions</li>
<li>Weddings and celebrations</li>
<li>School and university holidays</li>
<li>Summer and year-end India trips</li>
<li>Long stays and return journeys</li>
<li>Business + family travel</li>
<li>Last-minute shopping before departure</li>
</ul>
</div>
</div>
</div>
</div>
</section>

<section class="section alt" id="gcc">
<div class="container">
<div class="eyebrow" style="color:#b18417">THE GCC INDIA CORRIDOR</div>
<h2>One destination. Six Gulf markets. Millions of India connections.</h2>
<p class="lead">The Indian community is deeply established across the GCC. Ministry of External Affairs data for 2025–26 through March 2026 records approximately 4.326 million Indian nationals in the UAE, 2.748 million in Saudi Arabia, 1.060 million in Kuwait, 0.675 million in Oman, 0.829 million in Qatar and 0.315 million in Bahrain — about 9.95 million across the six GCC countries. citeturn0search14</p>
<p>The opportunity for ParcelGo is not simply to sell a courier shipment. It is to become part of the <strong>India-trip planning journey</strong>: the moment a traveller books a flight, starts shopping, checks baggage allowance, prepares gifts, or realises that the suitcase is getting full.</p>
<div class="routegrid">
<div class="route">UAE<br>→ India</div><div class="route">Saudi<br>→ India</div>
<div class="route">Qatar<br>→ India</div><div class="route">Kuwait<br>→ India</div>
<div class="route">Oman<br>→ India</div><div class="route">Bahrain<br>→ India</div>
</div>
</div>
</section>

<section class="section">
<div class="container">
<div class="eyebrow" style="color:#b18417">IF THIS SOUNDS LIKE YOU</div>
<h2>Going home with more than your suitcase can handle?</h2>
<p class="lead">Whether you're carrying gifts for the whole family, shopping for a wedding or taking your belongings home for a longer stay, ParcelGo gives you another way to manage the load.</p>
<div class="grid">
<div class="card"><strong>The Family Gift-Giver</strong><p>Sweets, clothes, toys, electronics and presents for parents, siblings, children, cousins and friends can quickly turn one suitcase into several.</p><p><strong>Keep the flight luggage for what you need. Send eligible extras separately.</strong></p></div>
<div class="card"><strong>The Festive & Wedding Shopper</strong><p>Diwali outfits, silk sarees, bridal wear, wedding gifts and shopping collected over weeks can take up valuable baggage allowance.</p><p><strong>Plan the shipment before you reach the airport.</strong></p></div>
<div class="card"><strong>The Long-Stay Traveller</strong><p>Heading home for summer, taking an extended break, returning to India or moving personal belongings? A normal flight allowance may not be enough.</p><p><strong>Tell us what you need to send and where it needs to go.</strong></p></div>
</div>
</div>
</section>

<section class="section cream">
<div class="container">
<div class="eyebrow" style="color:#b18417">BEFORE YOU FLY HOME</div>
<h2>Book it before the airport. Travel lighter.</h2>
<p class="lead">The easiest time to solve a baggage problem is before you are standing at the check-in counter.</p>
<div class="grid">
<div class="card"><strong>1 · Your flight is booked</strong><p>You know your travel date and destination. Start planning what really needs to travel with you.</p></div>
<div class="card"><strong>2 · Your shopping is growing</strong><p>Gifts, clothes and family purchases are adding up. Separate eligible items you would rather not carry on the flight.</p></div>
<div class="card"><strong>3 · Get your ParcelGo quote</strong><p>Enter your route, travel details and shipment information. Choose USD or INR and review your quote.</p></div>
</div>
</div>
</section>

<section class="section alt" id="comparison">
<div class="container">
<div class="eyebrow" style="color:#b18417">SEE THE DIFFERENCE BEFORE YOU BOOK</div>
<h2>How much could you save by sending it with ParcelGo?</h2>
<p class="lead">Enter the weight you expect to send. Compare the airline benchmark of <strong>₹650 per kg</strong> with ParcelGo’s current Carry no Baggage rate for Surface or Air.</p>
<div class="calc-currency-bar">
  <span>Show prices in</span>
  <div class="currency global-currency" role="group" aria-label="Price currency">
    <button type="button" class="active" data-currency="INR">INR</button>
    <button type="button" data-currency="USD">USD</button>
  </div>
  <span class="currency-note">USD display uses an indicative ₹85 = US$1 proxy for comparison only.</span>
</div>
<div class="weight-calculator">
<div class="calc-controls">
<div class="calc-field"><label for="compareWeight">How much are you sending?</label><div class="input-unit"><input id="compareWeight" type="number" min="1" max="1000" step="0.1" value="23" oninput="updateWeightComparison()"><span>kg</span></div><small>Online pricing covers up to 46 kg. Above 46 kg requires a custom quote.</small></div>
<div class="calc-field"><label for="compareMode">ParcelGo service</label><select id="compareMode" onchange="updateWeightComparison()"><option value="surface">Surface — lower cost</option><option value="air">Air — faster</option></select></div>
</div>
<div class="comparison-result">
<div class="result-card"><span>Your weight</span><strong id="resultWeight">23 kg</strong></div>
<div class="result-card"><span id="airlineLabel">Airline @ ₹650/kg</span><strong id="resultAirline">₹14,950</strong></div>
<div class="result-card"><span>ParcelGo</span><strong id="resultParcelGo">₹7,600</strong><small id="resultSlab">Surface · up to 23 kg</small></div>
<div class="result-card saving"><span id="savingLabel">Potential saving</span><strong id="resultSaving">₹7,350</strong><small id="resultSavingPct">49.2% less</small></div>
</div>
<div class="calc-message" id="comparisonMessage">At 23 kg, ParcelGo Surface is ₹7,350 less than the ₹14,950 airline comparison price.</div>
<p class="small">ParcelGo’s current online Carry no Baggage slabs are: Surface ₹6,500 up to 10 kg, ₹7,600 up to 23 kg, ₹14,200 up to 46 kg; Air ₹10,000 up to 10 kg, ₹14,200 up to 23 kg, ₹22,200 up to 46 kg. Shipments over 46 kg require a custom quote. USD figures shown by the calculator use an indicative ₹85 = US$1 proxy for comparison and are not a live FX rate. urlSee current ParcelGo NoBag pricinghttps://www.parcelgoglobal.com/nobag</p>
</div>
</div>
</section>
<section class="section" id="how">
<div class="container">
<div class="eyebrow" style="color:#b18417">HOW IT WORKS</div>
<h2>Three simple steps from Gulf to home.</h2>
<div class="grid">
<div class="card"><strong>01 · Book online</strong><p>Enter your GCC origin, India destination, flight details and shipment information. Choose USD or INR, get your quote and continue with your booking.</p></div>
<div class="card"><strong>02 · Handover your shipment</strong><p>Follow the handover instructions provided for your selected service. Your shipment is prepared and entered into the ParcelGo delivery process.</p></div>
<div class="card"><strong>03 · Fly lighter. Receive at home.</strong><p>Travel without carrying every extra item in your suitcase. Your shipment continues to its Indian destination according to the service booked.</p></div>
</div>
</div>
</section>

<section class="section alt">
<div class="container">
<div class="eyebrow" style="color:#b18417">MADE FOR YOUR JOURNEY HOME</div>
<h2>Everything you need to plan your journey home</h2>
<p class="lead">From choosing your route to arranging your shipment, you can plan the important details of your journey in one place.</p>
<div class="grid">
<div class="card"><strong>Choose where you're travelling from</strong><p>Select your GCC country and tell us your city or airport.</p></div>
<div class="card"><strong>Choose where you're going in India</strong><p>Tell us your Indian destination so we can prepare your shipment details.</p></div>
<div class="card"><strong>Tell us about your flight</strong><p>Add your airline, flight number, travel date and time so your journey details are captured with your booking.</p></div>
<div class="card"><strong>Get your shipment quote</strong><p>Enter your shipment details and continue to your applicable quote.</p></div>
<div class="card"><strong>Pay in USD or INR</strong><p>Choose USD or INR for payment. You may pay with any credit or debit card, and UPI payments are also accepted.</p></div>
<div class="card"><strong>Book and pay</strong><p>Once your shipment details and quote are confirmed, continue to payment and complete your booking.</p></div>
</div>
</div>
</section>

<section class="section">
<div class="container">
<div class="eyebrow" style="color:#b18417">TRAVEL LIGHTER. SEND WHAT YOU DON'T NEED TO CARRY.</div>
<h2>Going home should feel like going home.</h2>
<p class="lead">From Dubai to Delhi. Riyadh to Mumbai. Doha to Kochi. Muscat to Hyderabad. Kuwait to Chennai. Bahrain to Ahmedabad. Wherever your Gulf journey begins, ParcelGo is building a simpler logistics layer around the trip home.</p>
<div class="callout"><strong>Start before the airport.</strong> Check your luggage. Separate eligible items. Tell us your origin, destination and flight. Get your quote. Book your shipment. Then travel with one less thing to worry about.</div>
<a class="cta" href="#book">START YOUR GCC → INDIA BOOKING →</a>
</div>
</section>

<section class="section" id="book">
<div class="container">
<div class="eyebrow" style="color:#b18417">BOOK YOUR SHIPMENT</div>
<h2>Ready to travel lighter?</h2>
<p class="lead">Tell us about your journey and the baggage you want to send. Your details are captured here so you can move directly into the booking and payment process.</p>
<div class="booking-wrap">

      ` }} />
      <RazorpayBookingForm />
      <div dangerouslySetInnerHTML={{ __html: `
        
</div>
</div>
</section>

<section class="section alt">
<div class="container">
<h2>Frequently asked questions</h2>
<div class="faq"><h3>Is ParcelGo GCC only for Diwali?</h3><p>No. Diwali is an important seasonal use case, but the page is designed for India-bound travel throughout the year — family visits, weddings, holidays, long stays, business trips and other journeys.</p></div>
<div class="faq"><h3>Which GCC countries are covered?</h3><p>The GCC consists of Bahrain, Kuwait, Oman, Qatar, Saudi Arabia and the United Arab Emirates. Select the GCC city or airport from which you are travelling, subject to ParcelGo service availability.</p></div>
<div class="faq"><h3>Can I enter my airline and flight details?</h3><p>Yes. You can add your airline, flight number, travel date and travel time so your shipment is linked to your journey.</p></div>
<div class="faq"><h3>Can I pay in USD or INR?</h3><p>Yes. ParcelGo lets you choose the currency for payment — either <strong>USD or INR</strong>. You may pay with any <strong>credit or debit card</strong>. <strong>UPI payments are also accepted.</strong></p></div>
<div class="faq"><h3>Can I send anything?</h3><p>No. Some items cannot be shipped or may require special documentation. Prohibited and restricted items, customs requirements, destination rules, weight limits and service conditions apply. If you are unsure about an item, describe it when you request your quote and ParcelGo can advise you on its eligibility.</p></div>
<div class="faq"><h3>What happens after I book?</h3><p>Once your booking is confirmed, you will receive the information you need for the next step, including shipment and handover details. Your shipment then moves according to the service selected for your route.</p></div>
<div class="faq"><h3>Can I track my shipment?</h3><p>Yes. ParcelGo provides shipment tracking so you can follow your parcel after it has been booked and accepted into the delivery network.</p></div>
</div>
</section>

<footer>
<div class="container">
<img src="/logo.svg" class="logo-img" alt="ParcelGo Global">
<p><strong>ParcelGo GCC · India-bound Travel Logistics</strong></p>
<p>Travel lighter. Send what you don't need to carry.</p>
<p class="small">GCC refers to Bahrain, Kuwait, Oman, Qatar, Saudi Arabia and the United Arab Emirates. Service availability, pricing, eligibility, documentation, taxes, customs requirements and delivery timelines are subject to the applicable ParcelGo service terms and the live booking system.</p>
<p class="small">Indian diaspora population figures referenced on this page are based on Ministry of External Affairs, Government of India data for 2025–26 through March 2026.</p>
</div>
</footer>


      ` }} />
      <WhatsAppFloat />
    </>
  );
}
