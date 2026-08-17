import type { Metadata } from 'next'
import Link from 'next/link'

export const metadata: Metadata = {
  title: "Shipping to USA from India: Cost, Time & Customs | ParcelGo Global",
  description: "Learn how to ship packages to the United States from India. Discover the transit timelines, shipping costs, and US customs duty regulations.",
  alternates: { canonical: 'https://www.parcelgoglobal.com/blog/shipping-to-usa-from-india' },
  openGraph: { url: 'https://www.parcelgoglobal.com/blog/shipping-to-usa-from-india' },
}

const blogJsonLd = {
  '@context': 'https://schema.org',
  '@type': 'BlogPosting',
  headline: "Shipping to the USA from India: Cost, Time, and Customs Explained",
  url: 'https://www.parcelgoglobal.com/blog/shipping-to-usa-from-india',
  datePublished: '2026-08-04',
  dateModified: '2026-08-04',
  author: { '@type': 'Organization', name: 'ParcelGo Global' },
  publisher: { '@type': 'Organization', name: 'ParcelGo Global', logo: { '@type': 'ImageObject', url: 'https://www.parcelgoglobal.com/logo.svg' } },
}

export default function BlogShippingToUSAPage() {
  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(blogJsonLd) }} />
      <div className="hero-gradient pt-20">
        <div className="container-lg py-16 text-white max-w-4xl mx-auto">
          <div className="text-sm text-blue-300 mb-6">
            <Link href="/" className="hover:text-white transition-colors">Home</Link><span className="mx-2">›</span>
            <Link href="/blog" className="hover:text-white transition-colors">Blog</Link>
          </div>
          <div className="inline-flex items-center gap-2 bg-white/10 border border-white/20 text-xs font-bold px-3 py-1.5 rounded-full mb-6 text-blue-200">🇺🇸 US Corridors</div>
          <h1 className="text-3xl sm:text-4xl lg:text-5xl font-bold font-['Poppins'] mb-6 leading-tight">Shipping to the USA from India</h1>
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
              The India-to-US shipping corridor is one of the busiest in the world, driven by NRI families, student relocations, and e-commerce sellers. Navigating international timelines and customs regulations is key to avoiding delivery delays. Here is what you need to know.
            </p>

            <h2 className="text-2xl font-bold text-slate-900 font-['Poppins'] mt-10 mb-4">1. Typical Transit Timelines</h2>
            <p className="text-slate-600 mb-4">
              Depending on the service tier, shipping from major Indian hubs (Mumbai, Delhi) to the United States takes:
            </p>
            <ul className="space-y-2 text-sm text-slate-700 mb-6">
              <li>• <strong>Express Shipping:</strong> 3 to 5 business days (best for urgent documents and valuable cargo).</li>
              <li>• <strong>Economy Shipping:</strong> 7 to 12 business days (cost-effective for heavy bags and personal belongings).</li>
            </ul>

            <h2 className="text-2xl font-bold text-slate-900 font-['Poppins'] mt-10 mb-4">2. Understanding US Customs & Duties</h2>
            <p className="text-slate-600 mb-4">
              The United States has a high de minimis threshold of **$800 USD**. This means shipments with a declared value under $800 usually enter duty-free without formal customs declarations. However, items like food, medicine, and wood are regulated by the FDA and USDA and require additional documentation.
            </p>

            <h2 className="text-2xl font-bold text-slate-900 font-['Poppins'] mt-10 mb-4">3. Prohibited & Restricted Items</h2>
            <p className="text-slate-600 mb-4">
              Avoid shipping liquid dairy items, fresh seeds, ammunition, and counterfeit products, as US Customs will seize them immediately.
            </p>

            <div className="flex justify-center mt-10">
              <a href="https://wa.me/918976323555?text=I+need+to+ship+a+package+to+the+USA" target="_blank" rel="noopener noreferrer" className="btn-whatsapp px-8 py-4 text-lg">
                <i className="fab fa-whatsapp text-xl" /> WhatsApp to Check US Shipping Rates
              </a>
            </div>
          </div>
        </article>
      </main>
    </>
  )
}
