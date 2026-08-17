import type { Metadata } from 'next'

export const metadata: Metadata = {
  title: "ParcelGo Membership | India's Travel Logistics Platform",
  description: "One membership for Lost & Found recovery, Air Express, and international shipping. Annual plans from ₹4,990.",
  alternates: {
    canonical: 'https://www.parcelgoglobal.com/membership',
  },
  openGraph: {
    title: "ParcelGo Membership | India's Travel Logistics Platform",
    description: "One membership for Lost & Found recovery, Air Express, and international shipping. Annual plans from ₹4,990.",
    url: 'https://www.parcelgoglobal.com/membership',
    type: 'website',
    images: [
      {
        url: '/membership-og.jpg',
        width: 1200,
        height: 630,
        alt: 'ParcelGo Membership OpenGraph',
      },
    ],
  },
  twitter: {
    card: 'summary_large_image',
  },
}

export default function MembershipLayout({ children }: { children: React.ReactNode }) {
  return (
    <>
      {children}
    </>
  )
}
