import type { Metadata } from 'next'
import Link from 'next/link'
import FaqAccordion from '@/components/FaqAccordion'
export const metadata: Metadata = {
  title: 'FAQ | Airport Lost & Found & Shipping Questions | ParcelGo Global',
  description: 'Answers to common questions about airport lost item recovery, international shipping, customs, tracking, and business accounts at ParcelGo Global.',
  alternates: { canonical: 'https://www.parcelgoglobal.com/faq' },
  openGraph: { url: 'https://www.parcelgoglobal.com/faq' },
}

const faqJsonLd = {
  '@context': 'https://schema.org',
  '@type': 'FAQPage',
  mainEntity: [
    { '@type': 'Question', name: 'How do I recover a lost item from an Indian airport?', acceptedAnswer: { '@type': 'Answer', text: "Report it to the airport's Lost & Found department immediately. Most Indian airports hold items for 60–90 days. ParcelGo Global acts as your authorized agent — we collect your item and deliver it anywhere in India or worldwide. WhatsApp +91 89763 23555." } },
    { '@type': 'Question', name: 'Does the airport courier or post lost items to passengers?', acceptedAnswer: { '@type': 'Answer', text: 'No. Airports in India and internationally do NOT courier lost items to passengers. Items must be collected in person or via an authorized representative. ParcelGo Global provides this service — we collect and ship it to you worldwide.' } },
    { '@type': 'Question', name: 'Which airports does ParcelGo cover?', acceptedAnswer: { '@type': 'Answer', text: 'ParcelGo covers 17 airports — Indian: Mumbai, Delhi, Bangalore, Hyderabad, Kolkata, Chennai, Goa, Kochi, Pune, Ahmedabad. International: Dubai, London Heathrow, Paris CDG, Singapore, Hong Kong, Frankfurt, Amsterdam.' } },
    { '@type': 'Question', name: 'How long do Indian airports hold lost items?', acceptedAnswer: { '@type': 'Answer', text: 'Most Indian airports hold unclaimed lost items for 60-90 days, after which they may be auctioned or destroyed. Act immediately.' } },
    { '@type': 'Question', name: 'Can someone else collect my lost item from the airport?', acceptedAnswer: { '@type': 'Answer', text: "Yes. Most airports allow an authorized representative with a signed authorization letter, a copy of your ID, and the representative's valid ID. ParcelGo Global specializes in this." } },
    { '@type': 'Question', name: 'How do I contact ParcelGo Global?', acceptedAnswer: { '@type': 'Answer', text: 'WhatsApp (24/7): +91 89763 23555. Email: corporate@parcelgoglobal.com. Office: 26, Horniman Circle Chambers, SA Brelvi Road, Fort, Mumbai 400001.' } },
  ],
}

const FAQ_CATEGORIES = [
  {
    id: 'lost-found', icon: 'fas fa-plane-arrival', label: 'Airport Lost & Found', color: 'bg-blue-600',
    items: [
      { q: 'How do I recover a lost item from an Indian airport?', a: "Report it to the airport's Lost & Found department immediately. Most Indian airports hold items for 60–90 days. If you cannot go in person, appoint an authorized representative. ParcelGo Global acts as your authorized agent — we collect your item and deliver it anywhere in India or worldwide. WhatsApp us at +91 89763 23555." },
      { q: 'Does the airport courier or post lost items to passengers?', a: 'No. Airports in India and internationally — including Mumbai, Delhi, Dubai (DXB), London Heathrow (LHR), and Singapore Changi (SIN) — do NOT courier lost items to passengers. Items must be collected in person or via an authorized representative. ParcelGo Global provides this service — we collect and ship it to you worldwide.' },
      { q: 'Which airports does ParcelGo cover for lost item recovery?', a: 'We cover 17 airports: Indian: Mumbai (BOM), Delhi (DEL), Bangalore (BLR), Hyderabad (HYD), Kolkata (CCU), Chennai (MAA), Goa (GOI), Kochi (COK), Pune (PNQ), Ahmedabad (AMD). International: Dubai (DXB), London Heathrow (LHR), Singapore (SIN), Paris CDG, Hong Kong (HKG), Frankfurt (FRA), Amsterdam (AMS).' },
      { q: 'How long do Indian airports hold lost items?', a: 'Most Indian airports hold unclaimed lost items for 60–90 days, after which they may be auctioned or destroyed. Mumbai (CSMIA) and Delhi (IGI) typically hold for 90 days. International airports vary — most hold for 30–90 days. Act immediately — do not wait.' },
      { q: 'Can someone else collect my lost item from the airport?', a: "Yes. Most airports allow an authorized representative to collect with: (1) a signed authorization letter from you, (2) a copy of your ID, (3) the representative's valid ID. ParcelGo Global specializes in this — we handle all documentation, collect the item, and deliver it to you anywhere in the world." },
      { q: 'How much does airport lost item recovery cost?', a: "Costs depend on the item's size, weight, and your delivery destination. Inquiry is completely free. WhatsApp us with your airport and item details for an instant, no-obligation quote." },
    ],
  },
  {
    id: 'services', icon: 'fas fa-shipping-fast', label: 'Services & How It Works', color: 'bg-violet-600',
    items: [
      { q: 'What delivery and logistics services do you offer?', a: 'ParcelGo Global offers: (1) Airport Lost Item Recovery & Worldwide Delivery; (2) International Express Shipping (50+ countries); (3) Domestic Premium & Surface Shipping; (4) Same-day & 24-hour time-bound delivery; (5) B2B & bulk logistics; (6) Last-mile retail delivery.' },
      { q: 'How do I book a shipment or schedule a pickup?', a: 'Call/WhatsApp +91 89763 23555. For airport lost item recovery, WhatsApp us immediately with your airport and item description.' },
      { q: 'What are your transit time expectations?', a: 'Domestic: Same-day and 24-hour time-bound options available across India. International: Typically 2–7 business days depending on the destination country and chosen service level.' },
    ],
  },
  {
    id: 'contact', icon: 'fas fa-headset', label: 'Contact, Tracking & Support', color: 'bg-green-600',
    items: [
      { q: 'How do I contact ParcelGo Global?', a: 'WhatsApp (24/7): +91 89763 23555\nEmail: corporate@parcelgoglobal.com or support@parcelgo.co.in\nOffice: 26, Horniman Circle Chambers, SA Brelvi Road, Fort, Mumbai 400001\nHours: 8 AM – 9 PM IST (support available 24/7 on WhatsApp)' },
      { q: 'How can I track my shipment?', a: 'WhatsApp +91 89763 23555 for a real-time shipment status update — our team will respond instantly.' },
    ],
  },
  {
    id: 'international', icon: 'fas fa-globe', label: 'International Shipping & Customs', color: 'bg-orange-500',
    items: [
      { q: 'Does ParcelGo help with customs paperwork?', a: 'Yes — ParcelGo Global assists with customs clearance documentation for international shipments. Customers must provide accurate item descriptions and declared values. We coordinate with customs authorities on your behalf.' },
      { q: 'What items are prohibited from shipping?', a: 'Hazardous materials, contraband, and items restricted by Indian or destination country laws. Always check local regulations before shipping. Contact support if you are unsure about specific items.' },
    ],
  },
  {
    id: 'business', icon: 'fas fa-handshake', label: 'Business Accounts & Franchise', color: 'bg-slate-700',
    items: [
      { q: 'How do I open a business account or become a partner?', a: 'Email corporate@parcelgoglobal.com or WhatsApp +91 89763 23555. Franchise options: Store-in-Store (₹25,000) or Dedicated Store (₹1,00,000+). Commission: 15% domestic, 5% international.' },
    ],
  },
]

