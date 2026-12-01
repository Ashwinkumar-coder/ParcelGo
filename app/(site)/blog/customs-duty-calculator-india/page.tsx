import type { Metadata } from 'next'
import Link from 'next/link'

export const metadata: Metadata = {
  title: "Customs Duty Calculator India: How It Works | ParcelGo Global",
  description: "Learn how customs duty, IGST, and import tariffs are calculated on packages entering India, and how to avoid unexpected customs clearance fees.",
  alternates: { canonical: 'https://www.parcelgoglobal.com/blog/customs-duty-calculator-india' },
  openGraph: { url: 'https://www.parcelgoglobal.com/blog/customs-duty-calculator-india' },
}

const blogJsonLd = {
  '@context': 'https://schema.org',
  '@graph': [
    {
      '@type': 'BreadcrumbList',
      itemListElement: [
        { '@type': 'ListItem', position: 1, item: { '@id': 'https://www.parcelgoglobal.com', name: 'Home' } },
        { '@type': 'ListItem', position: 2, item: { '@id': 'https://www.parcelgoglobal.com/blog', name: 'Blog' } },
        { '@type': 'ListItem', position: 3, item: { '@id': 'https://www.parcelgoglobal.com/blog/customs-duty-calculator-india', name: 'Customs Duty Calculator India' } },
      ],
    },
    {
      '@type': 'BlogPosting',
      headline: "Customs Duty Calculator: How It Works and What You'll Actually Pay",
      url: 'https://www.parcelgoglobal.com/blog/customs-duty-calculator-india',
      datePublished: '2026-08-04',
      dateModified: '2026-12-01',
      author: { '@type': 'Organization', name: 'ParcelGo Global' },
      publisher: { '@type': 'Organization', name: 'ParcelGo Global', logo: { '@type': 'ImageObject', url: 'https://www.parcelgoglobal.com/logo.svg' } },
    },
    {
      '@type': 'FAQPage',
      mainEntity: [
        {
          '@type': 'Question',
          name: 'How is customs duty calculated on parcels entering India?',
          acceptedAnswer: {
            '@type': 'Answer',
            text: 'Indian customs duty is calculated on the CIF value (Cost + Insurance + Freight) using Basic Customs Duty (BCD), Social Welfare Surcharge (SWS, typically 10% of BCD), and Integrated GST (IGST) based on the item HS code.',
          },
        },
        {
          '@type': 'Question',
          name: 'Are gifts or personal items exempt from customs duty in India?',
          acceptedAnswer: {
            '@type': 'Answer',
            text: 'Personal courier imports and gifts are generally subject to customs assessment and applicable IGST/BCD in India unless specifically exempted under current CBIC notifications.',
          },
        },
      ],
    },
  ],
}

export default function BlogCustomsDutyCalculatorIndiaPage() {
  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(blogJsonLd) }} />
      <div className="hero-gradient pt-20">
        <div className="container-lg py-16 text-white max-w-4xl mx-auto">
          <div className="text-sm text-blue-300 mb-6">
            <Link href="/" className="hover:text-white transition-colors">Home</Link><span className="mx-2">›</span>
            <Link href="/blog" className="hover:text-white transition-colors">Blog</Link>
          </div>
          <div className="inline-flex items-center gap-2 bg-white/10 border border-white/20 text-xs font-bold px-3 py-1.5 rounded-full mb-6 text-blue-200">🛃 Customs & Taxes</div>
          <h1 className="text-3xl sm:text-4xl lg:text-5xl font-bold font-['Poppins'] mb-6 leading-tight">Customs Duty Calculator India</h1>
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
              Shipping items into India from abroad often results in unexpected customs bills. Indian customs regulations apply various taxes, including Basic Customs Duty (BCD), Social Welfare Surcharge (SWS), and Integrated GST (IGST). Here is a breakdown of how these fees are calculated.
            </p>

            <h2 className="text-2xl font-bold text-slate-900 font-['Poppins'] mt-10 mb-4">1. Understanding the CIF Value</h2>
            <p className="text-slate-600 mb-4">
              Indian Customs calculates duties on the **CIF Value** (Cost of the item + Insurance + Freight/Shipping costs), not just the item's purchase price. 
            </p>

            <h2 className="text-2xl font-bold text-slate-900 font-['Poppins'] mt-10 mb-4">2. The Standard Calculation Formula</h2>
            <p className="text-slate-600 mb-4">
              Here is how taxes accumulate on a typical import:
            </p>
            <ol className="space-y-2 text-sm text-slate-700 mb-6">
              <li>• <strong>Basic Customs Duty (BCD):</strong> Usually ranges from 10% to 20% of the CIF value.</li>
              <li>• <strong>Social Welfare Surcharge (SWS):</strong> A flat 10% tax calculated on the BCD amount.</li>
              <li>• <strong>Integrated GST (IGST):</strong> Usually 18% calculated on the sum of <code>CIF + BCD + SWS</code>.</li>
            </ol>

            <h2 className="text-2xl font-bold text-slate-900 font-['Poppins'] mt-10 mb-4">3. Gift Exemptions & Personal Imports</h2>
            <p className="text-slate-600 mb-4">
              Importing personal gifts into India is no longer duty-free (the previous ₹5,000 exemption has been restricted). All personal imports are subject to standard tariff classifications.
            </p>

            <div className="flex justify-center mt-10">
              <a href="https://wa.me/918976323555?text=I+need+help+calculating+Indian+customs+duty" target="_blank" rel="noopener noreferrer" className="btn-whatsapp px-8 py-4 text-lg">
                <i className="fab fa-whatsapp text-xl" /> WhatsApp to Discuss Customs Clearance
              </a>
            </div>
          </div>
        </article>
      </main>
    </>
  )
}
