import type { Metadata } from 'next'
import Link from 'next/link'

export const metadata: Metadata = {
  title: "ParcelGo Membership Tiers Compared: Waypoint to Sovereign | ParcelGo",
  description: "Explore ParcelGo Global's travel logistics membership plans. Compare Waypoint, Meridian, Zenith, and Sovereign tiers to choose the best protection.",
  alternates: { canonical: 'https://www.parcelgoglobal.com/blog/parcelgo-membership-tiers-compared' },
  openGraph: { url: 'https://www.parcelgoglobal.com/blog/parcelgo-membership-tiers-compared' },
}

const blogJsonLd = {
  '@context': 'https://schema.org',
  '@type': 'BlogPosting',
  headline: "ParcelGo Membership Explained: Waypoint, Meridian, Zenith, and Sovereign Compared",
  url: 'https://www.parcelgoglobal.com/blog/parcelgo-membership-tiers-compared',
  datePublished: '2026-08-04',
  dateModified: '2026-08-04',
  author: { '@type': 'Organization', name: 'ParcelGo Global' },
  publisher: { '@type': 'Organization', name: 'ParcelGo Global', logo: { '@type': 'ImageObject', url: 'https://www.parcelgoglobal.com/logo.svg' } },
}

export default function BlogParcelGoMembershipTiersPage() {
  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(blogJsonLd) }} />
      <div className="hero-gradient pt-20">
        <div className="container-lg py-16 text-white max-w-4xl mx-auto">
          <div className="text-sm text-blue-300 mb-6">
            <Link href="/" className="hover:text-white transition-colors">Home</Link><span className="mx-2">›</span>
            <Link href="/blog" className="hover:text-white transition-colors">Blog</Link>
          </div>
          <div className="inline-flex items-center gap-2 bg-white/10 border border-white/20 text-xs font-bold px-3 py-1.5 rounded-full mb-6 text-blue-200">👑 Membership Tiers</div>
          <h1 className="text-3xl sm:text-4xl lg:text-5xl font-bold font-['Poppins'] mb-6 leading-tight">ParcelGo Membership Tiers Compared</h1>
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
              Whether you are an occasional vacationer or a frequent business traveler, ParcelGo Global offers customized logistics and luggage protection plans. Let's compare our four membership tiers—**Waypoint, Meridian, Zenith, and Sovereign**—to help you select the best level of protection.
            </p>

            <h2 className="text-2xl font-bold text-slate-900 font-['Poppins'] mt-10 mb-4">1. Waypoint Tier (Occasional Travelers)</h2>
            <p className="text-slate-600 mb-4">
              Our entry-level tier. Perfect for holiday travelers who take 1-2 trips a year. It covers basic NothingLost™ tag tracking and provides standard recovery support.
            </p>

            <h2 className="text-2xl font-bold text-slate-900 font-['Poppins'] mt-10 mb-4">2. Meridian Tier (Regular Flyers)</h2>
            <p className="text-slate-600 mb-4">
              Designed for regional travelers. It includes faster claims verification, higher compensation limits, and priority customer service access.
            </p>

            <h2 className="text-2xl font-bold text-slate-900 font-['Poppins'] mt-10 mb-4">3. Zenith Tier (Frequent International Flyers)</h2>
            <p className="text-slate-600 mb-4">
              Tailored for business executives and global consultants. It features worldwide coverage, premium priority recovery handling, and concierge support at major international airport hubs.
            </p>

            <h2 className="text-2xl font-bold text-slate-900 font-['Poppins'] mt-10 mb-4">4. Sovereign Tier (Elite Travel Tiers)</h2>
            <p className="text-slate-600 mb-4">
              Our highest tier of protection. It offers unlimited global claims, dedicated personal agents for all travel baggage issues, customized logistics routing, and immediate maximum payouts.
            </p>

            <div className="flex justify-center mt-10">
              <a href="https://wa.me/918976323555?text=Which+membership+tier+is+right+for+me" target="_blank" rel="noopener noreferrer" className="btn-whatsapp px-8 py-4 text-lg">
                <i className="fab fa-whatsapp text-xl" /> WhatsApp to Choose a Membership Tier
              </a>
            </div>
          </div>
        </article>
      </main>
    </>
  )
}
