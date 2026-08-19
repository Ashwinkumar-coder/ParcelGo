import type { Metadata } from 'next'
import Link from 'next/link'

export const metadata: Metadata = {
  title: 'Blog — Airport Lost & Found Guides | ParcelGo Global',
  description: 'Expert guides for recovering lost items from Mumbai, Delhi, Bangalore, Hyderabad, and international airports. Step-by-step recovery process, Lost & Found contacts, and worldwide delivery.',
  alternates: { canonical: 'https://www.parcelgoglobal.com/blog' },
  openGraph: { url: 'https://www.parcelgoglobal.com/blog' },
}

const ALL_POSTS = [
  { slug: '/blog/changi-airport-lost-and-found-terminal-guide', tag: '✈️ Changi Airport (SIN)', title: 'Singapore Changi Airport Lost & Found: Complete Terminal 1–4 Guide', excerpt: 'Lost something at Changi? A terminal-by-terminal guide (T1–T4 + Jewel) to reporting, recovery, and getting your item shipped home.', date: 'August 19, 2026', author: 'ParcelGo Team', readTime: '6 min', airports: ['Singapore', 'Changi'] },
  { slug: '/blog/dubai-airport-dxb-lost-and-found-terminal-guide', tag: '✈️ Dubai Airport (DXB)', title: 'Dubai International Airport (DXB) Lost & Found: Terminal 1, 2 & 3 Guide', excerpt: 'A terminal-by-terminal guide to reporting a lost item at Dubai International Airport (DXB) and getting it recovered and shipped to you.', date: 'August 19, 2026', author: 'ParcelGo Team', readTime: '5 min', airports: ['Dubai', 'DXB'] },
  { slug: '/blog/heathrow-airport-lost-and-found-terminal-guide', tag: '✈️ Heathrow Airport (LHR)', title: 'London Heathrow Lost & Found: Terminal 2, 3, 4 & 5 Guide', excerpt: 'A complete terminal-by-terminal guide to reporting and recovering a lost item at London Heathrow Airport, across T2, T3, T4 and T5.', date: 'August 19, 2026', author: 'ParcelGo Team', readTime: '5 min', airports: ['London', 'Heathrow'] },
  { slug: '/blog/amsterdam-schiphol-lost-and-found-guide', tag: '✈️ Schiphol Airport (AMS)', title: 'Amsterdam Schiphol Lost & Found: How to Report, Contact & Collect Your Item', excerpt: 'How lost and found actually works at Amsterdam Schiphol — reporting, the drop-off process, and how to get a recovered item shipped to you.', date: 'August 19, 2026', author: 'ParcelGo Team', readTime: '5 min', airports: ['Amsterdam', 'Schiphol'] },
  { slug: '/blog/paris-cdg-airport-lost-and-found-guide', tag: '✈️ CDG Airport (CDG)', title: 'Paris Charles de Gaulle (CDG) Lost & Found: Complete Contact & Recovery Guide', excerpt: 'A complete guide to Objets Trouvés at Charles de Gaulle Airport — how CDG lost and found process works and how to recover your item.', date: 'August 19, 2026', author: 'ParcelGo Team', readTime: '5 min', airports: ['Paris', 'CDG'] },
  { slug: '/blog/mumbai-airport-terminal-2-lost-and-found', tag: '✈️ Mumbai Airport (BOM)', title: 'Mumbai Airport Terminal 2 Lost & Found: Direct Contact & Recovery Process', excerpt: 'How to report and recover a lost item at Mumbai Airport Terminal 2, and how to get it shipped to you if you\'ve already left the city.', date: 'August 19, 2026', author: 'ParcelGo Team', readTime: '5 min', airports: ['Mumbai'] },
  { slug: '/blog/unclaimed-airport-lost-and-found-auction-process', tag: '🧳 Lost & Found Explainer', title: 'What Happens to Unclaimed Airport Lost & Found Items? (The Auction Process Explained)', excerpt: 'What actually happens to items nobody claims at airport lost and found — the holding period, auctions, and why reporting fast matters.', date: 'August 19, 2026', author: 'ParcelGo Team', readTime: '6 min', airports: ['All airports'] },
  { slug: '/blog/delhi-airport-tracking-status-gw-explained', tag: '📦 Tracking Guide', title: 'What Does "GW" Mean on Your Delhi Airport Tracking? A Status Code Guide', excerpt: 'Seeing "GW" on a Delhi airport tracking update? Here\'s what it most commonly means, and what to do if your shipment seems stuck.', date: 'August 19, 2026', author: 'ParcelGo Team', readTime: '5 min', airports: ['Delhi'] },
  { slug: '/blog/airport-lost-items-recovery', tag: '✈️ Lost & Found Guide', title: 'Your Complete Guide to Recovering Lost Items from Indian Airports', excerpt: "Lost your laptop, passport, or wallet at an Indian airport? This guide walks you through exactly what to do — from the first 60 minutes to nationwide doorstep delivery.", date: 'January 7, 2026', author: 'ParcelGo Team', readTime: '10 min', airports: ['Mumbai', 'Delhi', 'Bangalore', 'Hyderabad'] },
  { slug: '/blog/mumbai-airport-lost-and-found', tag: '✈️ Mumbai Airport (BOM)', title: 'Mumbai Airport Lost & Found — Complete Recovery Guide 2024', excerpt: "Lost something at Chhatrapati Shivaji Maharaj International Airport? Terminal contacts, 90-day hold rules, and how ParcelGo recovers and delivers your item.", date: 'December 1, 2024', author: 'ParcelGo Team', readTime: '8 min', airports: ['Mumbai'] },
  { slug: '/blog/bangalore-airport-lost-and-found', tag: '✈️ Bangalore Airport (BLR)', title: 'Bangalore Airport Lost & Found — Complete Recovery Guide 2024', excerpt: 'Lost an item at Kempegowda International Airport Bengaluru? BIAL Lost & Found contacts, 60-day hold window, step-by-step recovery, and worldwide delivery via ParcelGo.', date: 'December 10, 2024', author: 'Rahul Thakkar', readTime: '8 min', airports: ['Bangalore'] },
  { slug: '/blog/hyderabad-airport-lost-and-found', tag: '✈️ Hyderabad Airport (HYD)', title: 'Hyderabad Airport Lost & Found — Complete Recovery Guide 2024', excerpt: 'Left something at Rajiv Gandhi International Airport? RGIA contacts, 60-day hold rules, authorized collection process, and how ParcelGo delivers your item anywhere in the world.', date: 'December 15, 2024', author: 'Priya Sharma', readTime: '7 min', airports: ['Hyderabad'] },
  { slug: '/blog/delhi-airport-lost-and-found-guide', tag: '✈️ Delhi Airport (DEL)', title: 'Delhi Airport Lost & Found — Your Complete Guide to IGI Recovery', excerpt: 'Lost something at Indira Gandhi International Airport? This guide has T1/T2/T3 terminal contacts, DIAL Lost & Found process, and how ParcelGo recovers and ships your item.', date: 'March 10, 2024', author: 'ParcelGo Team', readTime: '9 min', airports: ['Delhi'] },
  { slug: '/blog/lost-passport-at-airport', tag: '🛂 Passport & Documents', title: "Lost Your Passport at the Airport? Here's Exactly What to Do", excerpt: "Losing a passport at an airport is frightening — but it's recoverable. This guide covers the emergency steps, Indian consulate process, and how to fast-track your passport recovery.", date: 'February 20, 2024', author: 'ParcelGo Team', readTime: '7 min', airports: ['All airports'] },
  { slug: '/blog/lost-duty-free-items', tag: '🛍️ Duty-Free & Shopping', title: 'Lost Duty-Free Items at the Airport? Step-by-Step Recovery Guide', excerpt: 'Forgot your duty-free shopping bag at the airport or onboard? Learn the rules for liquid exemptions, customs, and how to recover your items.', date: 'July 30, 2026', author: 'ParcelGo Team', readTime: '5 min', airports: ['All airports'] },
  { slug: '/blog/baggage-compensation-vs-lost-found', tag: '⚖️ Regulations & Tips', title: 'Airline Baggage Compensation vs Airport Lost & Found: Key Differences', excerpt: 'Understand the difference between airline baggage compensation for lost checked bags versus retrieving left-behind items from the airport lost & found.', date: 'July 30, 2026', author: 'ParcelGo Team', readTime: '6 min', airports: ['All airports'] },
  { slug: '/blog/lost-wallet-at-airport', tag: '💳 Wallet & Cards', title: 'Lost Your Wallet at the Airport? Do These 5 Things Immediately', excerpt: 'Losing a wallet at the airport is stressful. Learn the immediate steps to take, card-blocking checklists, and how ParcelGo recovers and delivers it to you.', date: 'August 4, 2026', author: 'ParcelGo Team', readTime: '6 min', airports: ['All airports'] },
  { slug: '/blog/lost-phone-at-airport', tag: '📱 Devices & Tech', title: 'Lost Your Phone at the Airport? How to Track & Recover It', excerpt: 'Lost your smartphone at the airport? Learn how to track it using Find My iPhone or Google Find My Device, report it, and have ParcelGo deliver it home.', date: 'August 4, 2026', author: 'ParcelGo Team', readTime: '6 min', airports: ['All airports'] },
  { slug: '/blog/what-happens-lost-baggage-india', tag: '🧳 Checked Baggage', title: 'What Happens to Lost Baggage in India? The Full Claim Process Explained', excerpt: 'Lost checked baggage at an Indian airport? Learn the airline claim rules, baggage tracking process, and your rights to compensation under DGCA rules.', date: 'August 4, 2026', author: 'ParcelGo Team', readTime: '6 min', airports: ['All airports'] },
  { slug: '/blog/airport-lost-item-delivered-home', tag: '🚚 Doorstep Delivery', title: 'Can You Get a Lost Airport Item Delivered to Your Home?', excerpt: "Official airports require in-person collection for lost property. Learn how you can get your lost items collected and delivered directly to your home worldwide.", date: 'August 4, 2026', author: 'ParcelGo Team', readTime: '5 min', airports: ['All airports'] },
  { slug: '/blog/same-day-delivery-mumbai', tag: '🚀 Same-Day Shipping', title: 'Same-Day Delivery in Mumbai: How It Actually Works', excerpt: 'Need something delivered across Mumbai today? Learn about same-day courier options, transit times, and how ParcelGo handles urgent shipments.', date: 'August 4, 2026', author: 'ParcelGo Team', readTime: '5 min', airports: ['All airports'] },
  { slug: '/blog/same-day-delivery-delhi', tag: '🚀 Same-Day Shipping', title: 'Same-Day Delivery in Delhi NCR: How It Works', excerpt: 'Need urgent delivery across Delhi, Noida, Gurgaon, or Ghaziabad today? Learn about same-day courier options, transit routes, and booking details.', date: 'August 4, 2026', author: 'ParcelGo Team', readTime: '5 min', airports: ['All airports'] },
  { slug: '/blog/airport-to-airport-courier-service', tag: '✈️ Cargo & Logistics', title: 'Airport-to-Airport Courier Service: What It Is & When You Need It', excerpt: 'Learn how airport-to-airport cargo and courier shipping works, the transit timelines, customs rules, and when to choose it over standard door-to-door options.', date: 'August 4, 2026', author: 'ParcelGo Team', readTime: '5 min', airports: ['All airports'] },
  { slug: '/blog/how-courier-pricing-works-india', tag: '💰 Pricing & Tips', title: 'How Courier Pricing Works in India & How to Avoid Overpaying', excerpt: 'Demystifying domestic courier charges in India. Learn about volumetric weight calculations, zone pricing, fuel surcharges, and hidden fees.', date: 'August 4, 2026', author: 'ParcelGo Team', readTime: '5 min', airports: ['All airports'] },
  { slug: '/blog/urgent-document-delivery-service', tag: '📄 Documents & Contracts', title: 'Urgent Document Delivery Service: Legal & Business Papers', excerpt: 'Need to send urgent contracts, passports, transcripts, or corporate files? Learn how ParcelGo handles time-critical, secure document delivery.', date: 'August 4, 2026', author: 'ParcelGo Team', readTime: '5 min', airports: ['All airports'] },
  { slug: '/blog/airport-to-doorstep-delivery', tag: '🚀 Airport Zone Express', title: 'From the Airport to Your Doorstep: Airport-Zone Couriers', excerpt: 'Learn how airport-zone courier hubs work, the benefits of shipping direct from airport customs warehouses, and how it fast-tracks doorstep delivery.', date: 'August 4, 2026', author: 'ParcelGo Team', readTime: '5 min', airports: ['All airports'] },
  { slug: '/blog/airline-loses-luggage-what-to-do', tag: '🧳 Lost Luggage', title: "What Happens If an Airline Loses Your Luggage? (And What They Won't Tell You)", excerpt: "Baggage lost by your airline? Learn the immediate steps to take at the airport, how to file a claim, and what rights you have to reimbursement.", date: 'August 4, 2026', author: 'ParcelGo Team', readTime: '5 min', airports: ['All airports'] },
  { slug: '/blog/delayed-baggage-claim-process-india', tag: '⚖️ Claims & Rights', title: 'Delayed Baggage in India: The Claim Process', excerpt: 'Baggage delays are a common issue for domestic and international travelers in India. Under DGCA directives, passenger rights are protected, and airlines must deliver delayed bags to your address.', date: 'August 4, 2026', author: 'ParcelGo Team', readTime: '5 min', airports: ['All airports'] },
  { slug: '/blog/travel-insurance-lost-luggage-india', tag: '🛡️ Travel Insurance', title: 'Do You Actually Need Travel Insurance for Lost Luggage?', excerpt: 'Is travel insurance necessary for lost or delayed bags in India? Compare standard airline liability payouts vs travel insurance benefits.', date: 'August 4, 2026', author: 'ParcelGo Team', readTime: '5 min', airports: ['All airports'] },
  { slug: '/blog/nothinglost-parcelgo-assure-protection', tag: '🛡️ NothingLost™', title: 'Inside NothingLost™: How ParcelGo Assure Protects Your Travel', excerpt: 'Learn how the NothingLost™ baggage tracking network and ParcelGo Assure work together to guarantee compensation and recovery of lost suitcases.', date: 'August 4, 2026', author: 'ParcelGo Team', readTime: '5 min', airports: ['All airports'] },
  { slug: '/blog/parcelgo-membership-tiers-compared', tag: '👑 Membership Tiers', title: 'ParcelGo Membership Tiers Compared: Waypoint to Sovereign', excerpt: "Explore ParcelGo Global's travel logistics membership plans. Compare Waypoint, Meridian, Zenith, and Sovereign tiers to choose the best protection.", date: 'August 4, 2026', author: 'ParcelGo Team', readTime: '5 min', airports: ['All airports'] },
  { slug: '/blog/international-shipping-cost-calculator', tag: '💰 International Rates', title: 'International Shipping Cost Calculator: How Pricing Works', excerpt: 'Learn how international courier rates are calculated, how fuel surcharges work, and how to use calculators to get cheap door-to-door shipping.', date: 'August 4, 2026', author: 'ParcelGo Team', readTime: '5 min', airports: ['All airports'] },
  { slug: '/blog/shipping-to-usa-from-india', tag: '🇺🇸 US Corridors', title: 'Shipping to the USA from India: Cost, Time & Customs', excerpt: 'Learn how to ship packages to the United States from India. Discover the transit timelines, shipping costs, and US customs duty regulations.', date: 'August 4, 2026', author: 'ParcelGo Team', readTime: '6 min', airports: ['All airports'] },
  { slug: '/blog/customs-duty-calculator-india', tag: '🛃 Customs & Taxes', title: 'Customs Duty Calculator India: How It Works', excerpt: 'Learn how customs duty, IGST, and import tariffs are calculated on packages entering India, and how to avoid unexpected customs clearance fees.', date: 'August 4, 2026', author: 'ParcelGo Team', readTime: '5 min', airports: ['All airports'] },
  { slug: '/blog/documents-required-international-shipping', tag: '📋 Document Checklists', title: 'Documents Required for International Shipping: Checklist', excerpt: 'What documents do you need to ship a package abroad from India? Check our complete document checklist including KYC, commercial invoices, and declarations.', date: 'August 4, 2026', author: 'ParcelGo Team', readTime: '5 min', airports: ['All airports'] },
  { slug: '/blog/door-to-door-international-shipping', tag: '🚚 Shipping & Logistics', title: 'Door-to-Door International Shipping: Guide', excerpt: 'Learn what door-to-door international shipping is, how customs clearances are managed, and how ParcelGo handles the entire shipping process.', date: 'August 4, 2026', author: 'ParcelGo Team', readTime: '5 min', airports: ['All airports'] },
]

