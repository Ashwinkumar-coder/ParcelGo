import type { Metadata } from 'next'
import Link from 'next/link'

export const metadata: Metadata = {
  title: 'Terms of Use | ParcelGo Global',
  description: 'Terms of Use for ParcelGo Global — read our terms and conditions.',
  alternates: { canonical: 'https://www.parcelgoglobal.com/terms-of-use' },
  robots: { index: false, follow: false },
}

export default function TermsOfUsePage() {
  return (
    <>
      <div className="hero-gradient pt-20">
        <div className="container-lg py-16 text-white">
          <div className="text-sm text-blue-200 mb-6"><Link href="/" className="hover:text-white transition-colors">Home</Link><span className="mx-2">›</span><span>Terms of Use</span></div>
          <div className="w-16 h-16 rounded-2xl bg-white/15 flex items-center justify-center mb-6"><i className="fas fa-shield-alt text-2xl" /></div>
          <h1 className="text-3xl sm:text-4xl font-bold font-['Poppins'] mb-4">Terms of Use</h1>
          <p className="text-blue-100 text-lg">Please read this policy carefully.</p>
        </div>
      </div>
      <main id="main-content">
        <section className="section">
          <div className="container-lg max-w-3xl mx-auto">
            <p className="text-slate-500 text-sm mb-8">Last updated: April 2, 2026</p>
            <h2 className="text-xl font-bold text-slate-900 font-['Poppins'] mb-3">1. Acceptance of Terms</h2>
            <p className="text-slate-600 mb-6">By accessing and using the ParcelGo Global website and services, you accept and agree to be bound by these Terms of Use.</p>
            <h2 className="text-xl font-bold text-slate-900 font-['Poppins'] mb-3">2. Services</h2>
            <p className="text-slate-600 mb-6">ParcelGo Global provides airport lost item recovery and express delivery services. All services are subject to availability and our operational capabilities.</p>
            <h2 className="text-xl font-bold text-slate-900 font-['Poppins'] mb-3">3. Limitations of Liability</h2>
            <p className="text-slate-600 mb-6">ParcelGo Global acts as an intermediary between passengers and airport Lost & Found departments. We are not liable for items that have already been disposed of by the airport or for delays caused by third-party logistics providers.</p>
            <h2 className="text-xl font-bold text-slate-900 font-['Poppins'] mb-3">4. Governing Law</h2>
            <p className="text-slate-600">These terms shall be governed by the laws of India. Disputes shall be subject to the jurisdiction of the courts of Mumbai, Maharashtra.</p>
          </div>
        </section>
      </main>
    </>
  )
}
