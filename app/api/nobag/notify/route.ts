import { NextRequest, NextResponse } from 'next/server'

function escapeHtml(val: unknown): string {
  return String(val ?? '—')
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;')
    .replace(/'/g, '&#39;')
}

async function sendResendEmail(params: {
  apiKey: string
  from: string
  to: string
  replyTo?: string
  subject: string
  html: string
  text: string
}) {
  const res = await fetch('https://api.resend.com/emails', {
    method: 'POST',
    headers: {
      Authorization: `Bearer ${params.apiKey}`,
      'Content-Type': 'application/json',
    },
    body: JSON.stringify({
      from: params.from,
      to: [params.to],
      reply_to: params.replyTo,
      subject: params.subject,
      html: params.html,
      text: params.text,
    }),
  })
  return res.ok
}

export async function POST(req: NextRequest) {
  const apiKey = process.env.RESEND_API_KEY
  if (!apiKey) {
    return NextResponse.json(
      { ok: false, skipped: true, reason: 'RESEND_API_KEY not configured on Next.js server' },
      { status: 200 }
    )
  }

  try {
    const body = await req.json()
    const {
      order_id,
      internal_ref,
      payment_id,
      customer,
      flight_details,
      shipment_details,
      delivery,
      pricing,
    } = body

    const from = process.env.EMAIL_FROM || 'ParcelGo Global <corporate@parcelgoglobal.com>'
    const opsEmail = process.env.OPS_NOTIFY_EMAIL || 'corporate@parcelgoglobal.com'
    const modeLabel = shipment_details?.mode === 'air_express' ? 'Air Express' : 'Surface'

    const rowsHtml = `
      <tr><td style="padding:6px 12px;border-bottom:1px solid #e5e7eb;color:#64748b;">Reference</td><td style="padding:6px 12px;border-bottom:1px solid #e5e7eb;font-weight:600;">${escapeHtml(internal_ref)} (#${escapeHtml(order_id)})</td></tr>
      <tr><td style="padding:6px 12px;border-bottom:1px solid #e5e7eb;color:#64748b;">Payment ID</td><td style="padding:6px 12px;border-bottom:1px solid #e5e7eb;">${escapeHtml(payment_id)}</td></tr>
      <tr><td style="padding:6px 12px;border-bottom:1px solid #e5e7eb;color:#64748b;">Arrival Airport</td><td style="padding:6px 12px;border-bottom:1px solid #e5e7eb;">${escapeHtml(flight_details?.arrival_airport)}</td></tr>
      <tr><td style="padding:6px 12px;border-bottom:1px solid #e5e7eb;color:#64748b;">Airline &amp; Flight</td><td style="padding:6px 12px;border-bottom:1px solid #e5e7eb;">${escapeHtml(flight_details?.airline)} · ${escapeHtml(flight_details?.flight_number)}</td></tr>
      <tr><td style="padding:6px 12px;border-bottom:1px solid #e5e7eb;color:#64748b;">Arrival Date &amp; Time</td><td style="padding:6px 12px;border-bottom:1px solid #e5e7eb;">${escapeHtml(flight_details?.arrival_date)} at ${escapeHtml(flight_details?.expected_arrival_time)}</td></tr>
      <tr><td style="padding:6px 12px;border-bottom:1px solid #e5e7eb;color:#64748b;">Shipment</td><td style="padding:6px 12px;border-bottom:1px solid #e5e7eb;">${escapeHtml(modeLabel)} · ${escapeHtml(shipment_details?.weight_kg)} kg · ${escapeHtml(shipment_details?.pieces_count)} piece(s)</td></tr>
      <tr><td style="padding:6px 12px;border-bottom:1px solid #e5e7eb;color:#64748b;">Recipient</td><td style="padding:6px 12px;border-bottom:1px solid #e5e7eb;">${escapeHtml(delivery?.recipient_name)} (${escapeHtml(delivery?.recipient_phone)})</td></tr>
      <tr><td style="padding:6px 12px;border-bottom:1px solid #e5e7eb;color:#64748b;">Delivery Address</td><td style="padding:6px 12px;border-bottom:1px solid #e5e7eb;">${escapeHtml(delivery?.address)}, ${escapeHtml(delivery?.pin_code)}</td></tr>
      <tr><td style="padding:6px 12px;border-bottom:1px solid #e5e7eb;color:#64748b;">Customer Contact</td><td style="padding:6px 12px;border-bottom:1px solid #e5e7eb;">${escapeHtml(customer?.email)} · ${escapeHtml(customer?.contact_number)}</td></tr>
      <tr><td style="padding:6px 12px;color:#0f172a;font-weight:700;">Total Paid</td><td style="padding:6px 12px;color:#0f172a;font-weight:700;">INR ${escapeHtml(pricing?.total_amount)}</td></tr>
    `

    const customerHtml = `
      <div style="font-family:Arial,sans-serif;max-width:640px;margin:0 auto;color:#0f172a;line-height:1.5;">
        <div style="background:#0B1A2E;padding:24px;color:#F8FAFC;">
          <h2 style="margin:0;color:#E5B95C;">ParcelGo — Carry no Baggage.</h2>
          <p style="margin:6px 0 0;font-size:14px;color:#CBD5E1;">Booking Confirmed · ${escapeHtml(internal_ref)}</p>
        </div>
        <div style="padding:24px;border:1px solid #e5e7eb;border-top:none;">
          <p>Hi ${escapeHtml(customer?.full_name)},</p>
          <p>Thank you for booking with ParcelGo Global. Your payment has been verified and our airport operations team has received your arrival handoff details.</p>
          <table style="width:100%;border-collapse:collapse;margin:16px 0;font-size:14px;">${rowsHtml}</table>
          <p style="font-size:13px;color:#64748b;">Need help? Call/WhatsApp +91 89763-23555 or reply to corporate@parcelgoglobal.com.</p>
        </div>
      </div>
    `

    const opsHtml = `
      <div style="font-family:Arial,sans-serif;max-width:640px;margin:0 auto;color:#0f172a;">
        <h2 style="color:#0B1A2E;">New Paid NoBag Booking — ${escapeHtml(internal_ref)}</h2>
        <p>Reach out to the customer to confirm arrival coordination.</p>
        <table style="width:100%;border-collapse:collapse;margin:16px 0;font-size:14px;">${rowsHtml}</table>
      </div>
    `

    const textSummary = `Ref: ${internal_ref} (#${order_id}) | Payment: ${payment_id}\nAirport: ${flight_details?.arrival_airport} | Flight: ${flight_details?.airline} ${flight_details?.flight_number} (${flight_details?.arrival_date} ${flight_details?.expected_arrival_time})\nShipment: ${modeLabel}, ${shipment_details?.weight_kg}kg, ${shipment_details?.pieces_count} pc(s)\nDelivery: ${delivery?.recipient_name} (${delivery?.recipient_phone}) - ${delivery?.address}, ${delivery?.pin_code}\nTotal: INR ${pricing?.total_amount}`

    const [custOk, opsOk] = await Promise.all([
      customer?.email
        ? sendResendEmail({
            apiKey,
            from,
            to: customer.email,
            replyTo: opsEmail,
            subject: `ParcelGo Booking Confirmed (${internal_ref}) — ${flight_details?.arrival_airport || 'Airport Handoff'}`,
            html: customerHtml,
            text: textSummary,
          })
        : Promise.resolve(false),
      sendResendEmail({
        apiKey,
        from,
        to: opsEmail,
        replyTo: customer?.email,
        subject: `[Paid NoBag ${internal_ref}] ${flight_details?.arrival_airport || ''} · ${flight_details?.arrival_date || ''}`,
        html: opsHtml,
        text: textSummary,
      }),
    ])

    return NextResponse.json({ ok: custOk || opsOk, customer_sent: custOk, ops_sent: opsOk })
  } catch (err: unknown) {
    const message = err instanceof Error ? err.message : 'Unknown error'
    return NextResponse.json({ ok: false, error: message }, { status: 500 })
  }
}