export default function BlogIndexPage() {
  return (
    <>
      <div className="hero-gradient pt-20">
        <div className="container-lg py-16 text-white max-w-5xl mx-auto text-center">
          <div className="inline-flex items-center gap-2 bg-white/10 border border-white/20 text-xs font-semibold px-3 py-1.5 rounded-full mb-6">✈️ Expert Guides & Resources</div>
          <h1 className="text-3xl sm:text-4xl lg:text-5xl font-bold font-['Poppins'] mb-5 leading-tight">Airport Lost & Found — Expert Guides</h1>
          <p className="text-blue-100 text-lg max-w-2xl mx-auto">Comprehensive guides for recovering lost items from airports across India and internationally — with exact contacts, timelines, and step-by-step processes.</p>
        </div>
      </div>
      <main id="main-content">
        <section className="section-gray py-8">
          <div className="container-lg max-w-5xl mx-auto">
            <div className="flex flex-wrap justify-center gap-8 text-center">
              {[{ value: '6', label: 'Expert Guides' }, { value: '17', label: 'Airports Covered' }, { value: '50+', label: 'Countries Served' }, { value: '24/7', label: 'WhatsApp Support' }].map(s => (
                <div key={s.label}>
                  <p className="text-2xl font-bold font-['Poppins'] text-blue-700">{s.value}</p>
                  <p className="text-slate-500 text-sm">{s.label}</p>
                </div>
              ))}
            </div>
          </div>
        </section>
        <section className="section">
          <div className="container-lg max-w-5xl mx-auto">
            <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
              {ALL_POSTS.map((post, i) => (
                <Link key={post.slug} href={post.slug} className={`group card hover:shadow-lg transition-all duration-300 hover:-translate-y-1 flex flex-col ${i === 0 ? 'md:col-span-2 lg:col-span-1' : ''}`}>
                  <span className="inline-flex items-center gap-1 bg-blue-50 text-blue-700 text-xs font-bold px-3 py-1 rounded-full mb-4 w-fit">{post.tag}</span>
                  <h2 className="font-bold text-slate-900 font-['Poppins'] text-base leading-snug mb-3 group-hover:text-blue-700 transition-colors flex-1">{post.title}</h2>
                  <p className="text-slate-500 text-sm leading-relaxed mb-4 line-clamp-3">{post.excerpt}</p>
                  <div className="flex flex-wrap gap-1.5 mb-4">
                    {post.airports.map(a => <span key={a} className="text-xs bg-slate-100 text-slate-600 px-2 py-0.5 rounded-full">{a}</span>)}
                  </div>
                  <div className="flex items-center justify-between text-xs text-slate-400 pt-4 border-t border-slate-100 mt-auto">
                    <span><i className="far fa-calendar mr-1" />{post.date}</span>
                    <span><i className="far fa-clock mr-1" />{post.readTime} read</span>
                  </div>
                  <div className="text-xs text-slate-500 mt-2"><i className="fas fa-user-circle mr-1 text-blue-400" />By {post.author}</div>
                </Link>
              ))}
            </div>
          </div>
        </section>
        <section className="section-gray">
          <div className="container-lg max-w-3xl mx-auto text-center">
            <div className="bg-gradient-to-br from-blue-700 to-slate-800 rounded-3xl p-10 text-white">
              <i className="fas fa-suitcase-rolling text-4xl text-blue-300 mb-4" />
              <h2 className="text-2xl font-bold font-['Poppins'] mb-3">Lost Something at an Airport?</h2>
              <p className="text-blue-200 mb-8">Don&apos;t navigate it alone. WhatsApp ParcelGo Global and our team will handle the entire recovery and delivery process for you.</p>
              <a href="https://wa.me/918976323555?text=I+lost+an+item+at+the+airport+and+need+help" target="_blank" rel="noopener noreferrer" className="btn-whatsapp text-base px-8 py-4"><i className="fab fa-whatsapp text-xl" /> WhatsApp +91 89763 23555</a>
            </div>
          </div>
        </section>
      </main>
    </>
  )
}
