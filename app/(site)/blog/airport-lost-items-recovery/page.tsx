import type { Metadata } from 'next'
import Link from 'next/link'

export const metadata: Metadata = {
  title: 'Your Complete Guide to Recovering Lost Items from Indian Airports',
  description: 'Step-by-step guide on how to recover lost items from Indian airports including Mumbai, Delhi, Bangalore, Hyderabad. Learn what to do immediately, how long airports hold items, and how ParcelGo can help.',
  alternates: { canonical: 'https://www.parcelgoglobal.com/blog/airport-lost-items-recovery' },
  openGraph: { url: 'https://www.parcelgoglobal.com/blog/airport-lost-items-recovery' },
}

const blogJsonLd = {
  '@context': 'https://schema.org',
  '@type': 'BlogPosting',
  headline: 'Your Complete Guide to Recovering Lost Items from Indian Airports',
  url: 'https://www.parcelgoglobal.com/blog/airport-lost-items-recovery',
  datePublished: '2026-01-07',
  dateModified: '2026-04-02',
  author: { '@type': 'Organization', name: 'ParcelGo Global' },
  publisher: { '@type': 'Organization', name: 'ParcelGo Global', logo: { '@type': 'ImageObject', url: 'https://www.parcelgoglobal.com/logo.svg' } },
  description: 'A step-by-step guide on how to recover lost items from Indian airports including Mumbai, Delhi, Bangalore, Hyderabad, and more.',
}

