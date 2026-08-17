import type { Metadata } from 'next'
import Link from 'next/link'

export const metadata: Metadata = {
  title: "Lost Your Passport at the Airport? Here's Exactly What to Do | ParcelGo Global",
  description: "Losing a passport at an airport is frightening — but it's recoverable. This guide covers the emergency steps, Indian consulate process, and how to fast-track your passport recovery.",
  alternates: { canonical: 'https://www.parcelgoglobal.com/blog/lost-passport-at-airport' },
  openGraph: { url: 'https://www.parcelgoglobal.com/blog/lost-passport-at-airport' },
}

const blogJsonLd = {
  '@context': 'https://schema.org',
  '@type': 'BlogPosting',
  headline: "Lost Your Passport at the Airport? Here's Exactly What to Do",
  url: 'https://www.parcelgoglobal.com/blog/lost-passport-at-airport',
  datePublished: '2024-02-20',
  dateModified: '2026-04-02',
  author: { '@type': 'Organization', name: 'ParcelGo Global' },
  publisher: { '@type': 'Organization', name: 'ParcelGo Global', logo: { '@type': 'ImageObject', url: 'https://www.parcelgoglobal.com/logo.svg' } },
}

export default function BlogLostPassportPage() {
  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(blogJsonLd) }} />
      <div className="hero-gradient pt-20">
        <div className="container-lg py-16 text-white max-w-4xl mx-auto">
          <div className="text-sm text-blue-300 mb-6">
            <Link href="/" className="hover:text-white transition-colors">Home</Link><span className="mx-2">›</span>
            <Link href="/blog" className="hover:text-white transition-colors">Blog</Link>
          </div>
          <div className="inline-flex items-center gap-2 bg-white/10 border border-white/20 text-xs font-bold px-3 py-1.5 rounded-full mb-6 text-blue-200">🛂 Passport & Documents</div>
          <h1 className="text-3xl sm:text-4xl lg:text-5xl font-bold font-['Poppins'] mb-6 leading-tight">Lost Your Passport at the Airport? Here&apos;s Exactly What to Do</h1>
          <div className="flex items-center gap-4 text-sm text-blue-300 flex-wrap">
            <span><i className="far fa-calendar mr-1" />February 20, 2024</span>
            <span>·</span><span><i className="far fa-clock mr-1" />7 min read</span>
            <span>·</span><span><i className="fas fa-building mr-1" />ParcelGo Team</span>
          </div>
        </div>
      </div>
      <main id="main-content">
        <article className="section">
          <div className="container-lg max-w-3xl mx-auto">
            <p className="text-xl text-slate-600 leading-relaxed mb-8">
              Losing a passport at an airport is one of the most stressful travel experiences possible. But don&apos;t panic — passports are treated as high-priority items and airports hold them indefinitely. Here&apos;s exactly what to do.
            </p>

            <div className="bg-red-50 border-l-4 border-red-500 rounded-r-2xl p-5 mb-8">
              <h3 className="font-bold text-red-800 mb-2">🚨 Immediate Priority Actions</h3>
              <ol className="space-y-2 text-sm text-red-700">
                {['Stop and retrace your steps immediately', 'Report to the nearest airport security or information desk', 'Report to the airline if lost on the aircraft', 'Contact airport Lost & Found and file a formal report', 'Get a reference number — you will need this'].map((step, i) => (
                  <li key={i} className="flex items-start gap-2">
                    <span className="font-bold flex-shrink-0">{i + 1}.</span> {step}
                  </li>
                ))}
              </ol>
            </div>

            <h2 className="text-2xl font-bold text-slate-900 font-['Poppins'] mt-10 mb-4">Special Rules for Lost Passports at Indian Airports</h2>
            <div className="bg-blue-50 border border-blue-100 rounded-2xl p-6 mb-6">
              <p className="text-blue-900 font-semibold text-lg mb-2">Indian airports treat lost passports as a priority.</p>
              <ul className="space-y-2 text-sm text-slate-700">
                {[
                  'Passports are not subject to the standard 60–90 day hold period — they are kept indefinitely',
                  'Airport security and CISF also maintain separate records of found passports',
                  'Indian immigration (FRRO) is notified of foreign passports found at airports',
                  'If abroad, contact your nearest Indian embassy to report the loss',
                ].map((point, i) => (
                  <li key={i} className="flex items-start gap-2">
                    <i className="fas fa-check-circle text-blue-500 text-xs mt-1 flex-shrink-0" /> {point}
                  </li>
                ))}
              </ul>
            </div>

            <h2 className="text-2xl font-bold text-slate-900 font-['Poppins'] mt-10 mb-4">Airport Lost Passport Contact Numbers</h2>
            <div className="overflow-x-auto mb-8">
              <table className="w-full border-collapse text-sm">
                <thead><tr className="bg-slate-800 text-white"><th className="px-4 py-3 text-left">Airport</th><th className="px-4 py-3 text-left">Lost & Found Contact</th></tr></thead>
                <tbody className="divide-y divide-slate-100">
                  {[
                    ['Mumbai (BOM)', '+91 22 66851010'],
                    ['Delhi (DEL)', '+91 124 337 6000'],
                    ['Bangalore (BLR)', '+91 80 6678 2000'],
                    ['Hyderabad (HYD)', '+91 40 6654 5370'],
                    ['Chennai (MAA)', '+91 44 2256 0551'],
                  ].map(([airport, phone]) => (
                    <tr key={airport} className="odd:bg-slate-50">
                      <td className="px-4 py-3 font-semibold">{airport}</td>
                      <td className="px-4 py-3 text-blue-600">{phone}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>

            <h2 className="text-2xl font-bold text-slate-900 font-['Poppins'] mt-10 mb-4">If Your Passport Has Been Found — How ParcelGo Helps</h2>
            <p className="text-slate-600 mb-4">If the airport has confirmed your passport is in their Lost & Found, ParcelGo Global can act as your authorized representative to collect it and deliver it to you anywhere in the world.</p>
            <div className="space-y-3 mb-8">
              {[
                'WhatsApp us with your airport name and claim/reference number',
                'We verify the passport exists with the airport Lost & Found',
                'We prepare the authorization paperwork (required for passport collection)',
                'Our agent collects your passport and ships it securely to your address',
              ].map((step, i) => (
                <div key={i} className="flex gap-3 items-start">
                  <span className="w-7 h-7 rounded-full bg-blue-700 text-white text-sm font-bold flex items-center justify-center flex-shrink-0 mt-0.5">{i + 1}</span>
                  <p className="text-slate-700 text-sm leading-relaxed">{step}</p>
                </div>
              ))}
            </div>

            <div className="bg-gradient-to-br from-blue-700 to-slate-900 rounded-3xl p-8 text-white text-center mt-10">
              <h3 className="text-2xl font-bold font-['Poppins'] mb-3">Lost Your Passport at the Airport?</h3>
              <p className="text-blue-200 mb-6">WhatsApp us immediately — we&apos;ll guide you through every step and recover your passport.</p>
              <a href="https://wa.me/918976323555?text=I+lost+my+passport+at+the+airport+and+need+urgent+help" target="_blank" rel="noopener noreferrer" className="btn-whatsapp text-base px-8 py-4">
                <i className="fab fa-whatsapp text-xl" /> WhatsApp +91 89763 23555 — Urgent Help
              </a>
            </div>
          </div>
        </article>
      </main>
    </>
  )
}
