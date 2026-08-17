import type { Metadata } from 'next'
import Link from 'next/link'

export const metadata: Metadata = {
  title: "How Courier Pricing Works in India & How to Avoid Overpaying | ParcelGo Global",
  description: "Demystifying domestic courier charges in India. Learn about volumetric weight calculations, zone pricing, fuel surcharges, and hidden fees.",
  alternates: { canonical: 'https://www.parcelgoglobal.com/blog/how-courier-pricing-works-india' },
  openGraph: { url: 'https://www.parcelgoglobal.com/blog/how-courier-pricing-works-india' },
}

const blogJsonLd = {
  '@context': 'https://schema.org',
  '@type': 'BlogPosting',
  headline: "How Courier Pricing Actually Works in India (And How to Avoid Overpaying)",
  url: 'https://www.parcelgoglobal.com/blog/how-courier-pricing-works-india',
  datePublished: '2026-08-04',
  dateModified: '2026-08-04',
  author: { '@type': 'Organization', name: 'ParcelGo Global' },
  publisher: { '@type': 'Organization', name: 'ParcelGo Global', logo: { '@type': 'ImageObject', url: 'https://www.parcelgoglobal.com/logo.svg' } },
}

export default function BlogCourierPricingIndiaPage() {
  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(blogJsonLd) }} />
      <div className="hero-gradient pt-20">
        <div className="container-lg py-16 text-white max-w-4xl mx-auto">
          <div className="text-sm text-blue-300 mb-6">
            <Link href="/" className="hover:text-white transition-colors">Home</Link><span className="mx-2">›</span>
            <Link href="/blog" className="hover:text-white transition-colors">Blog</Link>
          </div>
          <div className="inline-flex items-center gap-2 bg-white/10 border border-white/20 text-xs font-bold px-3 py-1.5 rounded-full mb-6 text-blue-200">💰 Pricing & Tips</div>
          <h1 className="text-3xl sm:text-4xl lg:text-5xl font-bold font-['Poppins'] mb-6 leading-tight">How Courier Pricing Works in India</h1>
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
              Calculating courier rates in India can be confusing. Shippers often find that the price they are quoted doesn't match the weight of the item. In this guide, we demystify volumetric weight, zone charges, and hidden surcharges so you can avoid overpaying.
            </p>

            <h2 className="text-2xl font-bold text-slate-900 font-['Poppins'] mt-10 mb-4">1. Dead Weight vs. Volumetric Weight</h2>
            <p className="text-slate-600 mb-4">
              Couriers charge based on whichever is higher: the actual weight of the box (**dead weight**) or the space it occupies in the vehicle (**volumetric weight**). 
            </p>
            <div className="bg-slate-50 border border-slate-100 rounded-2xl p-5 mb-6 text-sm">
              <strong>Volumetric Weight Formula (in cm):</strong><br />
              <code>(Length x Width x Height) / 5000 = Volumetric Weight (in kg)</code>
            </div>

            <h2 className="text-2xl font-bold text-slate-900 font-['Poppins'] mt-10 mb-4">2. Zone-Based Bidding</h2>
            <p className="text-slate-600 mb-4">
              India is divided into zones (Within City, Metro-to-Metro, North, South, East, West). Rates increase depending on the zones crossed. Metro-to-Metro lanes (e.g. Mumbai to Delhi) are highly optimized and often cheaper than short regional transits to tier-3 towns.
            </p>

            <h2 className="text-2xl font-bold text-slate-900 font-['Poppins'] mt-10 mb-4">3. Common Surcharges to Watch For</h2>
            <ul className="space-y-2 text-sm text-slate-700 mb-6">
              <li>• <strong>Fuel Surcharge:</strong> Automatically added (usually 10-20%) to adjust for fluctuating oil prices.</li>
              <li>• <strong>Remote Area Delivery (Oda):</strong> Charged if the destination pincode is outside regular courier beats.</li>
              <li>• <strong>COD Fees:</strong> A flat charge or percentage of invoice value for cash collections.</li>
            </ul>

            <div className="flex justify-center mt-10">
              <a href="https://wa.me/918976323555?text=I+need+help+calculating+my+courier+price" target="_blank" rel="noopener noreferrer" className="btn-whatsapp px-8 py-4 text-lg">
                <i className="fab fa-whatsapp text-xl" /> WhatsApp to Get an Accurate Quote
              </a>
            </div>
          </div>
        </article>
      </main>
    </>
  )
}
