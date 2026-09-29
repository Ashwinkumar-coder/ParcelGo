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

  // Currently, the file has:
  // <div dangerouslySetInnerHTML={{ __html: ` ... <section id="book" style={{ ... }}> ... <RazorpayBookingForm /> ... </section> <section id="faq"> ... ` }} />
  // We need to change it to:
  // <div dangerouslySetInnerHTML={{ __html: ` ... ` }} />
  // <section id="book" ...> ... <RazorpayBookingForm /> ... </section>
  // <div dangerouslySetInnerHTML={{ __html: ` <section id="faq"> ... ` }} />

  // Regex to extract the injected book section, breaking the dangerous HTML
  const regex = /(<section id="book"[\s\S]*?<RazorpayBookingForm \/>\n\s*<\/div>\n\s*<\/section>)/;
  
  if (regex.test(content) && content.includes('<div dangerouslySetInnerHTML={{ __html: `')) {
     content = content.replace(regex, "\` }} />\n      $1\n      <div dangerouslySetInnerHTML={{ __html: \`");
     
     // Also, we need to fix the style attribute inside the book section since it's now React, it should use proper React style props.
     // But wait! The book section I injected actually uses React syntax already! 
     // `style={{ padding: '60px 0', background: '#f4f7fb' }}` and `className="wrap"`
     // It was previously failing precisely because it was inside a template literal. Now it will be valid React code.
     
     fs.writeFileSync(file, content);
  }
}
console.log('Fixed React component rendering in all 10 pages.');
