const fs = require('fs');
const path = require('path');

const newAirports = [
  { slug: "atlanta", iata: "ATL", name: "Atlanta Airport", fullName: "Hartsfield-Jackson Atlanta International Airport", city: "Atlanta", country: "USA" },
  { slug: "los-angeles", iata: "LAX", name: "Los Angeles Airport", fullName: "Los Angeles International Airport", city: "Los Angeles", country: "USA" },
  { slug: "chicago-ohare", iata: "ORD", name: "Chicago O'Hare", fullName: "O'Hare International Airport", city: "Chicago", country: "USA" },
  { slug: "tokyo-haneda", iata: "HND", name: "Tokyo Haneda", fullName: "Tokyo Haneda Airport", city: "Tokyo", country: "Japan" },
  { slug: "dallas-fort-worth", iata: "DFW", name: "Dallas Fort Worth", fullName: "Dallas/Fort Worth International Airport", city: "Dallas", country: "USA" },
  { slug: "seoul-incheon", iata: "ICN", name: "Seoul Incheon", fullName: "Incheon International Airport", city: "Seoul", country: "South Korea" },
  { slug: "denver", iata: "DEN", name: "Denver Airport", fullName: "Denver International Airport", city: "Denver", country: "USA" },
  { slug: "bangkok-suvarnabhumi", iata: "BKK", name: "Bangkok Suvarnabhumi", fullName: "Suvarnabhumi Airport", city: "Bangkok", country: "Thailand" },
  { slug: "new-york-jfk", iata: "JFK", name: "New York JFK", fullName: "John F. Kennedy International Airport", city: "New York", country: "USA" },
  { slug: "kuala-lumpur", iata: "KUL", name: "Kuala Lumpur Airport", fullName: "Kuala Lumpur International Airport", city: "Kuala Lumpur", country: "Malaysia" },
  { slug: "madrid", iata: "MAD", name: "Madrid Barajas", fullName: "Adolfo Suárez Madrid-Barajas Airport", city: "Madrid", country: "Spain" },
  { slug: "san-francisco", iata: "SFO", name: "San Francisco Airport", fullName: "San Francisco International Airport", city: "San Francisco", country: "USA" },
  { slug: "istanbul", iata: "IST", name: "Istanbul Airport", fullName: "Istanbul Airport", city: "Istanbul", country: "Turkey" },
  { slug: "sydney", iata: "SYD", name: "Sydney Airport", fullName: "Sydney Kingsford Smith Airport", city: "Sydney", country: "Australia" },
  { slug: "toronto-pearson", iata: "YYZ", name: "Toronto Pearson", fullName: "Toronto Pearson International Airport", city: "Toronto", country: "Canada" },
  { slug: "miami", iata: "MIA", name: "Miami Airport", fullName: "Miami International Airport", city: "Miami", country: "USA" },
  { slug: "las-vegas", iata: "LAS", name: "Las Vegas Airport", fullName: "Harry Reid International Airport", city: "Las Vegas", country: "USA" },
  { slug: "seattle", iata: "SEA", name: "Seattle-Tacoma", fullName: "Seattle-Tacoma International Airport", city: "Seattle", country: "USA" },
  { slug: "rome-fiumicino", iata: "FCO", name: "Rome Fiumicino", fullName: "Leonardo da Vinci-Fiumicino Airport", city: "Rome", country: "Italy" },
  { slug: "orlando", iata: "MCO", name: "Orlando Airport", fullName: "Orlando International Airport", city: "Orlando", country: "USA" },
];

let addedString = '';

for (const a of newAirports) {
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
    content = content.slice(0, insertionPoint) + addedString + '\\n' + content.slice(insertionPoint);
    fs.writeFileSync(filePath, content, 'utf8');
    console.log("Successfully added 20 airports!");
} else {
    console.log("Could not find the end of the array.");
}
