import type { Metadata } from 'next'
import Link from 'next/link'
import ServiceWidgets from '@/components/ServiceWidgets'

export const metadata: Metadata = {
  title: 'Airport Lost Item Recovery & Express Delivery Services | ParcelGo Global',
  description: 'ParcelGo Global offers airport lost item recovery, international express delivery, B2B logistics, retail last-mile, and partner franchise services across 50+ countries.',
  alternates: { canonical: 'https://www.parcelgoglobal.com/services' },
  openGraph: { url: 'https://www.parcelgoglobal.com/services' },
}

const servicesJsonLd = {
  '@context': 'https://schema.org',
  '@type': 'ItemList',
  name: 'ParcelGo Global Services',
  url: 'https://www.parcelgoglobal.com/services',
  itemListElement: [
    { '@type': 'ListItem', position: 1, name: 'Airport Lost Item Recovery & Worldwide Delivery', url: 'https://www.parcelgoglobal.com/airports' },
    { '@type': 'ListItem', position: 2, name: 'Customised Express Delivery Solutions', url: 'https://www.parcelgoglobal.com/services' },
    { '@type': 'ListItem', position: 3, name: 'B2B & Large Scale Manufacturing Solutions', url: 'https://www.parcelgoglobal.com/services' },
    { '@type': 'ListItem', position: 4, name: 'Retail Last Mile Delivery Solutions', url: 'https://www.parcelgoglobal.com/services' },
    { '@type': 'ListItem', position: 5, name: 'Empowering Feet on the Street Partner Network', url: 'https://www.parcelgoglobal.com/partner-with-us' },
  ],
}

const SERVICES = [
  { num: '01', icon: 'fas fa-suitcase-rolling', gradient: 'from-blue-500 to-blue-700', title: 'Airport Lost Item Recovery', desc: 'We act as your authorized representative — collecting lost items from 17 airports across India and internationally, and shipping them directly to your doorstep anywhere in the world.', features: ['17 airports covered', 'Authorized agent pickup', 'Documentation handled', 'Same-day coordination', 'Worldwide delivery'], cta: { label: 'View All Airports', to: '/airports' } },
  { num: '02', icon: 'fas fa-shipping-fast', gradient: 'from-violet-500 to-violet-700', title: 'Customised Express Delivery Solutions', desc: 'Customised express delivery solutions at domestic and international level, designed to meet your specific timeline and budget requirements with precision and reliability.', features: ['Domestic express delivery', 'International express shipping', 'Real-time tracking systems', 'Flexible pickup and delivery schedules'], cta: { label: 'Get a Quote', href: 'https://wa.me/918976323555?text=I+need+an+express+delivery+quote' } },
  { num: '03', icon: 'fas fa-industry', gradient: 'from-emerald-500 to-emerald-700', title: 'B2B & Large Scale Manufacturing Solutions', desc: 'B2B and large scale manufacturing and export driven customers seeking a solution driven service provider. Comprehensive logistics support for enterprise-level operations.', features: ['Large scale manufacturing support', 'Export driven logistics', 'Supply chain integration', 'Dedicated solution-driven service'], cta: { label: 'Enquire Now', href: 'https://wa.me/918976323555?text=I+have+a+B2B+logistics+enquiry' } },
  { num: '04', icon: 'fas fa-mobile-alt', gradient: 'from-amber-500 to-orange-600', title: 'Retail Last Mile Delivery Solutions', desc: 'Retail customers wanting last mile delivery solutions supported by modern AI led App and Portal. Advanced technology-driven solutions for seamless customer experience.', features: ['Modern AI led applications', 'Customer portal integration', 'Last mile delivery optimization', 'Real-time tracking and notifications'], cta: { label: 'Learn More', href: 'https://wa.me/918976323555?text=I+need+last+mile+delivery+solutions' } },
  { num: '05', icon: 'fas fa-users', gradient: 'from-rose-500 to-pink-700', title: 'Empowering Feet on the Street', desc: 'Empowering the feet on the street to partner with ParcelGo and serve SMBs across India. Building a comprehensive network of local partners for nationwide coverage.', features: ['Local franchise opportunities', 'Training and support', 'Technology platform access', 'Commission-based earnings'], cta: { label: 'Join Network', to: '/partner-with-us' } },
]

