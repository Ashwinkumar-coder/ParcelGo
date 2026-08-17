import type { Metadata } from 'next'
import Link from 'next/link'

export const metadata: Metadata = {
  title: "What Happens to Lost Baggage in India? The Full Claim Process | ParcelGo Global",
  description: "Lost checked baggage at an Indian airport? Learn the airline claim rules, baggage tracking process, and your rights to compensation under DGCA rules.",
  alternates: { canonical: 'https://www.parcelgoglobal.com/blog/what-happens-lost-baggage-india' },
  openGraph: { url: 'https://www.parcelgoglobal.com/blog/what-happens-lost-baggage-india' },
}

const blogJsonLd = {
  '@context': 'https://schema.org',
  '@type': 'BlogPosting',
  headline: "What Happens to Lost Baggage in India? The Full Claim Process Explained",
  url: 'https://www.parcelgoglobal.com/blog/what-happens-lost-baggage-india',
  datePublished: '2026-08-04',
  dateModified: '2026-08-04',
  author: { '@type': 'Organization', name: 'ParcelGo Global' },
  publisher: { '@type': 'Organization', name: 'ParcelGo Global', logo: { '@type': 'ImageObject', url: 'https://www.parcelgoglobal.com/logo.svg' } },
}

export default function BlogLostBaggageIndiaPage() {
  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(blogJsonLd) }} />
      <div className="hero-gradient pt-20">
        <div className="container-lg py-16 text-white max-w-4xl mx-auto">
          <div className="text-sm text-blue-300 mb-6">
            <Link href="/" className="hover:text-white transition-colors">Home</Link><span className="mx-2">›</span>
            <Link href="/blog" className="hover:text-white transition-colors">Blog</Link>
          </div>
          <div className="inline-flex items-center gap-2 bg-white/10 border border-white/20 text-xs font-bold px-3 py-1.5 rounded-full mb-6 text-blue-200">🧳 Checked Baggage</div>
          <h1 className="text-3xl sm:text-4xl lg:text-5xl font-bold font-['Poppins'] mb-6 leading-tight">What Happens to Lost Baggage in India? The Full Claim Process Explained</h1>
          <div className="flex items-center gap-4 text-sm text-blue-300 flex-wrap">
            <span><i className="far fa-calendar mr-1" />August 4, 2026</span>
            <span>·</span><span><i className="far fa-clock mr-1" />6 min read</span>
            <span>·</span><span><i className="fas fa-building mr-1" />ParcelGo Team</span>
          </div>
        </div>
      </div>
      <main id="main-content">
        <article className="section">
          <div className="container-lg max-w-3xl mx-auto">
            <p className="text-xl text-slate-600 leading-relaxed mb-8">
              When checked luggage doesn't show up on the arrivals carousel, it can ruin a trip. In India, airline baggage operations are governed by DGCA (Directorate General of Civil Aviation) guidelines. Here is the step-by-step process of what happens to lost baggage and how to secure your compensation.
            </p>

            <h2 className="text-2xl font-bold text-slate-900 font-['Poppins'] mt-10 mb-4">1. The Golden Rule: File a PIR Before Leaving</h2>
            <p className="text-slate-600 mb-4">
              If your bag is missing, do not leave the airport arrival hall without filing a **Property Irregularity Report (PIR)** at your airline's baggage service desk. The PIR is your legal proof that the bag was lost in the airline's custody.
            </p>

            <h2 className="text-2xl font-bold text-slate-900 font-['Poppins'] mt-10 mb-4">2. Baggage Tracking via WorldTracer</h2>
            <p className="text-slate-600 mb-4">
              Most major carriers in India (like Air India, IndiGo, and Vistara) log missing bags into a global tracking system called **WorldTracer**. You will receive a tracking code (e.g., BOMAI12345) to check updates online.
            </p>

            <h2 className="text-2xl font-bold text-slate-900 font-['Poppins'] mt-10 mb-4">3. Compensation Rights under DGCA Rules</h2>
            <p className="text-slate-600 mb-4">
              If a bag is delayed, airlines usually pay a one-time relief fund for emergency purchases. If the bag is officially declared lost (usually after 21 days), you are entitled to compensation based on weight and standard DGCA liability limits.
            </p>

            <div className="flex justify-center mt-10">
              <a href="https://wa.me/918976323555?text=My+baggage+was+lost+at+the+airport" target="_blank" rel="noopener noreferrer" className="btn-whatsapp px-8 py-4 text-lg">
                <i className="fab fa-whatsapp text-xl" /> WhatsApp Support for Baggage Recovery Questions
              </a>
            </div>
          </div>
        </article>
      </main>
    </>
  )
}
