const fs = require('fs');
const path = require('path');

const pages = [
  { city: 'Abu Dhabi', slug: 'abu-dhabi-to-india-diwali-luggage', airport: 'Zayed International Airport (AUH)' },
  { city: 'Riyadh', slug: 'riyadh-to-india-diwali-luggage', airport: 'King Khalid International Airport (RUH)' },
  { city: 'Jeddah', slug: 'jeddah-to-india-diwali-luggage', airport: 'King Abdulaziz International Airport (JED)' },
  { city: 'Muscat', slug: 'muscat-to-india-diwali-luggage', airport: 'Muscat International Airport (MCT)' },
  { city: 'Kuwait City', slug: 'kuwait-city-to-india-diwali-luggage', airport: 'Kuwait International Airport (KWI)' },
  { city: 'Manama, Bahrain', slug: 'manama-bahrain-to-india-diwali-luggage', airport: 'Bahrain International Airport (BAH)' },
  { city: 'Dammam', slug: 'dammam-to-india-diwali-luggage', airport: 'King Fahd International Airport (DMM)' },
  { city: 'Sharjah', slug: 'sharjah-to-india-diwali-luggage', airport: 'Sharjah International Airport (SHJ)' },
  { city: 'Ajman', slug: 'ajman-to-india-diwali-luggage', airport: 'the airport' },
  { city: 'Al Ain', slug: 'al-ain-to-india-diwali-luggage', airport: 'Al Ain International Airport (AAN)' }
];

const templatePath = path.join(__dirname, 'app/nobag/dubai-to-india-diwali-luggage/page.tsx');
let template = fs.readFileSync(templatePath, 'utf8');

// The dubai template has errors, let's fix them before replacing
template = template.replace(/Dubai International Airport \(DXB\) \(BHX\)/g, 'Dubai International Airport (DXB)');
template = template.replace(/LONDON → INDIA/g, 'DUBAI → INDIA');
template = template.replace(/Flying from London to India/g, 'Flying from Dubai to India');
template = template.replace(/London travellers/g, 'Dubai travellers');
template = template.replace(/London to India luggage/g, 'Dubai to India luggage');
template = template.replace(/London to India for Diwali/g, 'Dubai to India for Diwali');
template = template.replace(/UK purchases/g, 'UAE purchases');

for (const p of pages) {
  let content = template;
  
  // Handle image path first before replacing "dubai-to-india-diwali-luggage" broadly
  content = content.replace(/\/nobag\/dubai-to-india-diwali-luggage\/assets/g, `/nobag/${p.slug}/assets`);
  
  // Replace url paths
  content = content.replace(/dubai-to-india-diwali-luggage/g, p.slug);

  // Component name
  content = content.replace(/DubaiToIndia/g, p.city.replace(/[^a-zA-Z]/g, '') + 'ToIndia');
  
  // Replace Dubai with the city name
  content = content.replace(/Dubai International Airport \(DXB\)/g, p.airport);
  content = content.replace(/Dubai/g, p.city);
  content = content.replace(/DUBAI/g, p.city.toUpperCase());
  
  // Specific tweaks
  if (p.city === 'Riyadh' || p.city === 'Jeddah' || p.city === 'Dammam') {
     content = content.replace(/UAE purchases/g, 'Saudi purchases');
     content = content.replace(/the UAE and the wider Gulf region/g, 'Saudi Arabia and the wider Gulf region');
     content = content.replace(/the Saudi Arabia/g, 'Saudi Arabia'); // fix grammar if it was "the UAE" -> "the Saudi Arabia"
     content = content.replace(/UAE India-bound/g, 'Saudi Arabia India-bound');
  } else if (p.city === 'Muscat') {
     content = content.replace(/UAE purchases/g, 'Oman purchases');
     content = content.replace(/the UAE and the wider Gulf region/g, 'Oman and the wider Gulf region');
     content = content.replace(/the Oman/g, 'Oman');
     content = content.replace(/UAE India-bound/g, 'Oman India-bound');
  } else if (p.city === 'Kuwait City') {
     content = content.replace(/UAE purchases/g, 'Kuwait purchases');
     content = content.replace(/the UAE and the wider Gulf region/g, 'Kuwait and the wider Gulf region');
     content = content.replace(/the Kuwait/g, 'Kuwait');
     content = content.replace(/UAE India-bound/g, 'Kuwait India-bound');
  } else if (p.city === 'Manama, Bahrain') {
     content = content.replace(/UAE purchases/g, 'Bahrain purchases');
     content = content.replace(/the UAE and the wider Gulf region/g, 'Bahrain and the wider Gulf region');
     content = content.replace(/the Bahrain/g, 'Bahrain');
     content = content.replace(/UAE India-bound/g, 'Bahrain India-bound');
  }

  const dir = path.join(__dirname, 'app/nobag', p.slug);
  if (!fs.existsSync(dir)) {
    fs.mkdirSync(dir, { recursive: true });
  }
  
  fs.writeFileSync(path.join(dir, 'page.tsx'), content);
  
  // Copy images directory if exists
  const assetsDir = path.join(__dirname, 'app/nobag/dubai-to-india-diwali-luggage/assets');
  if (fs.existsSync(assetsDir)) {
     const newAssetsDir = path.join(dir, 'assets');
     if (!fs.existsSync(newAssetsDir)) fs.mkdirSync(newAssetsDir, { recursive: true });
     const files = fs.readdirSync(assetsDir);
     for (const f of files) {
        fs.copyFileSync(path.join(assetsDir, f), path.join(newAssetsDir, f));
     }
  }
}

console.log('Pages generated successfully!');
