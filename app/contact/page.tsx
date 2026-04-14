'use client'
import { useState, useRef } from 'react'
import Link from 'next/link'

export default function ContactPage() {
  const [form, setForm] = useState({ name: '', email: '', subject: '', message: '' })
  const [status, setStatus] = useState<null | 'success'>(null)
  const [loading, setLoading] = useState(false)

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>) =>
    setForm(prev => ({ ...prev, [e.target.name]: e.target.value }))

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    setLoading(true)
    const msg = `New enquiry from website:\nName: ${form.name}\nEmail: ${form.email}\nSubject: ${form.subject}\nMessage: ${form.message}`
    window.open(`https://wa.me/918976323555?text=${encodeURIComponent(msg)}`, '_blank')
    setStatus('success')
    setLoading(false)
    setForm({ name: '', email: '', subject: '', message: '' })
  }

  return (
    <main id="main-content">
      <section className="section pt-32">
        <div className="container-lg">
          <div className="grid lg:grid-cols-5 gap-12">
            <div className="lg:col-span-2 space-y-6">
              <div>
                <h2 className="text-2xl font-bold text-slate-900 font-['Poppins'] mb-2">Contact Information</h2>
                <p className="text-slate-500 text-sm">Reach out via WhatsApp for the fastest response.</p>
              </div>
              {[
                { icon: 'fas fa-map-marker-alt', color: 'bg-blue-50 text-blue-600', title: 'Our Address', content: '26, Podar Chambers, S.A. Brelvi Road,\nFort, Mumbai 400001, India' },
                { icon: 'fas fa-phone-alt', color: 'bg-green-50 text-green-600', title: 'Phone / WhatsApp', href: 'tel:+918976323555', hrefLabel: '+91 89763 23555 (24/7)' },
                { icon: 'fas fa-envelope', color: 'bg-violet-50 text-violet-600', title: 'Email', href: 'mailto:corporate@parcelgoglobal.com', hrefLabel: 'corporate@parcelgoglobal.com', href2: 'mailto:support@parcelgo.co.in', href2Label: 'support@parcelgo.co.in' },
                { icon: 'fas fa-clock', color: 'bg-amber-50 text-amber-600', title: 'Office Hours', content: 'Mon–Sat: 8:00 AM – 9:00 PM IST\nWhatsApp support: 24/7' },
              ].map(item => (
                <div key={item.title} className="flex items-start gap-4">
                  <div className={`w-11 h-11 rounded-xl ${item.color} flex items-center justify-center flex-shrink-0 mt-0.5`}>
                    <i className={`${item.icon} text-base`} />
                  </div>
                  <div>
                    <h4 className="font-semibold text-slate-800 mb-1 font-['Poppins'] text-sm">{item.title}</h4>
                    {item.content && <p className="text-sm text-slate-500 whitespace-pre-line">{item.content}</p>}
                    {item.href && <a href={item.href} className="text-sm text-blue-600 hover:text-blue-800 transition-colors">{item.hrefLabel}</a>}
                    {item.href2 && <><br /><a href={item.href2} className="text-sm text-blue-600 hover:text-blue-800 transition-colors">{item.href2Label}</a></>}
                  </div>
                </div>
              ))}
              <a href="https://wa.me/918976323555?text=Hello%2C%20I%20would%20like%20to%20know%20more%20about%20your%20services" target="_blank" rel="noopener noreferrer" className="btn-whatsapp w-full justify-center mt-2">
                <i className="fab fa-whatsapp text-xl" /> Chat on WhatsApp — Instant Reply
              </a>
            </div>

            <div className="lg:col-span-3 bg-white rounded-3xl border border-slate-100 shadow-sm p-8">
              <h3 className="text-xl font-bold text-slate-900 font-['Poppins'] mb-6">Send a Message</h3>
              {status === 'success' && (
                <div className="bg-green-50 border border-green-200 rounded-xl p-4 mb-6 flex items-center gap-3 text-green-700 text-sm font-semibold">
                  <i className="fas fa-check-circle text-green-500" /> Message sent! Opening WhatsApp…
                </div>
              )}
              <form onSubmit={handleSubmit} className="space-y-5">
                <div className="grid sm:grid-cols-2 gap-5">
                  <div>
                    <label className="form-label">Your Name *</label>
                    <input className="form-input" type="text" name="name" value={form.name} onChange={handleChange} placeholder="Full name" required />
                  </div>
                  <div>
                    <label className="form-label">Email Address *</label>
                    <input className="form-input" type="email" name="email" value={form.email} onChange={handleChange} placeholder="you@example.com" required />
                  </div>
                </div>
                <div>
                  <label className="form-label">Subject *</label>
                  <select className="form-input" name="subject" value={form.subject} onChange={handleChange} required>
                    <option value="">Choose a topic…</option>
                    <option>Airport Lost Item Recovery</option>
                    <option>International Shipping Quote</option>
                    <option>Domestic Delivery</option>
                    <option>Business / B2B Enquiry</option>
                    <option>Franchise Enquiry</option>
                    <option>Other</option>
                  </select>
                </div>
                <div>
                  <label className="form-label">Message *</label>
                  <textarea className="form-input" name="message" value={form.message} onChange={handleChange} rows={5} placeholder="Describe your shipment, lost item, or enquiry…" required />
                </div>
                <button type="submit" disabled={loading} className="btn-primary w-full justify-center text-base py-4 disabled:opacity-60">
                  {loading ? <><i className="fas fa-spinner fa-spin" /> Sending…</> : <><i className="fas fa-paper-plane" /> Send Message</>}
                </button>
                <p className="text-xs text-slate-400 text-center">This will open WhatsApp with your message pre-filled for the fastest response.</p>
              </form>
            </div>
          </div>
        </div>
      </section>
    </main>
  )
}
