// What I build, and the questions people ask first. Used by the Services page and by llms.txt.
// Every line here restates something already shown elsewhere on the site. Nothing is added for search engines.

export const services: { id: string; title: string; text: string; tools: string[]; proof?: { text: string; href: string } }[] = [
  {
    id: 'workflows',
    title: 'Workflow automation in n8n, Make and Zapier',
    text: 'I connect the tools a team already uses so that an order, a lead or a form entry moves on its own: it is captured, checked, written to the right system and followed up. When a workflow tool is not enough, I write the Python and API code underneath.',
    tools: ['n8n', 'Make', 'Zapier', 'Workato', 'Power Automate', 'Webhooks', 'REST APIs'],
    proof: { text: 'Case study: print orders that move themselves', href: '/projects/print-order-automation/' },
  },
  {
    id: 'agents',
    title: 'AI agents and agent teams',
    text: 'I put language models to work inside a process: sorting, drafting and routing, with a person approving the steps that matter. I work with CrewAI, MCP and models such as Claude and ChatGPT.',
    tools: ['CrewAI', 'MCP', 'Claude', 'ChatGPT', 'Codex', 'Vertex AI', 'Bedrock', 'LangChain'],
    proof: { text: 'Try it: approve the work of an agent team', href: '/#team' },
  },
  {
    id: 'voice',
    title: 'Voice agents',
    text: 'I build voice agents with ElevenLabs and Vapi. They pick up a call, check a calendar, save the lead and pass the call to a person when it needs one.',
    tools: ['ElevenLabs', 'Vapi'],
    proof: { text: 'Listen: a sample voice agent call', href: '/#agents' },
  },
  {
    id: 'chat',
    title: 'Chatbots for WhatsApp, Telegram and support inboxes',
    text: 'I built a WhatsApp and Telegram sales assistant for a watch business in Dubai, a support chatbot that answers in a custom voice, and chatbots and social media automation on Chatwoot, with a person ready to step in.',
    tools: ['Chatwoot', 'WhatsApp', 'Telegram', 'ElevenLabs'],
    proof: { text: 'See the smaller projects', href: '/projects/' },
  },
  {
    id: 'crm',
    title: 'CRM and lead automation',
    text: 'I have built lead capture, CRM and follow-up automations in GoHighLevel, SmartSuite and ActiveCampaign, which reduced manual work on lead management by 30 to 40%. I also work with HubSpot, Airtable and Trello.',
    tools: ['HubSpot', 'GoHighLevel', 'ActiveCampaign', 'Airtable', 'SmartSuite', 'Trello'],
  },
  {
    id: 'documents',
    title: 'Document extraction at a price per page',
    text: 'Easy pages go to free tools, hard ones to paid reading, and unsure ones to a person. I designed a pipeline that processed about 500,000 documents at $0.015 to $0.15 a page, and led the team of 15 that built it.',
    tools: ['Python', 'Amazon Textract', 'AWS'],
    proof: { text: 'Case study: 500,000 documents at $0.015 to $0.15 a page', href: '/projects/document-pipeline/' },
  },
  {
    id: 'websites',
    title: 'Websites with intake, booking and spam protection',
    text: 'I build WordPress websites with intake forms, calendar booking, hosting, email that arrives, and protection from fake form submissions.',
    tools: ['WordPress', 'Setmore', 'Cloudflare', 'Nexcess'],
    proof: { text: 'Case study: a WordPress website for a Minnesota attorney', href: '/projects/attorney-website/' },
  },
  {
    id: 'software',
    title: 'Custom software',
    text: 'When a process needs its own system, I write it in Python, JavaScript and SQL, build with FastAPI, Next.js and React, and run it on AWS.',
    tools: ['Python', 'JavaScript', 'SQL', 'FastAPI', 'Next.js', 'React', 'AWS'],
    proof: { text: 'Case study: reading tax documents without losing text', href: '/projects/tax-document-reader/' },
  },
];

export const faq: [string, string][] = [
  ['What do you automate?', 'The manual middle of a business: orders, leads, calls and chats. I use automations, AI agents and voice agents, and I write the Python, API and cloud code underneath when a workflow tool is not enough.'],
  ['Which automation tools do you work with?', 'n8n, Make, Zapier, Workato and Power Automate for workflows. HubSpot, GoHighLevel, ActiveCampaign, Airtable, SmartSuite and Trello for CRM and operations. ElevenLabs, Vapi and Chatwoot for voice and chat. Claude, ChatGPT, CrewAI and MCP for AI agents.'],
  ['Can you build a voice agent?', 'Yes. I build voice agents with ElevenLabs and Vapi. They can check a calendar, save the lead and pass the call to a person. I have also built a support chatbot that answers in a custom voice.'],
  ['Do you build chatbots for WhatsApp and Telegram?', 'Yes. I built a WhatsApp and Telegram sales assistant for a watch business in Dubai, and chatbots and social media automation on Chatwoot.'],
  ['Do you work with HubSpot?', 'Yes. I have worked with HubSpot, GoHighLevel, ActiveCampaign, Airtable, SmartSuite and Trello.'],
  ['Have you built a website?', 'Yes. I built a WordPress website for an attorney in Minnesota, with intake forms, Setmore booking, hosting on Nexcess behind Cloudflare, and protection from fake form submissions.'],
  ['How much does it cost?', 'It depends on the process. You see the scope and the cost before anything is built.'],
  ['How long does it take?', 'It depends on the process, so the first call is about what your team does by hand. The scope comes before any building.'],
  ['Where are you based?', 'Pune, India. I work remotely with teams in North America and Europe.'],
  ['How do we start?', 'Book a call and tell me what your team still does by hand, and what it costs you now.'],
];
