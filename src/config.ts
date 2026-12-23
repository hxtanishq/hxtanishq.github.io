/**
 * Site settings. One place for the name, links and navigation.
 * SITE_URL can be overridden at build time.
 */
export const siteConfig = {
  url: import.meta.env.SITE_URL ?? 'https://hxtanishq.github.io',
  language: 'en',
  title: 'Tanishq Gupta',
  description:
    'AI automation engineer and developer. I automate the manual middle of a business: orders, leads, calls and chats, using automations, AI agents and voice agents.',
  author: {
    name: 'Tanishq Gupta',
    title: 'AI automation engineer and developer',
    bio: 'I automate the manual middle of a business, and write the Python, API and cloud code underneath when a workflow tool is not enough.',
    email: 'tg101220@gmail.com',
    location: 'Pune, India',
    locality: 'Pune',
    country: 'IN',
  },
  social: {
    github: 'https://github.com/hxtanishq',
    linkedin: 'https://www.linkedin.com/in/tanishqgupt/',
  },
  booking: 'https://calendar.app.google/F2yDXQtHS7CCdgHz9',
  // Web3Forms access key. While empty, the contact form opens the visitor's email app.
  formKey: '',
  // Search engine ownership checks. Paste the content value of the meta tag each console gives you.
  verify: {
    google: '' as string, // Google Search Console, HTML tag method
    bing: '' as string, // Bing Webmaster Tools, meta tag method
  },
  // Visitor counts with Cloudflare Web Analytics (no cookies, so no consent banner).
  // This is the site token from the page snippet. It is public by design. It is not an API key.
  analytics: {
    cloudflareToken: 'aee2615b2b3b47618bdaad8ab96c4a07' as string,
  },
  // IndexNow key. The matching file is public/<key>.txt, and the deploy workflow uses it to tell Bing what changed.
  indexNowKey: '68310b25922a257b6f842a53293b1973',
  nav: [
    { label: 'Work', href: '/projects/' },
    { label: 'Services', href: '/services/' },
    { label: 'About', href: '/about/' },
    { label: 'Resume', href: '/resume/' },
    { label: 'Contact', href: '/contact/' },
  ],
} as const;

export type SiteConfig = typeof siteConfig;
