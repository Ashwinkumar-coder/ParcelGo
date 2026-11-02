import type { Metadata } from 'next'
import Link from 'next/link'
import { indianAirports, internationalAirports } from '@/data/airports'

export const metadata: Metadata = {
  title: 'Airport Lost Item Recovery — Top 100 Global Airports | ParcelGo Global',
  description: 'Lost an item at the airport? ParcelGo Global recovers lost belongings from the top 100 airports worldwide across 40+ countries — and delivers them to you worldwide. WhatsApp 24/7.',
  alternates: { canonical: 'https://www.parcelgoglobal.com/airports' },
  openGraph: { url: 'https://www.parcelgoglobal.com/airports' },
}

const hubJsonLd = {
  '@context': 'https://schema.org',
  '@type': 'Service',
  name: 'Airport Lost Item Recovery & Worldwide Delivery',
  url: 'https://www.parcelgoglobal.com/airports',
  description: 'ParcelGo Global collects lost items from 100 top airports across India and worldwide, and delivers them to passengers anywhere in the world.',
  provider: { '@type': 'Organization', name: 'ParcelGo Global', url: 'https://www.parcelgoglobal.com/', telephone: '+91-89763-23555' },
  areaServed: [...indianAirports, ...internationalAirports].map(a => a.city),
}

const STEPS = [
  { num: '1', title: 'Contact Airport', desc: 'Report the item to the airport Lost & Found. Get a claim or item reference number if possible.' },
  { num: '2', title: 'WhatsApp ParcelGo', desc: 'Send us your airport name, item description, and any reference. We verify internally.' },
  { num: '3', title: 'Collection Coordinated', desc: 'ParcelGo acts as your authorized representative and collects the item from the Lost & Found.' },
  { num: '4', title: 'Delivered To Your Door', desc: 'Your item is securely packed and shipped to your address anywhere in the world.' },
]

