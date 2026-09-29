const fs = require('fs');
const path = require('path');

const slugs = [
  "abu-dhabi-to-india-diwali-luggage",
  "riyadh-to-india-diwali-luggage",
  "jeddah-to-india-diwali-luggage",
  "muscat-to-india-diwali-luggage",
  "kuwait-city-to-india-diwali-luggage",
  "manama-bahrain-to-india-diwali-luggage",
  "dammam-to-india-diwali-luggage",
  "sharjah-to-india-diwali-luggage",
  "ajman-to-india-diwali-luggage",
  "al-ain-to-india-diwali-luggage"
];

for (const slug of slugs) {
  const file = path.join(__dirname, 'app/nobag', slug, 'page.tsx');
  if (!fs.existsSync(file)) continue;

  let content = fs.readFileSync(file, 'utf8');

  // 1. Update Title and Description in metadata
  content = content.replace(/title:\s*'.*?'/g, "title: 'Excess Baggage Shipping to India from Middle East | ParcelGo'");
  content = content.replace(/description:\s*'.*?'/g, "description: \"Flying home from the Gulf? Don't pay heavy airline excess baggage fees. Safely send gifts, shopping & extra luggage separately with door delivery pan-India.\"");

  // Also update openGraph and twitter titles/descriptions
  content = content.replace(/title:\s*".*?"/g, "title: 'Excess Baggage Shipping to India from Middle East | ParcelGo'");
  content = content.replace(/description:\s*".*?"/g, "description: \"Flying home from the Gulf? Don't pay heavy airline excess baggage fees. Safely send gifts, shopping & extra luggage separately with door delivery pan-India.\"");

  // 2. Add import statement
  if (!content.includes('RazorpayBookingForm')) {
    content = content.replace(/(import type { Metadata } from 'next')/, "$1\nimport RazorpayBookingForm from '@/components/RazorpayBookingForm';");
  }

  // 3. Inject the RazorpayBookingForm component before the FAQ section
  if (!content.includes('<RazorpayBookingForm />')) {
    content = content.replace(/(<section id="faq">)/, `
<section id="book" style={{ padding: '60px 0', background: '#f4f7fb' }}>
  <div className="wrap">
    <div className="head" style={{ maxWidth: '850px', marginBottom: '40px' }}>
      <div className="kicker" style={{ color: '#0e4fa8', marginBottom: '10px', fontSize: '12px', fontWeight: 900, letterSpacing: '.15em', textTransform: 'uppercase' }}>BOOK YOUR SHIPMENT</div>
      <h2 style={{ color: '#071d49', fontSize: 'clamp(31px,4vw,48px)', lineHeight: 1.12, letterSpacing: '-.035em', margin: '0 0 16px' }}>Ready to travel lighter?</h2>
      <p className="lead" style={{ fontSize: '19px', color: '#475467', margin: 0 }}>Tell us about your journey and the baggage you want to send. Choose between USD and INR to complete your booking.</p>
    </div>
    <RazorpayBookingForm />
  </div>
</section>
$1`);
  }

  fs.writeFileSync(file, content);
}
console.log('Successfully updated 10 pages with SEO metadata and RazorpayBookingForm.');
