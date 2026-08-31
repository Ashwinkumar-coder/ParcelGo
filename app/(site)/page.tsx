import type { Metadata } from 'next'
import Link from 'next/link'
import { airports, indianAirports, internationalAirports } from '@/data/airports'
import FaqAccordion from '@/components/FaqAccordion'
export const metadata: Metadata = {
  title: 'Airport Lost & Found Recovery India | Mumbai, Delhi, Dubai | ParcelGo Global',
  description: 'Lost your belongings at Mumbai, Delhi, Bangalore, or Dubai airport? ParcelGo Global recovers & delivers lost items worldwide. WhatsApp +91 89763 23555 — 24/7.',
  alternates: { canonical: 'https://www.parcelgoglobal.com/' },
  openGraph: {
    title: 'Airport Lost & Found Recovery India | ParcelGo Global',
    description: 'Lost something at the airport? ParcelGo Global recovers & delivers lost items worldwide.',
    url: 'https://www.parcelgoglobal.com/',
  },
}

const homeJsonLd = {
  '@context': 'https://schema.org',
  '@graph': [
    {
      '@type': 'WebSite',
      '@id': 'https://www.parcelgoglobal.com/#website',
      url: 'https://www.parcelgoglobal.com/',
      name: 'ParcelGo Global',
      description: 'Airport lost item recovery and international express delivery from India.',
    },
    {
      '@type': 'Organization',
      '@id': 'https://www.parcelgoglobal.com/#organization',
      name: 'ParcelGo Global',
      url: 'https://www.parcelgoglobal.com/',
      logo: 'https://www.parcelgoglobal.com/logo.svg',
      email: 'corporate@parcelgoglobal.com',
      telephone: '+91-89763-23555',
      address: { '@type': 'PostalAddress', streetAddress: '26, Horniman Circle Chambers, SA Brelvi Road, Fort', addressLocality: 'Mumbai', addressRegion: 'Maharashtra', postalCode: '400001', addressCountry: 'IN' },
      sameAs: ['https://www.linkedin.com/company/parcelgo-india', 'https://mobile.x.com/parcelgoindia'],
      aggregateRating: { '@type': 'AggregateRating', ratingValue: '4.9', reviewCount: '750', bestRating: '5', worstRating: '1' },
    },
    {
      '@type': 'LocalBusiness',
      name: 'ParcelGo Global',
      url: 'https://www.parcelgoglobal.com/',
      image: 'https://www.parcelgoglobal.com/og-image.png',
      telephone: '+91-89763-23555',
      address: { '@type': 'PostalAddress', streetAddress: '26, Horniman Circle Chambers, SA Brelvi Road, Fort', addressLocality: 'Mumbai', addressRegion: 'Maharashtra', postalCode: '400001', addressCountry: 'IN' },
      openingHoursSpecification: { '@type': 'OpeningHoursSpecification', dayOfWeek: ['Monday','Tuesday','Wednesday','Thursday','Friday','Saturday'], opens: '08:00', closes: '21:00' },
    },
    {
      '@type': 'HowTo',
      name: 'How to Recover a Lost Item from an Airport Using ParcelGo Global',
      step: [
        { '@type': 'HowToStep', position: 1, name: 'Report to Airport', text: "Report your lost item to the airport's Lost & Found department immediately." },
        { '@type': 'HowToStep', position: 2, name: 'Contact ParcelGo', text: 'WhatsApp ParcelGo Global at +91 89763 23555 with the airport name and item description.' },
        { '@type': 'HowToStep', position: 3, name: 'Authorized Collection', text: 'ParcelGo acts as your authorized agent and collects the item from the airport Lost & Found.' },
        { '@type': 'HowToStep', position: 4, name: 'Doorstep Delivery', text: 'Your item is professionally packed and shipped to your address anywhere in India or worldwide.' },
      ],
    },
    {
      '@type': 'FAQPage',
      mainEntity: [
        { '@type': 'Question', name: 'Does the airport send lost items to passengers?', acceptedAnswer: { '@type': 'Answer', text: 'No. Airports in India and internationally do NOT courier lost items to passengers. Items must be collected in person or via an authorized representative. ParcelGo Global provides this service.' } },
        { '@type': 'Question', name: 'How long do Indian airports hold lost items?', acceptedAnswer: { '@type': 'Answer', text: 'Most Indian airports hold unclaimed lost items for 60–90 days, after which they may be auctioned or destroyed. Act immediately — do not wait.' } },
        { '@type': 'Question', name: 'Can someone collect my lost item from the airport?', acceptedAnswer: { '@type': 'Answer', text: "Yes. Most airports allow an authorized representative to collect with a signed authorization letter, a copy of your ID, and the representative's valid ID. ParcelGo Global specializes in this service." } },
      ],
    },
  ],
}

