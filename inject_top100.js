const fs = require('fs');
const path = require('path');

const targetFile = path.join(__dirname, 'data', 'airports.ts');
let content = fs.readFileSync(targetFile, 'utf8');

// 1. Remove duplicate mumbai entry
const dupChunk = `  {
    slug: 'mumbai',
    iata: 'BOM',
    name: 'Chhatrapati Shivaji Maharaj',
    fullName: 'Chhatrapati Shivaji Maharaj International Airport',
    city: 'Mumbai',
    country: 'India',
    region: 'international',
    holdDays: 60,
    description: 'Lost something at Chhatrapati Shivaji Maharaj? ParcelGo Global retrieves your lost item and delivers it worldwide.',
    metaTitle: 'Chhatrapati Shivaji Maharaj Lost & Found | BOM Recovery & Delivery | ParcelGo Global',
    metaDesc: 'Lost an item at Chhatrapati Shivaji Maharaj (BOM)? ParcelGo Global collects it and delivers it worldwide. 24/7 WhatsApp support.',
    canonical: 'https://www.parcelgoglobal.com/airports/mumbai',
    commonItems: ['Passports', 'Electronics', 'Bags', 'Documents', 'Wallets', 'Travel accessories'],
    faqs: [
      { q: 'How do I recover a lost item from Chhatrapati Shivaji Maharaj?', a: 'Contact BOM Lost & Found. ParcelGo Global can collect and ship it worldwide — WhatsApp +91 89763 23555.' },
    ],
    schema: { serviceId: 'https://www.parcelgoglobal.com/airports/mumbai#service', serviceName: 'Chhatrapati Shivaji Maharaj Lost Item Recovery', areaServed: [{ type: 'City', name: 'Mumbai' }, { type: 'Country', name: 'India' }] },
  },\n`;

if (content.includes(dupChunk)) {
  content = content.replace(dupChunk, '');
  console.log('Successfully removed duplicate Mumbai entry.');
} else {
  console.log('Notice: duplicate Mumbai chunk not found as exact string, skipping removal.');
}