export default function ServicesPage() {
  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(servicesJsonLd) }} />
      <div className="hero-gradient pt-20">
        <div className="container-lg py-16 text-white">
          <div className="text-sm text-blue-200 mb-6">
            <Link href="/" className="hover:text-white transition-colors">Home</Link>
            <span className="mx-2">›</span><span>Services</span>
          </div>
          <div className="w-16 h-16 rounded-2xl bg-white/15 flex items-center justify-center mb-6">
            <i className="fas fa-shipping-fast text-2xl" />
          </div>
          <h1 className="text-3xl sm:text-4xl lg:text-5xl font-bold font-['Poppins'] mb-4">Our Services</h1>
          <p className="text-blue-100 text-lg max-w-2xl">Five strategic pillars driving ParcelGo Global&apos;s expansion across India and internationally.</p>
        </div>
      </div>
      <main id="main-content">
        <section className="section">
          <div className="container-lg">
            <div className="text-center mb-16">
              <p className="section-label">What We Offer</p>
              <h2 className="section-title">Our Multi-Pronged Approach</h2>
              <p className="section-subtitle mx-auto">From airport recovery to B2B logistics — we do it all.</p>
            </div>
            <div className="space-y-8">
              {SERVICES.map((s, i) => (
                <div key={s.num} className={`flex flex-col ${i % 2 === 0 ? 'lg:flex-row' : 'lg:flex-row-reverse'} gap-8 items-center bg-white rounded-3xl border border-slate-100 shadow-sm hover:shadow-lg transition-shadow duration-300 overflow-hidden`}>
                  <div className={`bg-gradient-to-br ${s.gradient} flex items-center justify-center p-12 lg:min-w-64 w-full lg:w-auto`}>
                    <div className="text-center text-white">
                      <p className="text-6xl font-bold opacity-20 font-['Poppins'] mb-2">{s.num}</p>
                      <i className={`${s.icon} text-5xl`} />
                    </div>
                  </div>
                  <div className="p-8 flex-1">
                    <h3 className="text-xl font-bold text-slate-900 font-['Poppins'] mb-3">{s.title}</h3>
                    <p className="text-slate-600 leading-relaxed mb-6">{s.desc}</p>
                    <ul className="grid grid-cols-1 sm:grid-cols-2 gap-2 mb-6">
                      {s.features.map(f => (
                        <li key={f} className="flex items-center gap-2 text-sm text-slate-700">
                          <i className="fas fa-check-circle text-blue-500 flex-shrink-0" /> {f}
                        </li>
                      ))}
                    </ul>
                    {s.cta.to ? (
                      <Link href={s.cta.to} className="btn-primary">{s.cta.label} <i className="fas fa-arrow-right" /></Link>
                    ) : (
                      <a href={s.cta.href} target="_blank" rel="noopener noreferrer" className="btn-whatsapp">
                        <i className="fab fa-whatsapp" /> {s.cta.label}
                      </a>
                    )}
                  </div>
                </div>
              ))}
            </div>
          </div>
        </section>
        
        <ServiceWidgets />

        <section className="section-gray">
          <div className="container-lg">
            <div className="bg-gradient-to-br from-slate-900 to-blue-900 rounded-3xl p-8 sm:p-14 text-center text-white">
              <div className="w-16 h-16 rounded-2xl bg-white/10 flex items-center justify-center mx-auto mb-6 text-3xl">✈️</div>
              <h2 className="text-2xl sm:text-3xl font-bold font-['Poppins'] mb-4">Lost Something at the Airport?</h2>
              <p className="text-blue-200 mb-8 max-w-xl mx-auto text-lg">We cover 17 airports across India and internationally — collecting your lost item and shipping it to your door, anywhere in the world.</p>
              <div className="flex flex-wrap gap-4 justify-center">
                <Link href="/airports" className="btn-primary text-base px-8 py-4">View All 17 Airports</Link>
                <a href="https://wa.me/918976323555?text=I+lost+an+item+at+the+airport" target="_blank" rel="noopener noreferrer" className="btn-whatsapp text-base px-8 py-4"><i className="fab fa-whatsapp text-xl" /> WhatsApp Us Now</a>
              </div>
            </div>
          </div>
        </section>
      </main>
    </>
  )
}
