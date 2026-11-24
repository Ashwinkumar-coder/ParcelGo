import AirportAuthorityBridge from '@/components/AirportAuthorityBridge'
import type { Metadata } from 'next'
import Link from 'next/link'

export const metadata: Metadata = {
  title: 'Mumbai Airport Terminal 2 Lost & Found: Contact Number & Recovery (2026) | ParcelGo Global',
  description: 'Official Mumbai Airport T2 Lost & Found contact number (+91 9619050580 / +91 22 66851010), Adani CSMIA counter location, claim steps & home delivery.',
  alternates: { canonical: 'https://www.parcelgoglobal.com/blog/mumbai-airport-terminal-2-lost-and-found' },
  openGraph: { 
    title: 'Mumbai Airport Terminal 2 Lost & Found: Contact Number & Recovery (2026) | ParcelGo Global',
    description: 'Official Mumbai Airport T2 Lost & Found contact numbers, Adani CSMIA counter location, claim steps, and authorized home delivery by ParcelGo.',
    url: 'https://www.parcelgoglobal.com/blog/mumbai-airport-terminal-2-lost-and-found' 
  },
}

const blogJsonLd = {
  '@context': 'https://schema.org',
  '@type': 'BlogPosting',
  headline: 'Mumbai Airport Terminal 2 Lost & Found: Contact Number & Recovery (2026)',
  url: 'https://www.parcelgoglobal.com/blog/mumbai-airport-terminal-2-lost-and-found',
  datePublished: '2026-08-19',
  dateModified: '2026-11-02',
  author: { '@type': 'Person', name: 'ParcelGo Team' },
  publisher: { '@type': 'Organization', name: 'ParcelGo Global', logo: { '@type': 'ImageObject', url: 'https://www.parcelgoglobal.com/logo.svg' } },
}

