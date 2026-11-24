import AirportAuthorityBridge from '@/components/AirportAuthorityBridge'
import type { Metadata } from 'next'
import Link from 'next/link'

export const metadata: Metadata = {
  title: 'Schiphol Airport Lost and Found: Desk Locations, Phone & Item Recovery (2026) | ParcelGo Global',
  description: 'Lost something at Amsterdam Airport Schiphol (AMS)? Desk location at Kelderplein basement, phone contacts, claim procedure & worldwide doorstep delivery.',
  alternates: { canonical: 'https://www.parcelgoglobal.com/blog/amsterdam-schiphol-lost-and-found-guide' },
  openGraph: { 
    title: 'Schiphol Airport Lost and Found: Desk Locations, Phone & Item Recovery (2026) | ParcelGo Global',
    description: 'Lost an item at Amsterdam Airport Schiphol? Kelderplein basement desk info, online report steps, and authorized worldwide courier delivery by ParcelGo.',
    url: 'https://www.parcelgoglobal.com/blog/amsterdam-schiphol-lost-and-found-guide' 
  },
}

const blogJsonLd = {
  '@context': 'https://schema.org',
  '@type': 'BlogPosting',
  headline: 'Schiphol Airport Lost and Found: Desk Locations, Phone & Item Recovery (2026)',
  url: 'https://www.parcelgoglobal.com/blog/amsterdam-schiphol-lost-and-found-guide',
  datePublished: '2026-08-19',
  dateModified: '2026-11-02',
  author: { '@type': 'Person', name: 'ParcelGo Team' },
  publisher: { '@type': 'Organization', name: 'ParcelGo Global', logo: { '@type': 'ImageObject', url: 'https://www.parcelgoglobal.com/logo.svg' } },
}