const STATS = [
  { value: '17', label: 'Airports Covered' },
  { value: '50+', label: 'Countries Served' },
  { value: '24/7', label: 'WhatsApp Support' },
  { value: '95yr', label: 'Logistics Expertise' },
]

const SERVICES = [
  { icon: 'fas fa-suitcase-rolling', title: 'Airport Lost Item Recovery', desc: 'We act as your authorized agent — collecting lost items from 17 airports across India and the world, and shipping them directly to you.', link: '/airports', linkLabel: 'View Airports' },
  { icon: 'fas fa-shipping-fast', title: 'Customised Express Delivery', desc: 'Domestic and international express delivery solutions designed to meet your specific timeline and budget requirements.', link: '/services', linkLabel: 'Learn More' },
  { icon: 'fas fa-industry', title: 'B2B & Manufacturing Logistics', desc: 'Large-scale manufacturing and export-driven customers seeking a solution-driven logistics service provider.', link: '/services', linkLabel: 'Learn More' },
  { icon: 'fas fa-mobile-alt', title: 'Retail Last Mile Delivery', desc: 'Modern AI-led app and portal for retail last-mile delivery solutions with real-time tracking.', link: '/services', linkLabel: 'Learn More' },
]

const AEO_FAQS = [
  { q: 'Does the airport send lost items to passengers?', a: 'No. Airports in India and internationally do NOT courier lost items. You must collect in person or via an authorized representative. ParcelGo acts as that representative.' },
  { q: 'How long do Indian airports hold lost items?', a: 'Most Indian airports hold items for 60–90 days. Mumbai and Delhi typically hold for 90 days. After this they may be auctioned or destroyed — act immediately.' },
  { q: 'Can someone collect my lost item from the airport?', a: "Yes. Most airports allow collection via an authorized representative with a signed letter, your ID copy, and the representative's valid ID. ParcelGo Global handles all of this." },
]

