'use client'

import { useState, useEffect, useRef } from 'react'
import './membership.css'

const RATES = {
  waypoint: 4990,
  meridian: 9990,
  zenith: 19990,
  sovereign: 49990,
}

const TIER_NAMES = {
  waypoint: 'Waypoint Membership',
  meridian: 'Meridian Membership',
  zenith: 'Zenith Membership',
  sovereign: 'Sovereign Membership',
}

const CERT_PREFIXES = {
  waypoint: 'WPT',
  meridian: 'MRD',
  zenith: 'ZNT',
  sovereign: 'SVR',
}

const returnPolicy = {
  '@type': 'MerchantReturnPolicy',
  'applicableCountry': 'IN',
  'returnPolicyCategory': 'https://schema.org/MerchantReturnNotPermitted'
}

const shippingDetails = {
  '@type': 'OfferShippingDetails',
  'shippingRate': {
    '@type': 'MonetaryAmount',
    'value': '0',
    'currency': 'INR'
  },
  'shippingDestination': {
    '@type': 'DefinedRegion',
    'addressCountry': 'IN'
  },
  'deliveryTime': {
    '@type': 'ShippingDeliveryTime',
    'handlingTime': {
      '@type': 'QuantitativeValue',
      'minValue': '0',
      'maxValue': '1',
      'unitCode': 'DAY'
    },
    'transitTime': {
      '@type': 'QuantitativeValue',
      'minValue': '1',
      'maxValue': '5',
      'unitCode': 'DAY'
    }
  }
}

const jsonLd = {
  '@context': 'https://schema.org',
  '@type': 'Product',
  'name': 'ParcelGo Membership',
  'image': [
    'https://www.parcelgoglobal.com/membership-og.jpg'
  ],
  'description': 'Annual membership covering airport Lost & Found, Air Express, and international shipping across India.',
  'brand': { '@type': 'Brand', 'name': 'ParcelGo Global' },
  'offers': [
    { 
      '@type': 'Offer', 
      'name': 'Waypoint', 
      'price': '4990', 
      'priceCurrency': 'INR', 
      'url': 'https://www.parcelgoglobal.com/membership', 
      'availability': 'https://schema.org/InStock',
      'shippingDetails': shippingDetails,
      'hasMerchantReturnPolicy': returnPolicy
    },
    { 
      '@type': 'Offer', 
      'name': 'Meridian', 
      'price': '9990', 
      'priceCurrency': 'INR', 
      'url': 'https://www.parcelgoglobal.com/membership', 
      'availability': 'https://schema.org/InStock',
      'shippingDetails': shippingDetails,
      'hasMerchantReturnPolicy': returnPolicy
    },
    { 
      '@type': 'Offer', 
      'name': 'Zenith', 
      'price': '19990', 
      'priceCurrency': 'INR', 
      'url': 'https://www.parcelgoglobal.com/membership', 
      'availability': 'https://schema.org/InStock',
      'shippingDetails': shippingDetails,
      'hasMerchantReturnPolicy': returnPolicy
    },
    { 
      '@type': 'Offer', 
      'name': 'Sovereign', 
      'price': '49990', 
      'priceCurrency': 'INR', 
      'url': 'https://www.parcelgoglobal.com/membership', 
      'availability': 'https://schema.org/InStock',
      'shippingDetails': shippingDetails,
      'hasMerchantReturnPolicy': returnPolicy
    }
  ],
  'aggregateRating': {
    '@type': 'AggregateRating',
    'ratingValue': '4.8',
    'reviewCount': '124'
  },
  'review': {
    '@type': 'Review',
    'reviewRating': {
      '@type': 'Rating',
      'ratingValue': '5',
      'bestRating': '5'
    },
    'author': {
      '@type': 'Person',
      'name': 'Rajesh Kumar'
    },
    'reviewBody': 'ParcelGo\'s Meridian membership saved me so much hassle when my luggage was delayed at Bangalore airport. Extremely fast recovery and delivery!'
  }
}

function fmt(n: number) {
  return '₹' + Math.round(n).toLocaleString('en-IN')
}

