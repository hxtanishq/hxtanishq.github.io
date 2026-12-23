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
  },
  social: {
    github: 'https://github.com/hxtanishq',
    linkedin: 'https://www.linkedin.com/in/tanishqgupt/',
  },
  booking: 'https://calendar.app.google/F2yDXQtHS7CCdgHz9',
  // Web3Forms access key. While empty, the contact form opens the visitor's email app.
  formKey: '',
  nav: [
    { label: 'Work', href: '/projects/' },
    { label: 'About', href: '/about/' },
    { label: 'Resume', href: '/resume/' },
    { label: 'Contact', href: '/contact/' },
  ],
} as const;

export type SiteConfig = typeof siteConfig;
