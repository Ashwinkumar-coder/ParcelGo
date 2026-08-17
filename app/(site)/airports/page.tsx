import type { Metadata } from 'next'
import Link from 'next/link'
import { indianAirports, internationalAirports } from '@/data/airports'

export const metadata: Metadata = {
  title: 'Airport Lost Item Recovery — 17 Airports | ParcelGo Global',
  description: 'Lost an item at the airport? ParcelGo Global recovers lost belongings from 17 airports across India and internationally — and delivers them to you worldwide. WhatsApp 24/7.',
  alternates: { canonical: 'https://www.parcelgoglobal.com/airports' },
  openGraph: { url: 'https://www.parcelgoglobal.com/airports' },
}

const hubJsonLd = {
  '@context': 'https://schema.org',
  '@type': 'Service',
  name: 'Airport Lost Item Recovery & Worldwide Delivery',
  url: 'https://www.parcelgoglobal.com/airports',
  description: 'ParcelGo Global collects lost items from 17 airports across India and internationally, and delivers them to passengers anywhere in the world.',
  provider: { '@type': 'Organization', name: 'ParcelGo Global', url: 'https://www.parcelgoglobal.com/', telephone: '+91-89763-23555' },
  areaServed: ['Mumbai', 'Delhi', 'Bangalore', 'Hyderabad', 'Kolkata', 'Chennai', 'Goa', 'Kochi', 'Pune', 'Ahmedabad', 'Dubai', 'London', 'Paris', 'Singapore', 'Hong Kong', 'Frankfurt', 'Amsterdam'],
}

const STEPS = [
  { num: '1', title: 'Contact Airport', desc: 'Report the item to the airport Lost & Found. Get a claim or item reference number if possible.' },
  { num: '2', title: 'WhatsApp ParcelGo', desc: 'Send us your airport name, item description, and any reference. We verify internally.' },
  { num: '3', title: 'Collection Coordinated', desc: 'ParcelGo acts as your authorized representative and collects the item from the Lost & Found.' },
  { num: '4', title: 'Delivered To Your Door', desc: 'Your item is securely packed and shipped to your address anywhere in the world.' },
]

export default function AirportsHubPage() {
  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(hubJsonLd) }} />

      {/* Hero */}
      <div className="hero-gradient pt-20">
        <div className="container-lg py-20 text-white text-center">
          <div className="inline-flex items-center gap-2 bg-white/10 border border-white/20 text-sm font-semibold px-4 py-2 rounded-full mb-8">
            ✈️ Lost & Found Coverage
          </div>
          <h1 className="text-4xl sm:text-5xl lg:text-6xl font-bold font-['Poppins'] mb-6 leading-tight max-w-4xl mx-auto">
            Airport Lost Item Recovery — 17 Airports Covered
          </h1>
          <p className="text-blue-100 text-xl max-w-2xl mx-auto mb-10">
            We collect your lost item from the airport and deliver it to you anywhere in the world. No trips back. No stress.
          </p>
          <a href="https://wa.me/918976323555?text=I+lost+an+item+at+the+airport+and+need+help" target="_blank" rel="noopener noreferrer" className="btn-whatsapp text-lg px-10 py-4">
            <i className="fab fa-whatsapp text-xl" /> WhatsApp for Immediate Help
          </a>
          <div className="grid grid-cols-3 gap-6 max-w-sm mx-auto mt-12">
            {[['17', 'Airports'], ['50+', 'Countries'], ['24/7', 'Support']].map(([v, l]) => (
              <div key={l}>
                <p className="text-2xl font-bold font-['Poppins']">{v}</p>
                <p className="text-blue-300 text-xs mt-1">{l}</p>
              </div>
            ))}
          </div>
        </div>
      </div>

      <main id="main-content">
        {/* Airport Grid */}
        <section className="section">
          <div className="container-lg">
            <div className="mb-14">
              <div className="flex items-center gap-3 mb-6">
                <span className="text-3xl">🇮🇳</span>
                <h2 className="text-2xl font-bold text-slate-900 font-['Poppins']">Indian Airports</h2>
              </div>
              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
                {indianAirports.map(a => <AirportCard key={a.slug} airport={a} />)}
              </div>
            </div>
            <div>
              <div className="flex items-center gap-3 mb-6">
                <span className="text-3xl">🌍</span>
                <h2 className="text-2xl font-bold text-slate-900 font-['Poppins']">International Airports</h2>
              </div>
              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
                {internationalAirports.map(a => <AirportCard key={a.slug} airport={a} />)}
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
