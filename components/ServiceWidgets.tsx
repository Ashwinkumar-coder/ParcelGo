'use client'

import { useState, useEffect } from 'react'
import { airports } from '@/data/airports'
import pincodeDataRaw from '@/data/pincodes.json'

interface PincodeEntry {
  f: number;
  c: string;
  s: string;
}

const pincodes = pincodeDataRaw as Record<string, PincodeEntry>;

const POPULAR_COUNTRIES = [
  { code: 'IN', name: 'India', flag: '🇮🇳' },
  { code: 'AE', name: 'UAE', flag: '🇦🇪' },
  { code: 'SG', name: 'Singapore', flag: '🇸🇬' },
  { code: 'US', name: 'United States', flag: '🇺🇸' },
  { code: 'GB', name: 'United Kingdom', flag: '🇬🇧' },
  { code: 'AU', name: 'Australia', flag: '🇦🇺' },
  { code: 'CA', name: 'Canada', flag: '🇨🇦' },
  { code: 'JP', name: 'Japan', flag: '🇯🇵' },
  { code: 'DE', name: 'Germany', flag: '🇩🇪' },
  { code: 'FR', name: 'France', flag: '🇫🇷' },
];

const SERVICE_TIERS = {
  domestic: [
    { key: 'economy', name: 'Economy (3-5 days)', base: 4290, addlRate: 500, desc: 'Standard air delivery' },
    { key: 'prem_econ', name: 'Premium Economy (2 days)', base: 7000, addlRate: 500, desc: 'Faster air shipping' },
    { key: 'first', name: 'First Class (12-24 hours)', base: 15000, addlRate: 500, desc: 'Priority hand-carried / express' }
  ],
  intl: [
    { key: 'economy', name: 'Economy (4-10 working days) - India Post', base: 10000, addlRate: 2500, desc: 'Postal service tracking' },
    { key: 'premium', name: 'Premium (4-6 working days) - DHL / FedEx', base: 15000, addlRate: 2500, desc: 'Express courier tracking' }
  ],
  cross: [
    { key: 'economy', name: 'Economy (4-10 working days)', base: 20000, addlRate: 4500, desc: 'Standard cross-border express' },
    { key: 'premium', name: 'Premium (4-6 working days)', base: 25000, addlRate: 4500, desc: 'Priority cross-border courier' }
  ]
}