export default function BlogSchipholPage() {
  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(blogJsonLd) }} />
      <div className="hero-gradient pt-20">
        <div className="container-lg py-16 text-white max-w-4xl mx-auto">
          <div className="text-sm text-blue-300 mb-6">
            <Link href="/" className="hover:text-white transition-colors">Home</Link><span className="mx-2">›</span>
            <Link href="/blog" className="hover:text-white transition-colors">Blog</Link>
          </div>
          <div className="inline-flex items-center gap-2 bg-white/10 border border-white/20 text-xs font-bold px-3 py-1.5 rounded-full mb-6 text-blue-200">✈️ Amsterdam Schiphol Airport (AMS)</div>
          <h1 className="text-3xl sm:text-4xl lg:text-5xl font-bold font-['Poppins'] mb-6 leading-tight">Amsterdam Schiphol Lost & Found: How to Report, Contact & Collect</h1>
          <div className="flex items-center gap-4 text-sm text-blue-300 flex-wrap">
            <span><i className="far fa-calendar mr-1" />August 19, 2026</span>
            <span>·</span><span><i className="far fa-clock mr-1" />5 min read</span>
            <span>·</span><span>By ParcelGo Team</span>
          </div>
        </div>
      </div>
      <main id="main-content">
        <article className="section">
          <div className="container-lg max-w-3xl mx-auto">
            <AirportAuthorityBridge airportSlug="amsterdam" airportName="Amsterdam Schiphol Airport" iata="AMS" />
            {/* Quick Answer Snippet Box */}
            <div className="bg-blue-50 border border-blue-200 rounded-2xl p-6 mb-10 shadow-xs">
              <h3 className="text-lg font-bold text-blue-900 font-['Poppins'] mb-2 flex items-center gap-2">
                <i className="fas fa-info-circle text-blue-600" /> Quick Summary: Claiming Lost Items at Amsterdam Schiphol
              </h3>
              <p className="text-slate-700 text-sm leading-relaxed mb-4">
                <strong>Amsterdam Schiphol Airport (AMS) Lost &amp; Found</strong> items found in terminals, security checkpoints, and baggage areas are processed at the central Lost &amp; Found desk in the <strong>Kelderplein basement (between Arrivals 1 and 2)</strong>. If you cannot collect your belongings in person before flying out of the Netherlands, <strong>ParcelGo Global</strong> collects items as your authorized representative and ships them straight to your doorstep worldwide.
              </p>
              
              <div className="overflow-x-auto">
                <table className="w-full text-xs text-left border-collapse bg-white rounded-xl overflow-hidden border border-blue-100">
                  <thead className="bg-blue-100/60 text-blue-950 font-bold">
                    <tr>
                      <th className="py-2.5 px-3">Service</th>
                      <th className="py-2.5 px-3">Details / Location</th>
                      <th className="py-2.5 px-3">Contact / Hours</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-blue-50 text-slate-700">
                    <tr>
                      <td className="py-2.5 px-3 font-semibold">Central Desk</td>
                      <td className="py-2.5 px-3">Kelderplein (Basement between Arrivals 1 &amp; 2)</td>
                      <td className="py-2.5 px-3">Daily: 06:00 – 22:00</td>
                    </tr>
                    <tr>
                      <td className="py-2.5 px-3 font-semibold">Schiphol Contact</td>
                      <td className="py-2.5 px-3">Official Airport Information &amp; Tracing</td>
                      <td className="py-2.5 px-3">+31 20 794 0800</td>
                    </tr>
                    <tr>
                      <td className="py-2.5 px-3 font-semibold">Holding Period</td>
                      <td className="py-2.5 px-3">90 Days for valuable items (&gt; €450)</td>
                      <td className="py-2.5 px-3">30 Days for general items</td>
                    </tr>
                  </tbody>
                </table>
              </div>

              <div className="mt-4 pt-3 border-t border-blue-200/60 flex flex-wrap items-center justify-between gap-3 text-xs">
                <span className="text-slate-600">Left the Netherlands without your belonging?</span>
                <Link href="/airports/amsterdam" className="inline-flex items-center gap-1.5 font-bold text-blue-700 hover:text-blue-900 bg-white border border-blue-200 px-3 py-1.5 rounded-lg transition-colors">
                  <span>Authorize ParcelGo Amsterdam Schiphol Recovery &amp; Shipping</span>
                  <i className="fas fa-arrow-right text-[10px]" />
                </Link>
              </div>
            </div>

            <p className="text-xl text-slate-600 leading-relaxed mb-8">
              Schiphol operates differently from most major airports in one important way — it&apos;s largely a single connected terminal complex rather than several separated buildings, which actually simplifies the &quot;which terminal&quot; question that dominates lost and found searches at airports like Heathrow or Dubai. The harder question at Schiphol is usually the process itself: who to report to, and how collection or drop-off actually works.
            </p>

            <h2 className="text-2xl font-bold text-slate-900 font-['Poppins'] mt-10 mb-4">Where Lost Items Typically End Up</h2>
            <div className="space-y-4 mb-8">
              <p className="text-slate-600 leading-relaxed">
                <strong>Items lost airside</strong> (past security, at a gate, or onboard) are generally first logged by the airline&apos;s ground staff, since airside areas are managed as part of each flight&apos;s ground handling process.
              </p>
              <p className="text-slate-600 leading-relaxed">
                <strong>Items lost landside</strong> (check-in halls, arrivals, public retail and dining areas before security) are generally handled through Schiphol&apos;s own lost and found service, since these areas fall under general airport operations rather than a specific airline.
              </p>
            </div>

            <h2 className="text-2xl font-bold text-slate-900 font-['Poppins'] mt-10 mb-4">What &quot;AMS Drop Off&quot; Usually Means</h2>
            <p className="text-slate-600 leading-relaxed mb-6">
              A common source of confusion is the drop-off process itself — if you&apos;ve found someone else&apos;s item at Schiphol, or you&apos;re trying to understand where a found item gets physically handed in, this refers to Schiphol&apos;s designated lost property drop-off point within the terminal, distinct from the reporting process for something you&apos;ve personally lost. If you&apos;re the one who lost an item, you don&apos;t need to visit a drop-off point yourself — you file a report and Schiphol staff manage retrieval and storage centrally.
            </p>

            <h2 className="text-2xl font-bold text-slate-900 font-['Poppins'] mt-10 mb-4">Reporting Process</h2>
            <div className="space-y-3 mb-8">
              {[
                'Determine whether the item was lost airside or landside — this determines whether your first report goes to the airline or directly to Schiphol.',
                'File your report as soon as possible through the appropriate channel, with as much detail as possible about the item, time, and location.',
                'Retain your reference number — Schiphol&apos;s lost and found process, like most major airports, requires this for any status inquiry.',
                'Check both English and Dutch-language resources if searching online, since Schiphol&apos;s official information is published in both languages.',
              ].map((step, i) => (
                <div key={i} className="flex gap-3 items-start">
                  <span className="w-7 h-7 rounded-full bg-blue-700 text-white text-sm font-bold flex items-center justify-center flex-shrink-0 mt-0.5">{i + 1}</span>
                  <p className="text-slate-700 text-sm leading-relaxed">{step}</p>
                </div>
              ))}
            </div>

            <h2 className="text-2xl font-bold text-slate-900 font-['Poppins'] mt-10 mb-4">Official Contact Information & Links</h2>
            <div className="bg-blue-50 border border-blue-100 rounded-2xl p-6 mb-8 space-y-4">
              <p className="text-slate-700 text-sm leading-relaxed">
                <strong>Online Form (Recommended):</strong> The most efficient way to track your item is to fill out the <a href="https://www.schiphol.nl/en/at-schiphol/services/lost-found-objects" target="_blank" rel="noopener noreferrer" className="text-blue-700 font-semibold hover:underline">official Schiphol Lost &amp; Found Form</a>.
              </p>
              <div className="text-slate-700 text-sm leading-relaxed">
                <strong>Phone Numbers:</strong>
                <ul className="list-disc pl-5 mt-2 space-y-1">
                  <li>From abroad: <strong>+31 20 7940800</strong></li>
                  <li>Within the Netherlands: <strong>0900 0141</strong></li>
                  <li>For Lost Passports/ID Cards: <strong>+31 (0)88 958 18 14</strong></li>
                </ul>
              </div>
              <p className="text-slate-700 text-sm leading-relaxed">
                <strong>Physical Locations:</strong> If you are still at the airport, Schiphol has designated Lost &amp; Found desks, such as the one located at <strong>Kelderplein (between Arrivals 1 and 2)</strong>.
              </p>
            </div>

            <h2 className="text-2xl font-bold text-slate-900 font-['Poppins'] mt-10 mb-4">If You&apos;ve Already Left the Netherlands</h2>
            <p className="text-slate-600 leading-relaxed mb-6">
              Once an item is located at Schiphol, the realistic problem for most travelers is the same one we see at every major international hub: you&apos;re no longer in the country, and flying back for a forgotten item rarely makes sense.
            </p>
            <p className="text-slate-600 leading-relaxed mb-6">
              ParcelGo&apos;s Airport Lost &amp; Found recovery service exists for exactly this situation. Once Schiphol has confirmed and released your item, we handle collection and ship it directly to your address anywhere in the world.
            </p>

            <div className="bg-gradient-to-br from-blue-700 to-slate-900 rounded-3xl p-8 text-white text-center mt-10">
              <h3 className="text-2xl font-bold font-['Poppins'] mb-3">Recover Your Items from Amsterdam Schiphol</h3>
              <p className="text-blue-200 mb-6">Reach out to us once your item has been found, and we&apos;ll take care of getting it to you.</p>
              <div className="flex flex-col sm:flex-row gap-4 justify-center items-center">
                <a href="https://wa.me/918976323555?text=I+lost+an+item+at+Schiphol+Airport+(AMS)" target="_blank" rel="noopener noreferrer" className="btn-whatsapp text-base px-8 py-4 w-full sm:w-auto">
                  <i className="fab fa-whatsapp text-xl mr-2" /> WhatsApp +91 89763 23555
                </a>
                <a href="mailto:corporate@parcelgoglobal.com?subject=Schiphol%20Airport%20Lost%20and%20Found%20Recovery" className="bg-white/10 hover:bg-white/20 text-white font-semibold px-8 py-4 rounded-full border border-white/20 transition-all w-full sm:w-auto">
                  Email Support
                </a>
              </div>
            </div>
          </div>
        </article>
      </main>
    </>
  )
}
