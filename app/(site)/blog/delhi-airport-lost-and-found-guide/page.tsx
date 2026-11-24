import AirportAuthorityBridge from '@/components/AirportAuthorityBridge'
import type { Metadata } from 'next'
import Link from 'next/link'
import FaqAccordion from '@/components/FaqAccordion'
export const metadata: Metadata = {
  title: 'Delhi Airport Lost and Found: Complete Guide 2026 | ParcelGo Global',
  description: 'Lost something at Delhi Indira Gandhi International Airport (DEL/IGI)? Here\'s exactly how to report, recover, and get your item delivered anywhere — with ParcelGo Global.',
  alternates: { canonical: 'https://www.parcelgoglobal.com/blog/delhi-airport-lost-and-found-guide' },
  openGraph: { url: 'https://www.parcelgoglobal.com/blog/delhi-airport-lost-and-found-guide' },
}

const blogJsonLd = {
  '@context': 'https://schema.org',
  '@graph': [
    {
      '@type': 'BlogPosting',
      headline: 'Delhi Airport Lost and Found — Complete Guide 2026',
      url: 'https://www.parcelgoglobal.com/blog/delhi-airport-lost-and-found-guide',
      datePublished: '2026-04-01',
      dateModified: '2026-04-02',
      author: { '@type': 'Organization', name: 'ParcelGo Global' },
      publisher: { '@type': 'Organization', name: 'ParcelGo Global', logo: { '@type': 'ImageObject', url: 'https://www.parcelgoglobal.com/logo.svg' } },
      description: 'Step-by-step guide to recovering lost items from Delhi Indira Gandhi International Airport (IGI).',
    },
    {
      '@type': 'FAQPage',
      mainEntity: [
        { '@type': 'Question', name: 'What is the phone number for Delhi Airport Lost and Found?', acceptedAnswer: { '@type': 'Answer', text: 'Delhi IGI Airport Lost and Found can be contacted at +91 124 337 6000 (DIAL terminal helpdesk). Or contact ParcelGo Global at +91 89763 23555.' } },
        { '@type': 'Question', name: 'How long does Delhi airport hold lost items?', acceptedAnswer: { '@type': 'Answer', text: 'Delhi IGI Airport typically holds unclaimed lost items for 90 days. After this period, items may be auctioned or disposed of. Act immediately.' } },
        { '@type': 'Question', name: 'Does Delhi airport (IGI) deliver or courier lost items?', acceptedAnswer: { '@type': 'Answer', text: 'No. Delhi IGI Airport does NOT courier or post lost items to passengers. Items must be collected in person or via an authorized representative. ParcelGo Global collects on your behalf.' } },
        { '@type': 'Question', name: 'Which terminal at Delhi airport handles lost and found?', acceptedAnswer: { '@type': 'Answer', text: 'Delhi IGI Airport has 3 terminals: T1 (domestic — IndiGo, SpiceJet), T2 (domestic — Air India, Vistara), T3 (international and major domestic airlines). Report to the terminal where you lost the item.' } },
      ],
    },
  ],
}