export default function ServiceWidgets() {
  // Pincode Checker State
  const [pincodeInput, setPincodeInput] = useState('')
  const [pinResult, setPinResult] = useState<{
    searched: boolean;
    found: boolean;
    city?: string;
    state?: string;
    sameDay?: boolean;
    nextDay?: boolean;
    intl?: boolean;
  } | null>(null)

  // Shipping Calculator State
  const [originAirport, setOriginAirport] = useState('BOM')
  const [destCountry, setDestCountry] = useState('IN')
  const [weight, setWeight] = useState<number>(1)
  const [length, setLength] = useState<number>(10)
  const [width, setWidth] = useState<number>(10)
  const [height, setHeight] = useState<number>(10)
  const [selectedTier, setSelectedTier] = useState('economy')

  // Auto-calculated variables
  const [volWeight, setVolWeight] = useState(0)
  const [chargeableWeight, setChargeableWeight] = useState(0)
  const [pricing, setPricing] = useState<{
    base: number;
    addl: number;
    subtotal: number;
    gst: number;
    platform: number;
    total: number;
  } | null>(null)

  // Handle Pincode Check
  const handlePincodeCheck = (e: React.FormEvent) => {
    e.preventDefault()
    const pin = pincodeInput.trim()
    if (!/^\d{6}$/.test(pin)) {
      alert('Please enter a valid 6-digit Indian pincode.')
      return
    }

    const match = pincodes[pin]
    if (match) {
      const flags = match.f
      setPinResult({
        searched: true,
        found: true,
        city: match.c,
        state: match.s,
        sameDay: (flags & 1) !== 0,
        nextDay: (flags & 2) !== 0,
        intl: (flags & 4) !== 0,
      })
    } else {
      setPinResult({
        searched: true,
        found: false,
      })
    }
  }

  // Handle Calculator Calculations
  useEffect(() => {
    if (weight <= 0 || length <= 0 || width <= 0 || height <= 0) {
      setPricing(null)
      return
    }

    const calculatedVolWeight = Math.round((length * width * height / 5000) * 100) / 100
    setVolWeight(calculatedVolWeight)

    const finalChargeable = Math.max(weight, calculatedVolWeight)
    setChargeableWeight(finalChargeable)

    // Determine Route Type
    // Origin is defined by originAirport's country. Let's find origin airport country
    const originAp = airports.find(a => a.iata === originAirport)
    const isOriginIndia = originAp ? originAp.country === 'India' : true
    const isDestIndia = destCountry === 'IN'

    let routeType: 'domestic' | 'intl' | 'cross' = 'cross'
    if (isOriginIndia && isDestIndia) {
      routeType = 'domestic'
    } else if (isOriginIndia && !isDestIndia) {
      routeType = 'intl'
    }

    const tiers = SERVICE_TIERS[routeType]
    const matchedTier = tiers.find(t => t.key === selectedTier) || tiers[0]

    const base = matchedTier.base
    const extraWeight = Math.max(0, finalChargeable - 1)
    const addl = Math.ceil(extraWeight) * matchedTier.addlRate

    const subtotal = base + addl
    const gst = Math.round(subtotal * 0.18)
    const platform = Math.round(subtotal * 0.04)
    const total = subtotal + gst + platform

    setPricing({
      base,
      addl,
      subtotal,
      gst,
      platform,
      total,
    })

  }, [originAirport, destCountry, weight, length, width, height, selectedTier])

  const formatCurrency = (val: number) => {
    return '₹' + val.toLocaleString('en-IN')
  }

  const originAp = airports.find(a => a.iata === originAirport)
  const isOriginIndia = originAp ? originAp.country === 'India' : true

  const isDestIndia = destCountry === 'IN'

  let routeType: 'domestic' | 'intl' | 'cross' = 'cross'
  if (isOriginIndia && isDestIndia) {
    routeType = 'domestic'
  } else if (isOriginIndia && !isDestIndia) {
    routeType = 'intl'
  }

  const currentTiers = SERVICE_TIERS[routeType]

  return (
    <section className="py-16 bg-slate-50 border-t border-slate-100" id="service-tools">
      <div className="container-lg font-sans">
        <div className="text-center mb-12">
          <p className="text-sm font-semibold tracking-wider uppercase text-blue-600 mb-2">Interactive Tools</p>
          <h2 className="text-3xl font-bold text-slate-900 font-['Poppins'] mb-3">Check Serviceability & Rates</h2>
          <p className="text-slate-600 max-w-xl mx-auto">Use our quick widgets to verify pickup availability in your area and estimate shipping costs instantly.</p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          {/* Pincode Checker Card (5 Cols) */}
          <div className="lg:col-span-5 bg-white rounded-3xl border border-slate-200/80 shadow-sm p-6 sm:p-8">
            <div className="flex items-center gap-3 mb-6">
              <div className="w-10 h-10 rounded-xl bg-blue-50 flex items-center justify-center text-blue-600">
                <i className="fas fa-map-marker-alt text-lg" />
              </div>
              <div>
                <h3 className="text-lg font-bold text-slate-900 font-['Poppins']">Pincode Serviceability</h3>
                <p className="text-xs text-slate-500">Check availability in India</p>
              </div>
            </div>

            <form onSubmit={handlePincodeCheck} className="space-y-4">
              <div>
                <label htmlFor="pincode" className="block text-sm font-semibold text-slate-700 mb-2">
                  Enter 6-digit Indian Pincode
                </label>
                <div className="flex gap-2">
                  <input
                    type="text"
                    id="pincode"
                    maxLength={6}
                    value={pincodeInput}
                    onChange={(e) => setPincodeInput(e.target.value.replace(/\D/g, ''))}
                    placeholder="e.g. 400001"
                    className="flex-1 px-4 py-3 rounded-xl border border-slate-200 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent text-slate-800 text-sm font-medium"
                    required
                  />
                  <button
                    type="submit"
                    className="px-5 py-3 rounded-xl bg-blue-700 hover:bg-blue-800 text-white font-semibold text-sm transition-colors shadow-sm"
                  >
                    Check
                  </button>
                </div>
              </div>
            </form>

            {/* Results display */}
            {pinResult && (
              <div className="mt-6 pt-6 border-t border-slate-100 animate-fade-in">
                {pinResult.found ? (
                  <div className="space-y-4">
                    <div className="flex items-center gap-2 text-emerald-600 font-semibold text-sm">
                      <i className="fas fa-check-circle text-lg" />
                      <span>Serviceable Area Detected</span>
                    </div>

                    <div className="bg-slate-50 rounded-2xl p-4 border border-slate-100">
                      <div className="text-xs text-slate-400 font-semibold uppercase tracking-wider mb-1">Location</div>
                      <div className="text-slate-800 font-bold text-sm">
                        {pinResult.city}, {pinResult.state}
                      </div>
                    </div>

                    <div className="space-y-2">
                      <div className="text-xs text-slate-400 font-semibold uppercase tracking-wider mb-1">Available Pickup Services</div>
                      
                      <div className="flex flex-col gap-2">
                        {/* Same Day */}
                        <div className="flex items-center justify-between text-xs p-2.5 rounded-xl border border-slate-100 bg-white">
                          <span className="font-semibold text-slate-700">Same-Day Express Pickup</span>
                          {pinResult.sameDay ? (
                            <span className="px-2.5 py-1 rounded-full bg-emerald-50 text-emerald-700 font-bold uppercase tracking-wide text-[10px]">Active</span>
                          ) : (
                            <span className="px-2.5 py-1 rounded-full bg-slate-100 text-slate-400 font-medium text-[10px]">Not Available</span>
                          )}
                        </div>

                        {/* Next Day */}
                        <div className="flex items-center justify-between text-xs p-2.5 rounded-xl border border-slate-100 bg-white">
                          <span className="font-semibold text-slate-700">Next-Day Doorstep Pickup</span>
                          {pinResult.nextDay ? (
                            <span className="px-2.5 py-1 rounded-full bg-emerald-50 text-emerald-700 font-bold uppercase tracking-wide text-[10px]">Active</span>
                          ) : (
                            <span className="px-2.5 py-1 rounded-full bg-slate-100 text-slate-400 font-medium text-[10px]">Not Available</span>
                          )}
                        </div>

                        {/* International */}
                        <div className="flex items-center justify-between text-xs p-2.5 rounded-xl border border-slate-100 bg-white">
                          <span className="font-semibold text-slate-700">Worldwide International Cargo</span>
                          {pinResult.intl ? (
                            <span className="px-2.5 py-1 rounded-full bg-indigo-50 text-indigo-700 font-bold uppercase tracking-wide text-[10px]">Active</span>
                          ) : (
                            <span className="px-2.5 py-1 rounded-full bg-slate-100 text-slate-400 font-medium text-[10px]">Not Available</span>
                          )}
                        </div>
                      </div>
                    </div>
                  </div>
                ) : (
                  <div className="space-y-3">
                    <div className="flex items-center gap-2 text-rose-600 font-semibold text-sm">
                      <i className="fas fa-exclamation-circle text-lg" />
                      <span>Area Not Directly Serviceable</span>
                    </div>
                    <p className="text-xs text-slate-500 leading-relaxed">
                      We do not have automated courier pickup services for this pincode yet. However, we may be able to arrange custom airport recovery. Please contact our support team.
                    </p>
                    <a
                      href="https://wa.me/918976323555"
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-2 px-4 py-2 text-xs font-semibold rounded-lg bg-emerald-50 hover:bg-emerald-100 text-emerald-800 transition-colors border border-emerald-200"
                    >
                      <i className="fab fa-whatsapp text-sm" /> Chat on WhatsApp
                    </a>
                  </div>
                )}
              </div>
            )}
          </div>

          {/* Calculator Card (7 Cols) */}
          <div className="lg:col-span-7 bg-white rounded-3xl border border-slate-200/80 shadow-sm p-6 sm:p-8">
            <div className="flex items-center gap-3 mb-6">
              <div className="w-10 h-10 rounded-xl bg-violet-50 flex items-center justify-center text-violet-600">
                <i className="fas fa-calculator text-lg" />
              </div>
              <div>
                <h3 className="text-lg font-bold text-slate-900 font-['Poppins']">Shipping Cost Estimator</h3>
                <p className="text-xs text-slate-500">Live rate estimate based on volumetric weight</p>
              </div>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mb-4">
              {/* Pickup Airport */}
              <div>
                <label className="block text-xs font-bold text-slate-500 uppercase tracking-wider mb-2">Pickup Airport</label>
                <select
                  value={originAirport}
                  onChange={(e) => setOriginAirport(e.target.value)}
                  className="w-full px-3 py-2.5 rounded-xl border border-slate-200 focus:outline-none focus:ring-2 focus:ring-blue-500 text-slate-700 text-sm bg-white font-medium"
                >
                  <optgroup label="India (Domestic Origin)">
                    {airports.filter(a => a.country === 'India').map(a => (
                      <option key={a.iata} value={a.iata}>
                        🇮🇳 {a.city} ({a.iata})
                      </option>
                    ))}
                  </optgroup>
                  <optgroup label="International Origin">
                    {airports.filter(a => a.country !== 'India').map(a => (
                      <option key={a.iata} value={a.iata}>
                        🌍 {a.city} ({a.iata})
                      </option>
                    ))}
                  </optgroup>
                </select>
              </div>

              {/* Dest Country */}
              <div>
                <label className="block text-xs font-bold text-slate-500 uppercase tracking-wider mb-2">Destination Country</label>
                <select
                  value={destCountry}
                  onChange={(e) => setDestCountry(e.target.value)}
                  className="w-full px-3 py-2.5 rounded-xl border border-slate-200 focus:outline-none focus:ring-2 focus:ring-blue-500 text-slate-700 text-sm bg-white font-medium"
                >
                  {POPULAR_COUNTRIES.map(c => (
                    <option key={c.code} value={c.code}>
                      {c.flag} {c.name}
                    </option>
                  ))}
                  <option value="OTHER">🌍 Other Destination</option>
                </select>
              </div>
            </div>

            {/* Shipping Service Tier Selection */}
            <div className="mb-6">
              <label className="block text-xs font-bold text-slate-500 uppercase tracking-wider mb-2">Shipping Service Tier</label>
              <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
                {currentTiers.map((tier) => {
                  const isActive = selectedTier === tier.key || (selectedTier !== 'economy' && !currentTiers.some(t => t.key === selectedTier) && tier.key === 'economy');
                  return (
                    <button
                      key={tier.key}
                      type="button"
                      onClick={() => setSelectedTier(tier.key)}
                      className={`flex flex-col p-3 rounded-2xl border text-left transition-all duration-200 ${
                        isActive
                          ? 'border-blue-600 bg-blue-50/40 ring-1 ring-blue-500'
                          : 'border-slate-200 hover:border-slate-300 bg-white'
                      }`}
                    >
                      <span className="font-bold text-slate-800 text-xs font-['Poppins']">{tier.name}</span>
                      <span className="text-[10px] text-slate-500 mt-1 leading-tight">{tier.desc}</span>
                      <span className="text-[10px] text-blue-600 font-semibold mt-2">
                        Base: ₹{tier.base.toLocaleString('en-IN')} (+₹{tier.addlRate}/kg)
                      </span>
                    </button>
                  );
                })}
              </div>
            </div>

            <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 mb-6">

              {/* Actual Weight */}
              <div className="col-span-2 sm:col-span-1">
                <label className="block text-xs font-bold text-slate-500 uppercase tracking-wider mb-2">Weight (kg)</label>
                <input
                  type="number"
                  min="0.1"
                  step="0.1"
                  value={weight}
                  onChange={(e) => setWeight(Math.max(0.1, parseFloat(e.target.value) || 0))}
                  className="w-full px-3 py-2 rounded-xl border border-slate-200 focus:outline-none focus:ring-2 focus:ring-blue-500 text-slate-800 text-sm font-medium"
                />
              </div>

              {/* L */}
              <div>
                <label className="block text-xs font-bold text-slate-500 uppercase tracking-wider mb-2">Length (cm)</label>
                <input
                  type="number"
                  min="1"
                  value={length}
                  onChange={(e) => setLength(Math.max(1, parseInt(e.target.value) || 0))}
                  className="w-full px-3 py-2 rounded-xl border border-slate-200 focus:outline-none focus:ring-2 focus:ring-blue-500 text-slate-800 text-sm font-medium"
                />
              </div>

              {/* W */}
              <div>
                <label className="block text-xs font-bold text-slate-500 uppercase tracking-wider mb-2">Width (cm)</label>
                <input
                  type="number"
                  min="1"
                  value={width}
                  onChange={(e) => setWidth(Math.max(1, parseInt(e.target.value) || 0))}
                  className="w-full px-3 py-2 rounded-xl border border-slate-200 focus:outline-none focus:ring-2 focus:ring-blue-500 text-slate-800 text-sm font-medium"
                />
              </div>

              {/* H */}
              <div>
                <label className="block text-xs font-bold text-slate-500 uppercase tracking-wider mb-2">Height (cm)</label>
                <input
                  type="number"
                  min="1"
                  value={height}
                  onChange={(e) => setHeight(Math.max(1, parseInt(e.target.value) || 0))}
                  className="w-full px-3 py-2 rounded-xl border border-slate-200 focus:outline-none focus:ring-2 focus:ring-blue-500 text-slate-800 text-sm font-medium"
                />
              </div>
            </div>

            {/* Calculations & Pricing Box */}
            <div className="bg-slate-50 rounded-2xl p-5 border border-slate-100 grid grid-cols-1 md:grid-cols-2 gap-6 items-center">
              <div className="space-y-2">
                <div className="flex justify-between text-xs text-slate-500">
                  <span>Volumetric Weight:</span>
                  <span className="font-semibold text-slate-700">{volWeight} kg</span>
                </div>
                <div className="flex justify-between text-xs text-slate-500">
                  <span>Actual Weight:</span>
                  <span className="font-semibold text-slate-700">{weight} kg</span>
                </div>
                <div className="flex justify-between text-sm pt-2 border-t border-slate-200/60 font-bold text-slate-800">
                  <span>Chargeable Weight:</span>
                  <span className="text-blue-700">{chargeableWeight} kg</span>
                </div>
                <p className="text-[10px] text-slate-400 italic">
                  * Higher of actual vs volumetric weight (L×W×H÷5000) is charged.
                </p>
              </div>

              {pricing ? (
                <div className="space-y-2 pt-4 md:pt-0 md:pl-6 md:border-l border-slate-200">
                  <div className="flex justify-between text-xs text-slate-500">
                    <span>Base Freight:</span>
                    <span className="font-medium text-slate-800">{formatCurrency(pricing.base)}</span>
                  </div>
                  {pricing.addl > 0 && (
                    <div className="flex justify-between text-xs text-slate-500">
                      <span>Addl. Weight Charges:</span>
                      <span className="font-medium text-slate-800">{formatCurrency(pricing.addl)}</span>
                    </div>
                  )}
                  <div className="flex justify-between text-xs text-slate-500">
                    <span>GST @ 18%:</span>
                    <span className="font-medium text-slate-800">{formatCurrency(pricing.gst)}</span>
                  </div>
                  <div className="flex justify-between text-xs text-slate-500 font-medium">
                    <span>Platform Fee @ 4%:</span>
                    <span className="font-medium text-slate-800">{formatCurrency(pricing.platform)}</span>
                  </div>
                  <div className="flex justify-between text-base pt-2 border-t border-slate-200/80 font-bold text-slate-900">
                    <span>Estimated Total:</span>
                    <span className="text-xl text-blue-800">{formatCurrency(pricing.total)}</span>
                  </div>
                </div>
              ) : (
                <div className="text-center text-xs text-slate-400">
                  Enter valid dimensions to compute estimate.
                </div>
              )}
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
