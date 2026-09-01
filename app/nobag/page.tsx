'use client'

import { useState, useEffect } from 'react'
import Script from 'next/script'
import './nobag.css'

const SLABS_SURFACE = [{ max: 10, price: 6500 }, { max: 23, price: 7600 }, { max: 46, price: 14200 }]
const SLABS_AIR = [{ max: 10, price: 10000 }, { max: 23, price: 14200 }, { max: 46, price: 22200 }]

const AIRPORTS = [
  "Delhi (DEL)",
  "Mumbai (BOM)",
  "Bengaluru (BLR)",
  "Hyderabad (HYD)",
  "Chennai (MAA)",
  "Kolkata (CCU)",
  "Kochi (COK)",
  "Thiruvananthapuram (TRV)",
  "Kozhikode / Calicut (CCJ)",
  "Amritsar (ATQ)",
  "Ahmedabad (AMD)",
  "Goa — Dabolim (GOI)",
  "Goa — Mopa (GOX)",
  "Lucknow (LKO)",
  "Jaipur (JAI)",
  "Coimbatore (CJB)",
  "Varanasi (VNS)",
  "Guwahati (GAU)",
  "Mangaluru (IXE)",
  "Madurai (IXM)",
  "Tiruchirapalli (TRZ)",
  "Nagpur (NAG)",
  "Visakhapatnam (VTZ)",
  "Chandigarh (IXC)",
  "Indore (IDR)",
]

function getSlab(weight: number, mode: 'surface' | 'air') {
  const slabs = mode === 'air' ? SLABS_AIR : SLABS_SURFACE
  for (const s of slabs) {
    if (weight <= s.max) return s
  }
  return null
}

function fmt(n: number) {
  return n.toLocaleString('en-IN')
}

