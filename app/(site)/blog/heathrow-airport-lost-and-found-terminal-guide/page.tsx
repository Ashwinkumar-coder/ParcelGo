import AirportAuthorityBridge from '@/components/AirportAuthorityBridge'
import type { Metadata } from 'next'
import Link from 'next/link'

export const metadata: Metadata = {
  title: 'London Heathrow Lost & Found: Terminal 2, 3, 4 & 5 Guide | ParcelGo Global',
  description: 'A complete terminal-by-terminal guide to reporting and recovering a lost item at London Heathrow Airport, across T2, T3, T4 and T5.',
  alternates: { canonical: 'https://www.parcelgoglobal.com/blog/heathrow-airport-lost-and-found-terminal-guide' },
  openGraph: { url: 'https://www.parcelgoglobal.com/blog/heathrow-airport-lost-and-found-terminal-guide' },
}

const blogJsonLd = {
  '@context': 'https://schema.org',
  '@type': 'BlogPosting',
  headline: 'London Heathrow Lost & Found: Terminal 2, 3, 4 & 5 Guide',
  url: 'https://www.parcelgoglobal.com/blog/heathrow-airport-lost-and-found-terminal-guide',
  datePublished: '2026-08-19',
  dateModified: '2026-08-19',
  author: { '@type': 'Person', name: 'ParcelGo Team' },
  publisher: { '@type': 'Organization', name: 'ParcelGo Global', logo: { '@type': 'ImageObject', url: 'https://www.parcelgoglobal.com/logo.svg' } },
}

export default function BlogHeathrowPage() {
  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(blogJsonLd) }} />
      <div className="hero-gradient pt-20">
        <div className="container-lg py-16 text-white max-w-4xl mx-auto">
          <div className="text-sm text-blue-300 mb-6">
            <Link href="/" className="hover:text-white transition-colors">Home</Link><span className="mx-2">›</span>
            <Link href="/blog" className="hover:text-white transition-colors">Blog</Link>
          </div>
          <div className="inline-flex items-center gap-2 bg-white/10 border border-white/20 text-xs font-bold px-3 py-1.5 rounded-full mb-6 text-blue-200">✈️ London Heathrow Airport (LHR)</div>
          <h1 className="text-3xl sm:text-4xl lg:text-5xl font-bold font-['Poppins'] mb-6 leading-tight">London Heathrow Lost & Found: Terminal 2, 3, 4 & 5 Guide</h1>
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
            <AirportAuthorityBridge airportSlug="london-heathrow" airportName="London Heathrow Airport" iata="LHR" />
            <p className="text-xl text-slate-600 leading-relaxed mb-8">
              Heathrow is one of the world&apos;s busiest international hubs, and its lost and found process is split across four active terminals, each with a different mix of airlines and a different internal process. If something went missing at Heathrow, the terminal you passed through matters from the very first step.
            </p>

            <h2 className="text-2xl font-bold text-slate-900 font-['Poppins'] mt-10 mb-4">Terminal-by-Terminal Overview</h2>
            <div className="space-y-4 mb-8">
              <p className="text-slate-600 leading-relaxed">
                <strong>Terminal 2</strong> hosts a broad mix of Star Alliance and other international carriers. Items lost in T2&apos;s departure hall, security area, or at the gate are typically first logged by the airline&apos;s ground staff before being routed to Heathrow&apos;s centralized lost property process if unclaimed.
              </p>
              <p className="text-slate-600 leading-relaxed">
                <strong>Terminal 3</strong> handles a significant volume of long-haul international traffic. Its sheer size means specifying the exact area — departure lounge, arrivals, a specific retail unit — substantially narrows the search.
              </p>
              <p className="text-slate-600 leading-relaxed">
                <strong>Terminal 4</strong> serves a distinct set of carriers, largely from the SkyTeam alliance and other international operators, and its lost and found process follows the same terminal-first logic as the rest of Heathrow.
              </p>
              <p className="text-slate-600 leading-relaxed">
                <strong>Terminal 5</strong> is a large, self-contained terminal used primarily by British Airways and its partners. Given its scale and passenger volume, T5 alone accounts for a substantial share of Heathrow&apos;s total lost-and-found search activity.
              </p>
            </div>

            <h2 className="text-2xl font-bold text-slate-900 font-['Poppins'] mt-10 mb-4">How Heathrow&apos;s Process Generally Works</h2>
            <div className="space-y-3 mb-8">
              {[
                'Onboard or gate items are typically first reported to the airline you flew, since cabin and gate crew log these before they reach a general lost property desk.',
                'Items lost in public terminal areas — security, retail, lounges, toilets — are usually reported through Heathrow&apos;s centralized lost property service, which covers all terminals but requires you to specify which one.',
                'Heathrow Express and rail-side losses are handled separately from airport terminal lost property, since the Heathrow Express operates its own lost property process.',
                'Keep any reference number issued at the time of your report — it&apos;s required for any status check or follow-up.',
              ].map((step, i) => (
                <div key={i} className="flex gap-3 items-start">
                  <span className="w-7 h-7 rounded-full bg-blue-700 text-white text-sm font-bold flex items-center justify-center flex-shrink-0 mt-0.5">{i + 1}</span>
                  <p className="text-slate-700 text-sm leading-relaxed">{step}</p>
                </div>
              ))}
            </div>

            <div className="bg-blue-50 border border-blue-100 rounded-2xl p-6 mb-8">
              <p className="text-slate-700 text-sm leading-relaxed mb-0">
                Contact details, office hours, and exact reporting channels can change, so always verify current information directly through Heathrow&apos;s official website rather than a number found through search.
              </p>
            </div>

            <h2 className="text-2xl font-bold text-slate-900 font-['Poppins'] mt-10 mb-4">The Part That Matters If You&apos;ve Already Flown Out</h2>
            <p className="text-slate-600 leading-relaxed mb-6">
              For international travelers, the realistic scenario is rarely &quot;go back to the terminal and collect it in person&quot; — by the time an item is located, you&apos;re usually already home, possibly on another continent entirely.
            </p>
            <p className="text-slate-600 leading-relaxed mb-6">
              That&apos;s exactly the gap ParcelGo&apos;s Airport Lost &amp; Found recovery service is built to close. Once Heathrow&apos;s lost property office has located and released your item, we coordinate its collection and ship it directly to your address, anywhere in the world.
            </p>

            <div className="bg-gradient-to-br from-blue-700 to-slate-900 rounded-3xl p-8 text-white text-center mt-10">
              <h3 className="text-2xl font-bold font-['Poppins'] mb-3">Get Your Heathrow Lost Property Shipped Home</h3>
              <p className="text-blue-200 mb-6">Reach out to us once your item has been confirmed found, and we&apos;ll manage the recovery and shipping from there.</p>
              <div className="flex flex-col sm:flex-row gap-4 justify-center items-center">
                <a href="https://wa.me/918976323555?text=I+lost+an+item+at+London+Heathrow+Airport+(LHR)" target="_blank" rel="noopener noreferrer" className="btn-whatsapp text-base px-8 py-4 w-full sm:w-auto">
                  <i className="fab fa-whatsapp text-xl mr-2" /> WhatsApp +91 89763 23555
                </a>
                <a href="mailto:corporate@parcelgoglobal.com?subject=Heathrow%20Airport%20Lost%20and%20Found%20Recovery" className="bg-white/10 hover:bg-white/20 text-white font-semibold px-8 py-4 rounded-full border border-white/20 transition-all w-full sm:w-auto">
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
