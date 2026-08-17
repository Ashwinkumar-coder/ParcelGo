import type { Metadata } from 'next'
import Link from 'next/link'

export const metadata: Metadata = {
  title: 'Hyderabad Airport Lost & Found — Complete Recovery Guide 2024 | ParcelGo Global',
  description: 'Left something at Rajiv Gandhi International Airport? RGIA contacts, 60-day hold rules, authorized collection process, and how ParcelGo delivers your item anywhere in the world.',
  alternates: { canonical: 'https://www.parcelgoglobal.com/blog/hyderabad-airport-lost-and-found' },
  openGraph: { url: 'https://www.parcelgoglobal.com/blog/hyderabad-airport-lost-and-found' },
}

const blogJsonLd = {
  '@context': 'https://schema.org',
  '@type': 'BlogPosting',
  headline: 'Hyderabad Airport Lost & Found — Complete Recovery Guide 2024',
  url: 'https://www.parcelgoglobal.com/blog/hyderabad-airport-lost-and-found',
  datePublished: '2024-12-15',
  dateModified: '2026-04-02',
  author: { '@type': 'Person', name: 'Priya Sharma' },
  publisher: { '@type': 'Organization', name: 'ParcelGo Global', logo: { '@type': 'ImageObject', url: 'https://www.parcelgoglobal.com/logo.svg' } },
}

export default function BlogHyderabadPage() {
  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(blogJsonLd) }} />
      <div className="hero-gradient pt-20">
        <div className="container-lg py-16 text-white max-w-4xl mx-auto">
          <div className="text-sm text-blue-300 mb-6">
            <Link href="/" className="hover:text-white transition-colors">Home</Link><span className="mx-2">›</span>
            <Link href="/blog" className="hover:text-white transition-colors">Blog</Link>
          </div>
          <div className="inline-flex items-center gap-2 bg-white/10 border border-white/20 text-xs font-bold px-3 py-1.5 rounded-full mb-6 text-blue-200">✈️ Hyderabad Airport (HYD) — RGIA</div>
          <h1 className="text-3xl sm:text-4xl lg:text-5xl font-bold font-['Poppins'] mb-6 leading-tight">Hyderabad Airport Lost & Found — Complete Recovery Guide 2024</h1>
          <div className="flex items-center gap-4 text-sm text-blue-300 flex-wrap">
            <span><i className="far fa-calendar mr-1" />December 15, 2024</span>
            <span>·</span><span><i className="far fa-clock mr-1" />7 min read</span>
            <span>·</span><span>By Priya Sharma</span>
          </div>
        </div>
      </div>
      <main id="main-content">
        <article className="section">
          <div className="container-lg max-w-3xl mx-auto">
            <p className="text-xl text-slate-600 leading-relaxed mb-8">
              Lost an item at Rajiv Gandhi International Airport (IATA: HYD)? This guide has everything you need — from official RGIA Lost & Found contacts to how ParcelGo Global recovers and delivers your item anywhere in the world.
            </p>

            <h2 className="text-2xl font-bold text-slate-900 font-['Poppins'] mt-10 mb-4">RGIA Lost & Found Contact</h2>
            <div className="bg-blue-50 border border-blue-100 rounded-2xl p-6 mb-8 space-y-3">
              <div className="flex items-center gap-3"><i className="fas fa-phone text-blue-600 w-5" /><div><strong>RGIA Lost & Found:</strong> <a href="tel:+914066545370" className="text-blue-600">+91 40 6654 5370</a></div></div>
              <div className="flex items-center gap-3"><i className="fas fa-envelope text-blue-600 w-5" /><div><strong>Email:</strong> <a href="mailto:customercare@ghial.aero" className="text-blue-600">customercare@ghial.aero</a></div></div>
              <div className="flex items-center gap-3"><i className="fas fa-clock text-blue-600 w-5" /><div><strong>Hold Period:</strong> ~60 days before disposal</div></div>
            </div>

            <div className="bg-amber-50 border border-amber-200 rounded-2xl p-5 mb-8">
              <h4 className="font-bold text-amber-900 mb-2"><i className="fas fa-exclamation-triangle mr-2" />60-Day Window</h4>
              <p className="text-amber-800 text-sm">RGIA holds lost items for approximately 60 days. Act quickly — after this window, items may be auctioned or disposed of.</p>
            </div>

            <h2 className="text-2xl font-bold text-slate-900 font-['Poppins'] mt-10 mb-4">Does Hyderabad Airport Post or Courier Lost Items?</h2>
            <div className="bg-slate-50 border border-slate-200 rounded-2xl p-6 mb-8">
              <p className="text-slate-900 font-semibold text-lg mb-2">No — RGIA does NOT courier or post lost items to passengers.</p>
              <p className="text-slate-600">Items must be collected in person or through a legally authorized representative. ParcelGo Global provides this authorized collection service for RGIA.</p>
            </div>

            <h2 className="text-2xl font-bold text-slate-900 font-['Poppins'] mt-10 mb-4">How ParcelGo Recovers Your Hyderabad Airport Lost Item</h2>
            <div className="space-y-3 mb-8">
              {[
                'WhatsApp ParcelGo at +91 89763 23555 with your item description and RGIA claim reference',
                'We contact RGIA Lost & Found to verify the item exists in their inventory',
                'We act as your authorized representative and coordinate the collection',
                'We pack and ship to your address — India in 1–3 days, worldwide in 3–7 days',
              ].map((step, i) => (
                <div key={i} className="flex gap-3 items-start">
                  <span className="w-7 h-7 rounded-full bg-blue-700 text-white text-sm font-bold flex items-center justify-center flex-shrink-0 mt-0.5">{i + 1}</span>
                  <p className="text-slate-700 text-sm leading-relaxed">{step}</p>
                </div>
              ))}
            </div>

            <div className="bg-gradient-to-br from-blue-700 to-slate-900 rounded-3xl p-8 text-white text-center mt-10">
              <h3 className="text-2xl font-bold font-['Poppins'] mb-3">Lost Something at Hyderabad Airport?</h3>
              <p className="text-blue-200 mb-6">Start the recovery process now before the 60-day window closes.</p>
              <a href="https://wa.me/918976323555?text=I+lost+an+item+at+Hyderabad+airport+(RGIA/HYD)" target="_blank" rel="noopener noreferrer" className="btn-whatsapp text-base px-8 py-4">
                <i className="fab fa-whatsapp text-xl" /> WhatsApp +91 89763 23555
              </a>
            </div>
          </div>
        </article>
      </main>
    </>
  )
}
