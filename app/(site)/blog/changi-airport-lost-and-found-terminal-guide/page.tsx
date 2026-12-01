import AirportAuthorityBridge from '@/components/AirportAuthorityBridge'
import type { Metadata } from 'next'
import Link from 'next/link'

export const metadata: Metadata = {
  title: 'Changi Airport Lost and Found: Terminal 1–4 Desks, Contact & Recovery (2026) | ParcelGo Global',
  description: 'Lost something at Singapore Changi Airport? Official Lost & Found desks across T1, T2, T3, T4 and Jewel, contact info, claim steps, and authorized home courier delivery.',
  alternates: { canonical: 'https://www.parcelgoglobal.com/blog/changi-airport-lost-and-found-terminal-guide' },
  openGraph: { 
    title: 'Changi Airport Lost and Found: Terminal 1–4 Desks, Contact & Recovery (2026) | ParcelGo Global',
    description: 'Official Changi Airport (SIN) Lost & Found contact desks across T1, T2, T3, T4 and Jewel, claim procedure, and 24/7 authorized home delivery.',
    url: 'https://www.parcelgoglobal.com/blog/changi-airport-lost-and-found-terminal-guide' 
  },
}

const blogJsonLd = {
  '@context': 'https://schema.org',
  '@graph': [
    {
      '@type': 'BreadcrumbList',
      itemListElement: [
        { '@type': 'ListItem', position: 1, item: { '@id': 'https://www.parcelgoglobal.com', name: 'Home' } },
        { '@type': 'ListItem', position: 2, item: { '@id': 'https://www.parcelgoglobal.com/blog', name: 'Blog' } },
        { '@type': 'ListItem', position: 3, item: { '@id': 'https://www.parcelgoglobal.com/blog/changi-airport-lost-and-found-terminal-guide', name: 'Changi Airport Lost and Found Guide' } },
      ],
    },
    {
      '@type': 'BlogPosting',
      headline: 'Changi Airport Lost and Found: Terminal 1–4 Desks, Contact & Recovery (2026)',
      url: 'https://www.parcelgoglobal.com/blog/changi-airport-lost-and-found-terminal-guide',
      datePublished: '2026-08-19',
      dateModified: '2026-12-01',
      author: { '@type': 'Person', name: 'ParcelGo Team' },
      publisher: { '@type': 'Organization', name: 'ParcelGo Global', logo: { '@type': 'ImageObject', url: 'https://www.parcelgoglobal.com/logo.svg' } },
    },
    {
      '@type': 'FAQPage',
      mainEntity: [
        {
          '@type': 'Question',
          name: 'Where is the Lost and Found at Singapore Changi Airport?',
          acceptedAnswer: {
            '@type': 'Answer',
            text: 'Changi Airport has Lost & Found counters across Terminals 1, 2, 3, 4, and Jewel Changi Airport. You can also submit an online lost item enquiry through the official Changi Airport Lost & Found portal.',
          },
        },
        {
          '@type': 'Question',
          name: 'Can ParcelGo Global collect and ship my lost item from Changi Airport?',
          acceptedAnswer: {
            '@type': 'Answer',
            text: 'Yes. Once Changi Airport Lost & Found confirms your item is ready for collection, you can authorize ParcelGo Global to pick it up from the terminal desk and deliver it to your doorstep worldwide.',
          },
        },
      ],
    },
  ],
}

