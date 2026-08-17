import type { Metadata } from 'next'
import Link from 'next/link'

export const metadata: Metadata = {
  title: 'Mumbai Airport Lost & Found — Complete Recovery Guide 2024 | ParcelGo Global',
  description: 'Lost something at Chhatrapati Shivaji Maharaj International Airport? Terminal contacts, 90-day hold rules, and how ParcelGo recovers and delivers your item from BOM worldwide.',
  alternates: { canonical: 'https://www.parcelgoglobal.com/blog/mumbai-airport-lost-and-found' },
  openGraph: { url: 'https://www.parcelgoglobal.com/blog/mumbai-airport-lost-and-found' },
}

const blogJsonLd = {
  '@context': 'https://schema.org',
  '@type': 'BlogPosting',
  headline: 'Mumbai Airport Lost & Found — Complete Recovery Guide 2024',
  url: 'https://www.parcelgoglobal.com/blog/mumbai-airport-lost-and-found',
  datePublished: '2024-12-01',
  dateModified: '2026-04-02',
  author: { '@type': 'Organization', name: 'ParcelGo Global' },
  publisher: { '@type': 'Organization', name: 'ParcelGo Global', logo: { '@type': 'ImageObject', url: 'https://www.parcelgoglobal.com/logo.svg' } },
  description: 'How to recover lost items from Chhatrapati Shivaji Maharaj International Airport (CSMIA) Mumbai.',
}

export default function BlogMumbaiPage() {
  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(blogJsonLd) }} />
      <div className="hero-gradient pt-20">
        <div className="container-lg py-16 text-white max-w-4xl mx-auto">
          <div className="text-sm text-blue-300 mb-6">
            <Link href="/" className="hover:text-white transition-colors">Home</Link>
            <span className="mx-2">›</span>
            <Link href="/blog" className="hover:text-white transition-colors">Blog</Link>
          </div>
          <div className="inline-flex items-center gap-2 bg-white/10 border border-white/20 text-xs font-bold px-3 py-1.5 rounded-full mb-6 text-blue-200">✈️ Mumbai Airport (BOM) — CSMIA</div>
          <h1 className="text-3xl sm:text-4xl lg:text-5xl font-bold font-['Poppins'] mb-6 leading-tight">Mumbai Airport Lost & Found — Complete Recovery Guide 2024</h1>
          <div className="flex items-center gap-4 text-sm text-blue-300 flex-wrap">
            <span><i className="far fa-calendar mr-1" />December 1, 2024</span>
            <span>·</span><span><i className="far fa-clock mr-1" />8 min read</span>
            <span>·</span><span><i className="fas fa-building mr-1" />ParcelGo Team</span>
          </div>
        </div>
      </div>
      <main id="main-content">
        <article className="section">
          <div className="container-lg max-w-3xl mx-auto">
            <p className="text-xl text-slate-600 leading-relaxed mb-8">
              Lost an item at Chhatrapati Shivaji Maharaj International Airport (CSMIA)? As Mumbai-based logistics specialists, ParcelGo Global is uniquely positioned to recover your lost item and deliver it anywhere in the world.
            </p>

            <h2 className="text-2xl font-bold text-slate-900 font-['Poppins'] mt-10 mb-4">Mumbai Airport Lost & Found Contact</h2>
            <div className="bg-blue-50 border border-blue-100 rounded-2xl p-6 mb-8">
              <div className="space-y-3">
                <div className="flex items-center gap-3"><i className="fas fa-phone text-blue-600 w-5 text-center" /><div><strong>CSMIA Lost & Found (T1):</strong> <a href="tel:+919930144272" className="text-blue-600">+91 9930144272</a></div></div>
                <div className="flex items-center gap-3"><i className="fas fa-phone text-blue-600 w-5 text-center" /><div><strong>CSMIA Lost & Found (T2):</strong> <a href="tel:+919619050580" className="text-blue-600">+91 9619050580</a></div></div>
                <div className="flex items-center gap-3"><i className="fas fa-envelope text-blue-600 w-5 text-center" /><div><strong>Email:</strong> <a href="mailto:csmia.lostproperty@adani.com" className="text-blue-600">csmia.lostproperty@adani.com</a></div></div>
                <div className="flex items-center gap-3"><i className="fas fa-clock text-blue-600 w-5 text-center" /><div><strong>Hold Period:</strong> 90 days before disposal</div></div>
              </div>
            </div>

            <h2 className="text-2xl font-bold text-slate-900 font-['Poppins'] mt-10 mb-4">Does Mumbai Airport Courier Lost Items?</h2>
            <div className="bg-slate-50 border border-slate-200 rounded-2xl p-6 mb-8">
              <p className="text-slate-900 font-semibold text-lg mb-2">No — CSMIA does NOT courier or post lost items to passengers.</p>
              <p className="text-slate-600">Items must be collected in person or via an authorized representative. ParcelGo Global (based in Mumbai) provides this authorized collection and worldwide delivery service.</p>
            </div>

            <h2 className="text-2xl font-bold text-slate-900 font-['Poppins'] mt-10 mb-4">How ParcelGo Recovers Your Mumbai Airport Lost Item</h2>
            <div className="space-y-3 mb-8">
              {[
                'WhatsApp us at +91 89763 23555 with your item description and any claim number',
                'We contact CSMIA Lost & Found and verify the item exists in their inventory',
                'As your authorized representative, we collect the item with proper documentation',
                'We securely pack and ship it to your address — India in 1–3 days, worldwide in 3–7 days',
              ].map((step, i) => (
                <div key={i} className="flex gap-3 items-start">
                  <span className="w-7 h-7 rounded-full bg-blue-700 text-white text-sm font-bold flex items-center justify-center flex-shrink-0 mt-0.5">{i + 1}</span>
                  <p className="text-slate-700 text-sm leading-relaxed">{step}</p>
                </div>
              ))}
            </div>

            <div className="bg-gradient-to-br from-blue-700 to-slate-900 rounded-3xl p-8 text-white text-center mt-10">
              <h3 className="text-2xl font-bold font-['Poppins'] mb-3">Lost Something at Mumbai Airport?</h3>
              <p className="text-blue-200 mb-6">We&apos;re based in Mumbai. Our team responds within minutes and starts recovery immediately.</p>
              <a href="https://wa.me/918976323555?text=I+lost+an+item+at+Mumbai+airport+(CSMIA/BOM)&I+need+help" target="_blank" rel="noopener noreferrer" className="btn-whatsapp text-base px-8 py-4">
                <i className="fab fa-whatsapp text-xl" /> WhatsApp +91 89763 23555
              </a>
            </div>
          </div>
        </article>
      </main>
    </>
  )
}
