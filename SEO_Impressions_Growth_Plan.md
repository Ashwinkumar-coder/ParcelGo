# ParcelGo Global — SEO Impressions & Traffic Growth Plan
**Based on Google Search Console Data (Nov 15 – Dec 12, 2026 | Last 28 Days)**

---

## 1. Executive Summary & Current Baseline

| Metric | Value | Key Takeaway |
| :--- | :--- | :--- |
| **Total Impressions** | **80,516** | Growing trend: started at 1,733/day (Nov 15) → 2,901/day (Dec 12) (+67% growth) |
| **Total Clicks** | **1,105** | Heavily concentrated in 2–3 blog/airport pages |
| **Average CTR** | **1.37%** | Very low despite decent rankings; huge opportunity in title/meta optimization |
| **Average Position** | **10.54** | Sitting right on the Page 1 / Page 2 boundary (positions 8–12) |
| **Mobile vs Desktop** | **66.4% Mobile** (53,452 imp, 0.87% CTR, Pos 9.68) vs **33.0% Desktop** (26,595 imp, 2.39% CTR, Pos 12.07) | Mobile drives 2x the impressions but has nearly **3x lower CTR** than Desktop |
| **Top Markets** | **India** (20,404 imp), **US** (16,675 imp), **UK** (5,363 imp), **Canada** (3,850 imp), **Australia** (1,842 imp) | Strong English-speaking & Indian diaspora demand; US & India have <1.2% CTR |

### Core Diagnosis
1. **Page 1–2 Boundary Bottleneck:** Your average position is **10.54**. Moving keywords from positions **8–15** into **1–5** will multiply impressions (more searches trigger Page 1 results) and dramatically lift CTR.
2. **Massive Impression-to-Click Leakage:** Queries like `british airways lost baggage` (5,398 impressions, pos 6.19, **0 clicks**) and `lost and found pune` (1,253 impressions, pos 7.78, **0 clicks**) show you are ranking on Page 1 but failing to capture clicks or rich snippets.
3. **Rich Results Are Almost Non-Existent:** Only **32 impressions** for Review snippets and **7** for Translated results in 28 days. No FAQ, HowTo, or Breadcrumb schema is driving SERP real estate.

---

## 2. High-Priority Opportunities to Increase Impressions

### A. Push "Striking Distance" Keywords (Positions 8–25) to Top 5
Moving a page from position 10–14 to position 3–5 typically increases impressions by **2x–4x** (due to higher visibility across devices/locations and related long-tail queries).

**Top Striking-Distance Targets:**
| Query | Impressions | Position | Action |
| :--- | :---: | :---: | :--- |
| `yvr lost and found` | 665 | 9.10 | Expand `/airports/vancouver` (or create dedicated guide) with terminal-specific desk hours, phone numbers, and ParcelGo pickup CTA. |
| `changi airport lost and found` | 570 | 11.71 | Optimize `/blog/changi-airport-lost-and-found-terminal-guide` (already getting 3,632 total imp at pos 11.23) — add T1–T4 table & internal links. |
| `frankfurt airport lost and found` | 400 | 9.46 | Strengthen Frankfurt airport page with German/English terminology (`Fundbüro`), Terminal 1 & 2 details. |
| `schiphol lost and found` | 338 | 10.88 | Cross-link `/blog/amsterdam-schiphol-lost-and-found-guide` (226 clicks) with `/airports/amsterdam-schiphol`. |
| `hong kong airport lost and found` | 301 | 9.12 | Improve `/airports/hong-kong` (1,652 imp, pos 8.88) with baggage claim & HKIA lost property form links. |
| `calgary airport lost and found` (`yyc`) | 268 + 234 | 8.93 / 7.01 | Consolidate/optimize Calgary (`YYC`) content; target both `calgary airport` and `yyc` in H1/H2s. |
| `perth airport lost and found` | 210 | 10.08 | Add terminal-specific lost property instructions & ParcelGo courier recovery option. |
| `indigo baggage tracking` | 205 | 9.04 | Add a dedicated "IndiGo Baggage Tracking & Lost Item Status" section to `/airlines/indigo` (3,116 imp, pos 8.05). |
| `international shipping calculator` / `quote` | 199 + 194 + 150 | 22.5–24.7 | High commercial intent! Build/optimize a dedicated **International Shipping Cost Calculator** landing page with interactive estimator + FAQ schema. |