export default function HomePage() {
  return (
    <>
      {/* JSON-LD Schema — server rendered */}
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(homeJsonLd) }} />

      {/* ── HERO ── */}
      <section className="hero-gradient pt-20 min-h-screen flex items-center relative overflow-hidden">
        <div className="absolute inset-0 opacity-5">
          <div className="absolute inset-0" style={{ backgroundImage: 'radial-gradient(circle at 2px 2px, white 1px, transparent 0)', backgroundSize: '48px 48px' }} />
        </div>
        <div className="absolute top-1/4 right-1/4 w-96 h-96 bg-blue-500/20 rounded-full blur-3xl animate-pulse" />
        <div className="absolute bottom-1/4 left-1/4 w-64 h-64 bg-violet-500/20 rounded-full blur-3xl animate-pulse" style={{ animationDelay: '1s' }} />

        <div className="container-lg relative z-10 py-20">
          <div className="max-w-4xl mx-auto text-center text-white">
            <div className="inline-flex items-center gap-2 bg-white/10 backdrop-blur-sm border border-white/20 text-white text-sm font-semibold px-4 py-2 rounded-full mb-8">
              🛡️ Travel Assure: <Link href="/membership" className="text-amber-300 hover:text-amber-200 underline ml-1 font-bold">Get Year-Round Travel Protection</Link>
            </div>
            <h1 className="text-4xl sm:text-5xl lg:text-6xl font-bold font-['Poppins'] leading-tight mb-4">
              Lost Something at the Airport?{' '}
              <span className="gradient-text">We&apos;ll Get It Back.</span>
            </h1>
            <p className="text-lg sm:text-xl text-blue-100 max-w-2xl mx-auto mb-10 leading-relaxed">
              ParcelGo Global acts as your authorized agent — collecting lost items from 17 airports across India and the world, and shipping them directly to you.
            </p>
            <div className="flex flex-wrap justify-center gap-4">
              <a href="https://wa.me/918976323555?text=I+lost+an+item+at+the+airport+and+need+help" target="_blank" rel="noopener noreferrer" className="btn-whatsapp text-base px-8 py-4">
                <i className="fab fa-whatsapp" /> WhatsApp Us Now
              </a>
              <Link href="/airports" className="btn-outline-white text-base px-8 py-4">View All Airports</Link>
            </div>
          </div>
        </div>
        <div className="absolute bottom-8 left-1/2 -translate-x-1/2 text-white/50 animate-bounce">
          <i className="fas fa-chevron-down text-sm" />
        </div>
      </section>

      {/* ── TRUST STRIP ── */}
      <section className="bg-slate-900 py-6">
        <div className="container-lg">
          <div className="grid grid-cols-2 md:grid-cols-4 divide-x divide-slate-700">
            {STATS.map(s => (
              <div key={s.label} className="text-center px-6 py-2">
                <p className="text-2xl sm:text-3xl font-bold text-white font-['Poppins']">{s.value}</p>
                <p className="text-xs sm:text-sm text-slate-400 mt-1 font-medium">{s.label}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ── ABOUT SNIPPET ── */}
      <section className="section">
        <div className="container-lg">
          <div className="grid lg:grid-cols-2 gap-16 items-center">
            <div>
              <p className="section-label">Who We Are</p>
              <h2 className="section-title mb-6">International & Domestic Express Delivery Company</h2>
              <p className="text-slate-600 leading-relaxed mb-4">
                ParcelGo Global is an international and domestic express delivery company, backed by founders with about a century of experience in the logistics sector. We stand as a testament to enduring excellence, bringing unparalleled expertise to the modern express delivery landscape.
              </p>
              <p className="text-slate-600 leading-relaxed mb-8">
                We strive to partner with businesses looking to trade across geographies, revolutionizing global logistics through innovative, customized solutions that empower seamless international commerce.
              </p>
              <Link href="/about" className="btn-primary">Learn About Us <i className="fas fa-arrow-right" /></Link>
            </div>
            <div className="grid grid-cols-2 gap-4">
              {[
                { icon: 'fas fa-globe-americas', title: 'Global Reach', desc: 'Expanding presence across major international transit hubs' },
                { icon: 'fas fa-cogs', title: 'Custom Solutions', desc: 'Tailored express delivery solutions for every business need' },
                { icon: 'fas fa-mobile-alt', title: 'AI Technology', desc: 'Modern AI-led apps and portals for seamless experience' },
                { icon: 'fas fa-handshake', title: 'Strategic Partnerships', desc: 'Empowering local partners to serve SMBs across India' },
              ].map(f => (
                <div key={f.title} className="card">
                  <div className="w-12 h-12 rounded-xl bg-blue-50 flex items-center justify-center mb-4">
                    <i className={`${f.icon} text-blue-600 text-lg`} />
                  </div>
                  <h4 className="font-bold text-slate-900 mb-1 font-['Poppins']">{f.title}</h4>
                  <p className="text-sm text-slate-500 leading-relaxed">{f.desc}</p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* ── SERVICES ── */}
      <section className="section-gray">
        <div className="container-lg">
          <div className="text-center mb-12">
            <p className="section-label">What We Do</p>
            <h2 className="section-title">Our Services</h2>
            <p className="section-subtitle mx-auto">Four strategic pillars driving ParcelGo Global&apos;s expansion across India and internationally.</p>
          </div>
          <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {SERVICES.map(s => (
              <div key={s.title} className="card group flex flex-col">
                <div className="w-14 h-14 rounded-2xl bg-gradient-to-br from-blue-600 to-blue-800 flex items-center justify-center mb-5 shadow-lg shadow-blue-200 group-hover:scale-110 transition-transform duration-200">
                  <i className={`${s.icon} text-white text-xl`} />
                </div>
                <h3 className="font-bold text-slate-900 mb-2 font-['Poppins'] text-sm leading-snug">{s.title}</h3>
                <p className="text-sm text-slate-500 leading-relaxed mb-4 flex-1">{s.desc}</p>
                <Link href={s.link} className="text-sm font-semibold text-blue-600 hover:text-blue-800 transition-colors inline-flex items-center gap-1">
                  {s.linkLabel} <i className="fas fa-arrow-right text-xs" />
                </Link>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ── AIRPORT COVERAGE GRID ── */}
      <section className="section">
        <div className="container-lg">
          <div className="text-center mb-12">
            <p className="section-label">Lost & Found Coverage</p>
            <h2 className="section-title">17 Airports. One Trusted Service.</h2>
            <p className="section-subtitle mx-auto">Mumbai · Delhi · Bangalore · Hyderabad · Chennai · Kolkata · Goa · Pune · Kochi · Ahmedabad — and 7 international airports</p>
          </div>
          <div className="mb-8">
            <p className="text-xs font-bold uppercase tracking-widest text-slate-400 mb-4 flex items-center gap-2"><span>🇮🇳</span> Indian Airports</p>
            <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-5 gap-3">
              {indianAirports.map(a => (
                <Link key={a.slug} href={`/airports/${a.slug}`} className="airport-card group">
                  <span className="text-xs font-bold bg-blue-50 text-blue-700 px-2 py-0.5 rounded-full inline-block mb-2 group-hover:bg-blue-100 transition-colors">{a.iata}</span>
                  <p className="font-semibold text-slate-800 text-sm font-['Poppins']">{a.city}</p>
                  <p className="text-xs text-slate-400 mt-0.5 truncate">{a.fullName}</p>
                </Link>
              ))}
            </div>
          </div>
          <div className="mb-10">
            <p className="text-xs font-bold uppercase tracking-widest text-slate-400 mb-4 flex items-center gap-2"><span>🌍</span> International Airports</p>
            <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 gap-3">
              {internationalAirports.map(a => (
                <Link key={a.slug} href={`/airports/${a.slug}`} className="airport-card group">
                  <span className="text-xs font-bold bg-slate-100 text-slate-600 px-2 py-0.5 rounded-full inline-block mb-2 group-hover:bg-slate-200 transition-colors">{a.iata}</span>
                  <p className="font-semibold text-slate-800 text-sm font-['Poppins']">{a.city}</p>
                  <p className="text-xs text-slate-400 mt-0.5 truncate">{a.country}</p>
                </Link>
              ))}
            </div>
          </div>
          <div className="text-center">
            <Link href="/airports" className="btn-primary"><i className="fas fa-plane" /> View All 17 Airports</Link>
          </div>
        </div>
      </section>

      {/* ── FAQ (Interactive — Client Component) ── */}
      <section className="section-gray">
        <div className="container-lg">
          <div className="max-w-3xl mx-auto">
            <div className="text-center mb-10">
              <p className="section-label">Quick Answers</p>
              <h2 className="section-title">Common Questions</h2>
            </div>
            {/* Static FAQ content for SEO */}
            <div className="space-y-4 mb-6">
              <FaqAccordion items={AEO_FAQS} />
            </div>
            <div className="text-center">
              <Link href="/faq" className="btn-primary"><i className="fas fa-question-circle" /> See All 12 Questions</Link>
            </div>
          </div>
        </div>
      </section>

      {/* ── YOUTUBE FEATURE VIDEO ── */}
      <section className="section-gray border-t border-b border-slate-100">
        <div className="container-lg">
          <div className="grid lg:grid-cols-12 gap-12 items-center">
            <div className="lg:col-span-5">
              <div className="inline-flex items-center gap-2 bg-blue-50 text-blue-700 text-xs font-bold px-3 py-1 rounded-full mb-4">
                <i className="fab fa-youtube text-red-600 text-sm" /> AS SEEN ON YOUTUBE
              </div>
              <h2 className="text-3xl font-bold text-slate-900 font-['Poppins'] leading-tight mb-6">
                Lost Laptop & iPad Recovered from Delhi Airport to the UK
              </h2>
              <p className="text-slate-600 leading-relaxed mb-6">
                Watch the full story of how we recovered a traveler&apos;s laptop, iPad, and critical travel documents left behind at Delhi Airport, and delivered them safely right to her doorstep in the United Kingdom.
              </p>
              <div className="flex flex-col gap-4 text-sm text-slate-500 mb-8">
                <div className="flex items-start gap-3">
                  <i className="fas fa-check-circle text-green-500 mt-1" />
                  <span><strong>Secure Custody:</strong> Official representation at the airport&apos;s Lost &amp; Found office.</span>
                </div>
                <div className="flex items-start gap-3">
                  <i className="fas fa-check-circle text-green-500 mt-1" />
                  <span><strong>Global Shipping:</strong> Professional packaging &amp; express customs delivery to the UK.</span>
                </div>
                <div className="flex items-start gap-3">
                  <i className="fas fa-check-circle text-green-500 mt-1" />
                  <span><strong>Zero Hassle:</strong> End-to-end management so the customer didn&apos;t have to travel back.</span>
                </div>
              </div>
              <a 
                href="https://wa.me/918976323555?text=I+saw+your+Delhi+Airport+video+and+need+help+recovering+my+item" 
                target="_blank" 
                rel="noopener noreferrer" 
                className="btn-whatsapp text-sm inline-flex px-6 py-3"
              >
                <i className="fab fa-whatsapp" /> Recover My Lost Item
              </a>
            </div>
            <div className="lg:col-span-7">
              <div className="relative aspect-video rounded-3xl overflow-hidden shadow-2xl bg-slate-950 group">
                <iframe
                  className="absolute inset-0 w-full h-full border-0"
                  src="https://www.youtube.com/embed/nI_uuwaEjqs?autoplay=0&rel=0"
                  title="Delhi Airport Lost &amp; Found Recovery Story | ParcelGo Global"
                  allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
                  allowFullScreen
                />
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ── TESTIMONIALS ── */}
      <section className="section">
        <div className="container-lg">
          <div className="text-center mb-12">
            <p className="section-label">What Our Clients Say</p>
            <h2 className="section-title">Real Experiences from Satisfied Customers</h2>
            <p className="section-subtitle mx-auto">Trusted by professionals, businesses, and travelers across India and globally.</p>
          </div>
          <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6 mb-12">
            {[
              { text: '"Thank you ParcelGo for ensuring our Thepla packets reach the client well in time for their international flight. We would definitely recommend you for time-sensitive deliveries."', name: 'Hardik R Chandiwala', role: 'Franchise, Thepla Junction' },
              { text: '"I needed to ship my laptop to Noida urgently. A senior industry colleague recommended ParcelGo. The service was prompt, professional, and the laptop reached my doorstep in under 24 hours."', name: 'Gagan Sharma', role: 'Country Head — Air Mauritius' },
              { text: '"We needed to send 472 kgs of toys to Ahmedabad from Mumbai just 2 days before — and it was delivered in half a day. Thanks to him!"', name: 'Satisfied Customer', role: 'Bulk Shipment Client' },
              { text: '"I had an amazing experience with ParcelGo. With just a single call, they took complete responsibility for my parcel, from packing to delivery, without requiring my involvement at any stage."', name: 'Himanshu', role: 'Mumbai to Jaipur Delivery' },
              { text: '"ParcelGo repackaged my brother-in-law\'s artefacts smartly and managed to save us around 15% on courier costs while ensuring smooth and reliable delivery to the US."', name: 'Sonesh N. Dedhia', role: 'International Shipping Client' },
            ].map((t, i) => (
              <div key={i} className={`card flex flex-col ${i === 2 ? 'sm:col-span-2 lg:col-span-1' : ''}`}>
                <div className="text-blue-500 text-2xl mb-4"><i className="fas fa-quote-left" /></div>
                <p className="text-slate-600 text-sm leading-relaxed mb-6 flex-1 italic">{t.text}</p>
                <div className="text-amber-400 mb-3 text-sm">★★★★★</div>
                <div className="flex items-center gap-3 border-t border-slate-100 pt-4">
                  <div className="w-10 h-10 rounded-full bg-gradient-to-br from-blue-500 to-blue-700 flex items-center justify-center text-white font-bold text-sm flex-shrink-0">{t.name[0]}</div>
                  <div>
                    <p className="font-bold text-slate-900 text-sm font-['Poppins']">{t.name}</p>
                    <p className="text-xs text-slate-400">{t.role}</p>
                  </div>
                </div>
              </div>
            ))}
          </div>
          <div className="bg-gradient-to-r from-blue-700 to-slate-800 rounded-3xl p-8 grid grid-cols-3 gap-6 text-white text-center">
            {[['99%', 'Customer Satisfaction'], ['750+', 'Happy Clients'], ['24hr', 'Delivery Available']].map(([v, l]) => (
              <div key={l}>
                <p className="text-3xl sm:text-4xl font-bold font-['Poppins'] mb-1">{v}</p>
                <p className="text-blue-200 text-xs sm:text-sm">{l}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ── PREMIUM MEMBERSHIP CTA ── */}
      <section className="section bg-gradient-to-br from-blue-900 to-slate-900 relative overflow-hidden text-white py-16">
        <div className="absolute top-0 right-0 w-64 h-64 rounded-full border border-white/5 -mr-16 -mt-16 pointer-events-none" />
        <div className="absolute bottom-0 left-0 w-80 h-80 rounded-full border border-white/5 -ml-20 -mb-20 pointer-events-none" />
        
        <div className="container-lg relative z-10">
          <div className="max-w-3xl mx-auto text-center">
            <div className="inline-flex items-center gap-2 bg-amber-500/20 text-amber-200 text-xs font-bold px-3 py-1 rounded-full mb-4 border border-amber-500/30">
              🛡️ TRAVEL ASSURE
            </div>
            <h3 className="text-3xl sm:text-4xl font-bold font-['Poppins'] mb-4">
              A Gift That Travels With Them
            </h3>
            <p className="text-blue-100 max-w-xl mx-auto mb-8 leading-relaxed text-sm sm:text-base">
              Gift your loved ones a year of complete travel protection. A membership that covers all travel logistics — Lost &amp; Found recovery, Air Express delivery, door-to-door baggage collection — activations are instant.
            </p>
            <div className="flex justify-center gap-4 flex-wrap">
              <Link
                href="/membership?ref=home_cta"
                className="btn-primary bg-[#e2cb8a] hover:bg-[#ffe082] text-slate-900 border-none px-8 py-4 font-bold text-sm sm:text-base transition-colors"
              >
                Gift a Travel Membership →
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* ── PARTNER CTA ── */}
      <section className="section">
        <div className="container-lg">
          <div className="bg-gradient-to-br from-slate-800 to-slate-900 rounded-3xl p-8 sm:p-12 flex flex-col sm:flex-row items-center justify-between gap-8">
            <div>
              <div className="inline-flex items-center gap-2 bg-blue-500/20 text-blue-300 text-xs font-bold px-3 py-1 rounded-full mb-4"><i className="fas fa-handshake" /> PARTNERSHIP</div>
              <h3 className="text-2xl sm:text-3xl font-bold text-white font-['Poppins'] mb-2">Airport? Airline? Hotel?</h3>
              <p className="text-slate-400 max-w-lg">Join forward-thinking airports and hospitality groups improving how lost belongings are returned to travelers.</p>
            </div>
            <Link href="/partner-with-us" className="btn-primary flex-shrink-0 text-base px-8 py-4">Become a Partner <i className="fas fa-arrow-right" /></Link>
          </div>
        </div>
      </section>

      {/* ── CONTACT CTA STRIP ── */}
      <section className="bg-gradient-to-r from-blue-700 via-blue-800 to-slate-900 py-14">
        <div className="container-lg">
          <div className="flex flex-col md:flex-row items-center justify-between gap-8 text-white">
            <div>
              <h2 className="text-2xl sm:text-3xl font-bold font-['Poppins'] mb-2">Ready to Ship or Need Help?</h2>
              <p className="text-blue-200"><i className="fas fa-clock mr-2" />Mon–Sat 8AM–9PM IST · WhatsApp support 24/7</p>
            </div>
            <div className="flex flex-wrap gap-4">
              <a href="https://wa.me/918976323555?text=Hello%2C%20I%20need%20help%20with%20a%20lost%20item%20or%20shipment" target="_blank" rel="noopener noreferrer" className="btn-whatsapp text-base px-8 py-4"><i className="fab fa-whatsapp text-xl" /> WhatsApp Now</a>
              <Link href="/contact" className="btn-outline-white text-base px-8 py-4"><i className="fas fa-envelope" /> Contact Page</Link>
            </div>
          </div>
        </div>
      </section>
    </>
  )
}
