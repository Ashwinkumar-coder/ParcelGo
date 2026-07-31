import type { Metadata } from 'next'
import Link from 'next/link'

export const metadata: Metadata = {
  title: 'Blog — Airport Lost & Found Guides | ParcelGo Global',
  description: 'Expert guides for recovering lost items from Mumbai, Delhi, Bangalore, Hyderabad, and international airports. Step-by-step recovery process, Lost & Found contacts, and worldwide delivery.',
  alternates: { canonical: 'https://parcelgoglobal.com/blog' },
  openGraph: { url: 'https://parcelgoglobal.com/blog' },
}

const ALL_POSTS = [
  { slug: '/blog/airport-lost-items-recovery', tag: '✈️ Lost & Found Guide', title: 'Your Complete Guide to Recovering Lost Items from Indian Airports', excerpt: "Lost your laptop, passport, or wallet at an Indian airport? This guide walks you through exactly what to do — from the first 60 minutes to nationwide doorstep delivery.", date: 'January 7, 2026', author: 'ParcelGo Team', readTime: '10 min', airports: ['Mumbai', 'Delhi', 'Bangalore', 'Hyderabad'] },
  { slug: '/blog/mumbai-airport-lost-and-found', tag: '✈️ Mumbai Airport (BOM)', title: 'Mumbai Airport Lost & Found — Complete Recovery Guide 2024', excerpt: "Lost something at Chhatrapati Shivaji Maharaj International Airport? Terminal contacts, 90-day hold rules, and how ParcelGo recovers and delivers your item.", date: 'December 1, 2024', author: 'ParcelGo Team', readTime: '8 min', airports: ['Mumbai'] },
  { slug: '/blog/bangalore-airport-lost-and-found', tag: '✈️ Bangalore Airport (BLR)', title: 'Bangalore Airport Lost & Found — Complete Recovery Guide 2024', excerpt: 'Lost an item at Kempegowda International Airport Bengaluru? BIAL Lost & Found contacts, 60-day hold window, step-by-step recovery, and worldwide delivery via ParcelGo.', date: 'December 10, 2024', author: 'Rahul Thakkar', readTime: '8 min', airports: ['Bangalore'] },
  { slug: '/blog/hyderabad-airport-lost-and-found', tag: '✈️ Hyderabad Airport (HYD)', title: 'Hyderabad Airport Lost & Found — Complete Recovery Guide 2024', excerpt: 'Left something at Rajiv Gandhi International Airport? RGIA contacts, 60-day hold rules, authorized collection process, and how ParcelGo delivers your item anywhere in the world.', date: 'December 15, 2024', author: 'Priya Sharma', readTime: '7 min', airports: ['Hyderabad'] },
  { slug: '/blog/delhi-airport-lost-and-found-guide', tag: '✈️ Delhi Airport (DEL)', title: 'Delhi Airport Lost & Found — Your Complete Guide to IGI Recovery', excerpt: 'Lost something at Indira Gandhi International Airport? This guide has T1/T2/T3 terminal contacts, DIAL Lost & Found process, and how ParcelGo recovers and ships your item.', date: 'March 10, 2024', author: 'ParcelGo Team', readTime: '9 min', airports: ['Delhi'] },
  { slug: '/blog/lost-passport-at-airport', tag: '🛂 Passport & Documents', title: "Lost Your Passport at the Airport? Here's Exactly What to Do", excerpt: "Losing a passport at an airport is frightening — but it's recoverable. This guide covers the emergency steps, Indian consulate process, and how to fast-track your passport recovery.", date: 'February 20, 2024', author: 'ParcelGo Team', readTime: '7 min', airports: ['All airports'] },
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
