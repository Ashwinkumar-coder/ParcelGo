import type { Metadata } from 'next'
import Link from 'next/link'

export const metadata: Metadata = {
  title: 'Not Found | ParcelGo Global',
  robots: { index: false, follow: false },
}

export default function NotFound() {
  return (
    <div className="hero-gradient pt-20 min-h-screen flex items-center">
      <div className="container-lg text-center text-white py-20">
        <div className="text-8xl font-bold font-['Poppins'] mb-4 gradient-text">404</div>
        <h1 className="text-3xl font-bold font-['Poppins'] mb-4">Page Not Found</h1>
        <p className="text-blue-200 mb-8 text-lg">The page you are looking for does not exist or has been moved.</p>
        <div className="flex flex-wrap gap-4 justify-center">
          <Link href="/" className="btn-primary">Go Home</Link>
          <Link href="/airports" className="btn-outline-white">View Airports</Link>
        </div>
      </div>
    </div>
  )
}
