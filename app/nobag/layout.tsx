import type { Metadata } from 'next'
import WhatsAppFloat from '@/components/WhatsAppFloat'

export const metadata: Metadata = {
  title: 'ParcelGo — Carry no Baggage. | Excess Baggage Forwarding from Any Indian Airport',
  description: "Landed in India with excess baggage or a bag for someone else? Hand it off at arrivals — at any major Indian airport — and ParcelGo delivers it anywhere in India by surface or air.",
  alternates: {
    canonical: 'https://www.parcelgoglobal.com/nobag',
  },
  openGraph: {
    title: 'ParcelGo — Carry no Baggage.',
    description: "Hand off your excess or connecting-flight baggage at arrivals. ParcelGo delivers it anywhere in India — to you, or to whoever it's really for.",
    url: 'https://www.parcelgoglobal.com/nobag',
    type: 'website',
  },
  twitter: {
    card: 'summary_large_image',
    title: 'ParcelGo — Carry no Baggage.',
    description: "Excess or connecting-flight baggage forwarded anywhere in India. Pickup at Mumbai, Delhi, Bengaluru, Hyderabad arrivals.",
  },
}

export default function NobagLayout({ children }: { children: React.ReactNode }) {
  return (
    <>
      {children}
      <WhatsAppFloat />
    </>
  )
}
