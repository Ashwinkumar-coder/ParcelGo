import type { Metadata } from 'next'
import Link from 'next/link'

export const metadata: Metadata = {
  title: "International Shipping Cost Calculator: Pricing Guide | ParcelGo Global",
  description: "Learn how international courier rates are calculated, how fuel surcharges work, and how to use calculators to get cheap door-to-door shipping.",
  alternates: { canonical: 'https://www.parcelgoglobal.com/blog/international-shipping-cost-calculator' },
  openGraph: { url: 'https://www.parcelgoglobal.com/blog/international-shipping-cost-calculator' },
}

const blogJsonLd = {
  '@context': 'https://schema.org',
  '@type': 'BlogPosting',
  headline: "International Shipping Cost Calculator: How Pricing Actually Works",
  url: 'https://www.parcelgoglobal.com/blog/international-shipping-cost-calculator',
  datePublished: '2026-08-04',
  dateModified: '2026-08-04',
  author: { '@type': 'Organization', name: 'ParcelGo Global' },
  publisher: { '@type': 'Organization', name: 'ParcelGo Global', logo: { '@type': 'ImageObject', url: 'https://www.parcelgoglobal.com/logo.svg' } },
}

export default function BlogInternationalShippingCalculatorPage() {
  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(blogJsonLd) }} />
      <div className="hero-gradient pt-20">
        <div className="container-lg py-16 text-white max-w-4xl mx-auto">
          <div className="text-sm text-blue-300 mb-6">
            <Link href="/" className="hover:text-white transition-colors">Home</Link><span className="mx-2">›</span>
            <Link href="/blog" className="hover:text-white transition-colors">Blog</Link>
          </div>
          <div className="inline-flex items-center gap-2 bg-white/10 border border-white/20 text-xs font-bold px-3 py-1.5 rounded-full mb-6 text-blue-200">💰 International Rates</div>
          <h1 className="text-3xl sm:text-4xl lg:text-5xl font-bold font-['Poppins'] mb-6 leading-tight">International Shipping Cost Calculator: How Pricing Works</h1>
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
              Shipping items across borders involves complex charge structures. Understanding how international shipping pricing works is key to finding the most cost-effective rates. Here is a guide on how pricing is determined and how to use calculators.
            </p>

            <h2 className="text-2xl font-bold text-slate-900 font-['Poppins'] mt-10 mb-4">1. Volumetric Weight Calculations</h2>
            <p className="text-slate-600 mb-4">
              Similar to domestic shipping, international couriers charge based on volumetric weight or actual weight, whichever is higher. Volumetric weight for international cargo uses the standard divisor of 5000:
            </p>
            <div className="bg-slate-50 border border-slate-100 rounded-2xl p-5 mb-6 text-sm">
              <code>(Length x Width x Height in cm) / 5000 = Volumetric Weight (in kg)</code>
            </div>

            <h2 className="text-2xl font-bold text-slate-900 font-['Poppins'] mt-10 mb-4">2. Remote Area & Emergency Surcharges</h2>
            <p className="text-slate-600 mb-4">
              International routes have additional fees:
            </p>
            <ul className="space-y-2 text-sm text-slate-700 mb-6">
              <li>• <strong>Emergency Situation Surcharges:</strong> Added during peak transit periods or fuel crises.</li>
              <li>• <strong>Address Correction Charges:</strong> Applied if the destination address is incomplete or incorrect.</li>
            </ul>

            <h2 className="text-2xl font-bold text-slate-900 font-['Poppins'] mt-10 mb-4">3. DHL-Integrated Calculator</h2>
            <p className="text-slate-600 mb-4">
              At ParcelGo Global, our pricing integrates directly with DHL tariff networks, letting you calculate real-time, door-to-door shipping rates instantly for over 229 countries.
            </p>

            <div className="flex justify-center mt-10">
              <a href="https://wa.me/918976323555?text=I+need+help+calculating+international+shipping+rates" target="_blank" rel="noopener noreferrer" className="btn-whatsapp px-8 py-4 text-lg">
                <i className="fab fa-whatsapp text-xl" /> WhatsApp to Get an International Price Quote
              </a>
            </div>
          </div>
        </article>
      </main>
    </>
  )
}
