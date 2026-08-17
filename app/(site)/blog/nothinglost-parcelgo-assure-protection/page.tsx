import type { Metadata } from 'next'
import Link from 'next/link'

export const metadata: Metadata = {
  title: "Inside NothingLost™: How ParcelGo Assure Protects Travel | ParcelGo Global",
  description: "Learn how the NothingLost™ baggage tracking network and ParcelGo Assure work together to guarantee compensation and recovery of lost suitcases.",
  alternates: { canonical: 'https://www.parcelgoglobal.com/blog/nothinglost-parcelgo-assure-protection' },
  openGraph: { url: 'https://www.parcelgoglobal.com/blog/nothinglost-parcelgo-assure-protection' },
}

const blogJsonLd = {
  '@context': 'https://schema.org',
  '@type': 'BlogPosting',
  headline: "Inside NothingLost™: How ParcelGo Assure Actually Protects Your Travel",
  url: 'https://www.parcelgoglobal.com/blog/nothinglost-parcelgo-assure-protection',
  datePublished: '2026-08-04',
  dateModified: '2026-08-04',
  author: { '@type': 'Organization', name: 'ParcelGo Global' },
  publisher: { '@type': 'Organization', name: 'ParcelGo Global', logo: { '@type': 'ImageObject', url: 'https://www.parcelgoglobal.com/logo.svg' } },
}

export default function BlogNothingLostAssurePage() {
  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(blogJsonLd) }} />
      <div className="hero-gradient pt-20">
        <div className="container-lg py-16 text-white max-w-4xl mx-auto">
          <div className="text-sm text-blue-300 mb-6">
            <Link href="/" className="hover:text-white transition-colors">Home</Link><span className="mx-2">›</span>
            <Link href="/blog" className="hover:text-white transition-colors">Blog</Link>
          </div>
          <div className="inline-flex items-center gap-2 bg-white/10 border border-white/20 text-xs font-bold px-3 py-1.5 rounded-full mb-6 text-blue-200">🛡️ NothingLost™</div>
          <h1 className="text-3xl sm:text-4xl lg:text-5xl font-bold font-['Poppins'] mb-6 leading-tight">Inside NothingLost™: How ParcelGo Assure Protects Your Travel</h1>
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
              Baggage delays are stressful, but they don't have to ruin your travel plans. **NothingLost™** is ParcelGo's proprietary tracking network designed to work alongside **ParcelGo Assure** to provide instant compensation and active recovery for lost baggage. Here's a look at how the technology works.
            </p>

            <h2 className="text-2xl font-bold text-slate-900 font-['Poppins'] mt-10 mb-4">What is NothingLost™?</h2>
            <p className="text-slate-600 mb-4">
              NothingLost™ is a smart tag and digital registry network. Travelers attach a secure, unique QR-coded tag to their bags before checking them in. If a bag goes missing, anyone who finds it can scan the tag to report it securely, bypassing the airline's slow baggage offices.
            </p>

            <h2 className="text-2xl font-bold text-slate-900 font-['Poppins'] mt-10 mb-4">How ParcelGo Assure Backs It Up</h2>
            <p className="text-slate-600 mb-4">
              If the tag doesn't check in at the destination airport within 24 hours of landing, **ParcelGo Assure** activates. It automatically triggers a flat compensation payout directly to your bank account or wallet, allowing you to buy essentials while our team actively tracks and recovers the bag.
            </p>

            <h2 className="text-2xl font-bold text-slate-900 font-['Poppins'] mt-10 mb-4">No Receipts, No Deductibles</h2>
            <p className="text-slate-600 mb-4">
              Unlike traditional travel insurance, there is no need to submit receipts for toiletries or wait months for claim adjustments. Payouts are instant, simple, and transparent.
            </p>

            <div className="flex justify-center mt-10">
              <a href="https://wa.me/918976323555?text=I+want+to+know+about+NothingLost+tags" target="_blank" rel="noopener noreferrer" className="btn-whatsapp px-8 py-4 text-lg">
                <i className="fab fa-whatsapp text-xl" /> WhatsApp to Learn About NothingLost™
              </a>
            </div>
          </div>
        </article>
      </main>
    </>
  )
}
