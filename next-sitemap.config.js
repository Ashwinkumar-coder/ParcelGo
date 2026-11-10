/** @type {import('next-sitemap').IConfig} */
module.exports = {
  siteUrl: 'https://www.parcelgoglobal.com',
  generateRobotsTxt: true,
  robotsTxtOptions: {
    policies: [
      {
        userAgent: '*',
        allow: '/',
        disallow: ['/favicon.ico*', '/*.ico$'],
      },
      {
        userAgent: 'Googlebot',
        allow: '/',
        disallow: ['/favicon.ico*', '/*.ico$'],
      },
      {
        userAgent: 'Bingbot',
        allow: '/',
        disallow: ['/favicon.ico*', '/*.ico$'],
      },
      {
        userAgent: 'Applebot',
        allow: '/',
        disallow: ['/favicon.ico*', '/*.ico$'],
      },
      { userAgent: 'GPTBot', allow: '/' },
      { userAgent: 'OAI-SearchBot', allow: '/' },
      { userAgent: 'ClaudeBot', allow: '/' },
      { userAgent: 'PerplexityBot', allow: '/' },
      { userAgent: 'cohere-ai', allow: '/' },
    ],
  },
  changefreq: 'weekly',
  priority: 0.7,
  // Exclude legal pages from sitemap (they're low-value for SEO)
  exclude: ['/privacy-policy', '/terms-of-use', '/cookie-policy'],

  /**
   * Fine-tuned per-page priorities:
   * 1.0  = Homepage (most important)
   * 0.9  = Primary airport hub pages + blog index
   * 0.8  = Individual airport and blog pages
   * 0.7  = Secondary pages (about, services, contact)
   */
  additionalPaths: async (config) => [
    // Homepage — highest priority
    await config.transform({ ...config, priority: 1.0, changefreq: 'daily' }, '/'),

    // Airport hub — high traffic potential
    await config.transform({ ...config, priority: 0.9, changefreq: 'weekly' }, '/airports'),

    // Indian Airports — domestic market, primary revenue
    await config.transform({ ...config, priority: 0.9, changefreq: 'weekly' }, '/airports/mumbai'),
    await config.transform({ ...config, priority: 0.9, changefreq: 'weekly' }, '/airports/delhi'),
    await config.transform({ ...config, priority: 0.85, changefreq: 'weekly' }, '/airports/bangalore'),
    await config.transform({ ...config, priority: 0.85, changefreq: 'weekly' }, '/airports/hyderabad'),
    await config.transform({ ...config, priority: 0.8, changefreq: 'weekly' }, '/airports/chennai'),
    await config.transform({ ...config, priority: 0.8, changefreq: 'weekly' }, '/airports/kolkata'),
    await config.transform({ ...config, priority: 0.8, changefreq: 'weekly' }, '/airports/goa'),
    await config.transform({ ...config, priority: 0.8, changefreq: 'weekly' }, '/airports/kochi'),
    await config.transform({ ...config, priority: 0.75, changefreq: 'weekly' }, '/airports/pune'),
    await config.transform({ ...config, priority: 0.75, changefreq: 'weekly' }, '/airports/ahmedabad'),

    // International Airports — appearing in GSC, high-value
    await config.transform({ ...config, priority: 0.9, changefreq: 'weekly' }, '/airports/dubai'),
    await config.transform({ ...config, priority: 0.85, changefreq: 'weekly' }, '/airports/london-heathrow'),
    await config.transform({ ...config, priority: 0.85, changefreq: 'weekly' }, '/airports/paris-cdg'),
    await config.transform({ ...config, priority: 0.85, changefreq: 'weekly' }, '/airports/singapore'),
    await config.transform({ ...config, priority: 0.8, changefreq: 'weekly' }, '/airports/hong-kong'),
    await config.transform({ ...config, priority: 0.8, changefreq: 'weekly' }, '/airports/frankfurt'),
    await config.transform({ ...config, priority: 0.85, changefreq: 'weekly' }, '/airports/amsterdam'),
    await config.transform({ ...config, priority: 0.8, changefreq: 'weekly' }, '/airports/lisbon'),

    // Blog — content marketing, drives non-branded traffic
    await config.transform({ ...config, priority: 0.8, changefreq: 'monthly' }, '/blog'),
    await config.transform({ ...config, priority: 0.8, changefreq: 'monthly' }, '/blog/airport-lost-items-recovery'),
    await config.transform({ ...config, priority: 0.8, changefreq: 'monthly' }, '/blog/delhi-airport-lost-and-found-guide'),
    await config.transform({ ...config, priority: 0.8, changefreq: 'monthly' }, '/blog/mumbai-airport-lost-and-found'),
    await config.transform({ ...config, priority: 0.75, changefreq: 'monthly' }, '/blog/bangalore-airport-lost-and-found'),
    await config.transform({ ...config, priority: 0.75, changefreq: 'monthly' }, '/blog/hyderabad-airport-lost-and-found'),
    await config.transform({ ...config, priority: 0.75, changefreq: 'monthly' }, '/blog/lost-passport-at-airport'),
    await config.transform({ ...config, priority: 0.75, changefreq: 'monthly' }, '/blog/lost-duty-free-items'),
    await config.transform({ ...config, priority: 0.75, changefreq: 'monthly' }, '/blog/baggage-compensation-vs-lost-found'),
    await config.transform({ ...config, priority: 0.75, changefreq: 'monthly' }, '/blog/lost-wallet-at-airport'),
    await config.transform({ ...config, priority: 0.75, changefreq: 'monthly' }, '/blog/lost-phone-at-airport'),
    await config.transform({ ...config, priority: 0.75, changefreq: 'monthly' }, '/blog/what-happens-lost-baggage-india'),
    await config.transform({ ...config, priority: 0.75, changefreq: 'monthly' }, '/blog/airport-lost-item-delivered-home'),
    await config.transform({ ...config, priority: 0.75, changefreq: 'monthly' }, '/blog/same-day-delivery-mumbai'),
    await config.transform({ ...config, priority: 0.75, changefreq: 'monthly' }, '/blog/same-day-delivery-delhi'),
    await config.transform({ ...config, priority: 0.75, changefreq: 'monthly' }, '/blog/airport-to-airport-courier-service'),
    await config.transform({ ...config, priority: 0.75, changefreq: 'monthly' }, '/blog/how-courier-pricing-works-india'),
    await config.transform({ ...config, priority: 0.75, changefreq: 'monthly' }, '/blog/urgent-document-delivery-service'),
    await config.transform({ ...config, priority: 0.75, changefreq: 'monthly' }, '/blog/airport-to-doorstep-delivery'),
    await config.transform({ ...config, priority: 0.75, changefreq: 'monthly' }, '/blog/airline-loses-luggage-what-to-do'),
    await config.transform({ ...config, priority: 0.75, changefreq: 'monthly' }, '/blog/delayed-baggage-claim-process-india'),
    await config.transform({ ...config, priority: 0.75, changefreq: 'monthly' }, '/blog/travel-insurance-lost-luggage-india'),
    await config.transform({ ...config, priority: 0.75, changefreq: 'monthly' }, '/blog/nothinglost-parcelgo-assure-protection'),
    await config.transform({ ...config, priority: 0.75, changefreq: 'monthly' }, '/blog/parcelgo-membership-tiers-compared'),
    await config.transform({ ...config, priority: 0.75, changefreq: 'monthly' }, '/blog/international-shipping-cost-calculator'),
    await config.transform({ ...config, priority: 0.75, changefreq: 'monthly' }, '/blog/shipping-to-usa-from-india'),
    await config.transform({ ...config, priority: 0.75, changefreq: 'monthly' }, '/blog/customs-duty-calculator-india'),
    await config.transform({ ...config, priority: 0.75, changefreq: 'monthly' }, '/blog/documents-required-international-shipping'),
    await config.transform({ ...config, priority: 0.75, changefreq: 'monthly' }, '/blog/door-to-door-international-shipping'),
    await config.transform({ ...config, priority: 0.8, changefreq: 'monthly' }, '/blog/amsterdam-schiphol-lost-and-found-guide'),
    await config.transform({ ...config, priority: 0.8, changefreq: 'monthly' }, '/blog/changi-airport-lost-and-found-terminal-guide'),
    await config.transform({ ...config, priority: 0.75, changefreq: 'monthly' }, '/blog/delhi-airport-tracking-status-gw-explained'),
    await config.transform({ ...config, priority: 0.8, changefreq: 'monthly' }, '/blog/dubai-airport-dxb-lost-and-found-terminal-guide'),
    await config.transform({ ...config, priority: 0.8, changefreq: 'monthly' }, '/blog/heathrow-airport-lost-and-found-terminal-guide'),
    await config.transform({ ...config, priority: 0.8, changefreq: 'monthly' }, '/blog/mumbai-airport-terminal-2-lost-and-found'),
    await config.transform({ ...config, priority: 0.8, changefreq: 'monthly' }, '/blog/paris-cdg-airport-lost-and-found-guide'),
    await config.transform({ ...config, priority: 0.75, changefreq: 'monthly' }, '/blog/unclaimed-airport-lost-and-found-auction-process'),
    await config.transform({ ...config, priority: 0.8, changefreq: 'weekly' }, '/nobag/send-luggage-usa-to-india'),
    await config.transform({ ...config, priority: 0.8, changefreq: 'weekly' }, '/nobag/auckland-to-india-diwali-luggage'),
    await config.transform({ ...config, priority: 0.8, changefreq: 'weekly' }, '/nobag/birmingham-to-india-diwali-luggage'),
    await config.transform({ ...config, priority: 0.8, changefreq: 'weekly' }, '/nobag/brisbane-to-india-diwali-luggage'),
    await config.transform({ ...config, priority: 0.8, changefreq: 'weekly' }, '/nobag/chicago-to-india-diwali-luggage'),
    await config.transform({ ...config, priority: 0.8, changefreq: 'weekly' }, '/nobag/chicago-to-mumbai-diwali-luggage'),
    await config.transform({ ...config, priority: 0.8, changefreq: 'weekly' }, '/nobag/doha-to-india-diwali-luggage'),
    await config.transform({ ...config, priority: 0.8, changefreq: 'weekly' }, '/nobag/dubai-to-india-diwali-luggage'),
    await config.transform({ ...config, priority: 0.8, changefreq: 'weekly' }, '/nobag/london-to-india-diwali-luggage'),
    await config.transform({ ...config, priority: 0.8, changefreq: 'weekly' }, '/nobag/los-angeles-to-india-diwali-luggage'),
    await config.transform({ ...config, priority: 0.8, changefreq: 'weekly' }, '/nobag/manchester-to-india-diwali-luggage'),
    await config.transform({ ...config, priority: 0.8, changefreq: 'weekly' }, '/nobag/melbourne-to-india-diwali-luggage'),
    await config.transform({ ...config, priority: 0.8, changefreq: 'weekly' }, '/nobag/new-york-to-india-diwali-luggage'),
    await config.transform({ ...config, priority: 0.8, changefreq: 'weekly' }, '/nobag/new-york-to-mumbai-diwali-luggage'),
    await config.transform({ ...config, priority: 0.8, changefreq: 'weekly' }, '/nobag/newark-to-india-diwali-luggage'),
    await config.transform({ ...config, priority: 0.8, changefreq: 'weekly' }, '/nobag/newark-to-mumbai-diwali-luggage'),
    await config.transform({ ...config, priority: 0.8, changefreq: 'weekly' }, '/nobag/san-francisco-to-india-diwali-luggage'),
    await config.transform({ ...config, priority: 0.8, changefreq: 'weekly' }, '/nobag/san-francisco-to-mumbai-diwali-luggage'),
    await config.transform({ ...config, priority: 0.8, changefreq: 'weekly' }, '/nobag/singapore-to-india-diwali-luggage'),
    await config.transform({ ...config, priority: 0.8, changefreq: 'weekly' }, '/nobag/sydney-to-india-diwali-luggage'),
    await config.transform({ ...config, priority: 0.8, changefreq: 'weekly' }, '/nobag/toronto-to-india-diwali-luggage'),
    await config.transform({ ...config, priority: 0.8, changefreq: 'weekly' }, '/nobag/toronto-to-mumbai-diwali-luggage'),
    await config.transform({ ...config, priority: 0.8, changefreq: 'weekly' }, '/nobag/vancouver-to-india-diwali-luggage'),
    await config.transform({ ...config, priority: 0.8, changefreq: 'weekly' }, '/nobag/vancouver-to-mumbai-diwali-luggage'),
    // Business / conversion pages
    await config.transform({ ...config, priority: 0.9, changefreq: 'weekly' }, '/membership'),
    await config.transform({ ...config, priority: 0.9, changefreq: 'weekly' }, '/nobag'),
    await config.transform({ ...config, priority: 0.7, changefreq: 'monthly' }, '/about'),
    await config.transform({ ...config, priority: 0.8, changefreq: 'monthly' }, '/services'),
    await config.transform({ ...config, priority: 0.8, changefreq: 'monthly' }, '/contact'),
    await config.transform({ ...config, priority: 0.7, changefreq: 'monthly' }, '/faq'),
    await config.transform({ ...config, priority: 0.6, changefreq: 'monthly' }, '/partner-with-us'),
  ],
}