export default function BlogDelhiGuidePage() {
  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(blogJsonLd) }} />

      {/* Urgency Banner */}
      <div className="bg-amber-500 text-slate-900 py-3 px-4 mt-20">
        <div className="container-lg flex items-center justify-between gap-4 flex-wrap">
          <p className="text-sm font-bold">⏰ <strong>Act Fast:</strong> Delhi airport holds lost items for only 90 days — after which they may be auctioned or destroyed.</p>
          <a href="https://wa.me/918976323555?text=I+lost+an+item+at+Delhi+airport+and+need+help" target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-2 bg-slate-900 text-white text-xs font-bold px-4 py-2 rounded-lg whitespace-nowrap flex-shrink-0">
            <i className="fab fa-whatsapp text-[#25D366]" /> Get Help Now
          </a>
        </div>
      </div>

      {/* Hero */}
      <div className="hero-gradient">
        <div className="container-lg py-16 text-white max-w-4xl mx-auto">
          <div className="text-sm text-blue-300 mb-6">
            <Link href="/" className="hover:text-white transition-colors">Home</Link>
            <span className="mx-2">›</span>
            <Link href="/blog" className="hover:text-white transition-colors">Blog</Link>
            <span className="mx-2">›</span>
            <span>Delhi Airport Lost & Found Guide</span>
          </div>
          <div className="inline-flex items-center gap-2 bg-white/10 border border-white/20 text-xs font-bold px-3 py-1.5 rounded-full mb-6 text-blue-200">✈️ Airport Guide — DEL / IGI</div>
          <h1 className="text-3xl sm:text-4xl lg:text-5xl font-bold font-['Poppins'] mb-6 leading-tight">
            Delhi Airport Lost and Found<br />Complete Guide 2026
          </h1>
          <p className="text-blue-100 text-lg max-w-2xl mb-6 leading-relaxed">Lost your bag, passport, phone, or valuables at Delhi Indira Gandhi International Airport? Here&apos;s exactly what to do — step by step.</p>
          <div className="flex items-center gap-4 text-sm text-blue-300 flex-wrap">
            <span><i className="far fa-calendar-alt mr-1" />April 1, 2026</span>
            <span>·</span>
            <span><i className="far fa-clock mr-1" />8 min read</span>
            <span>·</span>
            <span><i className="fas fa-plane mr-1" />Delhi IGI Airport (DEL)</span>
          </div>
        </div>
      </div>

      <main id="main-content">
        {/* Quick Action CTA */}
        <div className="bg-amber-50 border-y-2 border-amber-400 py-4">
          <div className="container-lg flex items-center gap-4 flex-wrap justify-center">
            <div className="text-2xl">🚨</div>
            <div>
              <strong className="text-amber-900">Already reported to Delhi airport?</strong>
              <span className="text-amber-800 ml-1">Skip the wait — ParcelGo Global collects and delivers your item anywhere in India or worldwide.</span>
            </div>
            <a href="https://wa.me/918976323555?text=I+lost+an+item+at+Delhi+IGI+airport" target="_blank" rel="noopener noreferrer" className="btn-whatsapp flex-shrink-0">
              <i className="fab fa-whatsapp" /> WhatsApp +91 89763 23555
            </a>
          </div>
        </div>

        <article className="section">
          <div className="container-lg max-w-3xl mx-auto">
            <AirportAuthorityBridge airportSlug="delhi" airportName="Delhi Indira Gandhi Airport" iata="DEL" />

            {/* Table of Contents */}
            <div className="bg-slate-50 border border-slate-200 rounded-2xl p-6 mb-10">
              <h2 className="text-sm font-bold text-slate-900 mb-3 uppercase tracking-wide">Table of Contents</h2>
              <ol className="space-y-1.5 text-sm text-slate-600">
                {['About Delhi IGI Airport Lost & Found', 'Step-by-Step Recovery Process', 'Official Contact Numbers & Locations', 'Which Terminal? T1, T2, or T3?', 'How Long Does Delhi Airport Hold Lost Items?', 'Sending Someone to Collect on Your Behalf', 'How ParcelGo Global Helps', 'Frequently Asked Questions'].map((item, i) => (
                  <li key={i}><span className="text-blue-600 font-semibold mr-2">{i + 1}.</span>{item}</li>
                ))}
              </ol>
            </div>

            <h2 className="text-2xl font-bold text-slate-900 font-['Poppins'] mt-10 mb-4">About Delhi IGI Airport Lost & Found</h2>
            <p className="text-slate-600 leading-relaxed mb-4">Indira Gandhi International Airport (IATA: DEL) is India&apos;s busiest airport — handling over 70 million passengers a year across three terminals. With that volume comes an unfortunate but common problem: lost and forgotten items.</p>
            <p className="text-slate-600 mb-3">Items are commonly lost at:</p>
            <ul className="space-y-2 mb-6">
              {['Security screening checkpoints (laptops, belts, watches)', 'Boarding gates and departure lounges (phones, chargers, jackets)', 'Aircraft cabins (headphones, bags, passports)', 'Baggage claim carousels (luggage, handbags)', 'Taxi & metro connections (wallets, phones)'].map(item => (
                <li key={item} className="flex items-start gap-2 text-slate-700 text-sm">
                  <i className="fas fa-circle text-[6px] text-slate-400 mt-2 flex-shrink-0" /> {item}
                </li>
              ))}
            </ul>
            <p className="text-slate-600 mb-8">The good news: Delhi IGI&apos;s Lost & Found team is well-organized and recovery is possible — <strong>if you act quickly</strong>.</p>

            <h2 className="text-2xl font-bold text-slate-900 font-['Poppins'] mt-10 mb-6">Step-by-Step Recovery Process</h2>
            <div className="space-y-4 mb-8">
              {[
                { color: 'border-green-500 bg-green-50', num: '1', numColor: 'text-green-600', title: 'Report immediately', desc: 'Go to (or call) the Lost & Found desk at your terminal before leaving the airport. The sooner you report, the better the chance of recovery.' },
                { color: 'border-blue-500 bg-blue-50', num: '2', numColor: 'text-blue-600', title: 'File a Property Irregularity Report (PIR)', desc: 'For items lost in the aircraft or at baggage claim, file a PIR with your airline. For items lost in the terminal, file with the airport Lost & Found desk.' },
                { color: 'border-amber-500 bg-amber-50', num: '3', numColor: 'text-amber-600', title: 'Get a reference / case number', desc: "Always get a reference number — this is essential for follow-ups and, if you are using ParcelGo Global as your authorized agent, we'll need this number." },
                { color: 'border-violet-500 bg-violet-50', num: '4', numColor: 'text-violet-600', title: 'Arrange collection', desc: "If you're in Delhi — collect in person with your ID and reference number. If you're outside Delhi or have already left India — contact ParcelGo Global to act as your authorized representative." },
                { color: 'border-rose-500 bg-rose-50', num: '5', numColor: 'text-rose-600', title: 'Get your item delivered', desc: 'ParcelGo Global ships your recovered item to your home address — anywhere in India (1–3 days) or internationally (3–7 days via express courier).' },
              ].map(s => (
                <div key={s.num} className={`flex gap-4 p-4 ${s.color} border-l-4 rounded-r-2xl`}>
                  <div className={`text-2xl font-extrabold ${s.numColor} flex-shrink-0 font-['Poppins']`}>{s.num}</div>
                  <div>
                    <strong className="text-slate-900">{s.title}</strong>
                    <p className="text-slate-600 text-sm mt-1">{s.desc}</p>
                  </div>
                </div>
              ))}
            </div>

            <h2 className="text-2xl font-bold text-slate-900 font-['Poppins'] mt-10 mb-4">Official Contact Numbers & Locations</h2>
            <div className="overflow-x-auto mb-8">
              <table className="w-full border-collapse text-sm">
                <thead>
                  <tr className="bg-blue-900 text-white">
                    <th className="px-4 py-3 text-left rounded-tl-xl">Office / Desk</th>
                    <th className="px-4 py-3 text-left">Location</th>
                    <th className="px-4 py-3 text-left rounded-tr-xl">Contact</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-slate-100">
                  <tr className="bg-slate-50"><td className="px-4 py-3 font-semibold">DIAL Helpdesk</td><td className="px-4 py-3">All Terminals</td><td className="px-4 py-3"><a href="tel:+911124337600" className="text-blue-600">+91 124 337 6000</a></td></tr>
                  <tr><td className="px-4 py-3 font-semibold">T3 Lost & Found Desk</td><td className="px-4 py-3">Arrivals Level, T3</td><td className="px-4 py-3 text-slate-400">Through DIAL helpdesk</td></tr>
                  <tr className="bg-slate-50"><td className="px-4 py-3 font-semibold">CISF (Security)</td><td className="px-4 py-3">Security checkpoints</td><td className="px-4 py-3 text-slate-400">Via terminal info desk</td></tr>
                  <tr><td className="px-4 py-3 font-semibold">IndiGo Lost & Found</td><td className="px-4 py-3">Airline counter, T1/T2</td><td className="px-4 py-3"><a href="tel:+918001800838" className="text-blue-600">1800 180 0838</a></td></tr>
                  <tr className="bg-slate-50"><td className="px-4 py-3 font-semibold">Air India Lost & Found</td><td className="px-4 py-3">Airline counter, T2/T3</td><td className="px-4 py-3"><a href="tel:+911139321000" className="text-blue-600">+91 11 3932 1000</a></td></tr>
                  <tr><td className="px-4 py-3 font-bold text-[#25D366]">ParcelGo Global (Collection & Delivery)</td><td className="px-4 py-3">Mumbai HQ — All terminals</td><td className="px-4 py-3"><a href="https://wa.me/918976323555" target="_blank" rel="noopener noreferrer" className="font-bold text-[#25D366]"><i className="fab fa-whatsapp" /> +91 89763 23555</a></td></tr>
                </tbody>
              </table>
            </div>

            <h2 className="text-2xl font-bold text-slate-900 font-['Poppins'] mt-10 mb-4">Which Terminal? T1, T2, or T3?</h2>
            <div className="grid sm:grid-cols-3 gap-4 mb-8">
              {[
                { emoji: '🛫', label: 'Terminal 1 (T1)', desc: 'Domestic flights — IndiGo, SpiceJet', highlight: false },
                { emoji: '🛬', label: 'Terminal 2 (T2)', desc: 'Domestic — Air India, Vistara', highlight: false },
                { emoji: '🌏', label: 'Terminal 3 (T3)', desc: 'All international flights & major domestic airlines. Largest terminal — most items found here.', highlight: true },
              ].map(t => (
                <div key={t.label} className={`text-center p-5 rounded-2xl border-2 ${t.highlight ? 'border-blue-600 bg-blue-50' : 'border-slate-200'}`}>
                  <div className="text-3xl mb-2">{t.emoji}</div>
                  <strong className="text-blue-900 font-bold block mb-2 font-['Poppins']">{t.label}</strong>
                  <p className="text-sm text-slate-500">{t.desc}</p>
                </div>
              ))}
            </div>

            <h2 className="text-2xl font-bold text-slate-900 font-['Poppins'] mt-10 mb-4">How Long Does Delhi Airport Hold Lost Items?</h2>
            <div className="bg-red-50 border border-red-200 rounded-2xl p-5 mb-6">
              <p className="font-bold text-red-700"><i className="fas fa-exclamation-triangle mr-2" />Delhi IGI Airport typically holds unclaimed lost items for <strong>90 days</strong>. After this, items may be auctioned or disposed of. <strong>Do not delay.</strong></p>
            </div>
            <div className="overflow-x-auto mb-8">
              <table className="w-full border-collapse text-sm">
                <thead><tr className="bg-slate-800 text-white"><th className="px-4 py-3 text-left">Item Type</th><th className="px-4 py-3 text-left">Held by</th><th className="px-4 py-3 text-left">Hold Period</th></tr></thead>
                <tbody className="divide-y divide-slate-100">
                  <tr className="bg-slate-50"><td className="px-4 py-3">Items found in terminal</td><td className="px-4 py-3">DIAL</td><td className="px-4 py-3 font-bold text-red-600">90 days</td></tr>
                  <tr><td className="px-4 py-3">Items left on aircraft</td><td className="px-4 py-3">Airline Lost & Found</td><td className="px-4 py-3 font-bold text-red-600">30–90 days</td></tr>
                  <tr className="bg-slate-50"><td className="px-4 py-3">Items left at security</td><td className="px-4 py-3">CISF security office</td><td className="px-4 py-3 font-bold text-red-600">30–60 days</td></tr>
                  <tr><td className="px-4 py-3">Passports / Government IDs</td><td className="px-4 py-3">DIAL / Immigration</td><td className="px-4 py-3 font-bold text-green-600">Held indefinitely</td></tr>
                </tbody>
              </table>
            </div>

            <h2 className="text-2xl font-bold text-slate-900 font-['Poppins'] mt-10 mb-4">How ParcelGo Global Helps</h2>
            <div className="grid sm:grid-cols-2 gap-4 mb-8">
              {[
                { emoji: '📱', title: '1. WhatsApp Us', desc: 'Share your airport, lost item details, and reference number' },
                { emoji: '📋', title: '2. We Get Authorization', desc: 'We prepare and send you an authorization letter template' },
                { emoji: '✈️', title: '3. We Collect', desc: 'Our agent visits Delhi airport and collects your item' },
                { emoji: '📦', title: '4. We Deliver', desc: 'Delivered to your home — India in 1–3 days, worldwide in 3–7' },
              ].map(s => (
                <div key={s.title} className="card text-center">
                  <div className="text-4xl mb-3">{s.emoji}</div>
                  <strong className="font-['Poppins'] text-slate-900 block mb-1">{s.title}</strong>
                  <p className="text-sm text-slate-500">{s.desc}</p>
                </div>
              ))}
            </div>
            <div className="my-10 bg-slate-50 p-6 rounded-3xl border border-slate-100 shadow-sm">
              <h3 className="text-xl font-bold text-slate-900 font-['Poppins'] mb-2 flex items-center gap-2">
                <i className="fab fa-youtube text-red-600 text-lg" /> Delhi Airport Recovery Case Study
              </h3>
              <p className="text-sm text-slate-600 mb-6">
                Watch a customer&apos;s real story of how her laptop, iPad, and travel documents were left behind at Delhi Airport, recovered by our team, and delivered safely to her home in the United Kingdom:
              </p>
              <div className="relative aspect-video rounded-2xl overflow-hidden shadow-md bg-slate-950">
                <iframe
                  className="absolute inset-0 w-full h-full border-0"
                  src="https://www.youtube.com/embed/nI_uuwaEjqs?autoplay=0&rel=0"
                  title="Delhi Airport to UK Recovery Story | ParcelGo Global"
                  allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
                  allowFullScreen
                />
              </div>
            </div>

            <div className="text-center my-8">
              <a href="https://wa.me/918976323555?text=I+lost+an+item+at+Delhi+IGI+airport+and+need+recovery+help" target="_blank" rel="noopener noreferrer" className="btn-whatsapp text-base px-10 py-4">
                <i className="fab fa-whatsapp text-xl" /> WhatsApp +91 89763 23555 — Free Inquiry
              </a>
            </div>

            <h2 className="text-2xl font-bold text-slate-900 font-['Poppins'] mt-10 mb-6">Frequently Asked Questions</h2>
            <div className="mb-10">
              <FaqAccordion items={[
                { q: 'What is the phone number for Delhi Airport Lost and Found?', a: 'The main DIAL helpdesk is +91 124 337 6000. For airline-specific lost items, contact the airline directly. Or WhatsApp ParcelGo Global at +91 89763 23555.' },
                { q: 'Does Delhi airport courier or post lost items to passengers?', a: 'No. Delhi IGI Airport does NOT deliver or courier lost items. You must collect in person or via an authorized representative. ParcelGo Global acts as your representative and delivers worldwide.' },
                { q: 'How long does Delhi airport hold lost items?', a: 'Delhi IGI Airport typically holds unclaimed items for 90 days. After that, items may be auctioned. Act immediately.' },
                { q: 'I lost my passport at Delhi airport — what do I do?', a: "Immediately report to: (1) the airport Lost & Found, (2) your country's embassy or consulate in Delhi, and (3) the CISF if lost at security. Passports are treated as high-priority items. ParcelGo Global can coordinate collection and delivery." },
                { q: 'Can ParcelGo Global recover my item from Delhi airport?', a: 'Yes. We specialize in airport lost item recovery. We act as your authorized representative, collect your item from any Delhi terminal, and deliver it anywhere in India (1–3 days) or internationally (3–7 days). WhatsApp: +91 89763 23555.' },
              ]} />
            </div>

            <div className="mt-6">
              <h3 className="text-lg font-bold text-slate-900 font-['Poppins'] mb-4">Related Guides</h3>
              <div className="grid sm:grid-cols-3 gap-4">
                {[
                  { emoji: '📦', title: 'Lost Something at the Airport?', desc: 'Complete guide to airport recovery', href: '/blog/airport-lost-items-recovery' },
                  { emoji: '✈️', title: 'Delhi Airport Service', desc: 'Book recovery service for Delhi IGI', href: '/airports/delhi' },
                  { emoji: '🌐', title: 'All 17 Airports', desc: 'Mumbai, Dubai, London and more', href: '/airports' },
                ].map(r => (
                  <Link key={r.title} href={r.href} className="block p-4 border border-slate-200 rounded-xl hover:shadow-md transition-shadow text-slate-900 hover:border-blue-200">
                    <div className="text-2xl mb-2">{r.emoji}</div>
                    <strong className="text-sm font-['Poppins']">{r.title}</strong>
                    <p className="text-xs text-slate-400 mt-1">{r.desc}</p>
                  </Link>
                ))}
              </div>
            </div>
          </div>
        </article>
      </main>
    </>
  )
}
