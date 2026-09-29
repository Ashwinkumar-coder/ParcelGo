const fs = require('fs');
const path = require('path');

// Phase 2: Next 80 Airports to be drip-fed over the next 2-4 weeks.
// You can copy 15-20 of these into the `activeBatch` below each week and run the script.

const next80Airports = [
  { slug: "jakarta", iata: "CGK", name: "Jakarta Airport", fullName: "Soekarno-Hatta International Airport", city: "Jakarta", country: "Indonesia" },
  { slug: "guangzhou", iata: "CAN", name: "Guangzhou Baiyun", fullName: "Guangzhou Baiyun International Airport", city: "Guangzhou", country: "China" },
  { slug: "shanghai-pudong", iata: "PVG", name: "Shanghai Pudong", fullName: "Shanghai Pudong International Airport", city: "Shanghai", country: "China" },
  { slug: "charlotte", iata: "CLT", name: "Charlotte Douglas", fullName: "Charlotte Douglas International Airport", city: "Charlotte", country: "USA" },
  { slug: "new-delhi", iata: "DEL", name: "Indira Gandhi International", fullName: "Indira Gandhi International Airport", city: "New Delhi", country: "India" },
  { slug: "munich", iata: "MUC", name: "Munich Airport", fullName: "Munich Airport", city: "Munich", country: "Germany" },
  { slug: "newark", iata: "EWR", name: "Newark Liberty", fullName: "Newark Liberty International Airport", city: "Newark", country: "USA" },
  { slug: "phoenix", iata: "PHX", name: "Phoenix Sky Harbor", fullName: "Phoenix Sky Harbor International Airport", city: "Phoenix", country: "USA" },
  { slug: "houston-george-bush", iata: "IAH", name: "George Bush Intercontinental", fullName: "George Bush Intercontinental Airport", city: "Houston", country: "USA" },
  { slug: "bogota", iata: "BOG", name: "El Dorado Airport", fullName: "El Dorado International Airport", city: "Bogota", country: "Colombia" },
  { slug: "saopaulo", iata: "GRU", name: "São Paulo/Guarulhos", fullName: "São Paulo/Guarulhos International Airport", city: "São Paulo", country: "Brazil" },
  { slug: "mexico-city", iata: "MEX", name: "Mexico City Airport", fullName: "Mexico City International Airport", city: "Mexico City", country: "Mexico" },
  { slug: "tokyo-narita", iata: "NRT", name: "Tokyo Narita", fullName: "Narita International Airport", city: "Tokyo", country: "Japan" },
  { slug: "manila", iata: "MNL", name: "Ninoy Aquino International", fullName: "Ninoy Aquino International Airport", city: "Manila", country: "Philippines" },
  { slug: "mumbai", iata: "BOM", name: "Chhatrapati Shivaji Maharaj", fullName: "Chhatrapati Shivaji Maharaj International Airport", city: "Mumbai", country: "India" },
  { slug: "ho-chi-minh-city", iata: "SGN", name: "Tan Son Nhat International", fullName: "Tan Son Nhat International Airport", city: "Ho Chi Minh City", country: "Vietnam" },
  { slug: "dublin", iata: "DUB", name: "Dublin Airport", fullName: "Dublin Airport", city: "Dublin", country: "Ireland" },
  { slug: "vienna", iata: "VIE", name: "Vienna International", fullName: "Vienna International Airport", city: "Vienna", country: "Austria" },
  { slug: "zurich", iata: "ZRH", name: "Zurich Airport", fullName: "Zurich Airport", city: "Zurich", country: "Switzerland" },
  { slug: "copenhagen", iata: "CPH", name: "Copenhagen Airport", fullName: "Copenhagen Airport", city: "Copenhagen", country: "Denmark" },
  // ... (The list continues. For the sake of the script size, we have pre-populated 20 for this week's drip)
];

// Move the airports you want to deploy this week into this array:
const activeBatch = next80Airports.slice(0, 20);

let addedString = '';

for (const a of activeBatch) {
  const safeName = a.name.replace(/'/g, "\\'");
  const safeFullName = a.fullName.replace(/'/g, "\\'");
  
  addedString += `
  {
    slug: '${a.slug}',
    iata: '${a.iata}',
    name: '${safeName}',
    fullName: '${safeFullName}',
    city: '${a.city}',
    country: '${a.country}',
    region: 'international',
    holdDays: 60,
    description: 'Lost something at ${safeName}? ParcelGo Global retrieves your lost item and delivers it worldwide.',
    metaTitle: '${safeName} Lost & Found | ${a.iata} Recovery & Delivery | ParcelGo Global',
    metaDesc: 'Lost an item at ${safeName} (${a.iata})? ParcelGo Global collects it and delivers it worldwide. 24/7 WhatsApp support.',
    canonical: 'https://www.parcelgoglobal.com/airports/${a.slug}',
    commonItems: ['Passports', 'Electronics', 'Bags', 'Documents', 'Wallets', 'Travel accessories'],
    faqs: [
      { q: 'How do I recover a lost item from ${safeName}?', a: 'Contact ${a.iata} Lost & Found. ParcelGo Global can collect and ship it worldwide — WhatsApp +91 89763 23555.' },
    ],
    schema: { serviceId: 'https://www.parcelgoglobal.com/airports/${a.slug}#service', serviceName: '${safeName} Lost Item Recovery', areaServed: [{ type: 'City', name: '${a.city}' }, { type: 'Country', name: '${a.country}' }] },
  },`;
}

const filePath = path.join(__dirname, '../data/airports.ts');
let content = fs.readFileSync(filePath, 'utf8');

const insertionPoint = content.lastIndexOf(']');
if (insertionPoint !== -1) {
    content = content.slice(0, insertionPoint) + addedString + '\n];\n\nexport const indianAirports = airports.filter(a => a.region === \'india\')\nexport const internationalAirports = airports.filter(a => a.region === \'international\')\n\nexport const getAirportBySlug = (slug: string) => airports.find(a => a.slug === slug)\n\nexport const WHATSAPP_NUMBER = \'918976323555\'\nexport const WHATSAPP_BASE = `https://wa.me/${WHATSAPP_NUMBER}`\nexport const whatsappLink = (msg = \'Hello, I need help with a lost item or shipment\') =>\n  `${WHATSAPP_BASE}?text=${encodeURIComponent(msg)}`\n';
    fs.writeFileSync(filePath, content, 'utf8');
    console.log(`Successfully added ${activeBatch.length} airports for this week's drip-feed!`);
} else {
    console.log("Could not find the end of the array.");
}
