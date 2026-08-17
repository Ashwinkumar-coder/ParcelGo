import type { Metadata } from 'next'
import Link from 'next/link'

export const metadata: Metadata = {
  title: "Door-to-Door International Shipping: Guide | ParcelGo Global",
  description: "Learn what door-to-door international shipping is, how customs clearances are managed, and how ParcelGo handles the entire shipping process.",
  alternates: { canonical: 'https://www.parcelgoglobal.com/blog/door-to-door-international-shipping' },
  openGraph: { url: 'https://www.parcelgoglobal.com/blog/door-to-door-international-shipping' },
}

const blogJsonLd = {
  '@context': 'https://schema.org',
  '@type': 'BlogPosting',
  headline: "Door-to-Door International Shipping: What It Actually Means",
  url: 'https://www.parcelgoglobal.com/blog/door-to-door-international-shipping',
  datePublished: '2026-08-04',
  dateModified: '2026-08-04',
  author: { '@type': 'Organization', name: 'ParcelGo Global' },
  publisher: { '@type': 'Organization', name: 'ParcelGo Global', logo: { '@type': 'ImageObject', url: 'https://www.parcelgoglobal.com/logo.svg' } },
}

export default function BlogDoorToDoorInternationalShippingPage() {
  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(blogJsonLd) }} />
      <div className="hero-gradient pt-20">
        <div className="container-lg py-16 text-white max-w-4xl mx-auto">
          <div className="text-sm text-blue-300 mb-6">
            <Link href="/" className="hover:text-white transition-colors">Home</Link><span className="mx-2">›</span>
            <Link href="/blog" className="hover:text-white transition-colors">Blog</Link>
          </div>
          <div className="inline-flex items-center gap-2 bg-white/10 border border-white/20 text-xs font-bold px-3 py-1.5 rounded-full mb-6 text-blue-200">🚚 Shipping & Logistics</div>
          <h1 className="text-3xl sm:text-4xl lg:text-5xl font-bold font-['Poppins'] mb-6 leading-tight">Door-to-Door International Shipping</h1>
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
              International shipping can be intimidating for individuals and small businesses. From managing freight pick ups to navigating customs brokers and local deliveries, there are many opportunities for delays. Here is how **door-to-door international shipping** simplifies the process by consolidating all stages under a single service.
            </p>

            <h2 className="text-2xl font-bold text-slate-900 font-['Poppins'] mt-10 mb-4">What is Door-to-Door Shipping?</h2>
            <p className="text-slate-600 mb-4">
              Door-to-door shipping means the courier company takes custody of your parcel at your doorstep (origin address) and remains responsible for it throughout transit, customs clearance, and final delivery at the receiver's doorstep (destination address).
            </p>

            <h2 className="text-2xl font-bold text-slate-900 font-['Poppins'] mt-10 mb-4">How Customs Clearance is Managed</h2>
            <p className="text-slate-600 mb-4">
              In door-to-door shipping, the courier handles the custom brokerage processing. They prepare the customs entry declarations and process standard duty clearances. If duties are assessed, the courier bills the receiver before delivery (or the shipper, if specified).
            </p>

            <h2 className="text-2xl font-bold text-slate-900 font-['Poppins'] mt-10 mb-4">Why Choose ParcelGo International</h2>
            <p className="text-slate-600 mb-4">
              ParcelGo Global provides secure, fully managed door-to-door shipping across 229 countries. We coordinate home pickups, prepare customs invoices, and manage last-mile deliveries with trusted partners like DHL.
            </p>

            <div className="flex justify-center mt-10">
              <a href="https://wa.me/918976323555?text=I+need+door-to-door+international+shipping+service" target="_blank" rel="noopener noreferrer" className="btn-whatsapp px-8 py-4 text-lg">
                <i className="fab fa-whatsapp text-xl" /> WhatsApp to Book a Door-to-Door Shipment
              </a>
            </div>
          </div>
        </article>
      </main>
    </>
  )
}