// 2. The 27 new airports to complete the Top 100 Airports network
const remainingAirports = [
  // South America & Latin America Transit Hubs (Batch 2)
  {
    slug: 'buenos-aires',
    iata: 'EZE',
    name: 'Buenos Aires Ezeiza Airport',
    fullName: 'Ministro Pistarini International Airport',
    city: 'Buenos Aires',
    country: 'Argentina',
    region: 'international',
    phone: '+54 11 5480 6111',
    email: 'atencionalcliente@aa2000.com.ar',
    holdDays: 90,
    description: 'Lost something at Buenos Aires Ezeiza Airport (EZE)? ParcelGo Global collects your lost items from Ministro Pistarini International Airport and ships them directly to your home worldwide.',
    metaTitle: 'Buenos Aires Ezeiza Airport Lost & Found | EZE Recovery | ParcelGo Global',
    metaDesc: 'Lost an item at Buenos Aires Ezeiza Airport (EZE)? ParcelGo Global retrieves your belongings from PSA / Airport Lost & Found and delivers worldwide. 24/7 WhatsApp support.',
    canonical: 'https://www.parcelgoglobal.com/airports/buenos-aires',
    commonItems: ['Passports', 'Laptops & electronics', 'Baggage', 'Travel documents', 'Wallets', 'Duty-free goods'],
    faqs: [
      { q: 'How do I recover lost property at Buenos Aires Ezeiza Airport (EZE)?', a: 'Report your lost item to the Airport Security Police (PSA) Lost & Found at Terminal A/B. If you have departed Argentina, ParcelGo Global acts as your authorized courier to retrieve and ship it anywhere worldwide via WhatsApp: +91 89763 23555.' },
    ],
    schema: { serviceId: 'https://www.parcelgoglobal.com/airports/buenos-aires#service', serviceName: 'Buenos Aires Ezeiza Airport Lost Item Recovery', areaServed: [{ type: 'City', name: 'Buenos Aires' }, { type: 'Country', name: 'Argentina' }] },
  },
  {
    slug: 'santiago',
    iata: 'SCL',
    name: 'Santiago Airport',
    fullName: 'Arturo Merino Benítez International Airport',
    city: 'Santiago',
    country: 'Chile',
    region: 'international',
    phone: '+56 2 2690 1796',
    email: 'informaciones@nuevopudahuel.cl',
    holdDays: 60,
    description: 'Lost belongings at Santiago Airport (SCL)? ParcelGo Global recovers lost items from Arturo Merino Benítez International Airport and coordinates worldwide doorstep delivery.',
    metaTitle: 'Santiago Airport Lost & Found | SCL Recovery & Delivery | ParcelGo Global',
    metaDesc: 'Lost an item at Santiago Airport (SCL)? ParcelGo Global retrieves lost baggage and personal belongings from Arturo Merino Benítez Airport and ships globally. 24/7 support.',
    canonical: 'https://www.parcelgoglobal.com/airports/santiago',
    commonItems: ['Passports', 'Phones & tablets', 'Jackets & coats', 'Backpacks', 'Cameras', 'Wallets'],
    faqs: [
      { q: 'Can ParcelGo Global recover lost items from Santiago Airport (SCL)?', a: 'Yes. If you left Chile without retrieving your lost belongings, ParcelGo Global works with SCL Airport Lost & Found as your authorized agent to safely courier them to your home address.' },
    ],
    schema: { serviceId: 'https://www.parcelgoglobal.com/airports/santiago#service', serviceName: 'Santiago Airport Lost Item Recovery', areaServed: [{ type: 'City', name: 'Santiago' }, { type: 'Country', name: 'Chile' }] },
  },
  {
    slug: 'lima',
    iata: 'LIM',
    name: 'Lima Jorge Chávez Airport',
    fullName: 'Jorge Chávez International Airport',
    city: 'Lima',
    country: 'Peru',
    region: 'international',
    phone: '+51 1 517 3500',
    email: 'hallazgos@lap.com.pe',
    holdDays: 60,
    description: 'Lost property at Lima Jorge Chávez Airport (LIM)? ParcelGo Global retrieves your lost items in Peru and delivers them safely to your international address.',
    metaTitle: 'Lima Airport Lost & Found | LIM Recovery & Delivery | ParcelGo Global',
    metaDesc: 'Lost something at Lima Airport (LIM)? ParcelGo Global collects your lost item from LAP Lost & Found and delivers it anywhere in the world. WhatsApp 24/7.',
    canonical: 'https://www.parcelgoglobal.com/airports/lima',
    commonItems: ['Passports & IDs', 'Mobile phones', 'Souvenirs & handicrafts', 'Baggage', 'Electronics', 'Jewelry'],
    faqs: [
      { q: 'How can I retrieve an item left behind at Lima Airport (LIM)?', a: 'Contact Lima Airport Partners (LAP) Lost & Found. ParcelGo Global provides an authorized representative service to claim, pack, and courier your items directly to your home abroad.' },
    ],
    schema: { serviceId: 'https://www.parcelgoglobal.com/airports/lima#service', serviceName: 'Lima Airport Lost Item Recovery', areaServed: [{ type: 'City', name: 'Lima' }, { type: 'Country', name: 'Peru' }] },
  },
  {
    slug: 'rio-de-janeiro',
    iata: 'GIG',
    name: 'Rio Galeão Airport',
    fullName: 'RIOgaleão – Tom Jobim International Airport',
    city: 'Rio de Janeiro',
    country: 'Brazil',
    region: 'international',
    phone: '+55 21 3004 6050',
    email: 'ouvidoria@riogaleao.com',
    holdDays: 90,
    description: 'Lost something at Rio de Janeiro Galeão Airport (GIG)? ParcelGo Global recovers items from Tom Jobim International Airport and delivers them worldwide.',
    metaTitle: 'Rio de Janeiro Galeão Lost & Found | GIG Recovery | ParcelGo Global',
    metaDesc: 'Lost personal items at Rio Galeão Airport (GIG)? ParcelGo Global collects from RIOgaleão Achados e Perdidos and ships directly to your doorstep worldwide.',
    canonical: 'https://www.parcelgoglobal.com/airports/rio-de-janeiro',
    commonItems: ['Passports', 'Electronics', 'Luggage', 'Sunglasses & beachwear', 'Wallets', 'Duty-free purchases'],
    faqs: [
      { q: 'How does ParcelGo recover items from Rio Galeão Airport (GIG)?', a: 'We coordinate with RIOgaleão Achados e Perdidos with your letter of authorization, retrieve your lost items, securely box them, and handle international shipping and tracking to your doorstep.' },
    ],
    schema: { serviceId: 'https://www.parcelgoglobal.com/airports/rio-de-janeiro#service', serviceName: 'Rio Galeão Airport Lost Item Recovery', areaServed: [{ type: 'City', name: 'Rio de Janeiro' }, { type: 'Country', name: 'Brazil' }] },
  },
  {
    slug: 'panama-city',
    iata: 'PTY',
    name: 'Panama City Tocumen Airport',
    fullName: 'Tocumen International Airport',
    city: 'Panama City',
    country: 'Panama',
    region: 'international',
    phone: '+507 238 2700',
    email: 'objetos_perdidos@tocumenpanama.aero',
    holdDays: 60,
    description: 'Lost an item while in transit at Tocumen Airport (PTY) in Panama? ParcelGo Global retrieves your items from the Hub of the Americas and ships them worldwide.',
    metaTitle: 'Panama Tocumen Airport Lost & Found | PTY Recovery | ParcelGo Global',
    metaDesc: 'Left baggage or electronics at Panama Tocumen Airport (PTY)? ParcelGo Global recovers lost items from Tocumen and delivers to your home address worldwide.',
    canonical: 'https://www.parcelgoglobal.com/airports/panama-city',
    commonItems: ['Passports & visas', 'Duty-free liquor & perfumes', 'Laptops & iPads', 'Carry-on bags', 'Headphones', 'Watches'],
    faqs: [
      { q: 'I lost an item during a layover in Panama Tocumen Airport (PTY). Can ParcelGo ship it to me?', a: 'Yes! PTY is a major transit hub. If you left something in transit, ParcelGo Global collects your item from Tocumen Lost & Found and couriers it to any country.' },
    ],
    schema: { serviceId: 'https://www.parcelgoglobal.com/airports/panama-city#service', serviceName: 'Panama Tocumen Airport Lost Item Recovery', areaServed: [{ type: 'City', name: 'Panama City' }, { type: 'Country', name: 'Panama' }] },
  },
  {
    slug: 'cancun',
    iata: 'CUN',
    name: 'Cancun Airport',
    fullName: 'Cancún International Airport',
    city: 'Cancun',
    country: 'Mexico',
    region: 'international',
    phone: '+52 998 848 7200',
    email: 'contactocun@asur.com.mx',
    holdDays: 60,
    description: 'Lost something at Cancun Airport (CUN) after your vacation? ParcelGo Global collects items from ASUR Lost & Found and delivers them worldwide to your home.',
    metaTitle: 'Cancun Airport Lost & Found | CUN Recovery & Delivery | ParcelGo Global',
    metaDesc: 'Lost personal items, passports, or luggage at Cancun International Airport (CUN)? ParcelGo Global recovers items and delivers worldwide. 24/7 WhatsApp help.',
    canonical: 'https://www.parcelgoglobal.com/airports/cancun',
    commonItems: ['Passports & resort wristbands', 'Cameras & GoPros', 'Mobile phones', 'Sunglasses & hats', 'Luggage & bags', 'Jewelry'],
    faqs: [
      { q: 'What happens if I left my phone or passport at Cancun Airport (CUN)?', a: 'Items found at CUN are transferred to the airport security office (ASUR). ParcelGo Global can collect the item on your behalf and deliver it internationally via express courier.' },
    ],
    schema: { serviceId: 'https://www.parcelgoglobal.com/airports/cancun#service', serviceName: 'Cancun Airport Lost Item Recovery', areaServed: [{ type: 'City', name: 'Cancun' }, { type: 'Country', name: 'Mexico' }] },
  },

  // Secondary European Transit Hubs (Batch 2)
  {
    slug: 'milan-malpensa',
    iata: 'MXP',
    name: 'Milan Malpensa Airport',
    fullName: 'Milano Malpensa Airport',
    city: 'Milan',
    country: 'Italy',
    region: 'international',
    phone: '+39 02 232323',
    email: 'lostandfound.malpensa@seamilano.eu',
    holdDays: 90,
    description: 'Lost something at Milan Malpensa Airport (MXP)? ParcelGo Global retrieves your lost items from SEA Milan Lost & Found and delivers them worldwide.',
    metaTitle: 'Milan Malpensa Lost & Found | MXP Recovery & Delivery | ParcelGo Global',
    metaDesc: 'Lost an item at Milan Malpensa (MXP)? ParcelGo Global collects your belongings from SEA Milan Lost Property and couriers them worldwide. WhatsApp 24/7.',
    canonical: 'https://www.parcelgoglobal.com/airports/milan-malpensa',
    commonItems: ['Designer bags & fashion', 'Passports', 'Laptops & phones', 'Wallets', 'Duty-free purchases', 'Eyewear'],
    faqs: [
      { q: 'How do I recover lost property from Milan Malpensa Airport (MXP)?', a: 'Contact SEA Milan Lost Property office at Terminal 1 or 2. If you are no longer in Italy, ParcelGo Global acts as your representative to collect and courier it to you.' },
    ],
    schema: { serviceId: 'https://www.parcelgoglobal.com/airports/milan-malpensa#service', serviceName: 'Milan Malpensa Airport Lost Item Recovery', areaServed: [{ type: 'City', name: 'Milan' }, { type: 'Country', name: 'Italy' }] },
  },
  {
    slug: 'brussels',
    iata: 'BRU',
    name: 'Brussels Airport',
    fullName: 'Brussels Airport (Zaventem)',
    city: 'Brussels',
    country: 'Belgium',
    region: 'international',
    phone: '+32 2 753 7700',
    email: 'lost.property@brusselsairport.be',
    holdDays: 60,
    description: 'Lost something at Brussels Airport (BRU)? ParcelGo Global recovers items from Brussels Airport Lost & Found and delivers them safely to your doorstep worldwide.',
    metaTitle: 'Brussels Airport Lost & Found | BRU Recovery & Delivery | ParcelGo Global',
    metaDesc: 'Lost property at Brussels Airport (BRU)? ParcelGo Global collects your lost luggage and items and ships them internationally. 24/7 WhatsApp support.',
    canonical: 'https://www.parcelgoglobal.com/airports/brussels',
    commonItems: ['Passports & EU ID cards', 'Laptops & chargers', 'Coats & jackets', 'Baggage', 'Tablets', 'Watches'],
    faqs: [
      { q: 'Does Brussels Airport ship lost items to international addresses?', a: 'Brussels Airport does not ship items abroad directly. However, you can authorize ParcelGo Global to collect your item and ship it to any international destination.' },
    ],
    schema: { serviceId: 'https://www.parcelgoglobal.com/airports/brussels#service', serviceName: 'Brussels Airport Lost Item Recovery', areaServed: [{ type: 'City', name: 'Brussels' }, { type: 'Country', name: 'Belgium' }] },
  },
  {
    slug: 'stockholm',
    iata: 'ARN',
    name: 'Stockholm Arlanda Airport',
    fullName: 'Stockholm Arlanda Airport',
    city: 'Stockholm',
    country: 'Sweden',
    region: 'international',
    phone: '+46 10 109 10 00',
    email: 'arlanda.lostandfound@swedavia.se',
    holdDays: 90,
    description: 'Lost something at Stockholm Arlanda Airport (ARN)? ParcelGo Global collects your lost belongings from Bagport / Swedavia and couriers them worldwide.',
    metaTitle: 'Stockholm Arlanda Lost & Found | ARN Recovery & Delivery | ParcelGo Global',
    metaDesc: 'Lost personal belongings at Stockholm Arlanda (ARN)? ParcelGo Global recovers items from Swedavia Lost & Found and delivers worldwide. WhatsApp 24/7.',
    canonical: 'https://www.parcelgoglobal.com/airports/stockholm',
    commonItems: ['Passports', 'Winter clothing', 'Smartphones & laptops', 'Backpacks', 'Keys & wallets', 'Headphones'],
    faqs: [
      { q: 'How do I claim lost property from Stockholm Arlanda (ARN)?', a: 'Lost property at Arlanda is handled by Bagport in Terminal 5. ParcelGo Global can collect your items on your behalf with authorization and express courier them to your home.' },
    ],
    schema: { serviceId: 'https://www.parcelgoglobal.com/airports/stockholm#service', serviceName: 'Stockholm Arlanda Airport Lost Item Recovery', areaServed: [{ type: 'City', name: 'Stockholm' }, { type: 'Country', name: 'Sweden' }] },
  },
  {
    slug: 'athens',
    iata: 'ATH',
    name: 'Athens Airport',
    fullName: 'Athens International Airport "Eleftherios Venizelos"',
    city: 'Athens',
    country: 'Greece',
    region: 'international',
    phone: '+30 210 3530000',
    email: 'lostandfound@aia.gr',
    holdDays: 60,
    description: 'Lost an item at Athens International Airport (ATH)? ParcelGo Global collects lost property from AIA Greek Police Lost & Found and ships it anywhere in the world.',
    metaTitle: 'Athens Airport Lost & Found | ATH Recovery & Delivery | ParcelGo Global',
    metaDesc: 'Lost your belongings at Athens International Airport (ATH)? ParcelGo Global retrieves your item from AIA Lost & Found and delivers to your home address worldwide.',
    canonical: 'https://www.parcelgoglobal.com/airports/athens',
    commonItems: ['Passports', 'Sunglasses & cameras', 'Mobile devices', 'Wallets', 'Handbags', 'Greek souvenir purchases'],
    faqs: [
      { q: 'How long does Athens Airport hold lost property?', a: 'Athens Airport holds items for up to 60 days. ParcelGo Global provides an authorized recovery service to collect your property before disposal and courier it to you.' },
    ],
    schema: { serviceId: 'https://www.parcelgoglobal.com/airports/athens#service', serviceName: 'Athens Airport Lost Item Recovery', areaServed: [{ type: 'City', name: 'Athens' }, { type: 'Country', name: 'Greece' }] },
  },
  {
    slug: 'manchester',
    iata: 'MAN',
    name: 'Manchester Airport',
    fullName: 'Manchester Airport',
    city: 'Manchester',
    country: 'United Kingdom',
    region: 'international',
    phone: '+44 808 169 7030',
    email: 'lostproperty@magairports.com',
    holdDays: 90,
    description: 'Lost something at Manchester Airport (MAN)? ParcelGo Global retrieves your lost property from MAG / Excess Baggage Co and delivers it worldwide.',
    metaTitle: 'Manchester Airport Lost & Found | MAN Recovery & Delivery | ParcelGo Global',
    metaDesc: 'Lost baggage, phone, or passport at Manchester Airport (MAN)? ParcelGo Global recovers items and delivers to your doorstep worldwide. 24/7 WhatsApp help.',
    canonical: 'https://www.parcelgoglobal.com/airports/manchester',
    commonItems: ['Passports & driving licences', 'Mobile phones', 'Laptops & tablets', 'Luggage', 'Keys', 'Coats & jackets'],
    faqs: [
      { q: 'How do I get my lost property back from Manchester Airport?', a: 'Lost property at MAN is managed by Excess Baggage Company across Terminals 1, 2, and 3. ParcelGo Global collects on your behalf and ships directly to your international address.' },
    ],
    schema: { serviceId: 'https://www.parcelgoglobal.com/airports/manchester#service', serviceName: 'Manchester Airport Lost Item Recovery', areaServed: [{ type: 'City', name: 'Manchester' }, { type: 'Country', name: 'United Kingdom' }] },
  },
  {
    slug: 'edinburgh',
    iata: 'EDI',
    name: 'Edinburgh Airport',
    fullName: 'Edinburgh Airport',
    city: 'Edinburgh',
    country: 'United Kingdom',
    region: 'international',
    phone: '+44 131 357 6337',
    email: 'lostproperty@edinburghairport.com',
    holdDays: 60,
    description: 'Lost an item at Edinburgh Airport (EDI)? ParcelGo Global retrieves lost belongings from Luggage-Point and delivers them worldwide to your home.',
    metaTitle: 'Edinburgh Airport Lost & Found | EDI Recovery & Delivery | ParcelGo Global',
    metaDesc: 'Lost personal items at Edinburgh Airport (EDI)? ParcelGo Global collects from Luggage-Point and ships globally. 24/7 WhatsApp customer support.',
    canonical: 'https://www.parcelgoglobal.com/airports/edinburgh',
    commonItems: ['Passports & wallets', 'Electronics & smart devices', 'Woolen coats & scarves', 'Baggage', 'Jewelry', 'Souvenirs'],
    faqs: [
      { q: 'Who handles lost property at Edinburgh Airport?', a: 'Luggage-Point manages lost property at Edinburgh Airport. If you cannot collect in person, ParcelGo Global provides an authorized pickup and international delivery service.' },
    ],
    schema: { serviceId: 'https://www.parcelgoglobal.com/airports/edinburgh#service', serviceName: 'Edinburgh Airport Lost Item Recovery', areaServed: [{ type: 'City', name: 'Edinburgh' }, { type: 'Country', name: 'United Kingdom' }] },
  },
  {
    slug: 'prague',
    iata: 'PRG',
    name: 'Prague Airport',
    fullName: 'Václav Havel Airport Prague',
    city: 'Prague',
    country: 'Czech Republic',
    region: 'international',
    phone: '+420 220 111 888',
    email: 'lostproperty@prg.aero',
    holdDays: 60,
    description: 'Lost something at Prague Airport (PRG)? ParcelGo Global collects lost items from Václav Havel Airport Terminal 1 & 2 and delivers them worldwide.',
    metaTitle: 'Prague Airport Lost & Found | PRG Recovery & Delivery | ParcelGo Global',
    metaDesc: 'Lost your belongings at Prague Václav Havel Airport (PRG)? ParcelGo Global collects your item and delivers it anywhere in the world. WhatsApp us 24/7.',
    canonical: 'https://www.parcelgoglobal.com/airports/prague',
    commonItems: ['Passports & IDs', 'Crystal & souvenir purchases', 'Laptops & phones', 'Backpacks', 'Wallets', 'Coats'],
    faqs: [
      { q: 'How do I recover lost property from Prague Airport (PRG)?', a: 'Contact Prague Airport Lost & Found at Terminal 1/2. ParcelGo Global can collect the item as your authorized representative and ship it to your home address.' },
    ],
    schema: { serviceId: 'https://www.parcelgoglobal.com/airports/prague#service', serviceName: 'Prague Airport Lost Item Recovery', areaServed: [{ type: 'City', name: 'Prague' }, { type: 'Country', name: 'Czech Republic' }] },
  },
  {
    slug: 'warsaw',
    iata: 'WAW',
    name: 'Warsaw Chopin Airport',
    fullName: 'Warsaw Chopin Airport',
    city: 'Warsaw',
    country: 'Poland',
    region: 'international',
    phone: '+48 22 650 4100',
    email: 'bsp@polish-airports.com',
    holdDays: 90,
    description: 'Lost an item at Warsaw Chopin Airport (WAW)? ParcelGo Global recovers lost belongings from Lotnisko Chopina and delivers them safely worldwide.',
    metaTitle: 'Warsaw Chopin Airport Lost & Found | WAW Recovery | ParcelGo Global',
    metaDesc: 'Lost something at Warsaw Chopin Airport (WAW)? ParcelGo Global retrieves your item from Airport Lost Property and ships worldwide. 24/7 WhatsApp help.',
    canonical: 'https://www.parcelgoglobal.com/airports/warsaw',
    commonItems: ['Passports', 'Laptops & phones', 'Luggage', 'Wallets', 'Duty-free amber & gifts', 'Clothing'],
    faqs: [
      { q: 'Can ParcelGo collect lost items from Warsaw Chopin Airport (WAW)?', a: 'Yes. If you left Poland without claiming your lost property, ParcelGo Global manages collection from the Warsaw Airport Lost Property Office and delivers it worldwide.' },
    ],
    schema: { serviceId: 'https://www.parcelgoglobal.com/airports/warsaw#service', serviceName: 'Warsaw Chopin Airport Lost Item Recovery', areaServed: [{ type: 'City', name: 'Warsaw' }, { type: 'Country', name: 'Poland' }] },
  },
  {
    slug: 'budapest',
    iata: 'BUD',
    name: 'Budapest Airport',
    fullName: 'Budapest Ferenc Liszt International Airport',
    city: 'Budapest',
    country: 'Hungary',
    region: 'international',
    phone: '+36 1 296 7000',
    email: 'lostandfound@bud.hu',
    holdDays: 60,
    description: 'Lost personal items at Budapest Airport (BUD)? ParcelGo Global retrieves lost belongings from Ferenc Liszt Airport and coordinates global delivery.',
    metaTitle: 'Budapest Airport Lost & Found | BUD Recovery & Delivery | ParcelGo Global',
    metaDesc: 'Lost luggage, phone, or passport at Budapest Airport (BUD)? ParcelGo Global collects from BUD Lost Property and delivers worldwide. WhatsApp 24/7.',
    canonical: 'https://www.parcelgoglobal.com/airports/budapest',
    commonItems: ['Passports & documents', 'Electronics & tablets', 'Cameras', 'Luggage & bags', 'Jewelry', 'Watches'],
    faqs: [
      { q: 'How long does Budapest Airport hold lost property?', a: 'Items found at BUD Airport are held for up to 60 days. ParcelGo Global provides an authorized pickup and courier service to bring your belongings home.' },
    ],
    schema: { serviceId: 'https://www.parcelgoglobal.com/airports/budapest#service', serviceName: 'Budapest Airport Lost Item Recovery', areaServed: [{ type: 'City', name: 'Budapest' }, { type: 'Country', name: 'Hungary' }] },
  },

  // North American & Global Transcontinental Hubs (Batch 3)
  {
    slug: 'boston',
    iata: 'BOS',
    name: 'Boston Logan Airport',
    fullName: 'Boston Logan International Airport',
    city: 'Boston',
    country: 'USA',
    region: 'international',
    phone: '+1 800 235 6426',
    email: 'lostandfound@massport.com',
    holdDays: 30,
    description: 'Lost something at Boston Logan International Airport (BOS)? ParcelGo Global retrieves lost items from Massport Lost & Found and delivers them worldwide.',
    metaTitle: 'Boston Logan Airport Lost & Found | BOS Recovery | ParcelGo Global',
    metaDesc: 'Lost personal property or laptop at Boston Logan Airport (BOS)? ParcelGo Global collects from Massport and delivers anywhere in the world. 24/7 WhatsApp help.',
    canonical: 'https://www.parcelgoglobal.com/airports/boston',
    commonItems: ['Laptops & MacBooks', 'Student IDs & passports', 'Phones', 'Luggage', 'Wallets', 'Coats & jackets'],
    faqs: [
      { q: 'How do I recover lost property from Boston Logan Airport (BOS)?', a: 'Contact Massport Lost & Found or TSA depending on where you lost it. ParcelGo Global can collect the item as your authorized courier and ship it anywhere worldwide.' },
    ],
    schema: { serviceId: 'https://www.parcelgoglobal.com/airports/boston#service', serviceName: 'Boston Logan Airport Lost Item Recovery', areaServed: [{ type: 'City', name: 'Boston' }, { type: 'Country', name: 'USA' }] },
  },
  {
    slug: 'minneapolis',
    iata: 'MSP',
    name: 'Minneapolis-Saint Paul Airport',
    fullName: 'Minneapolis–Saint Paul International Airport',
    city: 'Minneapolis',
    country: 'USA',
    region: 'international',
    phone: '+1 612 726 5141',
    email: 'lostandfound@mspmac.org',
    holdDays: 30,
    description: 'Lost an item at Minneapolis-Saint Paul Airport (MSP)? ParcelGo Global recovers items from MSP Airport Lost & Found and couriers them worldwide.',
    metaTitle: 'Minneapolis-St Paul Lost & Found | MSP Recovery | ParcelGo Global',
    metaDesc: 'Lost property at MSP Airport? ParcelGo Global retrieves your belongings from Terminal 1/2 Lost & Found and delivers them worldwide. WhatsApp 24/7.',
    canonical: 'https://www.parcelgoglobal.com/airports/minneapolis',
    commonItems: ['Passports & licenses', 'Electronics & tablets', 'Luggage', 'Wallets', 'Keys', 'Winter gear'],
    faqs: [
      { q: 'Can ParcelGo Global recover items left at MSP Airport?', a: 'Yes! MSP Airport holds items for 30 days. ParcelGo Global acts as your authorized agent to collect your items and ship them internationally.' },
    ],
    schema: { serviceId: 'https://www.parcelgoglobal.com/airports/minneapolis#service', serviceName: 'Minneapolis-Saint Paul Airport Lost Item Recovery', areaServed: [{ type: 'City', name: 'Minneapolis' }, { type: 'Country', name: 'USA' }] },
  },
  {
    slug: 'detroit',
    iata: 'DTW',
    name: 'Detroit Metropolitan Airport',
    fullName: 'Detroit Metropolitan Wayne County Airport',
    city: 'Detroit',
    country: 'USA',
    region: 'international',
    phone: '+1 734 247 7678',
    email: 'lostandfound@wcaa.us',
    holdDays: 30,
    description: 'Lost an item at Detroit Metropolitan Airport (DTW)? ParcelGo Global collects lost property from Wayne County Airport Authority and delivers it worldwide.',
    metaTitle: 'Detroit Metro Airport Lost & Found | DTW Recovery | ParcelGo Global',
    metaDesc: 'Lost luggage or electronics at Detroit Metro Airport (DTW)? ParcelGo Global collects from McNamara/Evans Terminals and ships globally. 24/7 WhatsApp help.',
    canonical: 'https://www.parcelgoglobal.com/airports/detroit',
    commonItems: ['Passports', 'Laptops & accessories', 'Baggage', 'Automotive badges/keys', 'Watches', 'Wallets'],
    faqs: [
      { q: 'How do I claim a lost item at Detroit Metro Airport (DTW)?', a: 'Contact WCAA Airport Police Lost & Found. ParcelGo Global provides an authorized representative pickup and express shipping service to your doorstep.' },
    ],
    schema: { serviceId: 'https://www.parcelgoglobal.com/airports/detroit#service', serviceName: 'Detroit Metropolitan Airport Lost Item Recovery', areaServed: [{ type: 'City', name: 'Detroit' }, { type: 'Country', name: 'USA' }] },
  },
  {
    slug: 'philadelphia',
    iata: 'PHL',
    name: 'Philadelphia Airport',
    fullName: 'Philadelphia International Airport',
    city: 'Philadelphia',
    country: 'USA',
    region: 'international',
    phone: '+1 215 937 6888',
    email: 'lostandfound@phl.org',
    holdDays: 30,
    description: 'Lost something at Philadelphia International Airport (PHL)? ParcelGo Global collects your lost items and ships them directly to your home address worldwide.',
    metaTitle: 'Philadelphia Airport Lost & Found | PHL Recovery | ParcelGo Global',
    metaDesc: 'Lost personal property at Philadelphia Airport (PHL)? ParcelGo Global collects from PHL Lost & Found and provides express worldwide shipping. WhatsApp 24/7.',
    canonical: 'https://www.parcelgoglobal.com/airports/philadelphia',
    commonItems: ['Passports', 'Cell phones & iPads', 'Luggage', 'Wallets & credit cards', 'Jewelry', 'Coats'],
    faqs: [
      { q: 'How does ParcelGo recover lost items from Philadelphia Airport (PHL)?', a: 'We coordinate with PHL Lost & Found, complete necessary pickup authorization, collect your item, and courier it to any international address.' },
    ],
    schema: { serviceId: 'https://www.parcelgoglobal.com/airports/philadelphia#service', serviceName: 'Philadelphia Airport Lost Item Recovery', areaServed: [{ type: 'City', name: 'Philadelphia' }, { type: 'Country', name: 'USA' }] },
  },
  {
    slug: 'salt-lake-city',
    iata: 'SLC',
    name: 'Salt Lake City Airport',
    fullName: 'Salt Lake City International Airport',
    city: 'Salt Lake City',
    country: 'USA',
    region: 'international',
    phone: '+1 801 575 2400',
    email: 'airport.lost@slcgov.com',
    holdDays: 30,
    description: 'Lost an item at Salt Lake City Airport (SLC)? ParcelGo Global retrieves lost belongings from SLC Airport Lost & Found and delivers them worldwide.',
    metaTitle: 'Salt Lake City Airport Lost & Found | SLC Recovery | ParcelGo Global',
    metaDesc: 'Lost your ski gear, phone, or passport at Salt Lake City Airport (SLC)? ParcelGo Global collects and ships to your doorstep worldwide. 24/7 WhatsApp help.',
    canonical: 'https://www.parcelgoglobal.com/airports/salt-lake-city',
    commonItems: ['Passports & licenses', 'Ski & outdoor equipment', 'Phones & laptops', 'Backpacks', 'Jackets', 'Wallets'],
    faqs: [
      { q: 'Can someone collect my lost item from Salt Lake City Airport for me?', a: 'Yes! ParcelGo Global acts as your authorized agent with SLC Airport Police to retrieve, securely pack, and deliver your lost item anywhere worldwide.' },
    ],
    schema: { serviceId: 'https://www.parcelgoglobal.com/airports/salt-lake-city#service', serviceName: 'Salt Lake City Airport Lost Item Recovery', areaServed: [{ type: 'City', name: 'Salt Lake City' }, { type: 'Country', name: 'USA' }] },
  },
  {
    slug: 'calgary',
    iata: 'YYC',
    name: 'Calgary Airport',
    fullName: 'Calgary International Airport',
    city: 'Calgary',
    country: 'Canada',
    region: 'international',
    phone: '+1 403 735 1200',
    email: 'lostandfound@yyc.com',
    holdDays: 60,
    description: 'Lost something at Calgary International Airport (YYC)? ParcelGo Global retrieves your lost items from YYC Airport Authority and delivers them worldwide.',
    metaTitle: 'Calgary Airport Lost & Found | YYC Recovery & Delivery | ParcelGo Global',
    metaDesc: 'Lost personal items at Calgary Airport (YYC)? ParcelGo Global collects from YYC Lost Property and delivers to your home address worldwide. WhatsApp 24/7.',
    canonical: 'https://www.parcelgoglobal.com/airports/calgary',
    commonItems: ['Passports', 'Winter apparel', 'Cameras & electronics', 'Luggage & bags', 'Wallets', 'Duty-free items'],
    faqs: [
      { q: 'How do I get back an item left at Calgary Airport (YYC)?', a: 'YYC Lost & Found holds items for 60 days. ParcelGo Global collects the item with your authorization and ships it to you anywhere in the world.' },
    ],
    schema: { serviceId: 'https://www.parcelgoglobal.com/airports/calgary#service', serviceName: 'Calgary Airport Lost Item Recovery', areaServed: [{ type: 'City', name: 'Calgary' }, { type: 'Country', name: 'Canada' }] },
  },

  // Asia-Pacific, Middle East & Africa Hubs (Batch 3 completion)
  {
    slug: 'auckland',
    iata: 'AKL',
    name: 'Auckland Airport',
    fullName: 'Auckland Airport',
    city: 'Auckland',
    country: 'New Zealand',
    region: 'international',
    phone: '+64 9 275 0789',
    email: 'lostproperty@aucklandairport.co.nz',
    holdDays: 90,
    description: 'Lost an item at Auckland Airport (AKL)? ParcelGo Global collects lost property from Auckland Airport Operations and couriers it safely worldwide.',
    metaTitle: 'Auckland Airport Lost & Found | AKL Recovery & Delivery | ParcelGo Global',
    metaDesc: 'Lost baggage, phone, or passport at Auckland Airport (AKL)? ParcelGo Global collects and ships internationally to your home. 24/7 WhatsApp support.',
    canonical: 'https://www.parcelgoglobal.com/airports/auckland',
    commonItems: ['Passports & NZ visas', 'Mobile devices & cameras', 'Luggage', 'Wallets', 'Souvenirs & merino wool', 'Jewelry'],
    faqs: [
      { q: 'How can I recover lost belongings from Auckland Airport (AKL)?', a: 'Contact the Auckland Airport Operations Lost Property office. If you have already departed New Zealand, ParcelGo Global collects and ships your item to you directly.' },
    ],
    schema: { serviceId: 'https://www.parcelgoglobal.com/airports/auckland#service', serviceName: 'Auckland Airport Lost Item Recovery', areaServed: [{ type: 'City', name: 'Auckland' }, { type: 'Country', name: 'New Zealand' }] },
  },
  {
    slug: 'perth',
    iata: 'PER',
    name: 'Perth Airport',
    fullName: 'Perth Airport',
    city: 'Perth',
    country: 'Australia',
    region: 'international',
    phone: '+61 8 9478 8888',
    email: 'lostproperty@perthairport.com.au',
    holdDays: 60,
    description: 'Lost personal belongings at Perth Airport (PER)? ParcelGo Global collects your lost items from T1/T2/T3/T4 and delivers them anywhere in the world.',
    metaTitle: 'Perth Airport Lost & Found | PER Recovery & Delivery | ParcelGo Global',
    metaDesc: 'Lost something at Perth Airport (PER)? ParcelGo Global collects your belongings from Perth Airport Lost Property and ships worldwide. WhatsApp 24/7.',
    canonical: 'https://www.parcelgoglobal.com/airports/perth',
    commonItems: ['Passports', 'Laptops & chargers', 'Luggage', 'Mining equipment/badges', 'Wallets', 'Hats & sunglasses'],
    faqs: [
      { q: 'Does Perth Airport courier lost property overseas?', a: 'Perth Airport does not ship items overseas directly. ParcelGo Global acts as your authorized agent to collect your items from PER and courier them to you worldwide.' },
    ],
    schema: { serviceId: 'https://www.parcelgoglobal.com/airports/perth#service', serviceName: 'Perth Airport Lost Item Recovery', areaServed: [{ type: 'City', name: 'Perth' }, { type: 'Country', name: 'Australia' }] },
  },
  {
    slug: 'jeddah',
    iata: 'JED',
    name: 'Jeddah Airport',
    fullName: 'King Abdulaziz International Airport',
    city: 'Jeddah',
    country: 'Saudi Arabia',
    region: 'international',
    phone: '+966 9200 11233',
    email: 'customercare@jeddahairports.sa',
    holdDays: 60,
    description: 'Lost something during Hajj, Umrah, or transit at Jeddah Airport (JED)? ParcelGo Global collects items from King Abdulaziz International Airport and delivers worldwide.',
    metaTitle: 'Jeddah Airport Lost & Found | JED Recovery & Delivery | ParcelGo Global',
    metaDesc: 'Lost personal items, Zamzam, or passports at Jeddah King Abdulaziz Airport (JED)? ParcelGo Global collects and delivers worldwide. 24/7 WhatsApp help.',
    canonical: 'https://www.parcelgoglobal.com/airports/jeddah',
    commonItems: ['Passports & pilgrimage documents', 'Electronics & phones', 'Luggage & bags', 'Ihram & textiles', 'Jewelry', 'Watches'],
    faqs: [
      { q: 'How do I recover lost property from Jeddah King Abdulaziz Airport (JED)?', a: 'Contact Jeddah Airport Lost Property at Terminal 1 or North/Hajj Terminal. ParcelGo Global collects on your behalf and arranges international shipping to your home.' },
    ],
    schema: { serviceId: 'https://www.parcelgoglobal.com/airports/jeddah#service', serviceName: 'Jeddah Airport Lost Item Recovery', areaServed: [{ type: 'City', name: 'Jeddah' }, { type: 'Country', name: 'Saudi Arabia' }] },
  },
  {
    slug: 'muscat',
    iata: 'MCT',
    name: 'Muscat Airport',
    fullName: 'Muscat International Airport',
    city: 'Muscat',
    country: 'Oman',
    region: 'international',
    phone: '+968 2435 1234',
    email: 'lostproperty@omanairports.com',
    holdDays: 60,
    description: 'Lost an item at Muscat International Airport (MCT)? ParcelGo Global retrieves lost belongings from Oman Airports Lost & Found and delivers them worldwide.',
    metaTitle: 'Muscat Airport Lost & Found | MCT Recovery & Delivery | ParcelGo Global',
    metaDesc: 'Lost property at Muscat Airport (MCT)? ParcelGo Global collects from Muscat International Lost & Found and ships to your doorstep worldwide. 24/7 WhatsApp help.',
    canonical: 'https://www.parcelgoglobal.com/airports/muscat',
    commonItems: ['Passports', 'Laptops & phones', 'Baggage', 'Omani frankincense & gifts', 'Wallets', 'Duty-free goods'],
    faqs: [
      { q: 'Can ParcelGo collect an item left behind at Muscat Airport?', a: 'Yes. ParcelGo Global coordinates with Oman Airports Lost Property Office as your authorized courier to retrieve your items and ship them internationally.' },
    ],
    schema: { serviceId: 'https://www.parcelgoglobal.com/airports/muscat#service', serviceName: 'Muscat Airport Lost Item Recovery', areaServed: [{ type: 'City', name: 'Muscat' }, { type: 'Country', name: 'Oman' }] },
  },
  {
    slug: 'bahrain',
    iata: 'BAH',
    name: 'Bahrain Airport',
    fullName: 'Bahrain International Airport',
    city: 'Manama',
    country: 'Bahrain',
    region: 'international',
    phone: '+973 1732 1444',
    email: 'lostandfound@bac.bh',
    holdDays: 90,
    description: 'Lost something at Bahrain International Airport (BAH)? ParcelGo Global collects items from Bahrain Airport Company Lost & Found and delivers them worldwide.',
    metaTitle: 'Bahrain Airport Lost & Found | BAH Recovery & Delivery | ParcelGo Global',
    metaDesc: 'Lost an item at Bahrain International Airport (BAH)? ParcelGo Global collects from BAC Lost & Found and ships to your home address worldwide. 24/7 WhatsApp support.',
    canonical: 'https://www.parcelgoglobal.com/airports/bahrain',
    commonItems: ['Passports & GCC IDs', 'Electronics & tablets', 'Luggage', 'Watches & pearls', 'Wallets', 'Handbags'],
    faqs: [
      { q: 'How do I claim lost items from Bahrain International Airport (BAH)?', a: 'Contact the BAC Lost & Found office. ParcelGo Global acts as your authorized agent to collect your property and ship it anywhere in the world.' },
    ],
    schema: { serviceId: 'https://www.parcelgoglobal.com/airports/bahrain#service', serviceName: 'Bahrain Airport Lost Item Recovery', areaServed: [{ type: 'City', name: 'Manama' }, { type: 'Country', name: 'Bahrain' }] },
  },
  {
    slug: 'cairo',
    iata: 'CAI',
    name: 'Cairo Airport',
    fullName: 'Cairo International Airport',
    city: 'Cairo',
    country: 'Egypt',
    region: 'international',
    phone: '+20 2 2265 5000',
    email: 'lostandfound@cairo-airport.com',
    holdDays: 60,
    description: 'Lost something at Cairo International Airport (CAI)? ParcelGo Global retrieves lost belongings from Cairo Airport Lost & Found and ships them directly to your home worldwide.',
    metaTitle: 'Cairo Airport Lost & Found | CAI Recovery & Delivery | ParcelGo Global',
    metaDesc: 'Lost personal property or luggage at Cairo Airport (CAI)? ParcelGo Global recovers items and delivers to your doorstep worldwide. 24/7 WhatsApp help.',
    canonical: 'https://www.parcelgoglobal.com/airports/cairo',
    commonItems: ['Passports', 'Mobile phones & cameras', 'Baggage', 'Egyptian souvenirs & papyrus', 'Wallets', 'Jewelry'],
    faqs: [
      { q: 'How do I retrieve lost property from Cairo International Airport (CAI)?', a: 'Contact Cairo Airport Lost Property at Terminal 1, 2, or 3. ParcelGo Global provides an authorized representative pickup and express shipping service to your address abroad.' },
    ],
    schema: { serviceId: 'https://www.parcelgoglobal.com/airports/cairo#service', serviceName: 'Cairo Airport Lost Item Recovery', areaServed: [{ type: 'City', name: 'Cairo' }, { type: 'Country', name: 'Egypt' }] },
  },
];