### B. Expand Programmatic SEO (Airports, Airlines & Item Types)
Your top-performing pages prove that **Airport + Lost & Found** and **Airline + Lost & Found** templates work:
- **Airports:** `/airports/pune` (3,260 imp), `/airports/hong-kong` (1,652 imp), `/airports/delhi` (1,540 imp)
- **Airlines:** `/airlines/indigo` (3,116 imp)
- **Item Guides:** `/blog/lost-phone-at-airport` (1,926 imp), `/blog/lost-wallet-at-airport` (951 imp)

**Action Plan to Scale Impressions:**
1. **Missing High-Volume Airports:** Create/upgrade dedicated pages for `YVR` (Vancouver), `YYC` (Calgary), `FRA` (Frankfurt), `PER` (Perth), `BOM` (Mumbai T2 — 222 imp), `CCU` (Kolkata — 148 imp).
2. **Missing High-Volume Airlines:** `British Airways` (5,398 imp on a single query!), `Qatar Airways` (139 imp), `Air India`, `Emirates`, `Lufthansa`.
3. **Item-Specific Guides:** Expand beyond phone & wallet to `lost laptop at airport`, `lost passport at airport`, `lost AirPods/headphones at airport`, `lost duty-free bag`.

### C. Fix Mobile CTR & SERP Real Estate (53,452 Mobile Impressions @ 0.87% CTR)
Mobile accounts for **66.4% of your impressions** but has a **0.87% CTR** (vs 2.39% on Desktop).
- **Shorten Title Tags (< 55 chars):** Prevent mobile truncation. Put the exact keyword + value prop first (e.g., `British Airways Lost Baggage: Claim & Delivery Guide (2026)`).
- **Add Structured Data (JSON-LD):**
  - `FAQPage` schema on every airport, airline, and blog guide (captures expandable Q&A real estate on mobile).
  - `HowTo` schema for step-by-step lost & found recovery guides.
  - `BreadcrumbList` schema so Google displays clean `/airports/pune` breadcrumbs instead of raw URLs.

### D. Resolve Keyword Cannibalization
You have both `/airports/paris-cdg` (57 clicks, 457 imp) and `/blog/paris-cdg-airport-lost-and-found-guide` (178 clicks, 1,579 imp), as well as `/airports/...` vs `/blog/...` for Amsterdam Schiphol and Delhi.
- **Action:** Define clear intent:
  - `/airports/[slug]` = **Transactional / Service page** (ParcelGo pickup & worldwide delivery from that airport).
  - `/blog/[slug]` = **Informational guide** (step-by-step airport lost & found desk process, linking prominently to the `/airports/[slug]` service page).
  - Ensure canonical tags and internal anchor text don't compete for the exact same primary keyword.

---

## 3. 30-Day Execution Roadmap

| Week | Focus | Specific Deliverables |
| :--- | :--- | :--- |
| **Week 1** | **Quick Wins (CTR & Schema)** | Rewrite titles/meta descriptions for top 15 pages (`british airways`, `pune`, `changi`, `indigo`, `lost-phone`). Add `FAQPage` & `BreadcrumbList` JSON-LD to Next.js templates. |
| **Week 2** | **Striking-Distance Upgrades** | Refresh content on `/airports/pune`, `/airports/hong-kong`, `/airports/delhi`, `/airlines/indigo`, and `/blog/changi-airport-lost-and-found-terminal-guide` with terminal tables, contact info, and internal links. |
| **Week 3** | **New High-Demand Pages** | Publish dedicated pages for **British Airways Lost Baggage**, **YVR (Vancouver)**, **Frankfurt (FRA)**, **Mumbai T2**, and **Qatar Airways**. |
| **Week 4** | **Commercial & Programmatic Scale** | Optimize/launch **International Shipping Calculator** page (targeting 540+ monthly impressions at pos 22–24) and add 5 new "Lost [Item] at Airport" guides. |

---

## 4. KPIs to Track (Next 28 Days)
- **Impressions:** Target **110,000 – 130,000+** (+35% to +60% from 80,516)
- **Average Position:** Improve from **10.54 → < 8.5**
- **Mobile CTR:** Lift from **0.87% → 1.8%+**
- **Rich Results:** Increase `FAQPage` / `Review` / `HowTo` impressions from **39 → 5,000+**
