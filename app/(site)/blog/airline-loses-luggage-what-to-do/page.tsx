import type { Metadata } from 'next'
import Link from 'next/link'

export const metadata: Metadata = {
  title: "What Happens If an Airline Loses Your Luggage? | ParcelGo Global",
  description: "Baggage lost by your airline? Learn the immediate steps to take at the airport, how to file a claim, and what rights you have to reimbursement.",
  alternates: { canonical: 'https://www.parcelgoglobal.com/blog/airline-loses-luggage-what-to-do' },
  openGraph: { url: 'https://www.parcelgoglobal.com/blog/airline-loses-luggage-what-to-do' },
}

const blogJsonLd = {
  '@context': 'https://schema.org',
  '@type': 'BlogPosting',
  headline: "What Happens If an Airline Loses Your Luggage? (And What They Won't Tell You)",
  url: 'https://www.parcelgoglobal.com/blog/airline-loses-luggage-what-to-do',
  datePublished: '2026-08-04',
  dateModified: '2026-08-04',
  author: { '@type': 'Organization', name: 'ParcelGo Global' },
  publisher: { '@type': 'Organization', name: 'ParcelGo Global', logo: { '@type': 'ImageObject', url: 'https://www.parcelgoglobal.com/logo.svg' } },
}

export default function BlogAirlineLosesLuggagePage() {
  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(blogJsonLd) }} />
      <div className="hero-gradient pt-20">
        <div className="container-lg py-16 text-white max-w-4xl mx-auto">
          <div className="text-sm text-blue-300 mb-6">
            <Link href="/" className="hover:text-white transition-colors">Home</Link><span className="mx-2">›</span>
            <Link href="/blog" className="hover:text-white transition-colors">Blog</Link>
          </div>
          <div className="inline-flex items-center gap-2 bg-white/10 border border-white/20 text-xs font-bold px-3 py-1.5 rounded-full mb-6 text-blue-200">🧳 Lost Luggage</div>
          <h1 className="text-3xl sm:text-4xl lg:text-5xl font-bold font-['Poppins'] mb-6 leading-tight">What Happens If an Airline Loses Your Luggage?</h1>
          <div className="flex items-center gap-4 text-sm text-blue-300 flex-wrap">
            <span><i className="far fa-calendar mr-1" />August 4, 2026</span>
            <span>·</span><span><i className="far fa-clock mr-1" />5 min read</span>
            <span>·</span><span><i className="fas fa-building mr-1" />ParcelGo Team</span>
          </div>
        </div>
      </div>
      <main id="main-content">
        <article className="section">
          <div className="container-lg max-w-3xl mx-auto">
            <p className="text-xl text-slate-600 leading-relaxed mb-8">
              Arriving at your destination only to find your luggage is missing is one of the most frustrating aspects of modern air travel. While airlines are legally responsible for locating and delivering your bags, the internal process can be opaque. Here is what happens behind the scenes and what they won't tell you.
            </p>

            <h2 className="text-2xl font-bold text-slate-900 font-['Poppins'] mt-10 mb-4">The Real Timeline: Delayed vs. Lost</h2>
            <p className="text-slate-600 mb-4">
              A bag is rarely "lost" immediately. For the first **21 days**, airlines classify missing bags as "delayed." During this time, they use internal networks to scan tags and locate the bag. Only after 21 days is the bag officially declared "lost," allowing you to file for full value compensation.
            </p>

            <h2 className="text-2xl font-bold text-slate-900 font-['Poppins'] mt-10 mb-4">What They Don't Tell You About Compensation</h2>
            <p className="text-slate-600 mb-4">
              Airlines won't proactively offer to reimburse you for expensive items inside your bag unless you itemize them and provide receipts. Standard carrier liability has strict limits, which often don't cover the full cost of high-end electronics, designer clothing, or luxury gear.
            </p>

            <h2 className="text-2xl font-bold text-slate-900 font-['Poppins'] mt-10 mb-4">How to Protect Yourself Beforehand</h2>
            <p className="text-slate-600 mb-4">
              Always take photos of your bag's contents before checking it. Consider purchasing a dedicated luggage protection membership like **ParcelGo Assure**, which pays out flat compensations for delayed or lost bags regardless of airline payouts.
            </p>

            <div className="flex justify-center mt-10">
              <a href="https://wa.me/918976323555?text=Airline+lost+my+baggage+need+help" target="_blank" rel="noopener noreferrer" className="btn-whatsapp px-8 py-4 text-lg">
                <i className="fab fa-whatsapp text-xl" /> WhatsApp to Discuss Baggage Recovery
              </a>
            </div>
          </div>
        </article>
      </main>
    </>
  )
}