let addedCount = 0;
let additions = [];

for (const a of remainingAirports) {
  if (content.includes("slug: '" + a.slug + "'")) {
    console.log("Skipping " + a.slug + ", already exists.");
    continue;
  }
  
  const obj = "  {\n" +
    "    slug: '" + a.slug + "',\n" +
    "    iata: '" + a.iata + "',\n" +
    "    name: '" + a.name.replace(/'/g, "\\'") + "',\n" +
    "    fullName: '" + a.fullName.replace(/'/g, "\\'") + "',\n" +
    "    city: '" + a.city.replace(/'/g, "\\'") + "',\n" +
    "    country: '" + a.country.replace(/'/g, "\\'") + "',\n" +
    "    region: '" + a.region + "',\n" +
    "    phone: '" + a.phone + "',\n" +
    "    email: '" + a.email + "',\n" +
    "    holdDays: " + a.holdDays + ",\n" +
    "    description: '" + a.description.replace(/'/g, "\\'") + "',\n" +
    "    metaTitle: '" + a.metaTitle.replace(/'/g, "\\'") + "',\n" +
    "    metaDesc: '" + a.metaDesc.replace(/'/g, "\\'") + "',\n" +
    "    canonical: '" + a.canonical + "',\n" +
    "    commonItems: " + JSON.stringify(a.commonItems) + ",\n" +
    "    faqs: [\n" +
    a.faqs.map(f => "      { q: '" + f.q.replace(/'/g, "\\'") + "', a: '" + f.a.replace(/'/g, "\\'") + "' },").join('\n') + "\n" +
    "    ],\n" +
    "    schema: { serviceId: '" + a.schema.serviceId + "', serviceName: '" + a.schema.serviceName.replace(/'/g, "\\'") + "', areaServed: " + JSON.stringify(a.schema.areaServed) + " },\n" +
    "  },";
  
  additions.push(obj);
  addedCount++;
}

if (addedCount > 0) {
  const insertionPoint = content.lastIndexOf('];');
  if (insertionPoint !== -1) {
    const before = content.substring(0, insertionPoint);
    const after = content.substring(insertionPoint);
    
    const newContent = before + additions.join('\n') + '\n' + after;
    fs.writeFileSync(targetFile, newContent);
    console.log("Successfully injected " + addedCount + " airports into " + targetFile);
  } else {
    console.log('Error: Could not find "];" in ' + targetFile);
  }
} else {
  console.log('No new airports to add.');
}