export default function BlogLostItemsPage() {
  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(blogJsonLd) }} />
      <div className="hero-gradient pt-20">
        <div className="container-lg py-16 text-white max-w-4xl mx-auto">
          <div className="text-sm text-blue-300 mb-6">
            <Link href="/" className="hover:text-white transition-colors">Home</Link>
            <span className="mx-2">›</span>
            <Link href="/blog" className="hover:text-white transition-colors">Blog</Link>
          </div>
          <div className="inline-flex items-center gap-2 bg-white/10 border border-white/20 text-xs font-bold px-3 py-1.5 rounded-full mb-6 text-blue-200">✈️ Airport Lost & Found Guide</div>
          <h1 className="text-3xl sm:text-4xl lg:text-5xl font-bold font-['Poppins'] mb-6 leading-tight">Your Complete Guide to Recovering Lost Items from Indian Airports</h1>
          <div className="flex items-center gap-4 text-sm text-blue-300">
            <span><i className="far fa-calendar mr-1" />January 7, 2026</span>
            <span>·</span><span><i className="fas fa-building mr-1" />ParcelGo Global</span>
            <span>·</span><span><i className="far fa-clock mr-1" />10 min read</span>
          </div>
        </div>
      </div>

      <main id="main-content">
        <article className="section">
          <div className="container-lg">
            <div className="max-w-3xl mx-auto">
              <p className="text-xl text-slate-600 leading-relaxed mb-8">
                Losing your belongings at an airport is a stressful experience. Whether you&apos;ve left your laptop in the security tray, a bag in the lounge, or your passport at immigration, this comprehensive guide will walk you through exactly what to do — and how ParcelGo Global can recover your item even if you&apos;ve already left the country.
              </p>

              <h2 className="text-2xl font-bold text-slate-900 font-['Poppins'] mt-10 mb-4">The First 60 Minutes: What To Do Immediately</h2>
              <p className="text-slate-600 leading-relaxed mb-4">The first hour after realizing your loss is critical. Here&apos;s what to do:</p>
              <ol className="space-y-3 mb-6">
                {[
                  'Retrace your steps and check all areas you visited — security, the lounge, the gate, the washroom',
                  'Report to the airline desk if the item was left on the aircraft',
                  "Go directly to the airport's Lost & Found office",
                  'File a formal lost property report and get a reference number',
                  'Note down the name and contact of the staff you spoke to',
                ].map((step, i) => (
                  <li key={i} className="flex items-start gap-3">
                    <span className="w-6 h-6 rounded-full bg-blue-700 text-white text-xs font-bold flex items-center justify-center flex-shrink-0 mt-0.5">{i + 1}</span>
                    <span className="text-slate-700">{step}</span>
                  </li>
                ))}
              </ol>

              <h2 className="text-2xl font-bold text-slate-900 font-['Poppins'] mt-10 mb-4">How Long Do Indian Airports Hold Lost Items?</h2>
              <div className="overflow-x-auto mb-6">
                <table className="w-full border-collapse text-sm">
                  <thead>
                    <tr className="bg-slate-100">
                      <th className="border border-slate-200 px-4 py-2 text-left font-semibold">Airport</th>
                      <th className="border border-slate-200 px-4 py-2 text-left font-semibold">Hold Period</th>
                      <th className="border border-slate-200 px-4 py-2 text-left font-semibold">Contact</th>
                    </tr>
                  </thead>
                  <tbody>
                    {[
                      ['Mumbai (BOM)', '90 days', '+91 22 66851010'],
                      ['Delhi (DEL)', '90 days', '+91 99103 55553'],
                      ['Bangalore (BLR)', '60 days', '+91 80 6678 2000'],
                      ['Hyderabad (HYD)', '60 days', '+91 40 6654 5370'],
                      ['Kolkata (CCU)', '60 days', '+91 33 2511 8787'],
                    ].map(([airport, hold, phone]) => (
                      <tr key={airport}>
                        <td className="border border-slate-200 px-4 py-2 font-medium">{airport}</td>
                        <td className="border border-slate-200 px-4 py-2 text-amber-700 font-semibold">{hold}</td>
                        <td className="border border-slate-200 px-4 py-2 text-blue-600">{phone}</td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>

              <div className="bg-amber-50 border border-amber-200 rounded-2xl p-5 mb-8">
                <h4 className="font-bold text-amber-900 mb-2"><i className="fas fa-exclamation-triangle mr-2" />Important</h4>
                <p className="text-amber-800 text-sm">After the hold period expires, airports may auction items or hand them over to government authorities. Act immediately upon realizing your loss.</p>
              </div>

              <h2 className="text-2xl font-bold text-slate-900 font-['Poppins'] mt-10 mb-4">Does the Airport Courier or Post Lost Items to Passengers?</h2>
              <div className="bg-blue-50 border border-blue-100 rounded-2xl p-6 mb-6">
                <p className="text-blue-900 font-semibold text-lg">No — Indian airports do NOT courier or post lost items to passengers.</p>
                <p className="text-slate-600 mt-2">Items must be collected in person or via an authorized representative. This is where ParcelGo Global provides a critical service.</p>
              </div>

              <h2 className="text-2xl font-bold text-slate-900 font-['Poppins'] mt-10 mb-4">How ParcelGo Recovers Your Lost Item</h2>
              <div className="grid sm:grid-cols-2 gap-4 mb-8">
                {[
                  { step: '1', title: 'WhatsApp us', desc: 'Send your airport, item description and any claim number to +91 89763 23555' },
                  { step: '2', title: 'Verification', desc: 'We coordinate with the airport Lost & Found to verify the item exists' },
                  { step: '3', title: 'Authorized Pickup', desc: 'ParcelGo acts as your authorized agent with proper documentation' },
                  { step: '4', title: 'Worldwide Delivery', desc: 'We pack and ship the item to your address anywhere in the world' },
                ].map(s => (
                  <div key={s.step} className="bg-white border border-slate-100 rounded-xl p-4">
                    <div className="w-8 h-8 rounded-full bg-blue-700 text-white text-sm font-bold flex items-center justify-center mb-3">{s.step}</div>
                    <h4 className="font-bold text-slate-900 mb-1">{s.title}</h4>
                    <p className="text-sm text-slate-500">{s.desc}</p>
                  </div>
                ))}
              </div>

              <h2 className="text-2xl font-bold text-slate-900 font-['Poppins'] mt-10 mb-4">Airports Covered by ParcelGo Global</h2>
              <div className="grid grid-cols-2 sm:grid-cols-3 gap-2 mb-8">
                {['Mumbai (BOM)', 'Delhi (DEL)', 'Bangalore (BLR)', 'Hyderabad (HYD)', 'Kolkata (CCU)', 'Chennai (MAA)', 'Goa (GOI)', 'Kochi (COK)', 'Pune (PNQ)', 'Ahmedabad (AMD)', 'Dubai (DXB)', 'London LHR', 'Paris CDG', 'Singapore SIN', 'Hong Kong HKG', 'Frankfurt FRA', 'Amsterdam AMS'].map(a => (
                  <div key={a} className="flex items-center gap-2 text-sm text-slate-700">
                    <i className="fas fa-check-circle text-blue-500 text-xs" /> {a}
                  </div>
                ))}
              </div>

              <div className="bg-gradient-to-br from-blue-700 to-slate-900 rounded-3xl p-8 text-white text-center mt-10">
                <h3 className="text-2xl font-bold font-['Poppins'] mb-3">Lost Something at the Airport?</h3>
                <p className="text-blue-200 mb-6">Our team responds within minutes. Recovery process starts immediately.</p>
                <a href="https://wa.me/918976323555?text=I+lost+an+item+at+the+airport+and+I+need+help" target="_blank" rel="noopener noreferrer" className="btn-whatsapp text-base px-8 py-4">
                  <i className="fab fa-whatsapp text-xl" /> WhatsApp Now
                </a>
              </div>
            </div>
          </div>
        </article>
      </main>
    </>
  )
}