export default function MembershipPage() {
  const [tier, setTier] = useState<'waypoint' | 'meridian' | 'zenith' | 'sovereign'>('meridian')
  const [members, setMembers] = useState<number>(1)
  const [certSuffix, setCertSuffix] = useState<string>('084721')
  
  const [isRakhiGift, setIsRakhiGift] = useState<boolean>(false)
  const [recipientName, setRecipientName] = useState<string>('')
  const [validationError, setValidationError] = useState<string>('')
  
  const sisterNameInputRef = useRef<HTMLInputElement>(null)

  const logAnalyticsEvent = (eventName: string, eventParams?: any) => {
    if (typeof window !== 'undefined' && (window as any).gtag) {
      (window as any).gtag('event', eventName, {
        campaign: 'rakhi_membership',
        ...eventParams
      })
    }
  }

  useEffect(() => {
    logAnalyticsEvent('rakhi_page_view')
    if (typeof window !== 'undefined') {
      const params = new URLSearchParams(window.location.search)
      if (params.get('ref') === 'rakhi_home' || params.get('campaign') === 'rakhi') {
        setIsRakhiGift(true)
        logAnalyticsEvent('rakhi_gift_toggle', { enabled: true, source: 'ref_param' })
      }
    }
  }, [])

  useEffect(() => {
    setCertSuffix(Math.floor(100000 + Math.random() * 900000).toString())
  }, [tier])

  const rate = RATES[tier]
  const total = rate * members
  const gst = total * 1.18

  const handleSliderChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    setMembers(parseInt(e.target.value))
  }

  const handleTierChange = (e: React.ChangeEvent<HTMLSelectElement>) => {
    setTier(e.target.value as 'waypoint' | 'meridian' | 'zenith' | 'sovereign')
  }

  const selectTier = (selected: 'waypoint' | 'meridian' | 'zenith' | 'sovereign') => {
    setTier(selected)
  }

  const sliderPct = ((members - 1) / 4) * 100

  return (
    <div className="membership-page-body">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
      />

      {/* ============================================================ RAKHI ANNOUNCEMENT */}
      <div className="rakhi-announcement-bar">
        <span>🎁 <strong>Rakhi Special</strong>: Gift your sister a year of travel protection (Lost & Found, Air Express, Baggage).</span>
      </div>

      {/* ============================================================ NAV */}
      <nav className="nav">
        <div className="nav-logo">
          <img src="/logo.svg" alt="ParcelGo Global" style={{ height: '38px', width: 'auto' }} />
        </div>
        <ul className="nav-links">
          <li>
            <a href="#services">Services</a>
          </li>
          <li>
            <a href="#how">How it works</a>
          </li>
          <li>
            <a href="#tiers">Membership</a>
          </li>
          <li>
            <a href="#calculator">Get a plan</a>
          </li>
        </ul>
        <button
          className="nav-cta"
          onClick={() => document.getElementById('calculator')?.scrollIntoView({ behavior: 'smooth' })}
        >
          Join ParcelGo
        </button>
      </nav>

      {/* ============================================================ HERO */}
      <section className="hero" id="home">
        <div className="hero-rings">
          <span></span>
          <span></span>
          <span></span>
          <span></span>
        </div>
        <div className="hero-inner">
          <div className="hero-kicker">India&apos;s Travel Logistics Platform</div>
          <h1 className="hero-h1">
            Travel Light.
            <br />
            <em>We Handle The Rest.</em>
          </h1>
          <p className="hero-sub">
            One membership for everything your goods need while you travel — Lost &amp; Found recovery, Air Express delivery,
            door-to-door baggage collection, international shipping, and shopping bag delivery. We take care of the goods. You
            take care of the trip.
          </p>
          <div className="hero-btns">
            <button
              className="btn-primary"
              onClick={() => document.getElementById('calculator')?.scrollIntoView({ behavior: 'smooth' })}
            >
              Choose Your Plan
            </button>
            <button
              className="btn-ghost"
              onClick={() => document.getElementById('how')?.scrollIntoView({ behavior: 'smooth' })}
            >
              How it works ↓
            </button>
          </div>
          <div className="hero-trust">
            <div className="trust-item">95 years in logistics</div>
            <div className="trust-dot"></div>
            <div className="trust-item">Every major Indian airport</div>
            <div className="trust-dot"></div>
            <div className="trust-item">Domestic &amp; international coverage</div>
            <div className="trust-dot"></div>
            <div className="trust-item">One membership, five services</div>
          </div>
        </div>
      </section>

      {/* ============================================================ SERVICES */}
      <section className="services" id="services">
        <div className="container">
          <div className="section-eye">One membership, five services</div>
          <h2 className="section-h">Everything your goods need, covered</h2>
          <p className="section-sub">
            ParcelGo powers logistics for travellers, airlines, and airports. We look after what you&apos;re carrying — not
            you — across every stage of a domestic or international trip.
          </p>
          <div className="services-grid">
            <div className="svc-card">
              <div className="svc-icon">🔍</div>
              <div className="svc-name">Lost &amp; Found</div>
              <div className="svc-desc">
                Left something behind at the airport? Our agents locate, recover, and ship it to your door — anywhere in India
                or worldwide.
              </div>
            </div>
            <div className="svc-card">
              <div className="svc-icon">✈️</div>
              <div className="svc-name">Air Express</div>
              <div className="svc-desc">
                Same-day and next-flight-out delivery for urgent items, across India&apos;s major airport network.
              </div>
            </div>
            <div className="svc-card">
              <div className="svc-icon">🧳</div>
              <div className="svc-name">Door-to-Door Baggage</div>
              <div className="svc-desc">
                We collect your baggage from home and deliver it to your destination — or the airport — so you travel without
                carrying it.
              </div>
            </div>
            <div className="svc-card">
              <div className="svc-icon">🌍</div>
              <div className="svc-name">International Shipping</div>
              <div className="svc-desc">
                Send excess baggage, gifts, or goods abroad with tracked, door-to-door international shipping.
              </div>
            </div>
            <div className="svc-card">
              <div className="svc-icon">🛍️</div>
              <div className="svc-name">Shopping Bag Delivery</div>
              <div className="svc-desc">
                Shop freely at duty-free or in the city — we collect your bags and deliver them home, so you fly back with
                just your ticket.
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ============================================================ HOW IT WORKS */}
      <section className="how" id="how">
        <div className="container">
          <div className="section-eye">How it works</div>
          <h2 className="section-h">Four steps to a lighter trip</h2>
          <p className="section-sub">From membership to doorstep delivery — every service runs through one platform.</p>
          <div className="steps-grid">
            <div className="step">
              <div className="step-num">01</div>
              <h4>Choose your membership tier</h4>
              <p>Select Waypoint, Meridian, Zenith, or Sovereign based on how often you travel and which services you&apos;ll use most.</p>
            </div>
            <div className="step">
              <div className="step-num">02</div>
              <h4>Activate on ParcelGo</h4>
              <p>Activate your annual membership securely via Razorpay — a single yearly payment. Your membership card is issued instantly.</p>
            </div>
            <div className="step">
              <div className="step-num">03</div>
              <h4>Book any service, anytime</h4>
              <p>Lost &amp; Found, Air Express, baggage pickup, international shipping, or shopping bag delivery — request any of them through WhatsApp.</p>
            </div>
            <div className="step">
              <div className="step-num">04</div>
              <h4>We handle the goods, door to door</h4>
              <p>Our airport-trained agents collect, pack, and deliver — fully tracked, at your membership tier&apos;s included rates and discounts.</p>
            </div>
          </div>
        </div>
      </section>

      {/* ============================================================ TIERS */}
      <section className="tiers" id="tiers">
        <div className="container">
          <div className="section-eye">Membership tiers</div>
          <h2 className="section-h">Choose your tier</h2>
          <p className="section-sub">
            One membership, five services — Lost &amp; Found, Air Express, door-to-door baggage, international shipping, and
            shopping bag delivery. We look after the goods; you look after the trip.
          </p>
          <div className="tiers-grid">
            <div
              className={`tier-card ${tier === 'waypoint' ? 'active' : ''}`}
              id="tier-waypoint"
              onClick={() => selectTier('waypoint')}
            >
              <div className="tc-label">
                <span className="tc-label-dot"></span>Waypoint
              </div>
              <div className="tc-name">Waypoint</div>
              <div className="tc-cover">Occasional traveller</div>
              <div className="tc-rate-area">
                <div className="tc-from">From</div>
                <div className="tc-rate">
                  ₹4,990 <span style={{ fontSize: '1rem', color: 'rgba(201,168,76,0.6)' }}>/ yr</span>
                </div>
                <div className="tc-rate-sub">billed annually · excl. GST</div>
              </div>
              <ul className="tc-features">
                <li>
                  <span className="tc-dot"></span>1 domestic Lost &amp; Found / yr, up to 3kg
                </li>
                <li>
                  <span className="tc-dot"></span>Priority service
                </li>
                <li>
                  <span className="tc-dot"></span>10% off on rest of the services
                </li>
                <li>
                  <span className="tc-dot"></span>WhatsApp-first support
                </li>
              </ul>
            </div>

            <div
              className={`tier-card ${tier === 'meridian' ? 'active' : ''}`}
              id="tier-meridian"
              onClick={() => selectTier('meridian')}
            >
              <div className="tc-popular">Most popular</div>
              <div className="tc-label">
                <span className="tc-label-dot"></span>Meridian
              </div>
              <div className="tc-name">Meridian</div>
              <div className="tc-cover">Frequent domestic + intl. traveller</div>
              <div className="tc-rate-area">
                <div className="tc-from">From</div>
                <div className="tc-rate">
                  ₹9,990 <span style={{ fontSize: '1rem', color: 'rgba(201,168,76,0.6)' }}>/ yr</span>
                </div>
                <div className="tc-rate-sub">billed annually · excl. GST</div>
              </div>
              <ul className="tc-features">
                <li>
                  <span className="tc-dot"></span>Everything in Waypoint
                </li>
                <li>
                  <span className="tc-dot"></span>1 Air Express next-day / yr, up to 3kg
                </li>
                <li>
                  <span className="tc-dot"></span>20% off Air Express
                </li>
                <li>
                  <span className="tc-dot"></span>1 free intl. shipment / yr, up to 1kg
                </li>
              </ul>
            </div>

            <div
              className={`tier-card ${tier === 'zenith' ? 'active' : ''}`}
              id="tier-zenith"
              onClick={() => selectTier('zenith')}
            >
              <div className="tc-label">
                <span className="tc-label-dot"></span>Zenith
              </div>
              <div className="tc-name">Zenith</div>
              <div className="tc-cover">Power traveller</div>
              <div className="tc-rate-area">
                <div className="tc-from">From</div>
                <div className="tc-rate">
                  ₹19,990 <span style={{ fontSize: '1rem', color: 'rgba(201,168,76,0.6)' }}>/ yr</span>
                </div>
                <div className="tc-rate-sub">billed annually · excl. GST</div>
              </div>
              <ul className="tc-features">
                <li>
                  <span className="tc-dot"></span>Everything in Meridian
                </li>
                <li>
                  <span className="tc-dot"></span>30% off Air Express
                </li>
                <li>
                  <span className="tc-dot"></span>2 free intl. shipments / yr, up to 1kg each
                </li>
                <li>
                  <span className="tc-dot"></span>Dedicated recovery agent
                </li>
              </ul>
            </div>

            <div
              className={`tier-card ${tier === 'sovereign' ? 'active' : ''}`}
              id="tier-sovereign"
              onClick={() => selectTier('sovereign')}
            >
              <div className="tc-label">
                <span className="tc-label-dot"></span>Sovereign
              </div>
              <div className="tc-name">Sovereign</div>
              <div className="tc-cover">Family &amp; business membership</div>
              <div className="tc-rate-area">
                <div className="tc-from">From</div>
                <div className="tc-rate">
                  ₹49,990 <span style={{ fontSize: '1rem', color: 'rgba(201,168,76,0.6)' }}>/ yr</span>
                </div>
                <div className="tc-rate-sub">billed annually · excl. GST</div>
              </div>
              <ul className="tc-features">
                <li>
                  <span className="tc-dot"></span>Everything in Zenith
                </li>
                <li>
                  <span className="tc-dot"></span>30% off on all services
                </li>
                <li>
                  <span className="tc-dot"></span>24-hour priority SLA, all services
                </li>
                <li>
                  <span className="tc-dot"></span>Dedicated account manager
                </li>
                <li>
                  <span className="tc-dot"></span>Up to 5 members on one plan
                </li>
              </ul>
            </div>
          </div>
          <p className="tiers-note">
            Each tier&apos;s discount applies on its own and replaces the rate of any lower tier — discounts are not
            cumulative and cannot be combined with other offers.
          </p>
        </div>
      </section>

      {/* ============================================================ CALCULATOR */}
      <section className="calc-section" id="calculator">
        <div className="container">
          <div className="section-eye">Step 2 — Build your plan</div>
          <h2 className="section-h">Membership calculator</h2>
          <p className="section-sub">
            Pick a tier and see your exact annual membership fee. ParcelGo memberships are billed once a year.
          </p>

          <div className="calc-wrap">
            <div className="calc-header">
              <h3>Membership Calculator</h3>
              <div className="calc-header-right">
                <div className="calc-header-eye">Instant quote</div>
                <div className="calc-header-note">Tier fee × Members · Excl. GST</div>
              </div>
            </div>
            <div className="calc-body">
              <div className="calc-grid-2">
                <div className="field">
                  <label htmlFor="cTier">Membership tier</label>
                  <select id="cTier" value={tier} onChange={handleTierChange}>
                    <option value="waypoint">Waypoint — occasional traveller</option>
                    <option value="meridian">Meridian — most popular</option>
                    <option value="zenith">Zenith — power traveller</option>
                    <option value="sovereign">Sovereign — family &amp; business</option>
                  </select>
                </div>
                <div className="field">
                  <label>Billing cycle</label>
                  <select disabled style={{ opacity: 0.6, cursor: 'not-allowed' }} defaultValue="annual">
                    <option value="annual">Annual — billed once a year</option>
                  </select>
                </div>
              </div>

              <div className="slider-field" style={{ marginBottom: '1.5rem' }}>
                <label>
                  Members on this plan <strong id="travOut">{members}</strong>
                </label>
                <input
                  type="range"
                  id="travSlider"
                  min="1"
                  max="5"
                  value={members}
                  onChange={handleSliderChange}
                  style={{ '--pct': `${sliderPct}%` } as React.CSSProperties}
                />
              </div>

              {/* Rakhi Gift Toggle Container */}
              <div className="rakhi-toggle-container">
                <div className="rakhi-toggle-header" onClick={() => {
                  const newState = !isRakhiGift
                  setIsRakhiGift(newState)
                  logAnalyticsEvent('rakhi_gift_toggle', { enabled: newState })
                  if (!newState) {
                    setValidationError('')
                  }
                }}>
                  <div className="rakhi-toggle-info">
                    <span className="rakhi-toggle-label">🎁 Gift this for Rakhi?</span>
                    <span className="rakhi-toggle-desc">Personalize membership card & WhatsApp message</span>
                  </div>
                  <label className="rakhi-switch" onClick={(e) => e.stopPropagation()}>
                    <input
                      type="checkbox"
                      checked={isRakhiGift}
                      onChange={(e) => {
                        setIsRakhiGift(e.target.checked)
                        logAnalyticsEvent('rakhi_gift_toggle', { enabled: e.target.checked })
                        if (!e.target.checked) {
                          setValidationError('')
                        }
                      }}
                    />
                    <span className="rakhi-slider"></span>
                  </label>
                </div>

                {isRakhiGift && (
                  <div className="rakhi-input-field">
                    <label htmlFor="sisterName">Sister&apos;s Name</label>
                    <input
                      ref={sisterNameInputRef}
                      id="sisterName"
                      type="text"
                      placeholder="Enter recipient's name"
                      value={recipientName}
                      onChange={(e) => {
                        setRecipientName(e.target.value)
                        setValidationError('')
                      }}
                      onBlur={() => {
                        const trimmed = recipientName.trim()
                        if (trimmed) {
                          logAnalyticsEvent('rakhi_recipient_name_entered')
                        }
                      }}
                    />
                    {validationError && (
                      <span className="rakhi-error">{validationError}</span>
                    )}
                  </div>
                )}
              </div>

              <div className="calc-result">
                <div>
                  <div className="result-sublabel">Total payable now (excl. GST)</div>
                  <div className="result-amount" id="rTotal">
                    {fmt(total)}
                  </div>
                  <div className="result-gst">
                    + 18% GST = <span id="rWithGST">{fmt(gst)}</span>
                  </div>
                  <div className="result-breakdown">
                    <div className="rb-item">
                      <div className="rb-label">Fee / member</div>
                      <div className="rb-val" id="rbRate">
                        {fmt(rate)} / yr
                      </div>
                    </div>
                    <div className="rb-item">
                      <div className="rb-label">Billing cycle</div>
                      <div className="rb-val" id="rbDays">
                        Annual
                      </div>
                    </div>
                    <div className="rb-item">
                      <div className="rb-label">Members</div>
                      <div className="rb-val" id="rbPax">
                        {members}
                      </div>
                    </div>
                  </div>
                </div>
                <div className="result-cta-wrap" style={{ display: 'flex', flexDirection: 'column', gap: '8px', width: '100%', maxWidth: '280px' }}>
                  <a
                    href="https://rzp.io/rzp/6EZktR5Q"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="razorpay-btn"
                    id="subscribeBtn"
                    style={{ textAlign: 'center', width: '100%' }}
                    onClick={(e) => {
                      if (isRakhiGift) {
                        const trimmed = recipientName.trim()
                        if (!trimmed) {
                          e.preventDefault()
                          setValidationError("Please enter your sister's name.")
                          logAnalyticsEvent('rakhi_validation_failed', { reason: 'empty_name' })
                          sisterNameInputRef.current?.focus()
                          return
                        }
                        if (trimmed.length > 25) {
                          e.preventDefault()
                          setValidationError("Name is too long. Please use 25 characters or less.")
                          logAnalyticsEvent('rakhi_validation_failed', { reason: 'name_too_long' })
                          sisterNameInputRef.current?.focus()
                          return
                        }
                        setValidationError('')
                        logAnalyticsEvent('rakhi_payment_started', {
                          tier,
                          members,
                          recipient_name: trimmed
                        })
                      } else {
                        logAnalyticsEvent('normal_payment_started', {
                          tier,
                          members
                        })
                      }
                    }}
                  >
                    {isRakhiGift ? '🎁 Gift via Razorpay ↗' : 'Join via Razorpay ↗'}
                  </a>
                  
                  {isRakhiGift && (
                    <a
                      href={`https://wa.me/918976323555?text=${encodeURIComponent(
                        recipientName.trim()
                          ? `Hi ParcelGo Global, I'm interested in gifting a Rakhi Membership to ${recipientName.trim()}.`
                          : "Hi ParcelGo Global, I'm interested in gifting a Rakhi Membership."
                      )}`}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="rakhi-wa-btn"
                      onClick={(e) => {
                        const trimmed = recipientName.trim()
                        if (!trimmed) {
                          e.preventDefault()
                          setValidationError("Please enter your sister's name.")
                          logAnalyticsEvent('rakhi_whatsapp_failed', { reason: 'empty_name' })
                          sisterNameInputRef.current?.focus()
                          return
                        }
                        logAnalyticsEvent('rakhi_whatsapp_click', {
                          tier,
                          members,
                          recipient_name: trimmed
                        })
                      }}
                    >
                      <i className="fab fa-whatsapp" /> Ask About Rakhi Gift
                    </a>
                  )}
                  <div className="razorpay-note" style={{ width: '100%', textAlign: 'center' }}>Membership card issued instantly on payment</div>
                </div>
              </div>

              <p className="calc-disclaimer">
                Up to 5 members per plan · Annual membership only · All fees exclusive of 18% GST
                <br />
                ParcelGo Membership issued by Neelam Integrated Business Solutions Pvt. Ltd.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* ============================================================ CERTIFICATE */}
      <section className="cert-section" id="certificate">
        <div className="container">
          <div className="section-eye">What you receive</div>
          <h2 className="section-h">The full membership package</h2>
          <p className="section-sub">One card. Five services. One platform.</p>

          <div className="cert-layout">
            <div className="cert-left">
              <ul className="cert-features">
                <li>
                  <div className="cf-icon">💳</div>
                  <div className="cf-body">
                    <div className="cf-title">ParcelGo Membership Card</div>
                    <div className="cf-desc">
                      Issued instantly on payment. Your card carries your tier, member ID, and included allowances — recognised
                      by every ParcelGo agent, at every covered airport.
                    </div>
                  </div>
                </li>
                <li>
                  <div className="cf-icon">📦</div>
                  <div className="cf-body">
                    <div className="cf-title">Every service, one account</div>
                    <div className="cf-desc">
                      Lost &amp; Found, Air Express, door-to-door baggage, international shipping, and shopping bag delivery —
                      all booked and billed through the same ParcelGo membership.
                    </div>
                  </div>
                </li>
                <li>
                  <div className="cf-icon">🚚</div>
                  <div className="cf-body">
                    <div className="cf-title">Collect, pack &amp; ship — worldwide</div>
                    <div className="cf-desc">
                      Our airport-trained agents locate and professionally pack your goods, then dispatch via express courier to
                      any address in India or worldwide — fully tracked.
                    </div>
                  </div>
                </li>
                <li>
                  <div className="cf-icon">💬</div>
                  <div className="cf-body">
                    <div className="cf-title">WhatsApp-first service</div>
                    <div className="cf-desc">
                      Book a pickup, report a loss, or track a shipment — all through a single WhatsApp thread. No apps to
                      download. No call centres.
                    </div>
                  </div>
                </li>
              </ul>
            </div>

            <div className="cert-right">
              <div className={`cert-card ${isRakhiGift ? 'rakhi-theme' : ''}`}>
                <div className="cert-watermark">{isRakhiGift ? 'RAKHI' : 'PG'}</div>
                <div className="cert-card-inner">
                  <div className="cert-eye-label">{isRakhiGift ? '✦ RAKHI SPECIAL ✦' : 'ParcelGo Global — Membership Card'}</div>
                  <div className="cert-tier-name" id="certTierDisplay">
                    {isRakhiGift ? 'Happy Rakhi' : TIER_NAMES[tier]}
                  </div>
                  <div className="cert-id">
                    {isRakhiGift ? 'A Gift of Travel Protection' : `PG-${CERT_PREFIXES[tier].toUpperCase()}-2026-${certSuffix}`}
                  </div>
                  {isRakhiGift ? (
                    <div className="cert-grid" style={{ display: 'block', textAlign: 'center' }}>
                      <div style={{ marginBottom: '1.25rem' }}>
                        <div className="cert-field-lbl" style={{ fontSize: '10px', textTransform: 'uppercase', letterSpacing: '0.1em' }}>For</div>
                        <div className="cert-field-val" style={{ fontSize: '1.35rem', fontWeight: '700', color: '#fff', marginTop: '4px' }}>
                          {recipientName.trim() || "Sister's Name"}
                        </div>
                      </div>
                      <div>
                        <div className="cert-field-lbl" style={{ fontSize: '9px', textTransform: 'uppercase' }}>One Year Membership</div>
                        <div className="cert-field-val" style={{ fontSize: '11px', opacity: 0.8, marginTop: '2px' }}>
                          L&amp;F · Air Express · Baggage
                        </div>
                      </div>
                    </div>
                  ) : (
                    <div className="cert-grid">
                      <div>
                        <div className="cert-field-lbl">Member</div>
                        <div className="cert-field-val">Card Holder</div>
                      </div>
                      <div>
                        <div className="cert-field-lbl">Billing cycle</div>
                        <div className="cert-field-val" id="certDays">
                          Annual
                        </div>
                      </div>
                      <div>
                        <div className="cert-field-lbl">Coverage</div>
                        <div className="cert-field-val" id="certGeo">
                          {tier === 'waypoint' ? 'Domestic Only' : 'Domestic + International'}
                        </div>
                      </div>
                      <div>
                        <div className="cert-field-lbl">Services included</div>
                        <div className="cert-field-val">L&amp;F · Air Express · Shipping</div>
                      </div>
                    </div>
                  )}
                </div>
                <div className="cert-seal">
                  <div className="cert-seal-inner">
                    {isRakhiGift ? (
                      <>
                        HAPPY
                        <br />
                        RAKHI
                      </>
                    ) : (
                      <>
                        PG
                        <br />
                        MEMBER
                      </>
                    )}
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ============================================================ FOOTER */}
      <footer className="footer">
        <div className="footer-logo">
          Parcel<span>Go</span> Global
        </div>
        <div className="footer-tagline">Travel. Recover. Deliver.</div>
        <div className="footer-details">
          Neelam Integrated Business Solutions Pvt. Ltd. · CIN: U53200MH2025PTC439250
          <br />
          26, Horniman Circle Chambers, SA Brelvi Road, Fort, Mumbai 400001
          <br />
          <a href="mailto:corporate@parcelgoglobal.com">corporate@parcelgoglobal.com</a> · +91 89763-23555
          <br />
          <a href="https://www.parcelgoglobal.com">parcelgoglobal.com</a> · 95 years of logistics heritage
        </div>
      </footer>

      {/* ============================================================ FLOATING WHATSAPP */}
      <div className="wa-float-container">
        <div className="wa-tooltip">
          {isRakhiGift ? '🎁 Gift questions? Chat with us!' : 'Need help? Chat with us 💬'}
        </div>
        <a
          className="wa-float"
          href={`https://wa.me/918976323555?text=${encodeURIComponent(
            isRakhiGift
              ? (recipientName.trim()
                  ? `Hi ParcelGo Global, I'm interested in gifting a Rakhi Membership to ${recipientName.trim()}.`
                  : "Hi ParcelGo Global, I'm interested in gifting a Rakhi Membership.")
              : "Hello, I need help with a lost item or shipment"
          )}`}
          target="_blank"
          rel="noopener noreferrer"
          aria-label="Chat with ParcelGo on WhatsApp"
        >
          <svg viewBox="0 0 32 32" fill="none" xmlns="http://www.w3.org/2000/svg">
            <path
              d="M16 3C9.373 3 4 8.373 4 15c0 2.437.716 4.71 1.95 6.617L4.5 28.5l7.086-1.86C13.396 27.507 14.66 27.8 16 27.8c6.627 0 12-5.373 12-12.8S22.627 3 16 3z"
              fill="none"
            />
            <path
              fillRule="evenodd"
              clipRule="evenodd"
              d="M16 3.4C9.593 3.4 4.4 8.593 4.4 15c0 2.316.68 4.472 1.85 6.28L4.6 27.4l6.31-1.63A11.56 11.56 0 0 0 16 26.6c6.407 0 11.6-5.193 11.6-11.6S22.407 3.4 16 3.4zm0 21.15a9.5 9.5 0 0 1-4.84-1.32l-.347-.206-3.744.968.999-3.65-.226-.375A9.51 9.51 0 1 1 25.55 15 9.56 9.56 0 0 1 16 24.55z"
              fill="#fff"
            />
            <path
              d="M12.02 9.75c-.24-.53-.492-.54-.72-.55-.187-.008-.4-.008-.614-.008-.213 0-.56.08-.853.4-.293.32-1.12 1.093-1.12 2.667 0 1.573 1.147 3.093 1.307 3.307.16.213 2.213 3.547 5.467 4.83 2.703 1.067 3.253.854 3.84.8.587-.053 1.893-.773 2.16-1.52.267-.747.267-1.387.187-1.52-.08-.133-.294-.213-.614-.373-.32-.16-1.893-.934-2.187-1.04-.293-.107-.507-.16-.72.16-.213.32-.827 1.04-1.014 1.253-.187.213-.373.24-.693.08-.32-.16-1.35-.497-2.573-1.586-.951-.848-1.594-1.895-1.78-2.215-.187-.32-.02-.493.14-.653.144-.144.32-.373.48-.56.16-.187.213-.32.32-.533.107-.213.053-.4-.027-.56-.08-.16-.694-1.744-.973-2.383z"
              fill="#fff"
            />
          </svg>
        </a>
      </div>
    </div>
  )
}
