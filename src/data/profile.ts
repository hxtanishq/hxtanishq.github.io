// Background, roles and skills. Used by the About and Resume pages.

export const about = [
  "I'm an AI automation engineer and developer based in Pune, India, working remotely with teams in North America and Europe.",
  'My work sits between two things that usually get hired separately. One is automation: connecting the tools a business already uses so people stop retyping, and putting AI agents and voice agents where they save real time. The other is software engineering: the Python, APIs and cloud systems underneath, for when a workflow tool is not enough.',
  "Before my current role I was AI Automation Manager at PrintDeed, a print company in Toronto, where I led a team of 15 and designed a document pipeline that processed about 500,000 documents. Today I'm an AI engineer at Productist.AI.",
  'I have a degree in Artificial Intelligence and Data Science from Savitribai Phule Pune University.',
];

export const summary =
  'AI automation engineer and developer who builds production workflows in n8n, Make, Zapier and Power Automate, voice and chat agents, and the Python, API and AWS systems behind them. Led a team of 15 on a pipeline that processed about 500,000 documents at $0.015 to $0.15 a page.';

export const jobs = [
  {
    dates: 'Sep 2026 to present',
    role: 'AI Engineer',
    where: 'Productist.AI',
    place: 'New York, remote',
    points: [
      'Built lead capture, CRM and follow-up automations in n8n, Make, Zapier, GoHighLevel, SmartSuite and ActiveCampaign, reducing manual work on lead management by 30 to 40%.',
      'Integrated LLMs into client workflows for classification, content generation and routing.',
      'Built the document reading library for an AI platform for tax advisors, keeping tables intact and cutting paid OCR.',
      "Built a Power Automate flow that fills a firm's Word and Excel reports from around 150 files in about 3 minutes.",
      'Led the rescue and migration of 40 live Make.com workflows for a US property-management company.',
      'Built and launched a WordPress website for an attorney in Minnesota, including intake forms, online booking, hosting and DNS migration, email authentication and spam protection.',
    ],
  },
  {
    dates: 'Nov 2025 to Sep 2026',
    role: 'AI Automation Manager',
    where: 'PrintDeed',
    place: 'Toronto, remote',
    points: [
      'Architected a document pipeline for a US client and led a team of 15, with AWS as project partner, processing about 500,000 documents on a design built for millions.',
      'Designed extraction to a cost target of $0.015 to $0.15 a page by running open-source Python on self-managed EKS ahead of Amazon Textract.',
      'Led the team that delivered 157-class document classification at about $0.0012 a document.',
      'Directed insurance claims automation, from drug-code matching to human review, and the digitizing of school records going back to the 1900s.',
      'Managed delivery of a multi-tenant SaaS platform for quoting, payments and order approvals.',
    ],
  },
  {
    dates: 'Mar to Jul 2025',
    role: 'Python and AI Instructor Intern',
    where: 'RanchoLabs',
    place: 'Delhi',
    points: ['Taught Python, NumPy and Pandas to Grades 3 to 12 and wrote the lessons.'],
  },
  {
    dates: 'Dec 2023 to Jan 2024',
    role: 'Software Developer Intern',
    where: 'Oytie',
    place: 'Pune',
    points: ['Built Python and Django web modules.'],
  },
];

export const skills: [string, string[]][] = [
  ['Automation', ['n8n (self-hosted)', 'Make', 'Zapier', 'Workato', 'Power Automate', 'Webhooks', 'REST APIs']],
  ['Voice and chat', ['ElevenLabs', 'Vapi', 'Chatwoot', 'WhatsApp and Telegram bots']],
  ['AI', ['LLM integration', 'RAG', 'AI agents', 'CrewAI', 'MCP', 'LangChain', 'Claude', 'ChatGPT', 'Vertex AI']],
  ['Software', ['Python', 'JavaScript', 'SQL', 'FastAPI', 'Next.js', 'React', 'PostgreSQL']],
  ['Cloud and documents', ['AWS Lambda', 'Textract', 'Bedrock', 'EKS', 'ECS', 'RDS', 'PyMuPDF']],
  ['CRM and business', ['HubSpot', 'GoHighLevel', 'ActiveCampaign', 'Airtable', 'SmartSuite', 'Trello']],
];

export const sideProjects: [string, string, string][] = [
  ['WhatsApp and Telegram sales assistant', 'n8n, messaging APIs', 'Automated customer conversations, lead capture and follow-up for a watch business in Dubai.'],
  ['Support chatbot with a custom voice', 'Chatwoot, ElevenLabs', 'A support chatbot that answers in text or in a custom voice.'],
];

export const education = {
  degree: 'B.E. in Artificial Intelligence and Data Science',
  school: 'Dr. D.Y. Patil Institute, Savitribai Phule Pune University',
  dates: '2021 to 2025',
};

export const certs = [
  'Google Data Analytics Professional Certificate',
  'Generative AI with LangChain and Hugging Face',
  'Postman API Fundamentals',
  'SQL Basics, HackerRank',
];
