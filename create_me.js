const fs = require('fs');
const path = require('path');

const sourceFile = path.join(__dirname, 'parcelgo-gcc-pricing-booking-v10', 'index.html');
const targetDir = path.join(__dirname, 'app', 'me');
const targetFile = path.join(targetDir, 'page.tsx');

if (!fs.existsSync(targetDir)) {
  fs.mkdirSync(targetDir, { recursive: true });
}

let html = fs.readFileSync(sourceFile, 'utf8');

// Extract CSS
const cssMatch = html.match(/<style>([\s\S]*?)<\/style>/);
const css = cssMatch ? cssMatch[1] : '';

// Extract HTML body content (everything between <body> and <script>)
const bodyMatch = html.match(/<body>([\s\S]*?)<script>/);
let bodyContent = bodyMatch ? bodyMatch[1] : '';

// Remove the static booking form and replace with React component
const formRegex = /<form id="bookingForm"[\s\S]*?<\/form>/;
bodyContent = bodyContent.replace(formRegex, '<RazorpayBookingForm />');

// Remove the inline script for currency switching in the hero since that needs to be React
// For the hero booking, we can leave it as static HTML for now, or just let it be. 
// Actually, the client wants the booking form to work, the hero has a small booking widget that scrolls down to the main form.
// I'll fix the button in the hero to just scroll down.
bodyContent = bodyContent.replace(/onclick="[^"]*"/g, '');

const reactCode = `import type { Metadata } from 'next';
import RazorpayBookingForm from '@/components/RazorpayBookingForm';

export const metadata: Metadata = {
  title: 'Excess Baggage Shipping to India from Middle East | ParcelGo',
  description: "Flying home from the Gulf? Don't pay heavy airline excess baggage fees. Safely send gifts, shopping & extra luggage separately with door delivery pan-India.",
};

export default function MiddleEastPage() {
  return (
    <>
      <style dangerouslySetInnerHTML={{ __html: \`${css.replace(/`/g, '\\`')}\` }} />
      <div dangerouslySetInnerHTML={{ __html: \`
        ${bodyContent.split('<RazorpayBookingForm />')[0].replace(/`/g, '\\`')}
      \` }} />
      <RazorpayBookingForm />
      <div dangerouslySetInnerHTML={{ __html: \`
        ${bodyContent.split('<RazorpayBookingForm />')[1].replace(/`/g, '\\`')}
      \` }} />
    </>
  );
}
`;

fs.writeFileSync(targetFile, reactCode);
console.log('Successfully created app/me/page.tsx');
