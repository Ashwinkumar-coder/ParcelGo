import type { Metadata } from 'next'
import Link from 'next/link'

export const metadata: Metadata = {
  title: 'About ParcelGo Global | Airport Lost Item Recovery — Mumbai, India',
  description: "Learn about ParcelGo Global — India's specialist airport lost item recovery and international express delivery company, backed by 100 years of logistics expertise.",
  alternates: { canonical: 'https://www.parcelgoglobal.com/about' },
  openGraph: { url: 'https://www.parcelgoglobal.com/about' },
}

const aboutJsonLd = {
  '@context': 'https://schema.org',
  '@type': 'AboutPage',
  name: 'About ParcelGo Global',
  url: 'https://www.parcelgoglobal.com/about',
  description: "India's specialist airport lost item recovery and international express delivery company.",
  publisher: { '@type': 'Organization', name: 'ParcelGo Global', url: 'https://www.parcelgoglobal.com/' },
}

export default function AboutPage() {
  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(aboutJsonLd) }} />
      <div className="hero-gradient pt-20">
        <div className="container-lg py-16 text-white">
          <div className="text-sm text-blue-200 mb-6">
            <Link href="/" className="hover:text-white transition-colors">Home</Link>
            <span className="mx-2">›</span><span>About Us</span>
          </div>
          <div className="w-16 h-16 rounded-2xl bg-white/15 flex items-center justify-center mb-6">
            <i className="fas fa-globe text-2xl" />
          </div>
          <h1 className="text-3xl sm:text-4xl lg:text-5xl font-bold font-['Poppins'] mb-4">About ParcelGo Global</h1>
          <p className="text-blue-100 text-lg max-w-2xl">International and domestic express delivery — backed by founders with a century of logistics expertise.</p>
        </div>
      </div>

      <main id="main-content">
        <section className="section">
          <div className="container-lg">
            <div className="grid lg:grid-cols-2 gap-16 items-center">
              <div>
                <p className="section-label">Our Story</p>
                <h2 className="section-title mb-6">International and Domestic Express Delivery Company</h2>
                <p className="text-slate-600 leading-relaxed mb-4">
                  ParcelGo Global is an international and domestic express delivery company, backed by founders with about a century old experience in the logistics sector. We stand as a testament to enduring excellence, bringing unparalleled expertise to the modern express delivery landscape.
                </p>
                <p className="text-slate-600 leading-relaxed mb-6">
                  We strive to partner with businesses looking to trade across geographies, revolutionizing global logistics through innovative, customized solutions that empower seamless international commerce while maintaining the highest standards of reliability and efficiency.
                </p>
                <div className="flex items-center gap-4">
                  <a href="https://wa.me/918976323555?text=Hello%2C%20I%20would%20like%20to%20know%20more%20about%20ParcelGo" target="_blank" rel="noopener noreferrer" className="btn-whatsapp"><i className="fab fa-whatsapp" /> WhatsApp Us</a>
                  <Link href="/services" className="btn-secondary">Our Services</Link>
                </div>
              </div>
              <div className="grid grid-cols-2 gap-4">
                {[
                  { icon: 'fas fa-globe-americas', color: 'from-blue-500 to-blue-700', title: 'Global Reach', desc: 'Expanding presence across major international transit hubs' },
                  { icon: 'fas fa-cogs', color: 'from-violet-500 to-violet-700', title: 'Custom Solutions', desc: 'Tailored express delivery solutions for every business need' },
                  { icon: 'fas fa-mobile-alt', color: 'from-emerald-500 to-emerald-700', title: 'AI-Powered Technology', desc: 'Modern AI-led apps and portals for seamless experience' },
                  { icon: 'fas fa-handshake', color: 'from-amber-500 to-orange-600', title: 'Strategic Partnerships', desc: 'Empowering local partners to serve SMBs across India' },
                ].map(f => (
                  <div key={f.title} className="card">
                    <div className={`w-12 h-12 rounded-xl bg-gradient-to-br ${f.color} flex items-center justify-center mb-4 shadow-lg`}>
                      <i className={`${f.icon} text-white text-lg`} />
                    </div>
                    <h4 className="font-bold text-slate-900 mb-1 font-['Poppins'] text-sm">{f.title}</h4>
                    <p className="text-xs text-slate-500 leading-relaxed">{f.desc}</p>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </section>

        <section className="section-gray">
          <div className="container-lg">
            <div className="max-w-3xl mx-auto text-center">
              <p className="section-label">Our Mission</p>
              <h2 className="section-title mb-6">Our Multi-Pronged Approach for Growth and Scale</h2>
              <p className="text-slate-600 leading-relaxed text-lg">
                We strive to partner with businesses looking to trade across geographies, revolutionizing global logistics through innovative, customized solutions that empower seamless international commerce.
              </p>
            </div>
          </div>
        </section>

        <section className="section">
          <div className="container-lg">
            <div className="grid lg:grid-cols-2 gap-16 items-center">
              <div>
                <p className="section-label">Global Expansion</p>
                <h2 className="section-title mb-6">What&apos;s Next — ParcelGo Global Expansion</h2>
                <p className="text-slate-600 leading-relaxed mb-8">
                  ParcelGo is working on expanding its Global footprint with presence in major international transit hubs like Dubai and Singapore. We strive to partner with businesses looking to trade across geographies.
                </p>
                <div className="space-y-4">
                  {[
                    { city: 'Dubai Hub', desc: 'Strategic Middle East operations center' },
                    { city: 'Singapore Hub', desc: 'Southeast Asia logistics gateway' },
                  ].map(loc => (
                    <div key={loc.city} className="flex items-center gap-4 p-4 bg-blue-50 rounded-xl border border-blue-100">
                      <div className="w-10 h-10 rounded-lg bg-blue-600 flex items-center justify-center flex-shrink-0">
                        <i className="fas fa-map-marker-alt text-white" />
                      </div>
                      <div>
                        <h4 className="font-bold text-slate-900 font-['Poppins']">{loc.city}</h4>
                        <p className="text-sm text-slate-500">{loc.desc}</p>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
              <div className="relative rounded-3xl overflow-hidden bg-gradient-to-br from-slate-800 to-blue-900 p-10 flex items-center justify-center min-h-64">
                <div className="text-center text-white">
                  <i className="fas fa-globe-asia text-8xl opacity-20 mb-4" />
                  <div className="space-y-3">
                    {[{ flag: '🇮🇳', loc: 'India', note: 'HQ · 10 Airports' }, { flag: '🇦🇪', loc: 'Dubai (DXB)', note: 'Operating' }, { flag: '🇸🇬', loc: 'Singapore (SIN)', note: 'Expanding' }].map(p => (
                      <div key={p.loc} className="flex items-center justify-center gap-3 bg-white/10 rounded-xl px-6 py-3">
                        <span className="text-2xl">{p.flag}</span>
                        <div className="text-left">
                          <p className="font-bold text-sm font-['Poppins']">{p.loc}</p>
                          <p className="text-xs text-blue-200">{p.note}</p>
                        </div>
                      </div>
                    ))}
                  </div>
                </div>
              </div>
            </div>
          </div>
        </section>

        <section className="section-gray">
          <div className="container-lg">
            <div className="bg-gradient-to-r from-blue-700 to-slate-800 rounded-3xl p-8 sm:p-12 text-center text-white">
              <h3 className="text-2xl sm:text-3xl font-bold font-['Poppins'] mb-3">Ready to Partner with Us?</h3>
              <p className="text-blue-200 mb-8 max-w-xl mx-auto">Let&apos;s discuss how we can build the future of logistics together</p>
              <Link href="/partner-with-us" className="btn-primary text-base px-8 py-4">Explore Partnerships <i className="fas fa-arrow-right" /></Link>
            </div>
          </div>
        </section>
      </main>
    </>
  )
}