export default function BlogMumbaiT2Page() {
  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(blogJsonLd) }} />
      <div className="hero-gradient pt-20">
        <div className="container-lg py-16 text-white max-w-4xl mx-auto">
          <div className="text-sm text-blue-300 mb-6">
            <Link href="/" className="hover:text-white transition-colors">Home</Link><span className="mx-2">›</span>
            <Link href="/blog" className="hover:text-white transition-colors">Blog</Link>
          </div>
          <div className="inline-flex items-center gap-2 bg-white/10 border border-white/20 text-xs font-bold px-3 py-1.5 rounded-full mb-6 text-blue-200">✈️ Mumbai Airport (BOM) — Terminal 2</div>
          <h1 className="text-3xl sm:text-4xl lg:text-5xl font-bold font-['Poppins'] mb-6 leading-tight">Mumbai Airport Terminal 2 Lost & Found Recovery Process</h1>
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
            <AirportAuthorityBridge airportSlug="mumbai" airportName="Mumbai Airport (Terminal 2)" iata="BOM" />
            {/* Quick Answer Snippet Box */}
            <div className="bg-blue-50 border border-blue-200 rounded-2xl p-6 mb-10 shadow-xs">
              <h3 className="text-lg font-bold text-blue-900 font-['Poppins'] mb-2 flex items-center gap-2">
                <i className="fas fa-info-circle text-blue-600" /> Quick Summary: Mumbai Airport T2 Lost &amp; Found Contacts
              </h3>
              <p className="text-slate-700 text-sm leading-relaxed mb-4">
                <strong>Mumbai CSMIA Terminal 2 Lost &amp; Found</strong> office is managed under Adani Airport Holdings and operates 24/7 on <strong>Level 1 (Arrivals Lounge)</strong>. Items left behind on aircraft are initially logged by the airline ground handler before transfer to the airport lost property cell. If you have already departed Mumbai or India, <strong>ParcelGo Global</strong> collects your lost property as your authorized representative and couriers it directly to your home address.
              </p>
              
              <div className="overflow-x-auto">
                <table className="w-full text-xs text-left border-collapse bg-white rounded-xl overflow-hidden border border-blue-100">
                  <thead className="bg-blue-100/60 text-blue-950 font-bold">
                    <tr>
                      <th className="py-2.5 px-3">Contact Desk</th>
                      <th className="py-2.5 px-3">Helpline / Details</th>
                      <th className="py-2.5 px-3">Location / Timing</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-blue-50 text-slate-700">
                    <tr>
                      <td className="py-2.5 px-3 font-semibold">T2 Duty Manager</td>
                      <td className="py-2.5 px-3">+91 9619050580 / +91 22 66851010</td>
                      <td className="py-2.5 px-3">Level 1 Arrivals (24/7)</td>
                    </tr>
                    <tr>
                      <td className="py-2.5 px-3 font-semibold">Official Email</td>
                      <td className="py-2.5 px-3">csmia.lostproperty@adani.com</td>
                      <td className="py-2.5 px-3">Turnaround: 24–48 hours</td>
                    </tr>
                    <tr>
                      <td className="py-2.5 px-3 font-semibold">Holding Period</td>
                      <td className="py-2.5 px-3">90 Days (AAI Regulations)</td>
                      <td className="py-2.5 px-3">Auctioned thereafter</td>
                    </tr>
                  </tbody>
                </table>
              </div>

              <div className="mt-4 pt-3 border-t border-blue-200/60 flex flex-wrap items-center justify-between gap-3 text-xs">
                <span className="text-slate-600">Left Mumbai without collecting your item?</span>
                <Link href="/airports/mumbai" className="inline-flex items-center gap-1.5 font-bold text-blue-700 hover:text-blue-900 bg-white border border-blue-200 px-3 py-1.5 rounded-lg transition-colors">
                  <span>Authorize ParcelGo Mumbai Airport Collection &amp; Delivery</span>
                  <i className="fas fa-arrow-right text-[10px]" />
                </Link>
              </div>
            </div>

            <p className="text-xl text-slate-600 leading-relaxed mb-8">
              Chhatrapati Shivaji Maharaj International Airport&apos;s Terminal 2 handles the overwhelming majority of Mumbai&apos;s international and a large share of domestic traffic, which also makes it the terminal generating the most lost-and-found search activity in the city. If something went missing at Mumbai airport, there&apos;s a strong chance it happened here — and there&apos;s a specific process to follow to get it back.
            </p>

            <h2 className="text-2xl font-bold text-slate-900 font-['Poppins'] mt-10 mb-4">Who Manages Lost &amp; Found at Mumbai Airport</h2>
            <p className="text-slate-600 leading-relaxed mb-6">
              Mumbai airport&apos;s operations, including its lost and found function, are managed by the airport operator (currently under the Adani Group&apos;s airport operations) in coordination with individual airlines and their ground handling partners. This is why search terms like &quot;adani lost and found mumbai airport&quot; have become common — the operator handling airport-wide lost property has changed in recent years, and a lot of older information circulating online is now outdated.
            </p>

            <h2 className="text-2xl font-bold text-slate-900 font-['Poppins'] mt-10 mb-4">Reporting Process at T2</h2>
            <div className="space-y-3 mb-8">
              {[
                'Items lost onboard or at the gate should be reported to your airline first, since ground handling staff for that specific flight typically log these before they reach the terminal&apos;s general lost property function.',
                'Items lost in public terminal areas — security, retail, food court, arrivals hall — should be reported through the airport operator&apos;s lost and found channel for T2 specifically, since Mumbai&apos;s T1 and T2 are managed as effectively separate reporting systems.',
                'File your report with as much detail as possible — approximate time, specific area or gate number, and a clear description of the item.',
                'Retain your case or reference number for any follow-up.',
              ].map((step, i) => (
                <div key={i} className="flex gap-3 items-start">
                  <span className="w-7 h-7 rounded-full bg-blue-700 text-white text-sm font-bold flex items-center justify-center flex-shrink-0 mt-0.5">{i + 1}</span>
                  <p className="text-slate-700 text-sm leading-relaxed">{step}</p>
                </div>
              ))}
            </div>

            <div className="bg-blue-50 border border-blue-100 rounded-2xl p-6 mb-8">
              <p className="text-slate-700 text-sm leading-relaxed mb-0">
                Because the operator and contact details for Mumbai airport&apos;s lost and found have changed over recent years, always verify current phone numbers and email addresses directly through the airport&apos;s official channels rather than relying on older listings found elsewhere online.
              </p>
            </div>

            <h2 className="text-2xl font-bold text-slate-900 font-['Poppins'] mt-10 mb-4">If You&apos;ve Already Left Mumbai</h2>
            <p className="text-slate-600 leading-relaxed mb-6">
              A large share of T2&apos;s traffic is connecting or onward international travel, which means by the time a lost item is actually located, the traveler is often already in a different city or country entirely. Coming back to Mumbai specifically to collect a forgotten item usually isn&apos;t practical.
            </p>
            <p className="text-slate-600 leading-relaxed mb-6">
              This is exactly the situation ParcelGo&apos;s Airport Lost &amp; Found recovery service handles. Once your item has been located and released at Mumbai T2, we coordinate its collection and ship it directly to your address — anywhere in India or internationally.
            </p>

            <div className="bg-gradient-to-br from-blue-700 to-slate-900 rounded-3xl p-8 text-white text-center mt-10">
              <h3 className="text-2xl font-bold font-['Poppins'] mb-3">Lost Something at Mumbai Terminal 2?</h3>
              <p className="text-blue-200 mb-6">Reach out to us once your item is confirmed found, and we&apos;ll manage the recovery and delivery from there.</p>
              <div className="flex flex-col sm:flex-row gap-4 justify-center items-center">
                <a href="https://wa.me/918976323555?text=I+lost+an+item+at+Mumbai+Airport+Terminal+2+(BOM)" target="_blank" rel="noopener noreferrer" className="btn-whatsapp text-base px-8 py-4 w-full sm:w-auto">
                  <i className="fab fa-whatsapp text-xl mr-2" /> WhatsApp +91 89763 23555
                </a>
                <a href="mailto:corporate@parcelgoglobal.com?subject=Mumbai%20T2%20Airport%20Lost%20and%20Found%20Recovery" className="bg-white/10 hover:bg-white/20 text-white font-semibold px-8 py-4 rounded-full border border-white/20 transition-all w-full sm:w-auto">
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
