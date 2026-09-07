import Link from 'next/link'
import { indianAirports, internationalAirports } from '@/data/airports'

export default function Footer() {
  const year = new Date().getFullYear()

  return (
    <footer className="bg-slate-900 text-slate-300">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-16 pb-8">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-10 mb-12">
          {/* Brand */}
          <div>
            <img src="/logo.svg" alt="ParcelGo Global" className="h-9 w-auto mb-4 brightness-0 invert" />
            <p className="text-sm text-slate-400 leading-relaxed mb-5">
              International and domestic express delivery — specializing in airport lost item recovery and worldwide shipping. Based in Mumbai, India.
            </p>
            <div className="flex gap-3">
              <SocialLink href="https://www.linkedin.com/company/parcelgo-india" icon="fab fa-linkedin" label="LinkedIn" />
              <SocialLink href="https://mobile.x.com/parcelgoindia" icon="fab fa-twitter" label="X / Twitter" />
            </div>
          </div>

          {/* Airport Lost & Found */}
          <div>
            <h4 className="text-white font-bold text-sm uppercase tracking-wider mb-4">Airport Lost & Found</h4>
            <ul className="space-y-2">
              {indianAirports.slice(0, 5).map(a => (
                <li key={a.slug}>
                  <Link href={`/airports/${a.slug}`} className="text-sm text-slate-400 hover:text-blue-400 transition-colors">
                    {a.name} ({a.iata})
                  </Link>
                </li>
              ))}
              {internationalAirports.slice(0, 2).map(a => (
                <li key={a.slug}>
                  <Link href={`/airports/${a.slug}`} className="text-sm text-slate-400 hover:text-blue-400 transition-colors">
                    {a.name} ({a.iata})
                  </Link>
                </li>
              ))}
              <li>
                <Link href="/airports" className="text-sm font-semibold text-blue-400 hover:text-blue-300 transition-colors">
                  All 17 Airports →
                </Link>
              </li>
            </ul>
          </div>

          {/* Quick Links */}
          <div>
            <h4 className="text-white font-bold text-sm uppercase tracking-wider mb-4">Quick Links</h4>
            <ul className="space-y-2">
              {[
                { href: '/about', label: 'About Us' },
                { href: '/about/philosophy', label: 'Core Philosophy' },
                { href: '/services', label: 'Services' },
                { href: '/partner-with-us', label: 'Partner With Us' },
                { href: '/faq', label: 'FAQ' },
                { href: '/blog', label: 'Blog' },
                { href: '/contact', label: 'Contact' },
              ].map(link => (
                <li key={link.href}>
                  <Link href={link.href} className="text-sm text-slate-400 hover:text-blue-400 transition-colors">
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Connect */}
          <div>
            <h4 className="text-white font-bold text-sm uppercase tracking-wider mb-4">Connect</h4>
            <ul className="space-y-3">
              <li className="flex items-start gap-2">
                <i className="fas fa-map-marker-alt text-blue-400 mt-0.5 text-sm flex-shrink-0" />
                <span className="text-sm text-slate-400">26, Horniman Circle Chambers, SA Brelvi Road, Fort, Mumbai 400001</span>
              </li>
              <li className="flex items-center gap-2">
                <i className="fas fa-phone text-blue-400 text-sm" />
                <a href="tel:+918976323555" className="text-sm text-slate-400 hover:text-blue-400 transition-colors">+91 89763 23555</a>
              </li>
              <li className="flex items-center gap-2">
                <i className="fas fa-envelope text-blue-400 text-sm" />
                <a href="mailto:corporate@parcelgoglobal.com" className="text-sm text-slate-400 hover:text-blue-400 transition-colors">corporate@parcelgoglobal.com</a>
              </li>
              <li className="pt-2">
                <a href="https://wa.me/918976323555?text=Hello%2C%20I%20need%20help%20with%20a%20lost%20item%20or%20shipment" target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-2 bg-[#25D366] hover:bg-[#128C7E] text-white text-sm font-bold px-4 py-2.5 rounded-xl transition-colors">
                  <i className="fab fa-whatsapp text-base" /> WhatsApp 24/7
                </a>
              </li>
            </ul>
          </div>
        </div>

        {/* Bottom */}
        <div className="border-t border-slate-800 pt-8 flex flex-col sm:flex-row items-center justify-between gap-4">
          <p className="text-sm text-slate-500">© {year} ParcelGo Global. All rights reserved.</p>
          <div className="flex items-center gap-6">
            {[
              { href: '/privacy-policy', label: 'Privacy Policy' },
              { href: '/terms-of-use', label: 'Terms of Service' },
              { href: '/cookie-policy', label: 'Cookie Policy' },
            ].map(link => (
              <Link key={link.href} href={link.href} className="text-sm text-slate-500 hover:text-slate-300 transition-colors">
                {link.label}
              </Link>
            ))}
          </div>
        </div>
      </div>
    </footer>
  )
}

function SocialLink({ href, icon, label }: { href: string; icon: string; label: string }) {
  return (
    <a href={href} target="_blank" rel="noopener noreferrer" aria-label={label} className="w-9 h-9 rounded-lg bg-slate-800 hover:bg-blue-700 flex items-center justify-center text-slate-400 hover:text-white transition-all duration-200">
      <i className={`${icon} text-sm`} />
    </a>
  )
}
