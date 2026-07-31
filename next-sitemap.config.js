/** @type {import('next-sitemap').IConfig} */
module.exports = {
  siteUrl: 'https://parcelgoglobal.com',
  generateRobotsTxt: true,
  robotsTxtOptions: {
    policies: [
      { userAgent: '*', allow: '/' },
      { userAgent: 'GPTBot', allow: '/' },
      { userAgent: 'OAI-SearchBot', allow: '/' },
      { userAgent: 'ClaudeBot', allow: '/' },
      { userAgent: 'PerplexityBot', allow: '/' },
      { userAgent: 'Googlebot', allow: '/' },
      { userAgent: 'Bingbot', allow: '/' },
      { userAgent: 'Applebot', allow: '/' },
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
    // Business / conversion pages
    await config.transform({ ...config, priority: 0.9, changefreq: 'weekly' }, '/membership'),
    await config.transform({ ...config, priority: 0.7, changefreq: 'monthly' }, '/about'),
    await config.transform({ ...config, priority: 0.8, changefreq: 'monthly' }, '/services'),
    await config.transform({ ...config, priority: 0.8, changefreq: 'monthly' }, '/contact'),
    await config.transform({ ...config, priority: 0.7, changefreq: 'monthly' }, '/faq'),
    await config.transform({ ...config, priority: 0.6, changefreq: 'monthly' }, '/partner-with-us'),
  ],
}