export default function BlogChangiPage() {
  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(blogJsonLd) }} />
      <div className="hero-gradient pt-20">
        <div className="container-lg py-16 text-white max-w-4xl mx-auto">
          <div className="text-sm text-blue-300 mb-6">
            <Link href="/" className="hover:text-white transition-colors">Home</Link><span className="mx-2">›</span>
            <Link href="/blog" className="hover:text-white transition-colors">Blog</Link>
          </div>
          <div className="inline-flex items-center gap-2 bg-white/10 border border-white/20 text-xs font-bold px-3 py-1.5 rounded-full mb-6 text-blue-200">✈️ Singapore Changi Airport (SIN)</div>
          <h1 className="text-3xl sm:text-4xl lg:text-5xl font-bold font-['Poppins'] mb-6 leading-tight">Singapore Changi Airport Lost & Found: Complete Terminal 1–4 Guide</h1>
          <div className="flex items-center gap-4 text-sm text-blue-300 flex-wrap">
            <span><i className="far fa-calendar mr-1" />August 19, 2026</span>
            <span>·</span><span><i className="far fa-clock mr-1" />6 min read</span>
            <span>·</span><span>By ParcelGo Team</span>
          </div>
        </div>
      </div>
      <main id="main-content">
        <article className="section">
          <div className="container-lg max-w-3xl mx-auto">
            <AirportAuthorityBridge airportSlug="singapore" airportName="Singapore Changi Airport" iata="SIN" />
            {/* Quick Answer Snippet Box */}
            <div className="bg-blue-50 border border-blue-200 rounded-2xl p-6 mb-10 shadow-xs">
              <h3 className="text-lg font-bold text-blue-900 font-['Poppins'] mb-2 flex items-center gap-2">
                <i className="fas fa-info-circle text-blue-600" /> Quick Summary: How to Claim Lost Property at Changi Airport
              </h3>
              <p className="text-slate-700 text-sm leading-relaxed mb-4">
                <strong>Changi Airport Lost &amp; Found</strong> items found across Terminal 1, 2, 3, 4, or Jewel are centralized in the airport Lost &amp; Found system. If you lost an item, submit an inquiry immediately through Changi&apos;s digital portal or visit the information counters. If you have already boarded your connecting flight or departed Singapore, <strong>ParcelGo Global</strong> can act as your authorized representative to collect the item from Changi and courier it directly to your home address worldwide.
              </p>
              
              <div className="overflow-x-auto">
                <table className="w-full text-xs text-left border-collapse bg-white rounded-xl overflow-hidden border border-blue-100">
                  <thead className="bg-blue-100/60 text-blue-950 font-bold">
                    <tr>
                      <th className="py-2.5 px-3">Location</th>
                      <th className="py-2.5 px-3">Contact Desk</th>
                      <th className="py-2.5 px-3">Operating Hours</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-blue-50 text-slate-700">
                    <tr>
                      <td className="py-2.5 px-3 font-semibold">Terminal 1</td>
                      <td className="py-2.5 px-3">Level 2 Departure Lounge / Info Counter</td>
                      <td className="py-2.5 px-3">24 Hours</td>
                    </tr>
                    <tr>
                      <td className="py-2.5 px-3 font-semibold">Terminal 2</td>
                      <td className="py-2.5 px-3">Level 2 Departure Central</td>
                      <td className="py-2.5 px-3">24 Hours</td>
                    </tr>
                    <tr>
                      <td className="py-2.5 px-3 font-semibold">Terminal 3</td>
                      <td className="py-2.5 px-3">Level 2 Transit Hall (Near Gate A)</td>
                      <td className="py-2.5 px-3">24 Hours</td>
                    </tr>
                    <tr>
                      <td className="py-2.5 px-3 font-semibold">Terminal 4</td>
                      <td className="py-2.5 px-3">Level 2 Departure Lounge Central</td>
                      <td className="py-2.5 px-3">24 Hours</td>
                    </tr>
                    <tr>
                      <td className="py-2.5 px-3 font-semibold">Jewel Changi</td>
                      <td className="py-2.5 px-3">Level 1 Concierge Counter</td>
                      <td className="py-2.5 px-3">10:00 AM – 10:00 PM</td>
                    </tr>
                  </tbody>
                </table>
              </div>

              <div className="mt-4 pt-3 border-t border-blue-200/60 flex flex-wrap items-center justify-between gap-3 text-xs">
                <span className="text-slate-600">Left Singapore without your item?</span>
                <Link href="/airports/singapore" className="inline-flex items-center gap-1.5 font-bold text-blue-700 hover:text-blue-900 bg-white border border-blue-200 px-3 py-1.5 rounded-lg transition-colors">
                  <span>Authorize ParcelGo Changi Airport Pickup &amp; Delivery</span>
                  <i className="fas fa-arrow-right text-[10px]" />
                </Link>
              </div>
            </div>

            <p className="text-xl text-slate-600 leading-relaxed mb-8">
              Changi is one of the busiest, most sprawling airports in the world — four terminals plus Jewel Changi, connected by trains and walkways, moving tens of millions of passengers a year. Losing something here isn&apos;t rare, and finding it again depends entirely on knowing which terminal to start with and how Changi&apos;s lost and found process actually works.
            </p>

            <h2 className="text-2xl font-bold text-slate-900 font-['Poppins'] mt-10 mb-4">Changi&apos;s Lost & Found Structure</h2>
            <p className="text-slate-600 leading-relaxed mb-6">
              Changi Airport&apos;s lost and found operation is managed centrally, with reporting and collection processes that span all four terminals plus Jewel. Because passengers frequently transit between terminals via the Skytrain, an item lost near a gate in one terminal can genuinely end up logged at a different terminal&apos;s counter after airport staff process it — which is the single biggest source of confusion for people searching &quot;changi airport lost and found terminal 1&quot; versus &quot;terminal 3.&quot;
            </p>

            <h2 className="text-2xl font-bold text-slate-900 font-['Poppins'] mt-10 mb-4">Terminal-by-Terminal: What to Expect</h2>
            <div className="space-y-4 mb-8">
              <p className="text-slate-600 leading-relaxed">
                <strong>Terminal 1</strong> handles a significant share of Changi&apos;s international arrivals and departures. Items lost in T1&apos;s departure/transit areas or on aircraft are typically first logged with the airline or ground handler operating that flight, then routed to the terminal&apos;s lost property function if unclaimed.
              </p>
              <p className="text-slate-600 leading-relaxed">
                <strong>Terminal 2</strong> operates similarly, with items lost in shared retail or dining areas typically logged by airport staff or the relevant retail outlet before being centralized.
              </p>
              <p className="text-slate-600 leading-relaxed">
                <strong>Terminal 3</strong> is one of Changi&apos;s largest terminals by footprint, and its lost and found queries are consistently among the highest-volume searches — likely reflecting both its size and passenger volume.
              </p>
              <p className="text-slate-600 leading-relaxed">
                <strong>Terminal 4</strong> is Changi&apos;s newer, more compact terminal, generally handling a narrower set of airlines, with its own local lost property handling before items are centralized.
              </p>
              <p className="text-slate-600 leading-relaxed">
                <strong>Jewel Changi</strong>, the mixed-use retail and attraction complex connected to T1, has its own lost and found process for items lost within Jewel itself (as opposed to airside within a terminal), since Jewel sits outside the immigration-controlled area.
              </p>
            </div>

            <h2 className="text-2xl font-bold text-slate-900 font-['Poppins'] mt-10 mb-4">What To Do the Moment You Realize Something Is Missing</h2>
            <div className="space-y-3 mb-8">
              {[
                'Identify where you last had it — a specific gate, lounge, restaurant, or the aircraft itself changes which channel you should report to first.',
                'If it was lost onboard a flight or at the gate, report to the airline first — most items lost in the boarding process are logged by ground staff before reaching the general terminal lost property desk.',
                'If it was lost in a public terminal area (departure hall, arrival hall, retail zone), report directly through Changi&apos;s official lost and found reporting channel, which covers all terminals centrally.',
                'Keep your reference number. Whatever confirmation or case number you receive when reporting is what you&apos;ll need for any follow-up.',
              ].map((step, i) => (
                <div key={i} className="flex gap-3 items-start">
                  <span className="w-7 h-7 rounded-full bg-blue-700 text-white text-sm font-bold flex items-center justify-center flex-shrink-0 mt-0.5">{i + 1}</span>
                  <p className="text-slate-700 text-sm leading-relaxed">{step}</p>
                </div>
              ))}
            </div>

            <div className="bg-blue-50 border border-blue-100 rounded-2xl p-6 mb-8">
              <p className="text-slate-700 text-sm leading-relaxed mb-0">
                For the most current official contact numbers, email addresses, and counter locations, always verify directly through Changi Airport&apos;s official website, since terminal operations and contact channels can change without much public notice.
              </p>
            </div>

            <h2 className="text-2xl font-bold text-slate-900 font-['Poppins'] mt-10 mb-4">Once Your Item Is Found — The Part Most Guides Skip</h2>
            <p className="text-slate-600 leading-relaxed mb-6">
              Finding out Changi has your item is only half the problem if you&apos;ve already left Singapore. Airports generally hold items for a limited period, and traveling back to collect something in person often isn&apos;t realistic.
            </p>
            <p className="text-slate-600 leading-relaxed mb-6">
              This is where we come in. ParcelGo&apos;s Airport Lost &amp; Found recovery service is built specifically for this gap — once your item is located and released by Changi&apos;s lost property office, we coordinate collection and ship it directly to your address, anywhere in the world, so you don&apos;t have to fly back for a phone charger or a jacket.
            </p>

            <div className="bg-gradient-to-br from-blue-700 to-slate-900 rounded-3xl p-8 text-white text-center mt-10">
              <h3 className="text-2xl font-bold font-['Poppins'] mb-3">Lost Something at Changi Airport?</h3>
              <p className="text-blue-200 mb-6">If you&apos;ve confirmed Changi has your item and need it shipped to you, reach out to us and we&apos;ll take it from there.</p>
              <div className="flex flex-col sm:flex-row gap-4 justify-center items-center">
                <a href="https://wa.me/918976323555?text=I+lost+an+item+at+Changi+Airport+(SIN)" target="_blank" rel="noopener noreferrer" className="btn-whatsapp text-base px-8 py-4 w-full sm:w-auto">
                  <i className="fab fa-whatsapp text-xl mr-2" /> WhatsApp +91 89763 23555
                </a>
                <a href="mailto:corporate@parcelgoglobal.com?subject=Changi%20Airport%20Lost%20and%20Found%20Recovery" className="bg-white/10 hover:bg-white/20 text-white font-semibold px-8 py-4 rounded-full border border-white/20 transition-all w-full sm:w-auto">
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
