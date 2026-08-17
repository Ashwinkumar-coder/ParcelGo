import type { Metadata } from 'next'
import Link from 'next/link'

export const metadata: Metadata = {
  title: 'Privacy Policy | ParcelGo Global',
  description: 'Privacy Policy for ParcelGo Global — read our policy on data collection and usage.',
  alternates: { canonical: 'https://www.parcelgoglobal.com/privacy-policy' },
  robots: { index: false, follow: false },
}

export default function PrivacyPolicyPage() {
  return (
    <>
      <div className="hero-gradient pt-20">
        <div className="container-lg py-16 text-white">
          <div className="text-sm text-blue-200 mb-6"><Link href="/" className="hover:text-white transition-colors">Home</Link><span className="mx-2">›</span><span>Privacy Policy</span></div>
          <div className="w-16 h-16 rounded-2xl bg-white/15 flex items-center justify-center mb-6"><i className="fas fa-shield-alt text-2xl" /></div>
          <h1 className="text-3xl sm:text-4xl font-bold font-['Poppins'] mb-4">Privacy Policy</h1>
          <p className="text-blue-100 text-lg">Please read this policy carefully.</p>
        </div>
      </div>
      <main id="main-content">
        <section className="section">
          <div className="container-lg max-w-3xl mx-auto">
            <p className="text-slate-500 text-sm mb-8">Last updated: April 2, 2026</p>
            <h2 className="text-xl font-bold text-slate-900 font-['Poppins'] mb-3">1. Information We Collect</h2>
            <p className="text-slate-600 mb-6">We collect information you provide directly to us when you contact us via our website, WhatsApp, or email, including your name, email address, phone number, and shipment or query details.</p>
            <h2 className="text-xl font-bold text-slate-900 font-['Poppins'] mb-3">2. How We Use Your Information</h2>
            <p className="text-slate-600 mb-6">We use the information we collect to provide, maintain, and improve our services, process transactions, respond to your enquiries, and send service-related communications.</p>
            <h2 className="text-xl font-bold text-slate-900 font-['Poppins'] mb-3">3. Information Sharing</h2>
            <p className="text-slate-600 mb-6">We do not sell, trade, or otherwise transfer your personally identifiable information to outside parties except as necessary to provide our services (e.g., courier partners).</p>
            <h2 className="text-xl font-bold text-slate-900 font-['Poppins'] mb-3">4. Data Security</h2>
            <p className="text-slate-600 mb-6">We implement appropriate security measures to protect your personal information against unauthorized access, alteration, disclosure, or destruction.</p>
            <h2 className="text-xl font-bold text-slate-900 font-['Poppins'] mb-3">5. Contact</h2>
            <p className="text-slate-600">For privacy-related questions, contact us at <a href="mailto:corporate@parcelgoglobal.com" className="text-blue-600 hover:underline">corporate@parcelgoglobal.com</a>.</p>
          </div>
        </section>
      </main>
    </>
  )
}
