import type { Metadata } from 'next'
import Link from 'next/link'
import { airlines } from '@/data/airlines'

export const metadata: Metadata = {
  title: 'Airline Lost Baggage & Cabin Property Directory | ParcelGo Global',
  description: 'Official airline lost baggage tracing guides, WorldTracer PIR contacts, and authorized doorstep courier recovery for Emirates, Air India, IndiGo, British Airways, and more.',
  alternates: { canonical: 'https://www.parcelgoglobal.com/airlines' },
  openGraph: {
    title: 'Airline Lost Baggage & Cabin Property Directory | ParcelGo Global',
    description: 'Track delayed luggage and left-onboard property across major international and domestic airlines. PIR tracking numbers and doorstep recovery.',
    url: 'https://www.parcelgoglobal.com/airlines',
  },
}

export default function AirlinesDirectoryPage() {
  return (
    <>
      <div className="hero-gradient pt-20">
        <div className="container-lg py-16 text-white max-w-5xl mx-auto">
          <div className="text-sm text-blue-300 mb-6">
            <Link href="/" className="hover:text-white transition-colors">Home</Link><span className="mx-2">›</span>
            <span className="text-white">Airlines Directory</span>
          </div>
          <div className="inline-flex items-center gap-2 bg-white/10 border border-white/20 text-xs font-bold px-3 py-1.5 rounded-full mb-6 text-blue-200">
            ✈️ Global Airline Baggage Support
          </div>
          <h1 className="text-3xl sm:text-4xl lg:text-5xl font-bold font-['Poppins'] mb-6 leading-tight">
            Airline Lost Baggage &amp; Cabin Lost Property Directory
          </h1>
          <p className="text-lg text-blue-100 max-w-3xl leading-relaxed">
            Left an item on a plane or dealing with delayed luggage? Find your airline below to access official WorldTracer PIR claim procedures, contact numbers, and authorized doorstep courier recovery.
          </p>
        </div>
      </div>

      <main id="main-content" className="py-12 bg-slate-50">
        <div className="container-lg max-w-5xl mx-auto px-4">
          <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {airlines.map(airline => (
              <div
                key={airline.slug}
                className="bg-white rounded-2xl p-6 border border-slate-200 hover:border-blue-400 hover:shadow-md transition-all flex flex-col justify-between"
              >
                <div>
                  <div className="flex items-center justify-between mb-3">
                    <span className="bg-blue-50 text-blue-700 text-xs font-bold px-2.5 py-1 rounded-md border border-blue-100">
                      IATA: {airline.iata}
                    </span>
                    <span className="text-xs text-slate-400">{airline.country}</span>
                  </div>
                  <h2 className="text-lg font-bold font-['Poppins'] text-slate-900 mb-2">
                    {airline.name}
                  </h2>
                  <p className="text-slate-600 text-xs leading-relaxed line-clamp-3 mb-4">
                    {airline.description}
                  </p>
                </div>
                <div>
                  <div className="text-xs text-slate-500 mb-4 pt-3 border-t border-slate-100">
                    <span className="block"><strong>System:</strong> {airline.baggageSystem}</span>
                    <span className="block truncate"><strong>Help:</strong> {airline.baggagePhone}</span>
                  </div>
                  <Link
                    href={`/airlines/${airline.slug}`}
                    className="w-full bg-slate-900 hover:bg-blue-600 text-white text-xs font-bold py-2.5 rounded-lg text-center transition-colors block"
                  >
                    View Baggage Guide &amp; Contacts →
                  </Link>
                </div>
              </div>
            ))}
          </div>
        </div>
      </main>
    </>
  )
}
