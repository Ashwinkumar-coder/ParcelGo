import type { Metadata } from 'next'
import Link from 'next/link'

export const metadata: Metadata = {
  title: "Documents Required for International Shipping: Checklist | ParcelGo",
  description: "What documents do you need to ship a package abroad from India? Check our complete document checklist including KYC, commercial invoices, and declarations.",
  alternates: { canonical: 'https://www.parcelgoglobal.com/blog/documents-required-international-shipping' },
  openGraph: { url: 'https://www.parcelgoglobal.com/blog/documents-required-international-shipping' },
}

const blogJsonLd = {
  '@context': 'https://schema.org',
  '@type': 'BlogPosting',
  headline: "Documents You Need for International Shipping (Checklist)",
  url: 'https://www.parcelgoglobal.com/blog/documents-required-international-shipping',
  datePublished: '2026-08-04',
  dateModified: '2026-08-04',
  author: { '@type': 'Organization', name: 'ParcelGo Global' },
  publisher: { '@type': 'Organization', name: 'ParcelGo Global', logo: { '@type': 'ImageObject', url: 'https://www.parcelgoglobal.com/logo.svg' } },
}

export default function BlogDocumentsRequiredInternationalShippingPage() {
  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(blogJsonLd) }} />
      <div className="hero-gradient pt-20">
        <div className="container-lg py-16 text-white max-w-4xl mx-auto">
          <div className="text-sm text-blue-300 mb-6">
            <Link href="/" className="hover:text-white transition-colors">Home</Link><span className="mx-2">›</span>
            <Link href="/blog" className="hover:text-white transition-colors">Blog</Link>
          </div>
          <div className="inline-flex items-center gap-2 bg-white/10 border border-white/20 text-xs font-bold px-3 py-1.5 rounded-full mb-6 text-blue-200">📋 Document Checklists</div>
          <h1 className="text-3xl sm:text-4xl lg:text-5xl font-bold font-['Poppins'] mb-6 leading-tight">Documents Required for International Shipping</h1>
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
              Shipping items internationally from India requires clear, precise documentation to pass customs clearance at both origin and destination ports. Having incomplete or incorrect paperwork is the #1 reason packages are delayed. Use our checklist to ensure your shipment is fully compliant.
            </p>

            <h2 className="text-2xl font-bold text-slate-900 font-['Poppins'] mt-10 mb-4">1. KYC (Know Your Customer) Documents</h2>
            <p className="text-slate-600 mb-4">
              For security, the Government of India requires proof of identity and address for all outbound shippers. Acceptable KYC documents include:
            </p>
            <ul className="space-y-2 text-sm text-slate-700 mb-6">
              <li>• Aadhaar Card copy</li>
              <li>• Passport copy</li>
              <li>• Voter ID card copy</li>
              <li>• PAN Card (required for tax declarations)</li>
            </ul>

            <h2 className="text-2xl font-bold text-slate-900 font-['Poppins'] mt-10 mb-4">2. Commercial Invoice / Packing List</h2>
            <p className="text-slate-600 mb-4">
              All international shipments require a **Commercial Invoice** (even if the item is a personal gift or sample). The invoice must detail:
            </p>
            <ul className="space-y-2 text-sm text-slate-700 mb-6">
              <li>• Complete shipper and receiver address details.</li>
              <li>• Itemized description of each product inside the box.</li>
              <li>• Harmonized System (HS) codes for each item.</li>
              <li>• Declared value and currency.</li>
            </ul>

            <h2 className="text-2xl font-bold text-slate-900 font-['Poppins'] mt-10 mb-4">3. Custom Declarations</h2>
            <p className="text-slate-600 mb-4">
              Specific items (like electronics containing batteries, FDA-regulated goods, or wooden crafts) require dedicated declaration forms indicating compliance with safety standards.
            </p>

            <div className="flex justify-center mt-10">
              <a href="https://wa.me/918976323555?text=What+documents+do+I+need+to+ship+abroad" target="_blank" rel="noopener noreferrer" className="btn-whatsapp px-8 py-4 text-lg">
                <i className="fab fa-whatsapp text-xl" /> WhatsApp for Documentation Assistance
              </a>
            </div>
          </div>
        </article>
      </main>
    </>
  )
}
