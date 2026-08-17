import type { Metadata } from 'next'
import Link from 'next/link'

export const metadata: Metadata = {
  title: 'Partner With ParcelGo | Airport & Business Partnerships | ParcelGo Global',
  description: 'ParcelGo Global partners with airports, airlines, hotels, and ground handlers to provide seamless lost item return services for travelers worldwide.',
  alternates: { canonical: 'https://www.parcelgoglobal.com/partner-with-us' },
  openGraph: { url: 'https://www.parcelgoglobal.com/partner-with-us' },
}

const BENEFITS = [
  { icon: 'fas fa-heart', title: 'Improve Passenger Experience', desc: 'Returning lost belongings quickly builds trust and improves the overall airport experience.' },
  { icon: 'fas fa-cogs', title: 'Reduce Operational Work', desc: 'ParcelGo manages all logistics including pickup, packaging, courier management, and tracking.' },
  { icon: 'fas fa-globe-americas', title: 'Global Return Capability', desc: 'Passengers may live anywhere in the world. ParcelGo enables seamless domestic and international delivery.' },
  { icon: 'fas fa-search-location', title: 'Transparent Process', desc: 'Passengers receive real-time delivery tracking, secure handling, and clear communication throughout.' },
]

export default function PartnerWithUsPage() {
  return (
    <>
      <div className="hero-gradient pt-20">
        <div className="container-lg py-20 text-white text-center max-w-4xl mx-auto">
          <div className="inline-flex items-center gap-2 bg-white/10 border border-white/20 text-sm font-semibold px-4 py-2 rounded-full mb-8">🤝 Partnership Program</div>
          <h1 className="text-4xl sm:text-5xl font-bold font-['Poppins'] mb-6 leading-tight">Partner With ParcelGo</h1>
          <h2 className="text-xl text-blue-200 mb-6">Simplifying Lost & Found Item Returns for Airports</h2>
          <p className="text-blue-100 text-lg max-w-2xl mx-auto mb-10 leading-relaxed">
            Every day, travelers leave behind valuable belongings at airports — phones, passports, electronics, clothing, documents, and personal items. ParcelGo helps airports recover and return lost items to travelers quickly, securely, and efficiently.
          </p>
          <a href="mailto:corporate@parcelgoglobal.com?subject=Airport Partnership Inquiry" className="btn-whatsapp text-base px-8 py-4">
            <i className="fas fa-envelope" /> Become a Partner
          </a>
        </div>
      </div>

      <main id="main-content">
        <section className="section">
          <div className="container-lg">
            <div className="text-center mb-12">
              <p className="section-label">The Problem</p>
              <h2 className="section-title">The Challenge Airports Face</h2>
              <p className="section-subtitle mx-auto">Airport lost & found teams deal with complex operational hurdles every day.</p>
            </div>
            <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6">
              {[
                { icon: 'fas fa-boxes', title: 'Large volumes of lost items', desc: 'Handling thousands of items daily requires robust intake and inventory processes.' },
                { icon: 'fas fa-warehouse', title: 'Storage management', desc: 'Limited space for long-term storage of unclaimed belongings.' },
                { icon: 'fas fa-user-clock', title: 'Passenger coordination', desc: 'Extensive communication needed to verify ownership and arrange returns.' },
                { icon: 'fas fa-shipping-fast', title: 'Logistics & Shipping', desc: 'Complexities of domestic and international courier arrangements and packaging.' },
              ].map(c => (
                <div key={c.title} className="card text-center">
                  <div className="w-14 h-14 rounded-2xl bg-red-50 flex items-center justify-center mx-auto mb-4"><i className={`${c.icon} text-red-500 text-xl`} /></div>
                  <h4 className="font-bold text-slate-900 mb-2 font-['Poppins'] text-sm">{c.title}</h4>
                  <p className="text-sm text-slate-500">{c.desc}</p>
                </div>
              ))}
            </div>
          </div>
        </section>

        <section className="section-gray">
          <div className="container-lg">
            <div className="text-center mb-12">
              <p className="section-label">The Solution</p>
              <h2 className="section-title">The ParcelGo Solution</h2>
              <p className="section-subtitle mx-auto">A seamless end-to-end lost item return service.</p>
            </div>
            <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6">
              {[
                { icon: 'fas fa-check-circle', title: '1. Ownership Confirmation', desc: 'Passenger confirms ownership and provides delivery address through our secure platform.' },
                { icon: 'fas fa-truck-loading', title: '2. Pickup Coordination', desc: 'ParcelGo coordinates direct pickup from the airport lost & found at a scheduled time.' },
                { icon: 'fas fa-box-open', title: '3. Secure Packaging', desc: 'Items are professionally packed to ensure they reach the passenger safely.' },
                { icon: 'fas fa-globe', title: '4. Global Shipping', desc: 'The item is shipped via reliable couriers to the passenger, anywhere in the world.' },
              ].map(s => (
                <div key={s.title} className="card">
                  <div className="w-12 h-12 rounded-xl bg-blue-50 flex items-center justify-center mb-4"><i className={`${s.icon} text-blue-600 text-lg`} /></div>
                  <h4 className="font-bold text-slate-900 mb-2 font-['Poppins'] text-sm">{s.title}</h4>
                  <p className="text-sm text-slate-500">{s.desc}</p>
                </div>
              ))}
            </div>
            <p className="text-center mt-8 font-semibold text-blue-700">Airport staff no longer need to manage shipping logistics.</p>
          </div>
        </section>

        <section className="section">
          <div className="container-lg">
            <div className="text-center mb-12">
              <p className="section-label">Why Partner</p>
              <h2 className="section-title">Why Airports Partner With ParcelGo</h2>
            </div>
            <div className="grid sm:grid-cols-2 gap-6">
              {BENEFITS.map(b => (
                <div key={b.title} className="flex items-start gap-4 p-6 bg-white rounded-2xl border border-slate-100 shadow-sm hover:shadow-md transition-shadow">
                  <div className="w-12 h-12 rounded-xl bg-gradient-to-br from-blue-500 to-blue-700 flex items-center justify-center flex-shrink-0"><i className={`${b.icon} text-white text-lg`} /></div>
                  <div>
                    <h4 className="font-bold text-slate-900 mb-1 font-['Poppins']">{b.title}</h4>
                    <p className="text-sm text-slate-500 leading-relaxed">{b.desc}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </section>

        <section className="section-gray">
          <div className="container-lg">
            <div className="text-center mb-10">
              <p className="section-label">Our Partners</p>
              <h2 className="section-title">Who We Work With</h2>
            </div>
            <div className="grid grid-cols-3 sm:grid-cols-6 gap-4">
              {[
                { icon: 'fas fa-plane-arrival', label: 'Airports' },
                { icon: 'fas fa-id-card-alt', label: 'Lost & Found Depts' },
                { icon: 'fas fa-users-cog', label: 'Ground Handlers' },
                { icon: 'fas fa-shield-alt', label: 'Security Agencies' },
                { icon: 'fas fa-couch', label: 'Airport Lounges' },
                { icon: 'fas fa-hotel', label: 'Hotels & Hospitality' },
              ].map(w => (
                <div key={w.label} className="card text-center py-6">
                  <i className={`${w.icon} text-blue-600 text-2xl mb-3`} />
                  <p className="text-xs font-semibold text-slate-700 font-['Poppins']">{w.label}</p>
                </div>
              ))}
            </div>
          </div>
        </section>

        <section className="hero-gradient py-16">
          <div className="container-lg text-center text-white">
            <p className="text-sm font-bold uppercase tracking-widest text-blue-300 mb-4">Strategic Positioning</p>
            <h2 className="text-3xl font-bold font-['Poppins'] mb-4">&quot;Lost Item Recovery Platform for Travel Ecosystems&quot;</h2>
            <p className="text-blue-200 text-lg mb-2">Connecting: Airports, Airlines, Hotels, Lounges, and Security teams.</p>
            <p className="font-semibold italic text-blue-100">Because lost items move across all these touchpoints.</p>
          </div>
        </section>

        <section className="section">
          <div className="container-lg">
            <div className="max-w-2xl mx-auto text-center px-4">
              <p className="section-label">Get Started</p>
              <h2 className="section-title mb-4">Become a ParcelGo Partner</h2>
              <p className="text-slate-500 mb-8">Every time a passenger recovers a lost item quickly, it creates a lasting positive impression of your airport.</p>
              <div className="flex flex-col sm:flex-row items-center justify-center gap-4 flex-wrap">
                <a href="mailto:corporate@parcelgoglobal.com?subject=Airport Partnership Inquiry" className="btn-primary text-sm sm:text-base px-6 py-3 w-full sm:w-auto text-center">
                  <i className="fas fa-envelope flex-shrink-0" /> <span className="ml-2">corporate@parcelgoglobal.com</span>
                </a>
                <a href="https://wa.me/918976323555?text=I+want+to+partner+with+ParcelGo+Global" target="_blank" rel="noopener noreferrer" className="btn-whatsapp text-sm sm:text-base px-6 py-3 w-full sm:w-auto text-center">
                  <i className="fab fa-whatsapp" /> WhatsApp Us
                </a>
              </div>
              <div className="mt-8 p-6 bg-blue-50 rounded-2xl border border-blue-100">
                <h3 className="font-bold text-blue-900 font-['Poppins'] mb-2">Great Travel Service Doesn&apos;t End At Departure</h3>
                <p className="text-slate-500 text-sm">ParcelGo helps airports deliver that extra level of care that passengers remember.</p>
              </div>
            </div>
          </div>
        </section>
      </main>
    </>
  )
}