export default function FAQPage() {
  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(faqJsonLd) }} />
      <div className="hero-gradient pt-20">
        <div className="container-lg py-16 text-white">
          <div className="text-sm text-blue-200 mb-6">
            <Link href="/" className="hover:text-white transition-colors">Home</Link>
            <span className="mx-2">›</span><span>FAQ</span>
          </div>
          <div className="w-16 h-16 rounded-2xl bg-white/15 flex items-center justify-center mb-6">
            <i className="fas fa-question-circle text-2xl" />
          </div>
          <h1 className="text-3xl sm:text-4xl lg:text-5xl font-bold font-['Poppins'] mb-4">Frequently Asked Questions</h1>
          <p className="text-blue-100 text-lg max-w-2xl">Find answers about airport lost item recovery, shipping, customs, and business partnerships.</p>
        </div>
      </div>
      <main id="main-content">
        <section className="section">
          <div className="container-lg">
            <div className="max-w-3xl mx-auto space-y-6">
              {FAQ_CATEGORIES.map(cat => (
                <div key={cat.id} className="bg-white border border-slate-200 rounded-2xl overflow-hidden shadow-sm">
                  <div className="flex items-center gap-3 px-6 py-4 border-b border-slate-100 bg-slate-50">
                    <span className={`w-8 h-8 rounded-lg flex items-center justify-center text-sm text-white flex-shrink-0 ${cat.color}`}><i className={cat.icon} /></span>
                    <h2 className="font-bold text-slate-900 font-['Poppins'] text-base">{cat.label}</h2>
                    <span className="ml-auto text-xs font-semibold text-slate-400 bg-slate-100 px-2 py-0.5 rounded-full">{cat.items.length} {cat.items.length === 1 ? 'question' : 'questions'}</span>
                  </div>
                  <div className="p-5 bg-slate-50/50">
                    <FaqAccordion items={cat.items} />
                  </div>
                </div>
              ))}
              <div className="text-center bg-gradient-to-br from-blue-700 to-slate-800 rounded-2xl p-10 text-white mt-4">
                <div className="w-12 h-12 bg-white/10 rounded-2xl flex items-center justify-center mx-auto mb-4"><i className="fas fa-comment-dots text-white text-xl" /></div>
                <h3 className="text-xl font-bold font-['Poppins'] mb-2">Still have a question?</h3>
                <p className="text-blue-200 mb-6">Our team is available 24/7 on WhatsApp — get an instant reply.</p>
                <div className="flex flex-wrap justify-center gap-4">
                  <a href="https://wa.me/918976323555?text=I+have+a+question+about+ParcelGo" target="_blank" rel="noopener noreferrer" className="btn-whatsapp"><i className="fab fa-whatsapp" /> WhatsApp Us</a>
                  <Link href="/contact" className="btn-outline-white"><i className="fas fa-envelope" /> Send a Message</Link>
                </div>
              </div>
            </div>
          </div>
        </section>
      </main>
    </>
  )
}
