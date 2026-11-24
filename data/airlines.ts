export interface AirlineInfo {
  slug: string
  iata: string
  icao: string
  name: string
  country: string
  hubAirports: string[]
  baggageSystem: 'WorldTracer' | 'NetTracer' | 'In-house'
  baggagePhone: string
  customerCarePhone: string
  baggageEmail: string
  portalUrl: string
  holdDays: number
  description: string
  metaTitle: string
  metaDesc: string
  canonical: string
  faqs: Array<{ q: string; a: string }>
}

export const airlines: AirlineInfo[] = [
  {
    slug: 'emirates',
    iata: 'EK',
    icao: 'UAE',
    name: 'Emirates',
    country: 'United Arab Emirates',
    hubAirports: ['Dubai International Airport (DXB)'],
    baggageSystem: 'WorldTracer',
    baggagePhone: '+971 600 555555',
    customerCarePhone: '+971 600 555555',
    baggageEmail: 'baggageservices@emirates.com',
    portalUrl: 'https://www.emirates.com/english/before-you-fly/baggage/delayed-damaged-baggage/',
    holdDays: 90,
    description: 'Lost luggage or left an item onboard an Emirates flight? Track your WorldTracer PIR reference, contact the Emirates baggage desk, and arrange authorized doorstep courier delivery worldwide with ParcelGo Global.',
    metaTitle: 'Emirates Lost Baggage & Cabin Lost Property: PIR Tracking & Home Delivery | ParcelGo',
    metaDesc: 'Lost luggage or items left on Emirates? Official WorldTracer PIR tracking guide, baggage phone numbers, and authorized doorstep courier recovery worldwide.',
    canonical: 'https://www.parcelgoglobal.com/airlines/emirates',
    faqs: [
      {
        q: 'How do I track delayed or lost baggage on Emirates?',
        a: 'Report your delayed bag at the Emirates baggage desk before leaving the customs hall to receive a 10-character WorldTracer PIR number (e.g., DXBEK12345). You can track status online or authorize ParcelGo Global to collect and deliver it to your home once located.',
      },
      {
        q: 'What should I do if I left an item onboard an Emirates aircraft?',
        a: 'Items left in the cabin or seat pockets are logged by Emirates ground handling at the arrival airport. Contact the Emirates baggage desk or authorize ParcelGo Global to retrieve your verified item from airport custody.',
      },
    ],
  },
  {
    slug: 'air-india',
    iata: 'AI',
    icao: 'AIC',
    name: 'Air India',
    country: 'India',
    hubAirports: ['Delhi Indira Gandhi (DEL)', 'Mumbai Chhatrapati Shivaji (BOM)'],
    baggageSystem: 'WorldTracer',
    baggagePhone: '+91 11 6932 9333',
    customerCarePhone: '+91 11 6932 9333',
    baggageEmail: 'baggage.helpdesk@airindia.com',
    portalUrl: 'https://www.airindia.com/in/en/manage/delayed-baggage.html',
    holdDays: 60,
    description: 'Track delayed baggage or recover items left on Air India domestic and international flights. Get your WorldTracer PIR report, contact details, and doorstep courier delivery via ParcelGo Global.',
    metaTitle: 'Air India Lost Baggage & Cabin Lost Item Recovery: Contact & Delivery | ParcelGo',
    metaDesc: 'Track delayed Air India baggage via WorldTracer PIR code. Official baggage helpline, claim steps, and authorized courier pickup to your doorstep worldwide.',
    canonical: 'https://www.parcelgoglobal.com/airlines/air-india',
    faqs: [
      {
        q: 'How do I file a lost baggage complaint with Air India?',
        a: 'Visit the Air India Baggage Services counter at the arrival hall before passing customs. Obtain your Property Irregularity Report (PIR) with a 10-character reference code (e.g., DELAI12345).',
      },
      {
        q: 'Can ParcelGo collect my Air India delayed baggage once cleared?',
        a: 'Yes. Once Air India confirms your baggage has arrived and cleared customs inspection, ParcelGo Global can collect the bag on your authorization and deliver it to your address.',
      },
    ],
  },
  {
    slug: 'indigo',
    iata: '6E',
    icao: 'IGO',
    name: 'IndiGo Airlines',
    country: 'India',
    hubAirports: ['Delhi (DEL)', 'Mumbai (BOM)', 'Bengaluru (BLR)', 'Hyderabad (HYD)'],
    baggageSystem: 'NetTracer',
    baggagePhone: '+91 124 617 3838',
    customerCarePhone: '+91 124 497 3838',
    baggageEmail: 'customer.relations@goindigo.in',
    portalUrl: 'https://www.goindigo.in/baggage/delayed-baggage.html',
    holdDays: 45,
    description: 'Lost baggage or left personal belongings on an IndiGo flight? Official IndiGo lost property contact, baggage claim guidelines, and doorstep delivery by ParcelGo Global.',
    metaTitle: 'IndiGo Lost Baggage & Left Onboard Property: Contact Number & Delivery | ParcelGo',
    metaDesc: 'IndiGo baggage delay & lost property support. Official contact numbers (+91 124 617 3838), PIR tracking steps, and authorized doorstep courier recovery.',
    canonical: 'https://www.parcelgoglobal.com/airlines/indigo',
    faqs: [
      {
        q: 'What do I do if I forgot an item on an IndiGo flight?',
        a: 'Items left in seat pockets or overhead bins are transferred to the IndiGo Airport Services office. Provide your PNR, seat number, and item description. ParcelGo Global can collect it with your proxy authorization.',
      },
    ],
  },
  {
    slug: 'qatar-airways',
    iata: 'QR',
    icao: 'QTR',
    name: 'Qatar Airways',
    country: 'Qatar',
    hubAirports: ['Hamad International Airport (DOH)'],
    baggageSystem: 'WorldTracer',
    baggagePhone: '+974 4023 0000',
    customerCarePhone: '+974 4023 0000',
    baggageEmail: 'baggageservices@qatarairways.com.qa',
    portalUrl: 'https://www.qatarairways.com/en/baggage/mishandled.html',
    holdDays: 90,
    description: 'Recover delayed luggage or items left on Qatar Airways flights worldwide. WorldTracer PIR status tracking, Doha Hamad hub recovery, and international doorstep courier delivery by ParcelGo Global.',
    metaTitle: 'Qatar Airways Lost Baggage & Cabin Lost Property: Tracking & Delivery | ParcelGo',
    metaDesc: 'Qatar Airways lost baggage tracking with WorldTracer PIR reference. Contact numbers, Hamad Airport (DOH) recovery, and authorized worldwide courier delivery.',
    canonical: 'https://www.parcelgoglobal.com/airlines/qatar-airways',
    faqs: [
      {
        q: 'How do I check Qatar Airways baggage delay status?',
        a: 'Enter your 10-character file reference (e.g., DOHQR12345) on Qatar Airways WorldTracer tracking portal. ParcelGo can pick up your baggage upon arrival and deliver it directly to your residence.',
      },
    ],
  },
  {
    slug: 'british-airways',
    iata: 'BA',
    icao: 'BAW',
    name: 'British Airways',
    country: 'United Kingdom',
    hubAirports: ['London Heathrow (LHR)', 'London Gatwick (LGW)'],
    baggageSystem: 'WorldTracer',
    baggagePhone: '+44 344 493 0787',
    customerCarePhone: '+44 344 493 0787',
    baggageEmail: 'baggage.tracking@ba.com',
    portalUrl: 'https://www.britishairways.com/en-gb/information/baggage-essentials/lost-and-damaged-baggage',
    holdDays: 90,
    description: 'Track delayed British Airways baggage or recover property left on BA aircraft. Official WorldTracer reference support, London Heathrow baggage desk contacts, and doorstep courier delivery via ParcelGo Global.',
    metaTitle: 'British Airways Lost Baggage & Lost Property: LHR Tracking & Delivery | ParcelGo',
    metaDesc: 'British Airways lost luggage tracking, PIR report status, and cabin lost item collection from London Heathrow (LHR) with worldwide doorstep delivery.',
    canonical: 'https://www.parcelgoglobal.com/airlines/british-airways',
    faqs: [
      {
        q: 'How do I claim property left on a British Airways aircraft?',
        a: 'British Airways deposits cabin-left items with the airport lost property handler (e.g., Smarte Carte at Heathrow). ParcelGo Global can collect verified items from Heathrow and ship them to your home address worldwide.',
      },
    ],
  },
  {
    slug: 'singapore-airlines',
    iata: 'SQ',
    icao: 'SIA',
    name: 'Singapore Airlines',
    country: 'Singapore',
    hubAirports: ['Singapore Changi Airport (SIN)'],
    baggageSystem: 'WorldTracer',
    baggagePhone: '+65 6223 8888',
    customerCarePhone: '+65 6223 8888',
    baggageEmail: 'sq_baggage@singaporeair.com.sg',
    portalUrl: 'https://www.singaporeair.com/en_UK/sg/travel-info/baggage/mishandled-baggage/',
    holdDays: 90,
    description: 'Lost baggage or left items on Singapore Airlines flights. Track your PIR WorldTracer status at Changi Airport and schedule authorized worldwide courier delivery with ParcelGo Global.',
    metaTitle: 'Singapore Airlines Lost Baggage & Cabin Lost Item Recovery: Changi & Worldwide | ParcelGo',
    metaDesc: 'Singapore Airlines (SQ) lost baggage tracking, Changi Airport recovery desks, and authorized international doorstep courier delivery by ParcelGo Global.',
    canonical: 'https://www.parcelgoglobal.com/airlines/singapore-airlines',
    faqs: [
      {
        q: 'What happens to items left on a Singapore Airlines flight arriving at Changi?',
        a: 'Cabin items found after disembarkation are handed to SATS or Changi Lost & Found. You can authorize ParcelGo Global to collect the item from Changi and ship it to your overseas address.',
      },
    ],
  },
  {
    slug: 'lufthansa',
    iata: 'LH',
    icao: 'DLH',
    name: 'Lufthansa',
    country: 'Germany',
    hubAirports: ['Frankfurt Airport (FRA)', 'Munich Airport (MUC)'],
    baggageSystem: 'WorldTracer',
    baggagePhone: '+49 69 86 799 799',
    customerCarePhone: '+49 69 86 799 799',
    baggageEmail: 'baggageservices@lufthansa.com',
    portalUrl: 'https://www.lufthansa.com/de/en/delayed-baggage',
    holdDays: 90,
    description: 'Delayed baggage or forgotten items on Lufthansa flights via Frankfurt or Munich. Official WorldTracer tracking, Lufthansa baggage contacts, and international courier return via ParcelGo Global.',
    metaTitle: 'Lufthansa Lost Baggage & Cabin Lost Property: Frankfurt & Munich Recovery | ParcelGo',
    metaDesc: 'Track Lufthansa delayed luggage with your WorldTracer PIR number. Official Frankfurt (FRA) & Munich (MUC) contact desks and doorstep courier delivery worldwide.',
    canonical: 'https://www.parcelgoglobal.com/airlines/lufthansa',
    faqs: [
      {
        q: 'How do I track delayed Lufthansa luggage?',
        a: 'Use the 10-character PIR reference number (e.g., FRALH12345) issued at the airport baggage tracing desk to monitor updates online. ParcelGo Global can collect and forward your luggage once cleared.',
      },
    ],
  },
  {
    slug: 'united-airlines',
    iata: 'UA',
    icao: 'UAL',
    name: 'United Airlines',
    country: 'United States',
    hubAirports: ['Newark (EWR)', 'Chicago O\'Hare (ORD)', 'San Francisco (SFO)', 'Houston (IAH)'],
    baggageSystem: 'In-house',
    baggagePhone: '+1 800 335 2247',
    customerCarePhone: '+1 800 864 8331',
    baggageEmail: 'baggage@united.com',
    portalUrl: 'https://www.united.com/en/us/fly/baggage/delayed-or-damaged-baggage.html',
    holdDays: 60,
    description: 'Track delayed United Airlines baggage or recover items left on United aircraft. Official United baggage resolution desk contacts and authorized international courier delivery by ParcelGo Global.',
    metaTitle: 'United Airlines Lost Baggage & Cabin Lost Item Tracking: Recovery & Delivery | ParcelGo',
    metaDesc: 'United Airlines delayed baggage file tracking, cabin lost property claim procedures, and authorized doorstep courier recovery to your home worldwide.',
    canonical: 'https://www.parcelgoglobal.com/airlines/united-airlines',
    faqs: [
      {
        q: 'How do I report an item left on a United Airlines plane?',
        a: 'Submit a report on United\'s Lost & Found website within 30 days. When United confirms custody at an airport hub, ParcelGo Global can act as your proxy to collect and ship it to you.',
      },
    ],
  },
  {
    slug: 'delta-air-lines',
    iata: 'DL',
    icao: 'DAL',
    name: 'Delta Air Lines',
    country: 'United States',
    hubAirports: ['Atlanta Hartsfield-Jackson (ATL)', 'New York (JFK)', 'Los Angeles (LAX)'],
    baggageSystem: 'In-house',
    baggagePhone: '+1 800 325 8224',
    customerCarePhone: '+1 800 221 1212',
    baggageEmail: 'ticketreceipts@delta.com',
    portalUrl: 'https://www.delta.com/us/en/baggage/delayed-lost-damaged-baggage',
    holdDays: 60,
    description: 'Track delayed Delta Air Lines luggage or recover items left on Delta flights. Official Delta baggage tracking guidelines and authorized international doorstep delivery by ParcelGo Global.',
    metaTitle: 'Delta Air Lines Lost Baggage & Cabin Lost Property: Claim & Delivery | ParcelGo',
    metaDesc: 'Delta Air Lines baggage tracing support, lost item recovery from Atlanta, JFK & LAX hubs, and authorized worldwide courier delivery by ParcelGo Global.',
    canonical: 'https://www.parcelgoglobal.com/airlines/delta-air-lines',
    faqs: [
      {
        q: 'How does Delta handle lost items left onboard?',
        a: 'Items found in aircraft are returned to the station baggage service office. Once matched, you can authorize ParcelGo Global to collect your item and ship it to your home address.',
      },
    ],
  },
  {
    slug: 'air-canada',
    iata: 'AC',
    icao: 'ACA',
    name: 'Air Canada',
    country: 'Canada',
    hubAirports: ['Toronto Pearson (YYZ)', 'Vancouver (YVR)', 'Montreal (YUL)'],
    baggageSystem: 'WorldTracer',
    baggagePhone: '+1 888 689 2247',
    customerCarePhone: '+1 888 247 2262',
    baggageEmail: 'baggage@aircanada.ca',
    portalUrl: 'https://www.aircanada.com/ca/en/aco/home/plan/baggage/delayed-damaged-baggage.html',
    holdDays: 60,
    description: 'Delayed luggage or lost belongings on Air Canada flights. Official WorldTracer reference tracking, Toronto & Vancouver baggage desk contacts, and international doorstep delivery by ParcelGo Global.',
    metaTitle: 'Air Canada Lost Baggage & Cabin Lost Property: PIR Tracking & Delivery | ParcelGo',
    metaDesc: 'Air Canada delayed baggage tracking with WorldTracer file number. Official baggage contacts, YYZ & YVR recovery, and authorized courier delivery to your doorstep.',
    canonical: 'https://www.parcelgoglobal.com/airlines/air-canada',
    faqs: [
      {
        q: 'How do I claim a delayed bag with Air Canada?',
        a: 'Obtain your WorldTracer file number (e.g., YYZAC12345) from the Air Canada baggage counter. Once the bag arrives at the airport, ParcelGo Global can pick it up and deliver it to your residence.',
      },
    ],
  },
]

export function getAirlineBySlug(slug: string): AirlineInfo | undefined {
  return airlines.find(a => a.slug === slug)
}
