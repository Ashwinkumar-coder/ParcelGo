"use client";
import React, { useState, FormEvent } from 'react';

const NO_BAG_RATES = {
  surface: [
    { max: 10, price: 6500 },
    { max: 23, price: 7600 },
    { max: 46, price: 14200 }
  ],
  air: [
    { max: 10, price: 10000 },
    { max: 23, price: 14200 },
    { max: 46, price: 22200 }
  ]
};
const USD_PROXY_INR = 85;

export default function RazorpayBookingForm() {
  const [currency, setCurrency] = useState<'USD' | 'INR'>('USD');
  const [mode, setMode] = useState<'surface' | 'air'>('surface');
  const [weightSlab, setWeightSlab] = useState<string>('');
  const [message, setMessage] = useState<string>('');
  
  // Basic Form State
  const [formData, setFormData] = useState({
    gccCountry: '', originCity: '', indiaAirport: '', indiaDestination: '',
    airline: '', flightNumber: '', travelDate: '', arrivalTime: '',
    pieces: '', contents: '', deliveryAddress: '', pincode: '',
    recipientName: '', recipientPhone: '', fullName: '', email: '', phone: ''
  });

  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement | HTMLTextAreaElement>) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const getFare = (w: number, m: 'surface' | 'air') => {
    return NO_BAG_RATES[m].find(x => w <= x.max) || null;
  };

  const formatMoney = (inrValue: number) => {
    if (currency === 'USD') return "$" + Math.round(inrValue / USD_PROXY_INR).toLocaleString("en-US");
    return "₹" + Math.round(inrValue).toLocaleString("en-IN");
  };

  const loadRazorpay = () => {
    return new Promise((resolve) => {
      const script = document.createElement('script');
      script.src = 'https://checkout.razorpay.com/v1/checkout.js';
      script.onload = () => resolve(true);
      script.onerror = () => resolve(false);
      document.body.appendChild(script);
    });
  };

  const submitOrder = async (e: FormEvent) => {
    e.preventDefault();
    if (!weightSlab) {
      setMessage("Please select a shipment weight slab.");
      return;
    }
    if (weightSlab === 'custom') {
      setMessage("Your shipment is over 46 kg. Please contact ParcelGo for a custom quote at +91 89763-23555.");
      return;
    }

    const pg = getFare(parseFloat(weightSlab), mode);
    if (!pg) return;

    setMessage("Initializing secure payment...");
    const res = await loadRazorpay();
    if (!res) {
      setMessage("Razorpay SDK failed to load. Are you online?");
      return;
    }

    // Amount needs to be in smallest currency unit (paise/cents)
    let amount = pg.price * 100; // INR paise
    if (currency === 'USD') {
      amount = Math.round(pg.price / USD_PROXY_INR) * 100; // USD cents
    }

    // Mock options for Razorpay
    const options = {
      key: process.env.NEXT_PUBLIC_RAZORPAY_KEY_ID || "", // Using env variable
      amount: amount,
      currency: currency,
      name: "ParcelGo Global",
      description: `Excess Baggage Shipping (${mode} - up to ${weightSlab}kg)`,
      handler: function (response: any) {
        setMessage(`Payment successful! Payment ID: ${response.razorpay_payment_id}`);
      },
      prefill: {
        name: formData.fullName,
        email: formData.email,
        contact: formData.phone
      },
      theme: { color: "#071b45" }
    };

    const rzp = new (window as any).Razorpay(options);
    rzp.open();
    
    setMessage(`Booking details captured for ${weightSlab}kg, ${mode}. Proceeding to ${currency} payment gateway...`);
  };

  let displayWeight = "Choose a slab";
  let displayFare = "Enter weight";
  if (weightSlab === 'custom') {
    displayWeight = "Above 46 kg";
    displayFare = "Custom quote";
  } else if (weightSlab) {
    const pg = getFare(parseFloat(weightSlab), mode);
    displayWeight = `Up to ${weightSlab} kg`;
    displayFare = pg ? `${formatMoney(pg.price)} (${mode === 'surface' ? 'Surface' : 'Air'})` : "Custom quote";
  }

  return (
    <div className="booking-wrap" style={{ maxWidth: '1050px', margin: '28px auto', background: '#fff', border: '1px solid #dfe5ee', borderRadius: '20px', padding: '30px', boxShadow: '0 14px 40px rgba(7,27,69,.08)'}}>
      <style dangerouslySetInnerHTML={{__html: `
        .form-section { padding: 0 0 25px; margin-bottom: 25px; border-bottom: 1px solid #dfe5ee; }
        .form-section h3 { margin: 0 0 18px; color: #071b45; font-size: 20px; }
        .form-grid { display: grid; grid-template-columns: 1fr 1fr; gap: 17px; }
        .form-grid .full { grid-column: 1/-1; }
        .form-grid label { display: block; font-weight: 800; margin-bottom: 7px; font-size: 13px; color: #071b45; text-transform: uppercase; letter-spacing: .05em; }
        .form-grid input, .form-grid select, .form-grid textarea { width: 100%; box-sizing: border-box; padding: 13px; border: 1px solid #cfd7e4; border-radius: 9px; background: #fff; font: inherit; }
        .form-grid textarea { min-height: 80px; resize: vertical; }
        .weight-options { display: grid; grid-template-columns: repeat(2, 1fr); gap: 10px; }
        .weight-option { display: flex; align-items: flex-start; gap: 10px; padding: 15px; border: 1px solid #dfe5ee; border-radius: 10px; background: #fff; cursor: pointer; }
        .weight-option:has(input:checked) { border-color: #071b45; box-shadow: 0 0 0 2px rgba(8,35,82,.08); background: #f8faff; }
        .weight-option input { margin-top: 3px; }
        .weight-option span { display: flex; flex-direction: column; gap: 4px; line-height: 1.3; }
        .weight-option strong { color: #071b45; font-size: 15px;}
        .weight-option small { color: #657087; font-size: 12px; }
        .booking-currency { display: flex; gap: 8px; margin-top: 5px; }
        .booking-currency button { flex: 1; border: 1px solid #dfe5ee; background: #fff; border-radius: 8px; padding: 10px; font-weight: 900; cursor: pointer; }
        .booking-currency button.active { background: #071b45; color: #fff; }
        .payment-tip { margin-top: 10px; padding: 12px 14px; border-radius: 9px; background: #fff8e7; border: 1px solid #ead69a; font-size: 12px; line-height: 1.55; }
        .booking-summary { display: grid; grid-template-columns: 1fr 1fr 1.3fr; gap: 10px; margin: 10px 0 18px; }
        .booking-summary > div { padding: 16px; background: #f7f9fc; border: 1px solid #dfe5ee; border-radius: 10px; }
        .booking-summary span { display: block; font-size: 11px; color: #657087; }
        .booking-summary strong { display: block; color: #071b45; margin-top: 5px; min-height: 1.3em; font-size: 15px; font-weight: bold; }
        .booking-submit { width: 100%; border: 0; background: #e9b949; padding: 16px; border-radius: 10px; font-weight: 900; font-size: 16px; cursor: pointer; color: #111; }
        @media(max-width: 850px) { .form-grid, .booking-summary { grid-template-columns: 1fr; } .form-grid .full { grid-column: auto; } }
        @media(max-width: 700px) { .weight-options { grid-template-columns: 1fr; } }
      `}} />
      <form onSubmit={submitOrder}>
        <div className="form-section">
          <h3>1. Your journey</h3>
          <div className="form-grid">
            <div><label>GCC country *</label><select name="gccCountry" onChange={handleInputChange} required><option value="">Select country</option><option>United Arab Emirates</option><option>Saudi Arabia</option><option>Qatar</option><option>Kuwait</option><option>Oman</option><option>Bahrain</option></select></div>
            <div><label>Origin city / airport *</label><input name="originCity" onChange={handleInputChange} required placeholder="e.g. Dubai / DXB" /></div>
            <div><label>Arrival airport in India *</label><input name="indiaAirport" onChange={handleInputChange} required placeholder="e.g. Mumbai / BOM" /></div>
            <div><label>Delivery city / PIN *</label><input name="indiaDestination" onChange={handleInputChange} required placeholder="e.g. Pune / 411001" /></div>
            <div><label>Airline *</label><input name="airline" onChange={handleInputChange} required placeholder="e.g. Emirates" /></div>
            <div><label>Flight number *</label><input name="flightNumber" onChange={handleInputChange} required placeholder="e.g. EK 508" /></div>
            <div><label>Travel / arrival date *</label><input name="travelDate" type="date" onChange={handleInputChange} required /></div>
            <div><label>Expected arrival time</label><input name="arrivalTime" type="time" onChange={handleInputChange} /></div>
          </div>
        </div>

        <div className="form-section">
          <h3>2. Your shipment</h3>
          <div className="form-grid">
            <div className="full">
              <label>How much are you sending? *</label>
              <div className="weight-options">
                <label className="weight-option"><input type="radio" name="weightSlab" value="10" onChange={(e) => setWeightSlab(e.target.value)} required /><span><strong>Up to 10 kg</strong><small>— Perfect for small electronics, sweets & gifts</small></span></label>
                <label className="weight-option"><input type="radio" name="weightSlab" value="23" onChange={(e) => setWeightSlab(e.target.value)} /><span><strong>Up to 23 kg</strong><small>— Ideal for a standard suitcase-sized shipment</small></span></label>
                <label className="weight-option"><input type="radio" name="weightSlab" value="46" onChange={(e) => setWeightSlab(e.target.value)} /><span><strong>Up to 46 kg</strong><small>— For large family boxes & heavier festive shopping</small></span></label>
                <label className="weight-option"><input type="radio" name="weightSlab" value="custom" onChange={(e) => setWeightSlab(e.target.value)} /><span><strong>Above 46 kg</strong><small>— Moving more? Request a custom quote</small></span></label>
              </div>
            </div>
            <div><label>Number of pieces *</label><input name="pieces" type="number" min="1" onChange={handleInputChange} required placeholder="e.g. 1" /></div>
            <div className="full"><label>What are you sending? *</label><textarea name="contents" onChange={handleInputChange} required placeholder="e.g. clothes, gifts, toys, household items"></textarea></div>
            <div><label>Preferred service *</label><select name="serviceMode" onChange={(e) => setMode(e.target.value as 'surface'|'air')} required><option value="surface">Surface — lower cost</option><option value="air">Air — faster</option></select></div>
            <div>
              <label>Payment currency (Razorpay) *</label>
              <div className="booking-currency">
                <button type="button" className={currency === 'USD' ? 'active' : ''} onClick={() => setCurrency('USD')}>USD</button>
                <button type="button" className={currency === 'INR' ? 'active' : ''} onClick={() => setCurrency('INR')}>INR</button>
              </div>
              <div className="payment-tip">
                <strong>💡 Payment Tip for GCC Card Holders:</strong>
                <ul style={{ margin: '7px 0 0', paddingLeft: '20px' }}>
                  <li>Select USD if paying with a card issued in the UAE, Saudi Arabia, Qatar, Oman, Bahrain, or Kuwait.</li>
                  <li>Ensure <strong>International / Online Transactions</strong> are activated in your bank’s mobile app before clicking pay.</li>
                </ul>
              </div>
            </div>
          </div>
        </div>

        <div className="form-section">
          <h3>3. Delivery details</h3>
          <div className="form-grid">
            <div className="full"><label>Full delivery address *</label><textarea name="deliveryAddress" onChange={handleInputChange} required placeholder="House / building, street, area, city, state"></textarea></div>
            <div><label>PIN code *</label><input name="pincode" onChange={handleInputChange} required placeholder="e.g. 411001" /></div>
            <div><label>Recipient name *</label><input name="recipientName" onChange={handleInputChange} required placeholder="Who should receive it?" /></div>
            <div><label>Recipient phone *</label><input name="recipientPhone" onChange={handleInputChange} required placeholder="+91..." /></div>
          </div>
        </div>

        <div className="form-section">
          <h3>4. Your contact details</h3>
          <div className="form-grid">
            <div><label>Full name *</label><input name="fullName" onChange={handleInputChange} required placeholder="Your name" /></div>
            <div><label>Email *</label><input name="email" type="email" onChange={handleInputChange} required placeholder="you@example.com" /></div>
            <div><label>WhatsApp / phone *</label><input name="phone" onChange={handleInputChange} required placeholder="+971 / +966 / +974 ..." /></div>
          </div>
        </div>

        <div className="booking-summary">
          <div><span>Selected slab</span><strong>{displayWeight}</strong></div>
          <div><span>ParcelGo service</span><strong>{mode === 'surface' ? 'Surface' : 'Air'}</strong></div>
          <div><span>Estimated Fare</span><strong>{displayFare}</strong></div>
        </div>

        <button className="booking-submit" type="submit">CONTINUE TO SECURE PAYMENT →</button>
        {message && <p style={{ fontWeight: 800, color: '#176b4a', marginTop: '12px' }}>{message}</p>}
      </form>
    </div>
  );
}
