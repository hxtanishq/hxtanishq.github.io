/**
 * /llms.txt: a short plain-text guide to this site for AI assistants.
 * It is built from the same data as the pages, so it cannot drift from them.
 */
import type { APIRoute } from 'astro';
import { getCollection } from 'astro:content';
import { siteConfig } from '../config';
import { services, faq } from '../data/services';

export const GET: APIRoute = async () => {
  const site = siteConfig.url.replace(/\/$/, '');
  const projects = (await getCollection('projects')).sort((a, b) => a.data.order - b.data.order);
  const text = `# ${siteConfig.author.name}

> ${siteConfig.author.title} in ${siteConfig.author.location}. ${siteConfig.author.bio}

## What I build

${services.map((s) => `- [${s.title}](${site}/services/#${s.id}): ${s.text}`).join('\n')}

## Case studies

${projects.map((p) => `- [${p.data.title}](${site}/projects/${p.id}/): ${p.data.summary} ${p.data.result}`).join('\n')}

## Common questions

${faq.map(([q, a]) => `- ${q} ${a}`).join('\n')}

## More

- [About](${site}/about/): background, roles and tools
- [Resume](${site}/resume/): experience, skills and education
- [Contact](${site}/contact/): send a message, or book a call at ${siteConfig.booking}
- [LinkedIn](${siteConfig.social.linkedin})
- [GitHub](${siteConfig.social.github})
`;
  return new Response(text, { headers: { 'Content-Type': 'text/plain; charset=utf-8' } });
};