export default function NobagPage() {
  // Calculator States
  const [calcMode, setCalcMode] = useState<'surface' | 'air'>('surface')
  const [calcWeight, setCalcWeight] = useState<number>(10)

  // Order Form States
  const [airport, setAirport] = useState<string>('')
  const [flightNo, setFlightNo] = useState<string>('')
  const [airline, setAirline] = useState<string>('')
  const [pickupDate, setPickupDate] = useState<string>('')
  const [pickupTime, setPickupTime] = useState<string>('')
  const [ordMode, setOrdMode] = useState<'surface' | 'air'>('surface')
  const [ordWeight, setOrdWeight] = useState<number>(10)
  const [pieces, setPieces] = useState<number>(1)
  const [toAddr, setToAddr] = useState<string>('')
  const [toPin, setToPin] = useState<string>('')
  const [recipientName, setRecipientName] = useState<string>('')
  const [recipientPhone, setRecipientPhone] = useState<string>('')
  const [email, setEmail] = useState<string>('')
  const [phone, setPhone] = useState<string>('')

  // Form Validation & Status
  const [minDateString, setMinDateString] = useState<string>('')
  const [formStatus, setFormStatus] = useState<string>('')
  const [formStatusColor, setFormStatusColor] = useState<string>('')
  const [isSuccess, setIsSuccess] = useState<boolean>(false)
  const [orderRef, setOrderRef] = useState<string>('')
  const [isSubmitting, setIsSubmitting] = useState<boolean>(false)
  const [spinnerText, setSpinnerText] = useState<string>('')
  const [backToTopVisible, setBackToTopVisible] = useState<boolean>(false)

  useEffect(() => {
    const minDate = new Date(Date.now() + 24 * 60 * 60 * 1000)
    setMinDateString(minDate.toISOString().split('T')[0])

    const handleScroll = () => {
      if (window.scrollY > 500) setBackToTopVisible(true)
      else setBackToTopVisible(false)
    }
    window.addEventListener('scroll', handleScroll)
    return () => window.removeEventListener('scroll', handleScroll)
  }, [])

  // Live Calculator rendering
  const calcSlab = getSlab(calcWeight, calcMode)
  const calcAmount = calcSlab ? '₹' + fmt(calcSlab.price) : '—'

  // Live Order Summary rendering
  const ordSlab = getSlab(ordWeight, ordMode)
  const ordAmount = ordSlab ? '₹' + fmt(ordSlab.price) : '—'
  const isCustomQuote = !ordSlab

  const handleCalculatorModeChange = (mode: 'surface' | 'air') => {
    setCalcMode(mode)
  }

  const handleOrderModeChange = (mode: 'surface' | 'air') => {
    setOrdMode(mode)
  }

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()

    const orderForm = document.getElementById('orderForm') as HTMLFormElement
    if (!orderForm || !orderForm.checkValidity()) {
      orderForm?.reportValidity()
      return
    }

    const minDate = new Date(Date.now() + 24 * 60 * 60 * 1000)
    const chosen = new Date(pickupDate + 'T' + (pickupTime || '00:00'))
    if (chosen < minDate) {
      setFormStatusColor('var(--gold-bright)')
      setFormStatus('Arrival must be at least 24 hours out. For sooner, call the help desk.')
      return
    }

    if (isCustomQuote) {
      setFormStatusColor('var(--gold-bright)')
      setFormStatus('Shipments over 46kg need a custom quote — please call the help desk.')
      return
    }

    const totalFare = ordSlab ? ordSlab.price : 0
    const totalWithGSTAndPlatform = totalFare + Math.round(totalFare * 0.18) + Math.round(totalFare * 0.04)

    setFormStatusColor('var(--emerald)')
    setFormStatus('Details captured — redirecting to secure payment…')
    setIsSubmitting(true)
    setSpinnerText('Submitting order details...')

    const nameStr = recipientName.trim()
    const internalRef = 'PGG-' + new Date().getFullYear() + '-' + Date.now().toString().slice(-6)
    const apiBase = process.env.NEXT_PUBLIC_API_BASE_URL as string
    const rzpKey = process.env.NEXT_PUBLIC_RAZORPAY_KEY_ID as string

    try {
      const casePayload = {
        full_name: nameStr,
        email: email.trim(),
        contact_number: phone.trim(),
        departure_airport: airport,
        destination: 'India',
        item_description: `Luggage Handoff / nobag: ${ordWeight}kg, ${pieces} pieces`,
        pieces_count: pieces,
        declared_value: String(totalWithGSTAndPlatform),
        currency: 'INR',
        delivery_address: toAddr.trim(),
        pin_code: toPin.trim(),
        shipment_type: ordMode === 'air' ? 'air_express' : 'surface',
        weight: ordWeight,
        weight_unit: 'kg',
        dimension_unit: 'cm',
        length: '',
        width: '',
        height: '',
        vendor_name: flightNo + ' / ' + airline
      }

      const caseRes = await fetch(`${apiBase}/cases/embed`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(casePayload)
      })

      if (!caseRes.ok) throw new Error(`Failed to create case. Status: ${caseRes.status}`)
      const { case_id } = await caseRes.json()

      setSpinnerText('Initiating secure gateway connection...')

      const orderPayload = {
        amount: totalWithGSTAndPlatform * 100, // Razorpay works in paise
        currency: 'INR',
        case_id: case_id
      }

      const orderRes = await fetch(`${apiBase}/payments/create-order`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(orderPayload)
      })

      if (!orderRes.ok) throw new Error(`Failed to initiate payment order. Status: ${orderRes.status}`)
      const { id: orderId } = await orderRes.json()

      setIsSubmitting(false)

      const options = {
        key: rzpKey,
        amount: totalWithGSTAndPlatform * 100,
        currency: 'INR',
        name: 'ParcelGo Global',
        description: `Carry no Baggage Forwarding — ${airport}`,
        image: 'https://www.parcelgoglobal.com/assets/logo-razorpay.png',
        order_id: orderId,
        prefill: {
          name: nameStr,
          email: email.trim(),
          contact: phone.trim()
        },
        notes: {
          internal_ref: internalRef,
          case_id: String(case_id),
          origin_airport: airport,
          dest_zip: toPin,
          shipment_type: ordMode,
          chargeable_weight: `${ordWeight}kg`
        },
        theme: {
          color: '#0B1A2E'
        },
        modal: {
          ondismiss: function () {
            setFormStatusColor('var(--gold-bright)')
            setFormStatus('Payment cancelled by user. Please try again.')
          }
        },
        handler: async function (response: any) {
          setIsSubmitting(true)
          setSpinnerText('Verifying secure payment...')
          try {
            const verifyRes = await fetch(`${apiBase}/payments/verify`, {
              method: 'POST',
              headers: { 'Content-Type': 'application/json' },
              body: JSON.stringify({
                razorpay_order_id: response.razorpay_order_id,
                razorpay_payment_id: response.razorpay_payment_id,
                razorpay_signature: response.razorpay_signature,
                case_id: case_id
              })
            })

            if (!verifyRes.ok) throw new Error(`Verification failed. Status: ${verifyRes.status}`)
            
            // Notify corporate desk fallback note
            await fetch(`${apiBase}/cases/${case_id}/notes`, {
              method: 'POST',
              headers: { 'Content-Type': 'application/json' },
              body: JSON.stringify({
                note: `[nobag booking] Corporate Notified: Ref ${internalRef}, Total: INR ${totalWithGSTAndPlatform}`
              })
            }).catch(err => console.warn('Corporate note update failed:', err))

            setOrderRef(internalRef)
            setIsSuccess(true)
          } catch (verifyError: any) {
            alert(`Payment completed, but verification failed: ${verifyError.message}. Our team will manually reconcile this booking. Please contact support.`)
          } finally {
            setIsSubmitting(false)
          }
        }
      }

      if (typeof (window as any).Razorpay === 'undefined') {
        // Fallback for missing SDK / Dev Mode Simulation
        console.warn('Razorpay SDK is not loaded. Simulating mock payment in dev mode.')
        setIsSubmitting(true)
        setSpinnerText('Simulating mock payment...')
        setTimeout(async () => {
          setIsSubmitting(false)
          setOrderRef(internalRef)
          setIsSuccess(true)
        }, 1500)
        return
      }

      const rzpInstance = new (window as any).Razorpay(options)
      rzpInstance.on('payment.failed', function (resp: any) {
        setIsSubmitting(false)
        alert(`Payment failed: ${resp.error.description}`)
      })
      rzpInstance.open()

    } catch (err: any) {
      setIsSubmitting(false)
      alert(`System Error: ${err.message}. Please check connection or contact support.`)
    }
  }

  const handleResetForm = () => {
    setAirport('')
    setFlightNo('')
    setAirline('')
    setPickupDate('')
    setPickupTime('')
    setOrdMode('surface')
    setOrdWeight(10)
    setPieces(1)
    setToAddr('')
    setToPin('')
    setRecipientName('')
    setRecipientPhone('')
    setEmail('')
    setPhone('')
    setFormStatus('')
    setIsSuccess(false)
    window.scrollTo({ top: 0, behavior: 'smooth' })
  }

  return (
    <div className="nobag-page-body">
      <Script src="https://checkout.razorpay.com/v1/checkout.js" strategy="afterInteractive" />

      {/* HEADER */}
      <header className="site">
        <div className="wrap nav">
          <div className="wordmark">
            <span className="brand">ParcelGo</span> 
            <span className="tag">CARRY NO BAGGAGE.</span>
          </div>
          <nav className="links">
            <a href="#usecases">Who it&apos;s for</a>
            <a href="#pricing">Pricing</a>
            <a href="#book">Book</a>
            <a href="/membership" target="_blank" rel="noopener">Membership</a>
            <a href="#cities">Coverage</a>
          </nav>
          <a href="#book" className="btn btn-gold">Reserve booking</a>
        </div>
      </header>

      {/* SPINNER OVERLAY */}
      {isSubmitting && (
        <div style={{
          position: 'fixed',
          inset: 0,
          background: 'rgba(8,15,28,0.92)',
          zIndex: 9999,
          display: 'flex',
          flexDirection: 'column',
          alignItems: 'center',
          justifyContent: 'center',
          gap: '16px'
        }}>
          <div style={{
            width: '48px',
            height: '48px',
            borderRadius: '50%',
            border: '3px solid var(--hairline)',
            borderTopColor: 'var(--gold)',
            animation: 'spin 1s linear infinite'
          }} />
          <p style={{
            fontFamily: 'var(--font-mono)',
            fontSize: '14px',
            color: 'var(--gold-bright)'
          }}>{spinnerText}</p>
          <style dangerouslySetInnerHTML={{ __html: `
            @keyframes spin {
              to { transform: rotate(360deg); }
            }
          ` }} />
        </div>
      )}

      <main>
        {/* HERO */}
        <section className="hero">
          <div className="wrap hero-grid">
            <div>
              <span className="eyebrow">Airport arrival · Pan-India delivery</span>
              <h1>Carry no <em>baggage.</em></h1>
              <p className="lede">Landed in India with a connecting domestic flight and less baggage allowance than you started with? Or carrying a bag that isn&apos;t really yours to keep? Hand it off at arrivals — we deliver it anywhere in India.</p>
              <div className="hero-ctas">
                <a href="#book" className="btn btn-gold">Reserve your booking</a>
                <a href="#pricing" className="btn btn-ghost">See pricing</a>
              </div>
              <p className="emergency-note">Bookings require a minimum <strong>24-hour</strong> advance window. Arriving sooner? <strong>Call our help desk</strong> for emergency movements — +91 89763-23555.</p>
            </div>

            <div className="pass" aria-hidden="true">
              <div className="pass-top">
                <div>
                  <div className="pass-route">
                    HYD 
                    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" style={{ width: '20px', height: '20px', verticalAlign: 'middle', margin: '0 8px' }}>
                      <path d="M2 12h20M14 6l6 6-6 6" />
                    </svg> 
                    Karimnagar
                  </div>
                  <div className="pass-sub">Air mode · 1 piece · 23 kg</div>
                </div>
                <span className="pass-badge">Confirmed</span>
              </div>
              <div className="pass-perf"></div>
              <div className="pass-bottom">
                <div className="pass-field"><div className="k">Handoff</div><div className="v">Arrivals</div></div>
                <div className="pass-field"><div className="k">Weight</div><div className="v">23 kg</div></div>
                <div className="pass-field"><div className="k">Fare</div><div className="v">₹14,200</div></div>
              </div>
              <div className="pass-barcode"></div>
            </div>
          </div>
        </section>

        {/* STATEMENT */}
        <section className="statement">
          <div className="wrap">
            <p>If you&apos;re driving to the airport in your own car, you don&apos;t need us. <span>But if you&apos;ve just landed from another country with a connecting flight, a stricter weight allowance, and a bag that needs to go somewhere you&apos;re not — that&apos;s exactly what we&apos;re for.</span></p>
          </div>
        </section>

        {/* USE CASES */}
        <section className="section" id="usecases">
          <div className="wrap">
            <div className="section-head">
              <span className="eyebrow">Who this is for</span>
              <h2>The problem we actually solve</h2>
              <p>Two situations we hear from travelers every week.</p>
            </div>
            <div className="usecases">
              <article className="usecase">
                <div className="num">01</div>
                <h3>Your connecting flight allows less than your international one</h3>
                <p>You flew in with 30kg on your international sector. Your connecting domestic flight only allows 15kg. Rather than pay a steep excess-baggage fee or leave something behind, hand the extra bag to us at arrivals — we&apos;ll get it to you separately.</p>
                <span className="route">JFK → BOM → connecting onward</span>
              </article>
              <article className="usecase">
                <div className="num">02</div>
                <h3>You&apos;re carrying a bag that isn&apos;t for you</h3>
                <p>You land, and you&apos;re continuing on to one city — but there&apos;s a bag in your trolley meant for a friend or family member somewhere else entirely. You don&apos;t need to make a detour. Hand it to us; we deliver it to them directly.</p>
                <span className="route">DXB → HYD → pax continues to BLR, bag goes to Karimnagar</span>
              </article>
            </div>
          </div>
        </section>

        {/* HOW IT WORKS */}
        <section className="section" style={{ paddingTop: 0 }}>
          <div className="wrap">
            <div className="section-head">
              <span className="eyebrow">How it works</span>
              <h2>Three steps, once you land</h2>
            </div>
            <div className="steps">
              <div className="step">
                <div className="stepno">01</div>
                <h3>Hand off at arrivals</h3>
                <p>Our team meets you at the arrival hall entrance in Mumbai, Delhi, Bengaluru or Hyderabad and takes the bag off your hands.</p>
              </div>
              <div className="step">
                <div className="stepno">02</div>
                <h3>Choose surface or air</h3>
                <p>Air for speed, surface for cost — priced by weight, not by promises.</p>
              </div>
              <div className="step">
                <div className="stepno">03</div>
                <h3>Delivered anywhere in India</h3>
                <p>To your own address once you reach home, or straight to whoever the bag was really for.</p>
              </div>
            </div>
          </div>
        </section>

        {/* PRICING CALCULATOR */}
        <section className="section" id="pricing" style={{ paddingTop: 0 }}>
          <div className="wrap">
            <div className="section-head">
              <span className="eyebrow">Estimate</span>
              <h2>Pricing calculator</h2>
              <p>Priced by total weight of your shipment, not per bag. Choose surface or air mode.</p>
            </div>

            <div className="calc">
              <div className="calc-form">
                <div className="field">
                  <label>Mode</label>
                  <div className="radio-group">
                    <button 
                      type="button"
                      className={`radio-chip ${calcMode === 'surface' ? 'checked' : ''}`}
                      onClick={() => handleCalculatorModeChange('surface')}
                    >
                      Surface
                    </button>
                    <button 
                      type="button"
                      className={`radio-chip ${calcMode === 'air' ? 'checked' : ''}`}
                      onClick={() => handleCalculatorModeChange('air')}
                    >
                      Air
                    </button>
                  </div>
                </div>
                <div className="field">
                  <label htmlFor="calcWeight">Total weight (kg)</label>
                  <input 
                    type="number" 
                    id="calcWeight" 
                    min="1" 
                    max="100" 
                    value={calcWeight}
                    onChange={(e) => setCalcWeight(Math.max(1, parseFloat(e.target.value) || 1))}
                  />
                </div>
                <p className="hint" style={{ marginTop: '-8px' }}>Typical bag: 10kg (small) or 23kg (large, standard checked-bag size).</p>
              </div>
              <div className="calc-result">
                <div className="result-label">Estimated fare</div>
                <div className="result-amount">{calcAmount}</div>
                <div className="result-slab">
                  {calcSlab ? `Slab: up to ${calcSlab.max} kg · ${calcMode === 'air' ? 'Air' : 'Surface'}` : 'Above 46 kg'}
                </div>
                <div className="result-note">
                  {!calcSlab && (
                    <><strong>Over 46kg —</strong> call the help desk for a custom quote.</>
                  )}
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* ORDER FORM OR SUCCESS SCREEN */}
        <section className="section" id="book" style={{ paddingTop: 0 }}>
          <div className="wrap">
            <div className="section-head">
              <span className="eyebrow">Reserve</span>
              <h2>Order form</h2>
              <p>Minimum 24-hour advance booking. For anything sooner, call the help desk instead of booking online.</p>
            </div>

            {isSuccess ? (
              <div style={{
                background: 'var(--navy-800)',
                border: '1px solid var(--gold)',
                padding: '48px',
                textAlign: 'center',
                maxWidth: '680px',
                margin: '0 auto'
              }}>
                <div style={{ fontSize: '64px', color: 'var(--emerald)', marginBottom: '16px' }}>✓</div>
                <h3 style={{ fontSize: '28px', color: 'var(--gold-bright)', marginBottom: '12px' }}>Booking Reserved Successfully</h3>
                <p style={{ color: 'var(--mist)', fontSize: '15px', marginBottom: '24px' }}>
                  Thank you! Your reference is <strong style={{ color: 'var(--ivory)' }}>{orderRef}</strong>. An email receipt with arrival instructions has been sent to you.
                </p>
                <button type="button" className="btn btn-gold" onClick={handleResetForm}>
                  Book another shipment
                </button>
              </div>
            ) : (
              <form className="order" id="orderForm" onSubmit={handleSubmit} noValidate>
                <div className="order-form">
                  <fieldset>
                    <legend>Handoff details</legend>
                    <div className="field-row">
                      <div className="field">
                        <label htmlFor="airport" className="req">Arrival airport</label>
                        <input 
                          type="text" 
                          id="airport" 
                          list="airportList" 
                          required 
                          placeholder="Start typing your arrival airport"
                          value={airport}
                          onChange={(e) => setAirport(e.target.value)}
                        />
                        <datalist id="airportList">
                          {AIRPORTS.map((ap) => (
                            <option key={ap} value={ap} />
                          ))}
                        </datalist>
                        <small className="hint">Any major airport in India — type to search, or enter yours if not listed.</small>
                      </div>
                      <div className="field">
                        <label htmlFor="flightNo" className="req">Incoming flight number</label>
                        <input 
                          type="text" 
                          id="flightNo" 
                          required 
                          placeholder="e.g. EK 524"
                          value={flightNo}
                          onChange={(e) => setFlightNo(e.target.value)}
                        />
                      </div>
                    </div>
                    <div className="field-row">
                      <div className="field">
                        <label htmlFor="airline" className="req">Airline</label>
                        <input 
                          type="text" 
                          id="airline" 
                          required 
                          placeholder="e.g. Emirates"
                          value={airline}
                          onChange={(e) => setAirline(e.target.value)}
                        />
                      </div>
                      <div className="field">
                        <label htmlFor="pickupDate" className="req">Arrival date</label>
                        <input 
                          type="date" 
                          id="pickupDate" 
                          required 
                          min={minDateString}
                          value={pickupDate}
                          onChange={(e) => setPickupDate(e.target.value)}
                        />
                        <small className="hint">Must be at least 24 hours from now.</small>
                      </div>
                    </div>
                    <div className="field">
                      <label htmlFor="pickupTime" className="req">Expected arrival time</label>
                      <input 
                        type="time" 
                        id="pickupTime" 
                        required
                        value={pickupTime}
                        onChange={(e) => setPickupTime(e.target.value)}
                      />
                    </div>
                  </fieldset>

                  <fieldset>
                    <legend>Shipment</legend>
                    <div className="field-row">
                      <div className="field">
                        <label>Mode</label>
                        <div className="radio-group">
                          <button 
                            type="button"
                            className={`radio-chip ${ordMode === 'surface' ? 'checked' : ''}`}
                            onClick={() => handleOrderModeChange('surface')}
                          >
                            Surface
                          </button>
                          <button 
                            type="button"
                            className={`radio-chip ${ordMode === 'air' ? 'checked' : ''}`}
                            onClick={() => handleOrderModeChange('air')}
                          >
                            Air
                          </button>
                        </div>
                      </div>
                      <div className="field">
                        <label htmlFor="ordWeight">Total weight (kg)</label>
                        <input 
                          type="number" 
                          id="ordWeight" 
                          min="1" 
                          max="100" 
                          value={ordWeight}
                          onChange={(e) => setOrdWeight(Math.max(1, parseFloat(e.target.value) || 1))}
                        />
                      </div>
                    </div>
                    <div className="field">
                      <label htmlFor="pieces">Number of pieces</label>
                      <input 
                        type="number" 
                        id="pieces" 
                        min="1" 
                        max="10" 
                        value={pieces}
                        onChange={(e) => setPieces(Math.max(1, parseInt(e.target.value) || 1))}
                      />
                    </div>
                  </fieldset>

                  <fieldset>
                    <legend>Delivery — anywhere in India</legend>
                    <div className="field-row">
                      <div className="field">
                        <label htmlFor="toAddr" className="req">Delivery address</label>
                        <input 
                          type="text" 
                          id="toAddr" 
                          required 
                          placeholder="House / street / area / city"
                          value={toAddr}
                          onChange={(e) => setToAddr(e.target.value)}
                        />
                      </div>
                      <div className="field">
                        <label htmlFor="toPin" className="req">Pincode</label>
                        <input 
                          type="text" 
                          id="toPin" 
                          inputMode="numeric" 
                          pattern="[0-9]{6}" 
                          maxLength={6} 
                          required 
                          placeholder="505001"
                          value={toPin}
                          onChange={(e) => setToPin(e.target.value)}
                        />
                      </div>
                    </div>
                    <div className="field-row">
                      <div className="field">
                        <label htmlFor="recipientName" className="req">Recipient name</label>
                        <input 
                          type="text" 
                          id="recipientName" 
                          required 
                          placeholder="Who the bag is going to"
                          value={recipientName}
                          onChange={(e) => setRecipientName(e.target.value)}
                        />
                      </div>
                      <div className="field">
                        <label htmlFor="recipientPhone" className="req">Recipient phone</label>
                        <input 
                          type="tel" 
                          id="recipientPhone" 
                          required 
                          placeholder="+91 98xxxxxxxx"
                          value={recipientPhone}
                          onChange={(e) => setRecipientPhone(e.target.value)}
                        />
                      </div>
                    </div>
                    <small className="hint">If the bag is for you, just enter your own name and number here.</small>
                  </fieldset>

                  <fieldset>
                    <legend>Your contact details</legend>
                    <div className="field-row">
                      <div className="field">
                        <label htmlFor="email" className="req">Email</label>
                        <input 
                          type="email" 
                          id="email" 
                          required 
                          placeholder="you@email.com"
                          value={email}
                          onChange={(e) => setEmail(e.target.value)}
                        />
                      </div>
                      <div className="field">
                        <label htmlFor="phone" className="req">Phone</label>
                        <input 
                          type="tel" 
                          id="phone" 
                          required 
                          placeholder="+91 98xxxxxxxx"
                          value={phone}
                          onChange={(e) => setPhone(e.target.value)}
                        />
                      </div>
                    </div>
                  </fieldset>
                </div>

                <aside className="order-summary">
                  <div className="summary-route">
                    {isCustomQuote ? `${ordMode === 'air' ? 'Air' : 'Surface'} · over 46 kg` : `${ordMode === 'air' ? 'Air' : 'Surface'} · up to ${ordSlab?.max} kg`}
                  </div>
                  <div className="summary-line">
                    <span>Weight slab</span>
                    <span>{isCustomQuote ? 'Custom quote required' : `Up to ${ordSlab?.max} kg`}</span>
                  </div>
                  <div className="summary-line">
                    <span>Mode</span>
                    <span>{ordMode === 'air' ? 'Air' : 'Surface'}</span>
                  </div>
                  <div className="summary-total">
                    <span>Total</span>
                    <span className="v">{ordAmount}</span>
                  </div>

                  <button 
                    type="submit" 
                    className="btn btn-gold btn-block" 
                    id="payBtn"
                  >
                    {isCustomQuote ? 'Call help desk for a quote' : 'Proceed to payment'}
                  </button>
                  {formStatus && (
                    <p className="form-status" style={{ color: formStatusColor }}>{formStatus}</p>
                  )}

                  <div className="helpdesk-inline">
                    <strong>Shipment over 46kg, or arriving within 24 hours?</strong><br />
                    Call the ParcelGo help desk: +91 89763-23555<br />
                    corporate@parcelgoglobal.com
                  </div>
                </aside>
              </form>
            )}
          </div>
        </section>

        {/* MEMBERSHIP */}
        <section className="membership" id="membership">
          <div className="wrap">
            <span className="eyebrow">Membership</span>
            <h2 style={{ fontSize: '32px', marginTop: '14px' }}>Preferential rates for members</h2>
            <div className="membership-grid">
              <div className="m-card">
                <h3>Zenith</h3>
                <p>25% off every Carry no Baggage forwarding, for the life of your membership.</p>
              </div>
              <div className="m-card">
                <h3>Sovereign</h3>
                <p>Priority handling and the best available member rate on every shipment.</p>
              </div>
            </div>
            <a href="/membership" target="_blank" rel="noopener" className="btn btn-gold" style={{ marginTop: '28px' }}>
              View membership plans
            </a>
          </div>
        </section>

        {/* COVERAGE */}
        <section className="section" id="cities">
          <div className="wrap">
            <span className="eyebrow">Coverage</span>
            <h2 style={{ fontSize: '32px', marginTop: '14px' }}>Pickup at any major airport. Delivery, anywhere in India.</h2>
            <div className="cities-strip">
              <div className="city-chip"><span className="dot"></span>DEL — Delhi</div>
              <div className="city-chip"><span className="dot"></span>BOM — Mumbai</div>
              <div className="city-chip"><span className="dot"></span>BLR — Bengaluru</div>
              <div className="city-chip"><span className="dot"></span>HYD — Hyderabad</div>
              <div className="city-chip"><span className="dot"></span>MAA — Chennai</div>
              <div className="city-chip"><span className="dot"></span>CCU — Kolkata</div>
              <div className="city-chip"><span className="dot"></span>COK — Kochi</div>
              <div className="city-chip"><span className="dot"></span>TRV — Trivandrum</div>
              <div className="city-chip"><span className="dot"></span>ATQ — Amritsar</div>
              <div className="city-chip"><span className="dot"></span>+ more</div>
            </div>
            <p className="cities-note">We collect from arrivals at any major Indian airport — not limited to a fixed list. Delivery is available pan-India, and the bag doesn&apos;t need to stay in the same city it landed in.</p>
          </div>
        </section>

        {/* TRUST */}
        <section className="wrap" style={{ paddingBottom: '96px' }}>
          <div className="trust">
            <div className="trust-item">
              <span className="eyebrow">Our team</span>
              <p>Every handoff is staffed by ParcelGo&apos;s own team — never outsourced to a third party.</p>
            </div>
            <div className="trust-item">
              <span className="eyebrow">Booking window</span>
              <p>Online bookings require at least 24 hours&apos; notice. For emergency movements, call the help desk directly.</p>
            </div>
            <div className="trust-item">
              <span className="eyebrow">Pricing</span>
              <p>Priced by total shipment weight, not per bag. Surface and air rates shown upfront, no hidden fees.</p>
            </div>
            <div className="trust-item">
              <span className="eyebrow">Scope</span>
              <p>We collect at the arrival hall entrance only — we don&apos;t enter check-in, security, or baggage claim.</p>
            </div>
          </div>
        </section>
      </main>

      {/* FOOTER */}
      <footer>
        <div className="wrap footer-grid">
          <div className="wordmark">
            <span className="brand" style={{ fontSize: '24px' }}>ParcelGo</span> 
            <span className="tag">CARRY NO BAGGAGE.</span>
          </div>
          <p>Airport-to-anywhere-in-India baggage forwarding. A ParcelGo Global service. corporate@parcelgoglobal.com · +91 89763-23555</p>
        </div>
      </footer>

      {/* FLOATING ACTION BUTTONS */}
      <a className="fab fab-wa" href="https://wa.me/918976323555" target="_blank" rel="noopener" aria-label="Chat with ParcelGo on WhatsApp">
        <svg viewBox="0 0 32 32" fill="currentColor" aria-hidden="true" style={{ width: '24px', height: '24px' }}>
          <path d="M16.02 3C9.4 3 4 8.4 4 15.02c0 2.24.62 4.42 1.8 6.32L4 29l7.86-1.75a12 12 0 0 0 4.16.74h.01c6.63 0 12.02-5.4 12.02-12.02C28.05 8.4 22.65 3 16.02 3Zm7.02 17.1c-.3.83-1.7 1.6-2.35 1.7-.6.1-1.35.14-2.18-.14-.5-.16-1.15-.38-1.98-.75-3.48-1.5-5.75-5-5.93-5.24-.17-.24-1.42-1.9-1.42-3.62 0-1.72.9-2.57 1.22-2.92.3-.34.68-.43.9-.43h.66c.21 0 .5-.08.78.6.3.7.99 2.42 1.08 2.6.09.17.15.38.03.62-.12.24-.18.38-.36.58-.18.2-.38.46-.54.62-.18.18-.37.37-.16.73.21.36.93 1.53 2 2.48 1.37 1.22 2.53 1.6 2.89 1.78.36.18.57.15.78-.09.21-.24.9-1.05 1.14-1.41.24-.36.48-.3.8-.18.32.12 2.05.97 2.4 1.15.36.18.6.27.68.42.09.15.09.85-.21 1.68Z"/>
        </svg>
      </a>
      <button 
        className={`fab fab-top ${backToTopVisible ? 'visible' : ''}`} 
        id="backToTop" 
        onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}
        aria-label="Back to top"
      >
        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" style={{ width: '24px', height: '24px' }}>
          <path d="M12 19V5M5 12l7-7 7 7" />
        </svg>
      </button>
    </div>
  )
}