export default function AirportsHubPage() {
  const northAmericaAirports = internationalAirports.filter(a => ['USA', 'Canada', 'Mexico'].includes(a.country))
  const europeAirports = internationalAirports.filter(a => ['United Kingdom', 'France', 'Germany', 'Netherlands', 'Spain', 'Italy', 'Switzerland', 'Ireland', 'Turkey', 'Belgium', 'Austria', 'Portugal', 'Greece', 'Denmark', 'Norway', 'Sweden', 'Finland', 'Poland', 'Czech Republic', 'Hungary'].includes(a.country))
  const middleEastAirports = internationalAirports.filter(a => ['UAE', 'Qatar', 'Saudi Arabia', 'Oman', 'Bahrain', 'Kuwait', 'Jordan', 'Egypt'].includes(a.country))
  const apacAirports = internationalAirports.filter(a => ['Singapore', 'Japan', 'Hong Kong', 'Thailand', 'South Korea', 'China', 'Malaysia', 'Australia', 'New Zealand', 'Vietnam', 'Indonesia', 'Philippines', 'Taiwan'].includes(a.country))
  const otherAirports = internationalAirports.filter(a => 
    !northAmericaAirports.includes(a) && 
    !europeAirports.includes(a) && 
    !middleEastAirports.includes(a) && 
    !apacAirports.includes(a)
  )

  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(hubJsonLd) }} />

      {/* Hero */}
      <div className="hero-gradient pt-20">
        <div className="container-lg py-20 text-white text-center">
          <div className="inline-flex items-center gap-2 bg-white/10 border border-white/20 text-sm font-semibold px-4 py-2 rounded-full mb-8">
            ✈️ Top 100 Global Airport Network
          </div>
          <h1 className="text-4xl sm:text-5xl lg:text-6xl font-bold font-['Poppins'] mb-6 leading-tight max-w-4xl mx-auto">
            Airport Lost Item Recovery — Top 100 Airports Covered
          </h1>
          <p className="text-blue-100 text-xl max-w-2xl mx-auto mb-10">
            We collect your lost item from the airport and deliver it to you anywhere in the world. No trips back. No stress.
          </p>
          <a href="https://wa.me/918976323555?text=I+lost+an+item+at+the+airport+and+need+help" target="_blank" rel="noopener noreferrer" className="btn-whatsapp text-lg px-10 py-4">
            <i className="fab fa-whatsapp text-xl" /> WhatsApp for Immediate Help
          </a>
          <div className="grid grid-cols-3 gap-6 max-w-sm mx-auto mt-12">
            {[['100', 'Airports'], ['40+', 'Countries'], ['24/7', 'Support']].map(([v, l]) => (
              <div key={l}>
                <p className="text-2xl font-bold font-['Poppins']">{v}</p>
                <p className="text-blue-300 text-xs mt-1">{l}</p>
              </div>
            ))}
          </div>
        </div>
      </div>

      <main id="main-content">
        {/* Regional Quick Links Jump Bar */}
        <section className="bg-white border-b border-slate-200 sticky top-16 z-20 py-3 shadow-xs">
          <div className="container-lg">
            <div className="flex items-center gap-2 overflow-x-auto no-scrollbar py-1">
              <span className="text-xs font-bold text-slate-500 uppercase tracking-wider mr-2 whitespace-nowrap">Jump to Region:</span>
              <a href="#india" className="text-xs font-semibold px-3 py-1.5 rounded-full bg-slate-100 hover:bg-blue-50 text-slate-700 hover:text-blue-700 transition-colors whitespace-nowrap">🇮🇳 India ({indianAirports.length})</a>
              <a href="#north-america" className="text-xs font-semibold px-3 py-1.5 rounded-full bg-slate-100 hover:bg-blue-50 text-slate-700 hover:text-blue-700 transition-colors whitespace-nowrap">🇺🇸 North America ({northAmericaAirports.length})</a>
              <a href="#europe" className="text-xs font-semibold px-3 py-1.5 rounded-full bg-slate-100 hover:bg-blue-50 text-slate-700 hover:text-blue-700 transition-colors whitespace-nowrap">🇪🇺 Europe ({europeAirports.length})</a>
              <a href="#asia-pacific" className="text-xs font-semibold px-3 py-1.5 rounded-full bg-slate-100 hover:bg-blue-50 text-slate-700 hover:text-blue-700 transition-colors whitespace-nowrap">🌏 Asia-Pacific ({apacAirports.length})</a>
              <a href="#middle-east" className="text-xs font-semibold px-3 py-1.5 rounded-full bg-slate-100 hover:bg-blue-50 text-slate-700 hover:text-blue-700 transition-colors whitespace-nowrap">🇦🇪 Middle East ({middleEastAirports.length})</a>
              <a href="#americas-africa" className="text-xs font-semibold px-3 py-1.5 rounded-full bg-slate-100 hover:bg-blue-50 text-slate-700 hover:text-blue-700 transition-colors whitespace-nowrap">🌍 Americas &amp; Africa ({otherAirports.length})</a>
            </div>
          </div>
        </section>

        {/* Airport Grid by Region */}
        <section className="section">
          <div className="container-lg space-y-16">
            {/* India */}
            <div id="india" className="scroll-mt-32">
              <div className="flex items-center justify-between mb-6 pb-3 border-b border-slate-200">
                <div className="flex items-center gap-3">
                  <span className="text-3xl">🇮🇳</span>
                  <div>
                    <h2 className="text-2xl font-bold text-slate-900 font-['Poppins']">Indian Airports</h2>
                    <p className="text-xs text-slate-500 mt-0.5">Top Indian domestic and international hubs for lost baggage &amp; item recovery</p>
                  </div>
                </div>
                <span className="text-xs font-bold text-blue-700 bg-blue-50 px-3 py-1 rounded-full">{indianAirports.length} Hubs</span>
              </div>
              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
                {indianAirports.map(a => <AirportCard key={a.slug} airport={a} />)}
              </div>
            </div>

            {/* North America */}
            <div id="north-america" className="scroll-mt-32">
              <div className="flex items-center justify-between mb-6 pb-3 border-b border-slate-200">
                <div className="flex items-center gap-3">
                  <span className="text-3xl">🇺🇸</span>
                  <div>
                    <h2 className="text-2xl font-bold text-slate-900 font-['Poppins']">North American Airports</h2>
                    <p className="text-xs text-slate-500 mt-0.5">Major USA, Canada &amp; Mexico airports with authorized lost property collection</p>
                  </div>
                </div>
                <span className="text-xs font-bold text-blue-700 bg-blue-50 px-3 py-1 rounded-full">{northAmericaAirports.length} Hubs</span>
              </div>
              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
                {northAmericaAirports.map(a => <AirportCard key={a.slug} airport={a} />)}
              </div>
            </div>

            {/* Europe */}
            <div id="europe" className="scroll-mt-32">
              <div className="flex items-center justify-between mb-6 pb-3 border-b border-slate-200">
                <div className="flex items-center gap-3">
                  <span className="text-3xl">🇪🇺</span>
                  <div>
                    <h2 className="text-2xl font-bold text-slate-900 font-['Poppins']">European Airports</h2>
                    <p className="text-xs text-slate-500 mt-0.5">UK, EU, and Schengen international airports covered for luggage and lost item repatriation</p>
                  </div>
                </div>
                <span className="text-xs font-bold text-blue-700 bg-blue-50 px-3 py-1 rounded-full">{europeAirports.length} Hubs</span>
              </div>
              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
                {europeAirports.map(a => <AirportCard key={a.slug} airport={a} />)}
              </div>
            </div>

            {/* Asia-Pacific */}
            <div id="asia-pacific" className="scroll-mt-32">
              <div className="flex items-center justify-between mb-6 pb-3 border-b border-slate-200">
                <div className="flex items-center gap-3">
                  <span className="text-3xl">🌏</span>
                  <div>
                    <h2 className="text-2xl font-bold text-slate-900 font-['Poppins']">Asia-Pacific Airports</h2>
                    <p className="text-xs text-slate-500 mt-0.5">East Asia, Southeast Asia, Australia &amp; New Zealand transit hubs</p>
                  </div>
                </div>
                <span className="text-xs font-bold text-blue-700 bg-blue-50 px-3 py-1 rounded-full">{apacAirports.length} Hubs</span>
              </div>
              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
                {apacAirports.map(a => <AirportCard key={a.slug} airport={a} />)}
              </div>
            </div>

            {/* Middle East */}
            <div id="middle-east" className="scroll-mt-32">
              <div className="flex items-center justify-between mb-6 pb-3 border-b border-slate-200">
                <div className="flex items-center gap-3">
                  <span className="text-3xl">🇦🇪</span>
                  <div>
                    <h2 className="text-2xl font-bold text-slate-900 font-['Poppins']">Middle East Airports</h2>
                    <p className="text-xs text-slate-500 mt-0.5">Gulf &amp; Middle Eastern connecting airports for delayed or lost personal property</p>
                  </div>
                </div>
                <span className="text-xs font-bold text-blue-700 bg-blue-50 px-3 py-1 rounded-full">{middleEastAirports.length} Hubs</span>
              </div>
              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
                {middleEastAirports.map(a => <AirportCard key={a.slug} airport={a} />)}
              </div>
            </div>

            {/* Latin America & Africa */}
            <div id="americas-africa" className="scroll-mt-32">
              <div className="flex items-center justify-between mb-6 pb-3 border-b border-slate-200">
                <div className="flex items-center gap-3">
                  <span className="text-3xl">🌍</span>
                  <div>
                    <h2 className="text-2xl font-bold text-slate-900 font-['Poppins']">Latin America &amp; Africa Airports</h2>
                    <p className="text-xs text-slate-500 mt-0.5">South American, Central American, and African major international hubs</p>
                  </div>
                </div>
                <span className="text-xs font-bold text-blue-700 bg-blue-50 px-3 py-1 rounded-full">{otherAirports.length} Hubs</span>
              </div>
              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
                {otherAirports.map(a => <AirportCard key={a.slug} airport={a} />)}
              </div>
            </div>
          </div>
        </section>

        {/* How It Works */}
        <section className="section-gray">
          <div className="container-lg">
            <div className="text-center mb-12">
              <p className="section-label">The Process</p>
              <h2 className="section-title">How ParcelGo Recovers Your Lost Item</h2>
            </div>
            <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6">
              {STEPS.map(s => (
                <div key={s.num} className="text-center">
                  <div className="w-14 h-14 rounded-full bg-blue-700 text-white text-xl font-bold flex items-center justify-center mx-auto mb-4 shadow-lg shadow-blue-200 font-['Poppins']">{s.num}</div>
                  <h4 className="font-bold text-slate-900 mb-2 font-['Poppins']">{s.title}</h4>
                  <p className="text-sm text-slate-500 leading-relaxed">{s.desc}</p>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* AEO Answer Box */}
        <section className="section">
          <div className="container-lg">
            <div className="bg-blue-50 border border-blue-100 rounded-3xl p-8 sm:p-12 max-w-3xl mx-auto">
              <h2 className="text-2xl font-bold text-blue-900 font-['Poppins'] mb-6 text-center">Does the Airport Send Lost Items to Passengers?</h2>
              <p className="text-slate-700 text-lg text-center mb-6">
                No — airports do not courier or post lost items. However, you can authorize ParcelGo Global to act as your agent and collect it on your behalf.
              </p>
              <div className="flex flex-col sm:flex-row gap-4 justify-center">
                <a href="https://wa.me/918976323555?text=I+lost+an+item+at+the+airport" target="_blank" rel="noopener noreferrer" className="btn-whatsapp justify-center">
                  <i className="fab fa-whatsapp text-xl" /> Start Recovery
                </a>
                <Link href="/faq" className="btn-primary justify-center"><i className="fas fa-question-circle" /> Read FAQ</Link>
              </div>
            </div>
          </div>
        </section>
      </main>
    </>
  )
}

function AirportCard({ airport: a }: { airport: typeof indianAirports[0] }) {
  return (
    <Link href={`/airports/${a.slug}`} className="airport-card flex items-start gap-4 group">
      <div className="flex-shrink-0">
        <span className={`text-xs font-bold px-2.5 py-1 rounded-lg inline-block ${a.region === 'india' ? 'bg-blue-100 text-blue-700' : 'bg-slate-100 text-slate-600'}`}>{a.iata}</span>
      </div>
      <div className="flex-1 min-w-0">
        <h3 className="font-bold text-slate-900 font-['Poppins'] text-sm leading-snug">{a.name}</h3>
        <p className="text-xs text-slate-400 mt-0.5 truncate">{a.fullName}</p>
        <div className="flex items-center gap-1 mt-2">
          <i className="fas fa-clock text-blue-500 text-[10px]" />
          <span className="text-[11px] text-slate-500">Items held {a.holdDays} days</span>
        </div>
      </div>
      <i className="fas fa-chevron-right text-slate-300 text-xs flex-shrink-0 mt-1 group-hover:text-blue-500 transition-colors" />
    </Link>
  )
}
