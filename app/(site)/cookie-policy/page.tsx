import type { Metadata } from 'next'
import Link from 'next/link'

export const metadata: Metadata = {
  title: 'Cookie Policy | ParcelGo Global',
  description: 'Cookie Policy for ParcelGo Global — how we use cookies on our website.',
  alternates: { canonical: 'https://www.parcelgoglobal.com/cookie-policy' },
  robots: { index: false, follow: false },
}

export default function CookiePolicyPage() {
  return (
    <>
      <div className="hero-gradient pt-20">
        <div className="container-lg py-16 text-white">
          <div className="text-sm text-blue-200 mb-6"><Link href="/" className="hover:text-white transition-colors">Home</Link><span className="mx-2">›</span><span>Cookie Policy</span></div>
          <div className="w-16 h-16 rounded-2xl bg-white/15 flex items-center justify-center mb-6"><i className="fas fa-shield-alt text-2xl" /></div>
          <h1 className="text-3xl sm:text-4xl font-bold font-['Poppins'] mb-4">Cookie Policy</h1>
          <p className="text-blue-100 text-lg">Please read this policy carefully.</p>
        </div>
      </div>
      <main id="main-content">
        <section className="section">
          <div className="container-lg max-w-3xl mx-auto">
            <p className="text-slate-500 text-sm mb-8">Last updated: April 2, 2026</p>
            <h2 className="text-xl font-bold text-slate-900 font-['Poppins'] mb-3">1. What Are Cookies</h2>
            <p className="text-slate-600 mb-6">Cookies are small text files stored on your device when you visit our website. They help us analyze traffic and improve your experience.</p>
            <h2 className="text-xl font-bold text-slate-900 font-['Poppins'] mb-3">2. Types of Cookies We Use</h2>
            <p className="text-slate-600 mb-4">We use essential cookies (required for the website to function) and analytics cookies (to understand how visitors use the site, via Google Analytics).</p>
            <h2 className="text-xl font-bold text-slate-900 font-['Poppins'] mb-3">3. Managing Cookies</h2>
            <p className="text-slate-600">You can control cookies through your browser settings. Disabling cookies may affect the functionality of our website.</p>
          </div>
        </section>
      </main>
    </>
  )
}
