'use client'

import { useEffect, useState } from 'react'

export default function WhatsAppFilterModal() {
  const [isOpen, setIsOpen] = useState(false)
  const [whatsappUrl, setWhatsappUrl] = useState('')
  const [selectedOption, setSelectedOption] = useState<string | null>(null)

  useEffect(() => {
    // 1. Intercept standard <a> tag clicks
    const handleGlobalClick = (e: MouseEvent) => {
      // Do not intercept any clicks on the membership page
      if (typeof window !== 'undefined' && window.location.pathname.includes('/membership')) {
        return
      }

      let target = e.target as HTMLElement | null
      while (target && target.tagName !== 'A') {
        target = target.parentElement
      }

      if (target && target.tagName === 'A') {
        const href = target.getAttribute('href') || ''
        if (href.includes('wa.me') || href.includes('whatsapp.com')) {
          // If it's a specific, pre-filled airport recovery or Rakhi gift click, don't intercept it
          if (
            href.includes('text=I+lost+an+item') || 
            href.includes('text=I+lost+something') || 
            href.includes('text=I+need+urgent') ||
            href.includes('gifting') ||
            href.includes('Rakhi')
          ) {
            return
          }
          // If it's a click to WhatsApp, intercept it
          e.preventDefault()
          e.stopPropagation()
          setWhatsappUrl(href)
          setSelectedOption(null)
          setIsOpen(true)
        }
      }
    }

    // 2. Intercept window.open calls (used by contact forms)
    const originalOpen = window.open
    window.open = function (url?: string | URL, target?: string, features?: string) {
      // Do not intercept calls on the membership page
      if (typeof window !== 'undefined' && window.location.pathname.includes('/membership')) {
        return originalOpen.call(window, url, target, features)
      }

      const urlStr = url ? url.toString() : ''
      if (urlStr.includes('wa.me') || urlStr.includes('whatsapp.com')) {
        if (
          urlStr.includes('text=I+lost+an+item') || 
          urlStr.includes('text=I+lost+something') || 
          urlStr.includes('text=I+need+urgent') ||
          urlStr.includes('gifting') ||
          urlStr.includes('Rakhi')
        ) {
          return originalOpen.call(window, url, target, features)
        }
        setWhatsappUrl(urlStr)
        setSelectedOption(null)
        setIsOpen(true)
        return null
      }
      return originalOpen.call(window, url, target, features)
    }

    document.addEventListener('click', handleGlobalClick, true)

    return () => {
      document.removeEventListener('click', handleGlobalClick, true)
      window.open = originalOpen
    }
  }, [])

  if (!isOpen) return null

  const handleOptionSelect = (option: string) => {
    setSelectedOption(option)
    if (option !== 'jobs') {
      // For legitimate business inquiries, immediately proceed to WhatsApp
      setTimeout(() => {
        setIsOpen(false)
        const win = window.open ? window.open(whatsappUrl, '_blank') : null
        if (!win) {
          // Fallback if window.open was blocked/intercepted by our own handler
          const a = document.createElement('a')
          a.href = whatsappUrl
          a.target = '_blank'
          a.rel = 'noopener noreferrer'
          a.click()
        }
      }, 300)
    }
  }

  return (
    <div className="fixed inset-0 z-[99999] flex items-center justify-center p-4 bg-slate-950/70 backdrop-blur-sm transition-all duration-300 animate-fadeIn">
      <div 
        className="relative w-full max-w-lg bg-white rounded-3xl shadow-2xl border border-slate-100 overflow-hidden transform scale-100 transition-all duration-300 animate-slideUp"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Header */}
        <div className="bg-gradient-to-r from-blue-600 to-indigo-600 px-6 py-6 text-white relative">
          <button 
            onClick={() => setIsOpen(false)}
            className="absolute top-4 right-4 text-white/80 hover:text-white text-xl w-8 h-8 flex items-center justify-center rounded-full hover:bg-white/10 transition-colors"
            aria-label="Close"
          >
            <i className="fas fa-times" />
          </button>
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-xl bg-white/15 flex items-center justify-center text-lg">
              💬
            </div>
            <div>
              <h3 className="font-bold text-lg font-['Poppins']">Connect on WhatsApp</h3>
              <p className="text-blue-100 text-xs mt-0.5">Please select the nature of your inquiry</p>
            </div>
          </div>
        </div>

        {/* Content */}
        <div className="p-6">
          {selectedOption !== 'jobs' ? (
            <div className="space-y-4">
              <button
                onClick={() => handleOptionSelect('lost-item')}
                className="w-full flex items-center justify-between p-4 rounded-2xl border border-slate-100 hover:border-blue-500 hover:bg-blue-50/30 text-left transition-all duration-200 group"
              >
                <div className="flex items-start gap-4">
                  <div className="w-11 h-11 rounded-xl bg-blue-50 text-blue-600 flex items-center justify-center flex-shrink-0 group-hover:bg-blue-100 transition-colors">
                    <i className="fas fa-suitcase-rolling text-lg" />
                  </div>
                  <div>
                    <h4 className="font-bold text-slate-800 font-['Poppins'] text-sm">Airport Lost & Found Recovery</h4>
                    <p className="text-slate-500 text-xs mt-0.5">Retrieve an item left behind at an airport</p>
                  </div>
                </div>
                <i className="fas fa-chevron-right text-slate-300 group-hover:text-blue-500 group-hover:translate-x-1 transition-all" />
              </button>

              <button
                onClick={() => handleOptionSelect('shipping')}
                className="w-full flex items-center justify-between p-4 rounded-2xl border border-slate-100 hover:border-blue-500 hover:bg-blue-50/30 text-left transition-all duration-200 group"
              >
                <div className="flex items-start gap-4">
                  <div className="w-11 h-11 rounded-xl bg-indigo-50 text-indigo-600 flex items-center justify-center flex-shrink-0 group-hover:bg-indigo-100 transition-colors">
                    <i className="fas fa-shipping-fast text-lg" />
                  </div>
                  <div>
                    <h4 className="font-bold text-slate-800 font-['Poppins'] text-sm">B2B & Express Shipping Quote</h4>
                    <p className="text-slate-500 text-xs mt-0.5">Get rates for business courier & cargo</p>
                  </div>
                </div>
                <i className="fas fa-chevron-right text-slate-300 group-hover:text-blue-500 group-hover:translate-x-1 transition-all" />
              </button>

              <button
                onClick={() => handleOptionSelect('jobs')}
                className="w-full flex items-center justify-between p-4 rounded-2xl border border-slate-100 hover:border-red-500 hover:bg-red-50/30 text-left transition-all duration-200 group"
              >
                <div className="flex items-start gap-4">
                  <div className="w-11 h-11 rounded-xl bg-red-50 text-red-600 flex items-center justify-center flex-shrink-0 group-hover:bg-red-100 transition-colors">
                    <i className="fas fa-user-tie text-lg" />
                  </div>
                  <div>
                    <h4 className="font-bold text-slate-800 font-['Poppins'] text-sm">Job / Driver Vacancies</h4>
                    <p className="text-slate-500 text-xs mt-0.5">Apply to work with us as a delivery partner</p>
                  </div>
                </div>
                <i className="fas fa-chevron-right text-slate-300 group-hover:text-red-500 group-hover:translate-x-1 transition-all" />
              </button>
            </div>
          ) : (
            <div className="text-center py-4 px-2 animate-fadeIn">
              <div className="w-16 h-16 rounded-full bg-red-50 text-red-500 flex items-center justify-center text-2xl mx-auto mb-4 border border-red-100">
                ⚠️
              </div>
              <h4 className="font-bold text-slate-900 font-['Poppins'] text-lg mb-2">No Driver Openings Available</h4>
              <p className="text-slate-600 text-sm leading-relaxed max-w-sm mx-auto mb-6">
                ParcelGo Global is a premium lost-item recovery platform and B2B corporate shipping service. 
                <strong className="text-slate-900 block mt-2">We do not hire individual delivery drivers, riders, or couriers directly.</strong>
                We are not affiliated with other local/regional delivery agencies currently hiring.
              </p>
              <div className="bg-slate-50 border border-slate-100 rounded-2xl p-4 text-xs text-slate-500 mb-6 max-w-sm mx-auto">
                Please do not message or call our support lines regarding employment, as recruiters will not respond to unsolicited driver job queries on WhatsApp.
              </div>
              <div className="flex gap-3 justify-center">
                <button
                  onClick={() => setSelectedOption(null)}
                  className="px-5 py-2.5 rounded-xl border border-slate-200 text-slate-700 text-sm font-semibold hover:bg-slate-50 transition-colors"
                >
                  <i className="fas fa-arrow-left mr-2" /> Back
                </button>
                <button
                  onClick={() => setIsOpen(false)}
                  className="px-5 py-2.5 rounded-xl bg-slate-900 text-white text-sm font-semibold hover:bg-slate-800 transition-colors"
                >
                  Close Window
                </button>
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  )
}
