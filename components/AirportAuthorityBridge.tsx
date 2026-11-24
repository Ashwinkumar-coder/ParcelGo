import Link from 'next/link'

interface AirportAuthorityBridgeProps {
  airportSlug: string
  airportName: string
  iata: string
}

export default function AirportAuthorityBridge({ airportSlug, airportName, iata }: AirportAuthorityBridgeProps) {
  return (
    <div className="bg-gradient-to-r from-blue-900 to-indigo-950 text-white rounded-2xl p-6 my-8 border border-blue-800/80 shadow-md">
      <div className="flex items-start gap-4">
        <div className="w-12 h-12 rounded-xl bg-blue-600 flex items-center justify-center shrink-0 shadow-inner">
          <i className="fas fa-plane-arrival text-xl text-white" />
        </div>
        <div className="flex-1">
          <h4 className="text-lg font-bold font-['Poppins'] text-white">
            Need Authorized Retrieval & Doorstep Delivery at {airportName}?
          </h4>
          <p className="text-slate-300 text-xs sm:text-sm mt-1.5 leading-relaxed">
            Don&apos;t travel back to the airport or wait in long terminal queues. ParcelGo Global is an authorized courier partner to collect your verified lost property or delayed luggage directly from {iata} Lost &amp; Found and courier it to your doorstep worldwide.
          </p>
          <div className="mt-4 flex flex-wrap gap-3 items-center">
            <Link
              href={`/airports/${airportSlug}`}
              className="bg-blue-600 hover:bg-blue-500 text-white text-xs font-bold px-4 py-2.5 rounded-lg transition-colors inline-flex items-center gap-2"
            >
              <span>View {iata} Counter Directory &amp; Delivery Rates</span>
              <i className="fas fa-arrow-right text-xs" />
            </Link>
            <a
              href={`https://wa.me/918976323555?text=Hi%20ParcelGo,%20I%20lost%20an%20item%20at%20${encodeURIComponent(airportName)}%20(${iata})`}
              target="_blank"
              rel="noopener noreferrer"
              className="bg-emerald-600 hover:bg-emerald-500 text-white text-xs font-bold px-4 py-2.5 rounded-lg transition-colors inline-flex items-center gap-2"
            >
              <i className="fab fa-whatsapp text-sm" />
              <span>WhatsApp 24/7 Desk</span>
            </a>
          </div>
        </div>
      </div>
    </div>
  )
}
