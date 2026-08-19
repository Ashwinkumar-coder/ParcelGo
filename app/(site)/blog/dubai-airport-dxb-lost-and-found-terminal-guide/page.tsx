import type { Metadata } from 'next'
import Link from 'next/link'

export const metadata: Metadata = {
  title: 'Dubai International Airport (DXB) Lost & Found: Terminal 1, 2 & 3 Guide | ParcelGo Global',
  description: 'A terminal-by-terminal guide to reporting a lost item at Dubai International Airport (DXB) and getting it recovered and shipped to you.',
  alternates: { canonical: 'https://www.parcelgoglobal.com/blog/dubai-airport-dxb-lost-and-found-terminal-guide' },
  openGraph: { url: 'https://www.parcelgoglobal.com/blog/dubai-airport-dxb-lost-and-found-terminal-guide' },
}

const blogJsonLd = {
  '@context': 'https://schema.org',
  '@type': 'BlogPosting',
  headline: 'Dubai International Airport (DXB) Lost & Found: Terminal 1, 2 & 3 Guide',
  url: 'https://www.parcelgoglobal.com/blog/dubai-airport-dxb-lost-and-found-terminal-guide',
  datePublished: '2026-08-19',
  dateModified: '2026-08-19',
  author: { '@type': 'Person', name: 'ParcelGo Team' },
  publisher: { '@type': 'Organization', name: 'ParcelGo Global', logo: { '@type': 'ImageObject', url: 'https://www.parcelgoglobal.com/logo.svg' } },
}

export default function BlogDubaiPage() {
  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(blogJsonLd) }} />
      <div className="hero-gradient pt-20">
        <div className="container-lg py-16 text-white max-w-4xl mx-auto">
          <div className="text-sm text-blue-300 mb-6">
            <Link href="/" className="hover:text-white transition-colors">Home</Link><span className="mx-2">›</span>
            <Link href="/blog" className="hover:text-white transition-colors">Blog</Link>
          </div>
          <div className="inline-flex items-center gap-2 bg-white/10 border border-white/20 text-xs font-bold px-3 py-1.5 rounded-full mb-6 text-blue-200">✈️ Dubai International Airport (DXB)</div>
          <h1 className="text-3xl sm:text-4xl lg:text-5xl font-bold font-['Poppins'] mb-6 leading-tight">Dubai International Airport (DXB) Lost & Found: Terminal 1, 2 & 3 Guide</h1>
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
            <p className="text-xl text-slate-600 leading-relaxed mb-8">
              Dubai International (DXB) is one of the busiest international hubs anywhere, spread across three terminals with very different airline mixes — which is exactly why &quot;where do I even start looking&quot; is the first question anyone loses something at DXB ends up asking.
            </p>

            <h2 className="text-2xl font-bold text-slate-900 font-['Poppins'] mt-10 mb-4">Why Terminal Matters More at DXB Than Most Airports</h2>
            <p className="text-slate-600 leading-relaxed mb-6">
              Unlike airports where most airlines share common terminals, DXB&apos;s three terminals are largely segregated by airline group, meaning the terminal you flew through is almost always where your item&apos;s report needs to start. Getting the terminal wrong at DXB doesn&apos;t just slow things down — it can mean your query never reaches the right desk at all.
            </p>

            <h2 className="text-2xl font-bold text-slate-900 font-['Poppins'] mt-10 mb-4">Terminal-by-Terminal Breakdown</h2>
            <div className="space-y-4 mb-8">
              <p className="text-slate-600 leading-relaxed">
                <strong>Terminal 1</strong> handles a broad mix of international carriers. Items lost in T1&apos;s departure or arrival halls, or left behind at a gate, are generally first logged by the ground handling team for that flight before being centralized into DXB&apos;s lost and found system.
              </p>
              <p className="text-slate-600 leading-relaxed">
                <strong>Terminal 2</strong> primarily serves a different set of carriers, largely focused on regional and budget operations. Its lost and found process runs on the same principle — item location and the operating airline both determine the fastest reporting path.
              </p>
              <p className="text-slate-600 leading-relaxed">
                <strong>Terminal 3</strong> is DXB&apos;s largest and most complex terminal, and unsurprisingly generates the highest volume of lost-and-found search activity. Given its scale, being specific about concourse and gate when reporting a lost item measurably speeds up the search.
              </p>
            </div>

            <h2 className="text-2xl font-bold text-slate-900 font-['Poppins'] mt-10 mb-4">What To Do</h2>
            <div className="space-y-3 mb-8">
              {[
                'Confirm your terminal from your boarding pass or itinerary — DXB&apos;s lost and found process is terminal-specific, not centralized in the way some airports are.',
                'Report onboard or gate losses to your airline first. Cabin crew and gate staff typically log these before items reach a general lost property desk.',
                'Report public-area losses (security, retail, lounges) directly to DXB&apos;s lost and found channel for the relevant terminal.',
                'Get a case or reference number for any report you file — it&apos;s what you&apos;ll need for all follow-up communication.',
              ].map((step, i) => (
                <div key={i} className="flex gap-3 items-start">
                  <span className="w-7 h-7 rounded-full bg-blue-700 text-white text-sm font-bold flex items-center justify-center flex-shrink-0 mt-0.5">{i + 1}</span>
                  <p className="text-slate-700 text-sm leading-relaxed">{step}</p>
                </div>
              ))}
            </div>

            <div className="bg-blue-50 border border-blue-100 rounded-2xl p-6 mb-8">
              <p className="text-slate-700 text-sm leading-relaxed mb-0">
                Contact numbers, email addresses, and exact counter locations change periodically, so always confirm current details through Dubai Airports&apos; official website rather than relying on a number found elsewhere online.
              </p>
            </div>

            <h2 className="text-2xl font-bold text-slate-900 font-['Poppins'] mt-10 mb-4">If You&apos;ve Already Left Dubai</h2>
            <p className="text-slate-600 leading-relaxed mb-6">
              Most international travelers who lose something at DXB have already boarded their onward or return flight by the time the item turns up. Flying back to Dubai to collect a laptop charger or a jacket rarely makes sense — and that&apos;s the specific problem our Airport Lost &amp; Found recovery service solves.
            </p>
            <p className="text-slate-600 leading-relaxed mb-6">
              Once your item has been located and released by DXB&apos;s lost property office, ParcelGo coordinates collection and ships it directly to your address, wherever you are.
            </p>

            <div className="bg-gradient-to-br from-blue-700 to-slate-900 rounded-3xl p-8 text-white text-center mt-10">
              <h3 className="text-2xl font-bold font-['Poppins'] mb-3">Recover Your Lost Items from DXB</h3>
              <p className="text-blue-200 mb-6">Once you&apos;ve confirmed the item has been found, reach out to us and we&apos;ll manage the retrieval and delivery.</p>
              <div className="flex flex-col sm:flex-row gap-4 justify-center items-center">
                <a href="https://wa.me/918976323555?text=I+lost+an+item+at+Dubai+Airport+(DXB)" target="_blank" rel="noopener noreferrer" className="btn-whatsapp text-base px-8 py-4 w-full sm:w-auto">
                  <i className="fab fa-whatsapp text-xl mr-2" /> WhatsApp +91 89763 23555
                </a>
                <a href="mailto:corporate@parcelgoglobal.com?subject=Dubai%20Airport%20Lost%20and%20Found%20Recovery" className="bg-white/10 hover:bg-white/20 text-white font-semibold px-8 py-4 rounded-full border border-white/20 transition-all w-full sm:w-auto">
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
