import type { Metadata } from 'next'
import ContactForm from './ContactForm'

export const metadata: Metadata = {
  title: 'Contact Us | ParcelGo Global — 24/7 WhatsApp Support',
  description: 'Contact ParcelGo Global for airport lost item recovery, international shipping quotes, business accounts, and franchise enquiries. WhatsApp: +91 89763 23555.',
  alternates: { canonical: 'https://www.parcelgoglobal.com/contact' },
  openGraph: { url: 'https://www.parcelgoglobal.com/contact' },
}

export default function ContactPage() {
  return <ContactForm />
}
