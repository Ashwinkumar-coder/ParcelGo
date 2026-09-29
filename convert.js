const fs = require('fs');

const htmlContent = fs.readFileSync('philosophy.html', 'utf8');

// Extract body content
const bodyMatch = htmlContent.match(/<body>([\s\S]*?)<\/body>/);
if (!bodyMatch) throw new Error('No body found');
let jsxContent = bodyMatch[1];

// Remove script tag from body
jsxContent = jsxContent.replace(/<script>[\s\S]*?<\/script>/, '');

// Convert class to className
jsxContent = jsxContent.replace(/class="/g, 'className="');

// Fix void tags
const voidTags = ['img', 'br', 'hr', 'path', 'circle', 'line', 'mpath', 'animateMotion'];
voidTags.forEach(tag => {
    const regex = new RegExp(`<(${tag})([^>]*[^\/])>`, 'g');
    jsxContent = jsxContent.replace(regex, `<$1$2 />`);
});

// Fix inline styles
// style="transform:translate(calc(-50% + 0px), calc(-50% + -230px));"
jsxContent = jsxContent.replace(/style="([^"]+)"/g, (match, p1) => {
    const styles = p1.split(';').filter(s => s.trim());
    const styleObj = {};
    styles.forEach(s => {
        let [key, val] = s.split(':');
        if (key && val) {
            key = key.trim().replace(/-([a-z])/g, g => g[1].toUpperCase());
            styleObj[key] = val.trim();
        }
    });
    return `style={${JSON.stringify(styleObj)}}`;
});

// Extract style content
const styleMatch = htmlContent.match(/<style>([\s\S]*?)<\/style>/);
let cssContent = styleMatch ? styleMatch[1] : '';

// Scope generic styles to avoid bleeding
cssContent = cssContent.replace(/html\{/g, '.philosophy-wrapper {');
cssContent = cssContent.replace(/body\{/g, '.philosophy-wrapper {');
cssContent = cssContent.replace(/\na\{/g, '\n.philosophy-wrapper a {');
cssContent = cssContent.replace(/\*\{/g, '.philosophy-wrapper * {');
cssContent = cssContent.replace(/:focus-visible\{/g, '.philosophy-wrapper :focus-visible {');
cssContent = cssContent.replace(/h1,h2,h3\{/g, '.philosophy-wrapper h1, .philosophy-wrapper h2, .philosophy-wrapper h3 {');

// Assemble page.tsx
const pageContent = `
import React from 'react';
import Head from 'next/head';

export const metadata = {
  title: 'ParcelGo — Core Philosophy',
  description: 'Our core philosophy and approach to global logistics.',
};

export default function PhilosophyPage() {
  return (
    <div className="philosophy-wrapper">
      <style dangerouslySetInnerHTML={{ __html: \`
        ${cssContent}
      \`}} />
      ${jsxContent}
    </div>
  );
}
`;

fs.mkdirSync('app/(site)/about/philosophy', { recursive: true });
fs.writeFileSync('app/(site)/about/philosophy/page.tsx', pageContent);
console.log('Successfully generated app/(site)/about/philosophy/page.tsx');
