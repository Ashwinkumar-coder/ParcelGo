import type { Metadata } from 'next'
import Link from 'next/link'

export const metadata: Metadata = {
  title: "Delayed Baggage Claim Process in India: Airline Guide | ParcelGo Global",
  description: "Is your baggage delayed at an Indian airport? Learn the step-by-step claim process, emergency relief funds, and how to get your bags delivered to your home.",
  alternates: { canonical: 'https://www.parcelgoglobal.com/blog/delayed-baggage-claim-process-india' },
  openGraph: { url: 'https://www.parcelgoglobal.com/blog/delayed-baggage-claim-process-india' },
}

const blogJsonLd = {
  '@context': 'https://schema.org',
  '@type': 'BlogPosting',
  headline: "Delayed Baggage in India: The Airline Claim Process Explained",
  url: 'https://www.parcelgoglobal.com/blog/delayed-baggage-claim-process-india',
  datePublished: '2026-08-04',
  dateModified: '2026-08-04',
  author: { '@type': 'Organization', name: 'ParcelGo Global' },
  publisher: { '@type': 'Organization', name: 'ParcelGo Global', logo: { '@type': 'ImageObject', url: 'https://www.parcelgoglobal.com/logo.svg' } },
}

export default function BlogDelayedBaggageIndiaPage() {
  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(blogJsonLd) }} />
      <div className="hero-gradient pt-20">
        <div className="container-lg py-16 text-white max-w-4xl mx-auto">
          <div className="text-sm text-blue-300 mb-6">
            <Link href="/" className="hover:text-white transition-colors">Home</Link><span className="mx-2">›</span>
            <Link href="/blog" className="hover:text-white transition-colors">Blog</Link>
          </div>
          <div className="inline-flex items-center gap-2 bg-white/10 border border-white/20 text-xs font-bold px-3 py-1.5 rounded-full mb-6 text-blue-200">⚖️ Claims & Rights</div>
          <h1 className="text-3xl sm:text-4xl lg:text-5xl font-bold font-['Poppins'] mb-6 leading-tight">Delayed Baggage in India: The Claim Process</h1>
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
              Baggage delays are a common issue for domestic and international travelers in India. Under DGCA directives, passenger rights are protected, and airlines must deliver delayed bags to your address. Here is how the process works in Indian airports.
            </p>

            <h2 className="text-2xl font-bold text-slate-900 font-['Poppins'] mt-10 mb-4">1. Registering the Delay at the Airport</h2>
            <p className="text-slate-600 mb-4">
              If your bags do not arrive on the conveyor belt, report the delay to the airline counter immediately. You must present your ticket and baggage tag sticker. The agent will check their system and file a Property Irregularity Report (PIR).
            </p>

            <h2 className="text-2xl font-bold text-slate-900 font-['Poppins'] mt-10 mb-4">2. Claiming Emergency Purchases</h2>
            <p className="text-slate-600 mb-4">
              If you are away from your home city, you are entitled to reimbursement for essential toiletries and clothing. Keep all bills and submit them to the airline along with your PIR reference code.
            </p>

            <h2 className="text-2xl font-bold text-slate-900 font-['Poppins'] mt-10 mb-4">3. Home Delivery of Located Bags</h2>
            <p className="text-slate-600 mb-4">
              Once the airline locates your bag, they are obligated to deliver it directly to your home or hotel address at no additional cost. Ask the airline baggage desk for a delivery timeline.
            </p>

            <div className="flex justify-center mt-10">
              <a href="https://wa.me/918976323555?text=My+luggage+is+delayed+in+India" target="_blank" rel="noopener noreferrer" className="btn-whatsapp px-8 py-4 text-lg">
                <i className="fab fa-whatsapp text-xl" /> WhatsApp to Check Indian Baggage Guidelines
              </a>
            </div>
          </div>
        </article>
      </main>
    </>
  )
}
