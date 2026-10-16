const fs = require('fs');
const { execSync } = require('child_process');
const path = require('path');

const htmlContent = `<!DOCTYPE html>
<html lang="en">
<head>
<meta charset="UTF-8">
<title>ParcelGo Global - Top 100 Airports SEO Execution & Performance Report</title>
<style>
  @import url('https://fonts.googleapis.com/css2?family=Inter:wght@400;500;600;700;800&family=Poppins:wght@600;700;800&display=swap');

  @page {
    size: A4;
    margin: 10mm 10mm 10mm 10mm;
  }

  * {
    box-sizing: border-box;
    margin: 0;
    padding: 0;
  }

  body {
    font-family: 'Inter', -apple-system, BlinkMacSystemFont, sans-serif;
    color: #1e293b;
    background: #ffffff;
    font-size: 9.8px;
    line-height: 1.48;
    -webkit-print-color-adjust: exact;
    print-color-adjust: exact;
  }

  .header {
    background: linear-gradient(135deg, #0f172a 0%, #1e3a8a 50%, #2563eb 100%);
    color: white;
    padding: 16px 20px;
    border-radius: 12px;
    margin-bottom: 12px;
    display: flex;
    justify-content: space-between;
    align-items: center;
  }

  .header h1 {
    font-family: 'Poppins', sans-serif;
    font-size: 19px;
    font-weight: 700;
    letter-spacing: -0.5px;
    margin-bottom: 3px;
  }

  .header .subtitle {
    color: #93c5fd;
    font-size: 10.5px;
    font-weight: 500;
  }

  .header-badge {
    background: rgba(255, 255, 255, 0.15);
    border: 1px solid rgba(255, 255, 255, 0.3);
    padding: 6px 14px;
    border-radius: 8px;
    font-size: 9px;
    font-weight: 700;
    text-transform: uppercase;
    letter-spacing: 0.5px;
    color: #38bdf8;
    text-align: right;
    line-height: 1.4;
  }

  .meta-grid {
    display: grid;
    grid-template-columns: repeat(4, 1fr);
    gap: 8px;
    margin-bottom: 12px;
  }

  .meta-card {
    background: #f8fafc;
    border: 1px solid #e2e8f0;
    padding: 8px 12px;
    border-radius: 8px;
  }

  .meta-card .label {
    font-size: 8.5px;
    text-transform: uppercase;
    color: #64748b;
    font-weight: 700;
    letter-spacing: 0.5px;
    margin-bottom: 1px;
  }

  .meta-card .val {
    font-size: 15px;
    font-weight: 800;
    color: #0f172a;
    font-family: 'Poppins', sans-serif;
  }

  .meta-card .sub {
    font-size: 8.5px;
    color: #10b981;
    font-weight: 600;
  }

  h2 {
    font-family: 'Poppins', sans-serif;
    font-size: 12.5px;
    font-weight: 700;
    color: #0f172a;
    margin: 10px 0 5px 0;
    padding-bottom: 3px;
    border-bottom: 2px solid #e2e8f0;
    display: flex;
    align-items: center;
    gap: 6px;
  }

  h2::before {
    content: '';
    display: inline-block;
    width: 5px;
    height: 12px;
    background: #2563eb;
    border-radius: 2px;
  }

  p {
    margin-bottom: 6px;
    color: #334155;
    line-height: 1.5;
  }

  table {
    width: 100%;
    border-collapse: collapse;
    margin: 6px 0 10px 0;
    font-size: 9px;
  }

  th {
    background: #f1f5f9;
    color: #0f172a;
    font-weight: 700;
    text-align: left;
    padding: 5px 8px;
    border: 1px solid #cbd5e1;
    font-size: 8.5px;
    text-transform: uppercase;
    letter-spacing: 0.3px;
  }

  td {
    padding: 4.5px 8px;
    border: 1px solid #e2e8f0;
    color: #334155;
  }

  tr:nth-child(even) {
    background: #f8fafc;
  }

  .pill {
    display: inline-block;
    padding: 2px 6px;
    border-radius: 999px;
    font-weight: 700;
    font-size: 8px;
  }

  .pill-green {
    background: #dcfce7;
    color: #15803d;
    border: 1px solid #86efac;
  }

  .pill-blue {
    background: #dbeafe;
    color: #1d4ed8;
    border: 1px solid #93c5fd;
  }

  .badge-iata {
    font-family: monospace;
    font-weight: 700;
    background: #e0f2fe;
    color: #0369a1;
    padding: 1px 4px;
    border-radius: 4px;
  }

  .page-break {
    page-break-after: always;
    break-after: page;
  }

  .grid-2 {
    display: grid;
    grid-template-columns: 1fr 1fr;
    gap: 10px;
    margin-bottom: 10px;
  }

  .box-highlight {
    background: #f0fdf4;
    border: 1px solid #bbf7d0;
    border-radius: 8px;
    padding: 8px 12px;
    margin: 8px 0;
    font-size: 9.5px;
  }

  .box-highlight strong {
    color: #166534;
  }

  .footer {
    margin-top: 12px;
    padding-top: 8px;
    border-top: 1px solid #e2e8f0;
    display: flex;
    justify-content: space-between;
    font-size: 8px;
    color: #94a3b8;
  }
</style>
</head>
<body>

  <!-- HEADER (PAGE 1) -->
  <div class="header">
    <div>
      <h1>ParcelGo Global</h1>
      <div class="subtitle">Top 100 Airports SEO Milestone & Search Performance Report</div>
    </div>
    <div class="header-badge">
      Status: 100% Deployed & Live<br>
      Date: 15 Oct 2026
    </div>
  </div>

  <!-- KPI CARDS -->
  <div class="meta-grid">
    <div class="meta-card">
      <div class="label">Live Airport Hubs</div>
      <div class="val">100 / 100</div>
      <div class="sub">100% Milestone Achieved</div>
    </div>
    <div class="meta-card">
      <div class="label">Weekly Impressions</div>
      <div class="val">3,948</div>
      <div class="sub">Google Search Console</div>
    </div>
    <div class="meta-card">
      <div class="label">Peak Airport CTR</div>
      <div class="val">20.0%</div>
      <div class="sub">Zurich Airport (ZRH)</div>
    </div>
    <div class="meta-card">
      <div class="label">Production Build</div>
      <div class="val">189 Pages</div>
      <div class="sub">Next.js Turbopack SSG Passed</div>
    </div>
  </div>

  <h2>1. Executive Summary & Production Release Sign-Off</h2>
  <p>
    As of <strong>15 Oct 2026</strong>, ParcelGo Global has completed the rollout of its worldwide <strong>Top 100 International Airport Lost & Found Network</strong>. By expanding from 73 to 100 high-traffic transit hubs, ParcelGo solidifies its search authority across the globe.
  </p>
  <div class="box-highlight">
    <strong>Release Summary (15 Oct 2026):</strong> The final 27 high-priority international airports (Batches 2 & 3) have been fully engineered and deployed to production on <code>www.parcelgoglobal.com</code>. Every page features localized metadata, verified airport lost & found contacts, and rich JSON-LD schema (Service, LocalBusiness, BreadcrumbList, and FAQPage). All 100 landing pages are statically pre-rendered (SSG) and fully indexed in <code>sitemap-0.xml</code>.
  </div>

  <h2>2. Google Search Console Performance Audit (Audit Date: 15 Oct 2026)</h2>
  <p>
    An audit of the Google Search Console performance data (report dated 15 Oct 2026) demonstrates that Airport Recovery Pages represent the highest-intent, highest-converting organic channel for ParcelGo Global.
  </p>

  <table>
    <thead>
      <tr>
        <th>Site Section</th>
        <th>Pages With Impressions</th>
        <th>Total Clicks</th>
        <th>Total Impressions</th>
        <th>Avg. Position</th>
        <th>Strategic Value</th>
      </tr>
    </thead>
    <tbody>
      <tr>
        <td><strong>Airport Recovery Hubs</strong></td>
        <td><strong>40 Active Pages</strong></td>
        <td><strong>18 Clicks</strong></td>
        <td><strong>1,030 Imp</strong></td>
        <td><strong>8.4 (Page 1)</strong></td>
        <td><span class="pill pill-green">High Intent / Direct Conversions</span></td>
      </tr>
      <tr>
        <td><strong>Blog Guides & Articles</strong></td>
        <td>33 Active Pages</td>
        <td>13 Clicks</td>
        <td>2,825 Imp</td>
        <td>11.2</td>
        <td><span class="pill pill-blue">Top-of-Funnel / Awareness</span></td>
      </tr>
      <tr>
        <td><strong>Homepage & Brand</strong></td>
        <td>1 Page</td>
        <td>6 Clicks</td>
        <td>63 Imp</td>
        <td>7.1</td>
        <td><span class="pill pill-green">9.52% High CTR</span></td>
      </tr>
    </tbody>
  </table>

  <h2>3. Top Converting Airport Landing Pages (GSC Production Data)</h2>
  <table>
    <thead>
      <tr>
        <th>Airport Landing Page</th>
        <th>IATA</th>
        <th>Country</th>
        <th>Clicks</th>
        <th>Impressions</th>
        <th>CTR</th>
        <th>Avg Position</th>
      </tr>
    </thead>
    <tbody>
      <tr>
        <td><strong>Ho Chi Minh City (Tan Son Nhat)</strong></td>
        <td><span class="badge-iata">SGN</span></td>
        <td>Vietnam</td>
        <td>4</td>
        <td>41</td>
        <td><strong>9.76%</strong></td>
        <td><strong>6.0</strong></td>
      </tr>
      <tr>
        <td><strong>Paris Charles de Gaulle</strong></td>
        <td><span class="badge-iata">CDG</span></td>
        <td>France</td>
        <td>3</td>
        <td>43</td>
        <td><strong>6.98%</strong></td>
        <td>10.8</td>
      </tr>
      <tr>
        <td><strong>Delhi Indira Gandhi</strong></td>
        <td><span class="badge-iata">DEL</span></td>
        <td>India</td>
        <td>2</td>
        <td>45</td>
        <td>4.44%</td>
        <td><strong>8.3</strong></td>
      </tr>
      <tr>
        <td><strong>Guangzhou Baiyun</strong></td>
        <td><span class="badge-iata">CAN</span></td>
        <td>China</td>
        <td>2</td>
        <td>17</td>
        <td><strong>11.76%</strong></td>
        <td><strong>8.2</strong></td>
      </tr>
      <tr>
        <td><strong>Hong Kong International</strong></td>
        <td><span class="badge-iata">HKG</span></td>
        <td>Hong Kong</td>
        <td>1</td>
        <td>83</td>
        <td>1.20%</td>
        <td>10.1</td>
      </tr>
      <tr>
        <td><strong>Mumbai Chhatrapati Shivaji</strong></td>
        <td><span class="badge-iata">BOM</span></td>
        <td>India</td>
        <td>1</td>
        <td>55</td>
        <td>1.82%</td>
        <td>9.1</td>
      </tr>
      <tr>
        <td><strong>Munich Airport</strong></td>
        <td><span class="badge-iata">MUC</span></td>
        <td>Germany</td>
        <td>1</td>
        <td>31</td>
        <td>3.23%</td>
        <td><strong>7.3</strong></td>
      </tr>
      <tr>
        <td><strong>Jakarta Soekarno-Hatta</strong></td>
        <td><span class="badge-iata">CGK</span></td>
        <td>Indonesia</td>
        <td>1</td>
        <td>22</td>
        <td>4.55%</td>
        <td><strong>8.6</strong></td>
      </tr>
      <tr>
        <td><strong>Shanghai Pudong</strong></td>
        <td><span class="badge-iata">PVG</span></td>
        <td>China</td>
        <td>1</td>
        <td>13</td>
        <td><strong>7.69%</strong></td>
        <td><strong>7.9</strong></td>
      </tr>
      <tr>
        <td><strong>Zurich Airport</strong></td>
        <td><span class="badge-iata">ZRH</span></td>
        <td>Switzerland</td>
        <td>1</td>
        <td>5</td>
        <td><strong>20.00%</strong></td>
        <td><strong>5.8</strong></td>
      </tr>
    </tbody>
  </table>

  <div class="footer">
    <div>ParcelGo Global Logistics Ltd. • Executive SEO Performance Report • Date: 15 Oct 2026</div>
    <div>Page 1 of 2</div>
  </div>

  <div class="page-break"></div>

  <!-- HEADER (PAGE 2) -->
  <div class="header">
    <div>
      <h1>ParcelGo Global</h1>
      <div class="subtitle">Complete Top 100 Hub Architecture & Deployment Audit</div>
    </div>
    <div class="header-badge">
      Phase 2: Completed<br>
      Date: 15 Oct 2026
    </div>
  </div>

  <h2>4. The 27 Newly Deployed Hubs (Completing the 100 Milestone)</h2>
  <div class="grid-2">
    <div>
      <p style="font-weight: 700; color: #1e3a8a; margin-bottom: 3px;">South America & Latin America (6 Hubs):</p>
      <ul style="padding-left: 14px; font-size: 8.8px; line-height: 1.45; color: #475569;">
        <li><strong>Buenos Aires Ezeiza</strong> (<span class="badge-iata">EZE</span>) - Argentina</li>
        <li><strong>Santiago Merino Benítez</strong> (<span class="badge-iata">SCL</span>) - Chile</li>
        <li><strong>Lima Jorge Chávez</strong> (<span class="badge-iata">LIM</span>) - Peru</li>
        <li><strong>Rio de Janeiro Galeão</strong> (<span class="badge-iata">GIG</span>) - Brazil</li>
        <li><strong>Panama City Tocumen</strong> (<span class="badge-iata">PTY</span>) - Panama</li>
        <li><strong>Cancun International</strong> (<span class="badge-iata">CUN</span>) - Mexico</li>
      </ul>

      <p style="font-weight: 700; color: #1e3a8a; margin-top: 6px; margin-bottom: 3px;">Strategic European Hubs (9 Hubs):</p>
      <ul style="padding-left: 14px; font-size: 8.8px; line-height: 1.45; color: #475569;">
        <li><strong>Milan Malpensa</strong> (<span class="badge-iata">MXP</span>) - Italy</li>
        <li><strong>Brussels Zaventem</strong> (<span class="badge-iata">BRU</span>) - Belgium</li>
        <li><strong>Stockholm Arlanda</strong> (<span class="badge-iata">ARN</span>) - Sweden</li>
        <li><strong>Athens Eleftherios</strong> (<span class="badge-iata">ATH</span>) - Greece</li>
        <li><strong>Manchester Airport</strong> (<span class="badge-iata">MAN</span>) - UK</li>
        <li><strong>Edinburgh Airport</strong> (<span class="badge-iata">EDI</span>) - UK</li>
        <li><strong>Prague Václav Havel</strong> (<span class="badge-iata">PRG</span>) - Czechia</li>
        <li><strong>Warsaw Chopin</strong> (<span class="badge-iata">WAW</span>) - Poland</li>
        <li><strong>Budapest Ferenc Liszt</strong> (<span class="badge-iata">BUD</span>) - Hungary</li>
      </ul>
    </div>

    <div>
      <p style="font-weight: 700; color: #1e3a8a; margin-bottom: 3px;">North American Transcontinental (6 Hubs):</p>
      <ul style="padding-left: 14px; font-size: 8.8px; line-height: 1.45; color: #475569;">
        <li><strong>Boston Logan</strong> (<span class="badge-iata">BOS</span>) - USA</li>
        <li><strong>Minneapolis-St Paul</strong> (<span class="badge-iata">MSP</span>) - USA</li>
        <li><strong>Detroit Metropolitan</strong> (<span class="badge-iata">DTW</span>) - USA</li>
        <li><strong>Philadelphia International</strong> (<span class="badge-iata">PHL</span>) - USA</li>
        <li><strong>Salt Lake City</strong> (<span class="badge-iata">SLC</span>) - USA</li>
        <li><strong>Calgary International</strong> (<span class="badge-iata">YYC</span>) - Canada</li>
      </ul>

      <p style="font-weight: 700; color: #1e3a8a; margin-top: 6px; margin-bottom: 3px;">APAC, Middle East & Africa (6 Hubs):</p>
      <ul style="padding-left: 14px; font-size: 8.8px; line-height: 1.45; color: #475569;">
        <li><strong>Auckland Airport</strong> (<span class="badge-iata">AKL</span>) - New Zealand</li>
        <li><strong>Perth Airport</strong> (<span class="badge-iata">PER</span>) - Australia</li>
        <li><strong>Jeddah King Abdulaziz</strong> (<span class="badge-iata">JED</span>) - Saudi Arabia</li>
        <li><strong>Muscat International</strong> (<span class="badge-iata">MCT</span>) - Oman</li>
        <li><strong>Bahrain International</strong> (<span class="badge-iata">BAH</span>) - Bahrain</li>
        <li><strong>Cairo International</strong> (<span class="badge-iata">CAI</span>) - Egypt</li>
      </ul>
    </div>
  </div>

  <h2>5. Regional Breakdown of All 100 Live Airports</h2>
  <table>
    <thead>
      <tr>
        <th>Geographic Region</th>
        <th>Hub Count</th>
        <th>Key Transit Airports Included</th>
      </tr>
    </thead>
    <tbody>
      <tr>
        <td><strong>Indian Domestic Hubs</strong></td>
        <td><strong>10 Hubs</strong></td>
        <td>Mumbai (BOM), Delhi (DEL), Bangalore (BLR), Hyderabad (HYD), Kolkata (CCU), Chennai (MAA), Goa (GOI), Kochi (COK), Pune (PNQ), Ahmedabad (AMD)</td>
      </tr>
      <tr>
        <td><strong>European Gateway Hubs</strong></td>
        <td><strong>29 Hubs</strong></td>
        <td>London (LHR), Paris (CDG), Frankfurt (FRA), Amsterdam (AMS), Madrid (MAD), Rome (FCO), Munich (MUC), Dublin, Vienna, Zurich, Copenhagen, Lisbon, Barcelona, Milan, Brussels, Stockholm, Athens, Manchester, Edinburgh, Prague, Warsaw, Budapest, Geneva, Helsinki, Oslo, etc.</td>
      </tr>
      <tr>
        <td><strong>North American Hubs</strong></td>
        <td><strong>23 Hubs</strong></td>
        <td>New York (JFK), Newark (EWR), Atlanta (ATL), Los Angeles (LAX), Chicago (ORD), Dallas (DFW), Denver, San Francisco, Miami, Las Vegas, Seattle, Boston, Minneapolis, Detroit, Philadelphia, Salt Lake City, Toronto, Vancouver, Montreal, Calgary, etc.</td>
      </tr>
      <tr>
        <td><strong>Asia-Pacific Network</strong></td>
        <td><strong>19 Hubs</strong></td>
        <td>Singapore (SIN), Hong Kong (HKG), Tokyo Haneda (HND), Narita (NRT), Seoul (ICN), Bangkok (BKK), Kuala Lumpur (KUL), Sydney (SYD), Melbourne (MEL), Brisbane (BNE), Jakarta, Bali, Guangzhou, Shanghai, Taipei, Manila, Ho Chi Minh, Auckland, Perth</td>
      </tr>
      <tr>
        <td><strong>Middle East Transit Hubs</strong></td>
        <td><strong>9 Hubs</strong></td>
        <td>Dubai (DXB), Doha (DOH), Abu Dhabi (AUH), Riyadh (RUH), Kuwait City (KWI), Jeddah (JED), Muscat (MCT), Bahrain (BAH), New Delhi</td>
      </tr>
      <tr>
        <td><strong>Latin America Hubs</strong></td>
        <td><strong>7 Hubs</strong></td>
        <td>Mexico City (MEX), Bogotá (BOG), São Paulo (GRU), Buenos Aires (EZE), Santiago (SCL), Lima (LIM), Rio de Janeiro (GIG), Panama City (PTY), Cancun (CUN)</td>
      </tr>
      <tr>
        <td><strong>African Hubs</strong></td>
        <td><strong>3 Hubs</strong></td>
        <td>Johannesburg (JNB), Cape Town (CPT), Cairo (CAI)</td>
      </tr>
    </tbody>
  </table>

  <h2>6. Technical Verification & Live Deployment Sign-Off</h2>
  <table>
    <thead>
      <tr>
        <th>Audit Requirement</th>
        <th>Target</th>
        <th>Verified Result</th>
        <th>Compliance</th>
      </tr>
    </thead>
    <tbody>
      <tr>
        <td>Total Unique Airports in Codebase</td>
        <td>100 Airports</td>
        <td><strong>Exactly 100 Airports (10 Domestic + 90 Intl)</strong></td>
        <td><span class="pill pill-green">PASSED</span></td>
      </tr>
      <tr>
        <td>Slug & IATA Deduplication</td>
        <td>0 Duplicates</td>
        <td><strong>Duplicate Mumbai Entry Removed (0 Dupes)</strong></td>
        <td><span class="pill pill-green">PASSED</span></td>
      </tr>
      <tr>
        <td>Next.js SSG Turbopack Build</td>
        <td>0 Build Errors</td>
        <td><strong>189 / 189 Static Pages Generated</strong></td>
        <td><span class="pill pill-green">PASSED</span></td>
      </tr>
      <tr>
        <td>XML Sitemap Indexing</td>
        <td>100 Airport URLs</td>
        <td><strong>100 URLs Appended to sitemap-0.xml</strong></td>
        <td><span class="pill pill-green">PASSED</span></td>
      </tr>
      <tr>
        <td>Vercel Production Deployment</td>
        <td>Live on Edge</td>
        <td><strong>Aliased to www.parcelgoglobal.com (HTTP/2 200)</strong></td>
        <td><span class="pill pill-green">PASSED</span></td>
      </tr>
      <tr>
        <td>Structured Data & Schema Graph</td>
        <td>Full Rich Snippets</td>
        <td><strong>Service + LocalBusiness + FAQPage Valid</strong></td>
        <td><span class="pill pill-green">PASSED</span></td>
      </tr>
    </tbody>
  </table>

  <div class="footer">
    <div>ParcelGo Global Logistics Ltd. • All Rights Reserved • Date: 15 Oct 2026</div>
    <div>Page 2 of 2</div>
  </div>

</body>
</html>
`;

const htmlPath = path.join(__dirname, 'report_completed.html');
const pdfPath = path.join(__dirname, 'Top_100_Airports_SEO_Execution_Report_Completed.pdf');
const userDownloadsPdf = '/Users/apple/Downloads/Top_100_Airports_SEO_Execution_Report_Completed.pdf';
const datedPdfPath = '/Users/apple/Downloads/Top_100_Airports_SEO_Execution_Report_15Oct2026.pdf';

fs.writeFileSync(htmlPath, htmlContent);
console.log('Wrote updated HTML template with date: 15 Oct 2026');

const chromePath = '/Applications/Google Chrome.app/Contents/MacOS/Google Chrome';
const cmd = `"${chromePath}" --headless --disable-gpu --no-pdf-header-footer --print-to-pdf="${pdfPath}" "${htmlPath}"`;
console.log('Generating PDF via Headless Chrome...');
execSync(cmd);
console.log('Generated PDF at', pdfPath);

fs.copyFileSync(pdfPath, userDownloadsPdf);
fs.copyFileSync(pdfPath, datedPdfPath);
console.log('Successfully saved PDF reports with date 15 Oct 2026 to:');
console.log(' -', userDownloadsPdf);
console.log(' -', datedPdfPath);
