const fs = require('fs');
const path = require('path');

const targetFile = path.join(__dirname, 'data', 'airports.ts');
let content = fs.readFileSync(targetFile, 'utf8');

const newAirports = [
  { slug: 'vancouver', iata: 'YVR', name: 'Vancouver Airport', fullName: 'Vancouver International Airport', city: 'Vancouver', country: 'Canada', region: 'international' },
  { slug: 'montreal', iata: 'YUL', name: 'Montreal Airport', fullName: 'Montréal-Pierre Elliott Trudeau International Airport', city: 'Montreal', country: 'Canada', region: 'international' },
  { slug: 'dublin', iata: 'DUB', name: 'Dublin Airport', fullName: 'Dublin Airport', city: 'Dublin', country: 'Ireland', region: 'international' },
  { slug: 'zurich', iata: 'ZRH', name: 'Zurich Airport', fullName: 'Zurich Airport', city: 'Zurich', country: 'Switzerland', region: 'international' },
  { slug: 'melbourne', iata: 'MEL', name: 'Melbourne Airport', fullName: 'Melbourne Airport', city: 'Melbourne', country: 'Australia', region: 'international' },
  { slug: 'brisbane', iata: 'BNE', name: 'Brisbane Airport', fullName: 'Brisbane Airport', city: 'Brisbane', country: 'Australia', region: 'international' },
  { slug: 'johannesburg', iata: 'JNB', name: 'Johannesburg Airport', fullName: 'O.R. Tambo International Airport', city: 'Johannesburg', country: 'South Africa', region: 'international' },
  { slug: 'cape-town', iata: 'CPT', name: 'Cape Town Airport', fullName: 'Cape Town International Airport', city: 'Cape Town', country: 'South Africa', region: 'international' },
  { slug: 'lisbon', iata: 'LIS', name: 'Lisbon Airport', fullName: 'Humberto Delgado Airport', city: 'Lisbon', country: 'Portugal', region: 'international' },
  { slug: 'barcelona', iata: 'BCN', name: 'Barcelona Airport', fullName: 'Josep Tarradellas Barcelona-El Prat Airport', city: 'Barcelona', country: 'Spain', region: 'international' },
  { slug: 'doha', iata: 'DOH', name: 'Doha Airport', fullName: 'Hamad International Airport', city: 'Doha', country: 'Qatar', region: 'international' },
  { slug: 'abu-dhabi', iata: 'AUH', name: 'Abu Dhabi Airport', fullName: 'Zayed International Airport', city: 'Abu Dhabi', country: 'UAE', region: 'international' },
  { slug: 'riyadh', iata: 'RUH', name: 'Riyadh Airport', fullName: 'King Khalid International Airport', city: 'Riyadh', country: 'Saudi Arabia', region: 'international' },
  { slug: 'kuwait-city', iata: 'KWI', name: 'Kuwait Airport', fullName: 'Kuwait International Airport', city: 'Kuwait City', country: 'Kuwait', region: 'international' },
  { slug: 'taipei', iata: 'TPE', name: 'Taipei Airport', fullName: 'Taoyuan International Airport', city: 'Taipei', country: 'Taiwan', region: 'international' },
  { slug: 'manila', iata: 'MNL', name: 'Manila Airport', fullName: 'Ninoy Aquino International Airport', city: 'Manila', country: 'Philippines', region: 'international' },
  { slug: 'ho-chi-minh-city', iata: 'SGN', name: 'Ho Chi Minh City Airport', fullName: 'Tan Son Nhat International Airport', city: 'Ho Chi Minh City', country: 'Vietnam', region: 'international' },
  { slug: 'bali', iata: 'DPS', name: 'Bali Airport', fullName: 'Ngurah Rai International Airport', city: 'Bali', country: 'Indonesia', region: 'international' },
  { slug: 'geneva', iata: 'GVA', name: 'Geneva Airport', fullName: 'Geneva Airport', city: 'Geneva', country: 'Switzerland', region: 'international' },
  { slug: 'helsinki', iata: 'HEL', name: 'Helsinki Airport', fullName: 'Helsinki-Vantaa Airport', city: 'Helsinki', country: 'Finland', region: 'international' },
  { slug: 'oslo', iata: 'OSL', name: 'Oslo Airport', fullName: 'Oslo Gardermoen Airport', city: 'Oslo', country: 'Norway', region: 'international' }
];

let addedCount = 0;
let additions = [];

for (const a of newAirports) {
  if (content.includes("slug: '" + a.slug + "'")) {
    console.log("Skipping " + a.slug + ", already exists.");
    continue;
  }
  
  const obj = "  {\n" +
    "    slug: '" + a.slug + "',\n" +
    "    iata: '" + a.iata + "',\n" +
    "    name: '" + a.name + "',\n" +
    "    fullName: '" + a.fullName + "',\n" +
    "    city: '" + a.city + "',\n" +
    "    country: '" + a.country + "',\n" +
    "    region: '" + a.region + "',\n" +
    "    phone: '',\n" +
    "    email: '',\n" +
    "    holdDays: 60,\n" +
    "    description: 'Lost something at " + a.name + " (" + a.iata + ")? ParcelGo Global retrieves your lost item from " + a.fullName + " and delivers it worldwide.',\n" +
    "    metaTitle: '" + a.name + " Lost & Found | " + a.iata + " Recovery & Delivery | ParcelGo Global',\n" +
    "    metaDesc: 'Lost an item at " + a.name + " (" + a.iata + ")? ParcelGo Global collects it and delivers it worldwide. 24/7 WhatsApp support.',\n" +
    "    canonical: 'https://www.parcelgoglobal.com/airports/" + a.slug + "',\n" +
    "    commonItems: ['Passports', 'Electronics', 'Bags', 'Documents', 'Wallets', 'Travel accessories'],\n" +
    "    faqs: [\n" +
    "      { q: 'How do I recover a lost item from " + a.name + "?', a: 'Contact " + a.iata + " Lost & Found. ParcelGo Global can collect and ship it worldwide — WhatsApp +91 89763 23555.' },\n" +
    "    ],\n" +
    "    schema: { serviceId: 'https://www.parcelgoglobal.com/airports/" + a.slug + "#service', serviceName: '" + a.name + " Lost Item Recovery', areaServed: [{ type: 'City', name: '" + a.city + "' }, { type: 'Country', name: '" + a.country + "' }] },\n" +
    "  },";
  
  additions.push(obj);
  addedCount++;
}

if (addedCount > 0) {
  const insertionPoint = content.lastIndexOf('];');
  if (insertionPoint !== -1) {
    const before = content.substring(0, insertionPoint);
    const after = content.substring(insertionPoint);
    
    const newContent = before + additions.join('\\n') + '\\n' + after;
    fs.writeFileSync(targetFile, newContent);
    console.log("Successfully added " + addedCount + " airports to data/airports.ts");
  } else {
    console.log('Error: Could not find "];" in data/airports.ts');
  }
} else {
  console.log('No new airports to add.');
}
