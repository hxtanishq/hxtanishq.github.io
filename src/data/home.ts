// Everything the home page shows or plays with. Sample data is labelled as sample on the page.

// The opening's proof row. Each figure is stated in full in a case study or on the resume.
export const proof: [string, string][] = [
  ['500,000', 'documents processed'],
  ['$0.015', 'to $0.15 a page'],
  ['15', 'people on the team I led'],
  ['30 to 40%', 'less manual work on leads'],
];

export const trays = ['CRM', 'Calendar', 'Reply', 'A person'];

// [where it came from, the message, the tray it belongs in]
export const messages: [string, string, number][] = [
  ['Website form', 'Quote for 500 flyers, please', 0],
  ['Missed call', 'Can I come in on Tuesday at 3?', 1],
  ['Social message', 'Do you deliver on weekends?', 2],
  ['Voicemail', 'Moving my appointment to Friday', 1],
  ['Email', 'We need this for 40 people. Pricing?', 0],
  ['WhatsApp', 'Is the blue one still in stock?', 2],
];

// lines: [1 = agent, 0 = caller, text]. Audio for line k of call i is /audio/c{i}-{k}.mp3.
export const calls: { name: string; lines: [number, string][]; done: string[] }[] = [
  {
    name: 'Book a visit',
    lines: [
      [0, "Hi, I'd like to book a consultation."],
      [1, 'Of course. Does Tuesday at 3 suit you?'],
      [0, 'Could we do 4?'],
      [1, "4 works. I've booked it and emailed you the details."],
    ],
    done: ['Calendar checked', 'Tuesday at 4 booked', 'Lead saved in the CRM', 'Confirmation emailed'],
  },
  {
    name: 'Ask a question',
    lines: [
      [0, 'Do you deliver on weekends?'],
      [1, 'Yes, on Saturdays before noon.'],
      [0, 'Great. Can I order now?'],
      [1, "Sure. I've sent the order link to your phone."],
    ],
    done: ['Answer found in the help pages', 'Delivery area checked', 'Order link sent', 'Chat saved in Chatwoot'],
  },
  {
    name: 'Complain',
    lines: [
      [0, 'My order is late and nobody replies.'],
      [1, "I'm sorry about that. I'm getting a person for you now."],
      [1, "They can see your order, so you won't have to repeat it."],
    ],
    done: ['Unhappy caller noticed', 'Order found', 'Passed to a person, with notes'],
  },
];

export const agents: [string, string][] = [
  ['Researcher', 'Finds the facts'],
  ['Writer', 'Drafts the reply'],
  ['Checker', 'Looks for mistakes'],
  ['You', 'Nothing goes out without you'],
];

// steps: [agent number, what it says]
export const jobs: { name: string; steps: [number, string][]; shorter: string; sent: string }[] = [
  {
    name: 'Follow up a lead',
    steps: [
      [0, 'Sam asked for 500 flyers on Monday. Nobody replied.'],
      [1, "Hi Sam, here's your quote for 500 flyers. Shall I book the print slot?"],
      [2, 'The price is missing. Back to the Writer.'],
      [1, 'Hi Sam, 500 flyers come to $180. Shall I book the print slot?'],
      [2, 'Price matches the list. Ready for you.'],
    ],
    shorter: 'Hi Sam, 500 flyers for $180. Book it?',
    sent: 'Sent, and noted in the CRM.',
  },
  {
    name: 'Answer a complaint',
    steps: [
      [0, 'Order 1043 is two days late. The courier lost it.'],
      [1, "We're sorry. Your order is on its way."],
      [2, "That isn't true yet. Back to the Writer."],
      [1, "We're sorry, the courier lost your order. We're reprinting it today."],
      [2, 'Matches what happened. Ready for you.'],
    ],
    shorter: "Sorry, the courier lost it. We're reprinting it today.",
    sent: 'Sent, and the reprint is booked.',
  },
  {
    name: 'Plan a week of posts',
    steps: [
      [0, 'Last month, photos of finished jobs did best.'],
      [1, 'Three posts: a finished menu, a before and after, a customer question.'],
      [2, 'Two are on the same day. Back to the Writer.'],
      [1, 'Monday: menu. Wednesday: before and after. Friday: question.'],
      [2, 'Spread out and on topic. Ready for you.'],
    ],
    shorter: 'Monday menu, Wednesday before and after, Friday question.',
    sent: 'Scheduled for the week.',
  },
];

// [name, email, message, 1 = bot, what gave it away]
export const bots: [string, string, string, number, string][] = [
  ['Dana Whitfield', 'dana.w@example.com', 'I need help with a contract before Friday. Can we talk?', 0, 'Took 48 seconds to type. No links. Passed the check.'],
  ['JamesSmith8841', 'js8841@example.net', 'Grow your traffic TODAY!! best-seo-deals.example', 1, 'Sent one second after the page opened, with a link.'],
  ['Maria Lopez', 'maria.lopez@example.com', 'Hello, I would like more information about your services. Thank you.', 1, 'Polite, but it filled in a hidden box that people never see.'],
  ['tom', 'tom.k@example.org', 'hi do u do saturdays', 0, 'Messy, slow and full of typos. Very human.'],
  ['Robert Allen', 'r.allen@example.net', 'I was impressed by your website and have a question about pricing.', 1, 'The same words came from 40 addresses in an hour.'],
  ['Priya N.', 'priya.n@example.com', 'Following up on my message from Tuesday about the booking.', 0, 'She really did write on Tuesday.'],
];

// Smaller builds shown at the end of the storyline. The case studies themselves live in src/content/projects.
export const sideBuilds: { scene: string; title: string; text: string }[] = [
  {
    scene: 'chat',
    title: 'A sales assistant on WhatsApp and Telegram',
    text: 'Answers, captures the lead and follows up, for a watch business in Dubai. The chat shown is a sample.',
  },
  {
    scene: 'voice',
    title: 'A support agent with its own voice',
    text: 'A chatbot that answers in text or in a custom voice, built with Chatwoot and ElevenLabs.',
  },
  {
    scene: 'inbox',
    title: 'Social messages, one inbox',
    text: 'Social media automation and chatbots built on Chatwoot, with a person ready to step in.',
  },
];

export const tools: [string, string[]][] = [
  ['Voice and chat', ['ElevenLabs', 'Vapi', 'Chatwoot', 'WhatsApp', 'Telegram']],
  ['AI and agents', ['Claude', 'ChatGPT', 'Codex', 'Antigravity', 'Vertex AI', 'Bedrock', 'CrewAI', 'LangChain', 'MCP']],
  ['Automation', ['n8n', 'Make', 'Zapier', 'Workato', 'Power Automate', 'APIs', 'Webhooks']],
  ['CRM and office', ['HubSpot', 'GoHighLevel', 'ActiveCampaign', 'Airtable', 'Trello', 'SmartSuite', 'Setmore']],
  ['Web and cloud', ['WordPress', 'Cloudflare', 'Nexcess', 'AWS', 'Next.js', 'React']],
  ['Code and data', ['Python', 'FastAPI', 'JavaScript', 'SQL', 'PostgreSQL']],
];

// [words that point to this answer, the answer]. Matched in the browser. No AI model is involved.
export const kb: [string, string][] = [
  ['voice phone call elevenlabs vapi speak agent', 'I build voice agents with ElevenLabs and Vapi. I have also built a support chatbot that answers in a custom voice.'],
  ['chatbot chat bot chatwoot whatsapp telegram support social media inbox', 'I have built chatbots and social media automation on Chatwoot, and a WhatsApp and Telegram sales assistant for a watch business in Dubai.'],
  ['agents crewai mcp team workforce claude chatgpt codex vertex antigravity gemini llm model ai', 'I work with AI agents and agent teams, using CrewAI, MCP and models such as Claude and ChatGPT. I also use Codex, Antigravity and Vertex AI.'],
  ['document documents ocr textract page pages pdf invoice extraction scan', 'I designed a pipeline that processed about 500,000 documents at $0.015 to $0.15 a page, and led the team of 15 that built it.'],
  ['broken failing stopped paused rescue takeover inherited previous developer migrate migration account login audit', "Yes. I took over a property-management company's Make workflows after its previous developers, got the paused account running, and moved 40 live workflows to the company's own account."],
  ['success silent failure green nothing created wrong missing records check', 'I found a workflow that had reported success 1,328 times without creating one record. I redesigned it so a run that does nothing now says so.'],
  ['report reports reporting word excel sharepoint office template templates', "I built a Power Automate flow that fills a firm's Word and Excel report templates from around 150 files in about three minutes."],
  ['tax table tables reader library lambda fastapi rag answers wrong accuracy', 'On an AI platform for tax advisors, I built the shared library that reads documents. Tables keep their structure, and only unreadable pages go to paid recognition.'],
  ['n8n make zapier workato power automate workflow automation automate', 'I automate work in n8n, Make, Zapier, Workato and Power Automate, and write Python when those tools are not enough.'],
  ['crm hubspot gohighlevel activecampaign airtable lead leads sales trello', 'I have worked with HubSpot, GoHighLevel, ActiveCampaign, Airtable, SmartSuite and Trello.'],
  ['website wordpress attorney lawyer law site web setmore booking nexcess hosting intake', 'I built a WordPress website for a Minnesota attorney, with intake forms, Setmore booking and hosting on Nexcess behind Cloudflare.'],
  ['spam bots fake security cloudflare turnstile secure protect', "I blocked fake form submissions on an attorney's website using AI agents and Cloudflare tools: a hidden trap field, Cloudflare Turnstile and a rule for links."],
  ['price pricing cost charge rate rates budget much fee expensive', 'It depends on the process. You see the scope and the cost before anything is built.'],
  ['long time weeks days deadline fast start', 'It depends on the process, so the first call is about what your team does by hand. The scope comes before any building.'],
  ['where based location timezone remote country india live', "I'm based in Pune, India, and work remotely with teams in North America and Europe."],
  ['experience background worked career job jobs company history years', "I'm an AI engineer at Productist.AI. Before that I was AI Automation Manager at PrintDeed in Toronto, leading a team of 15."],
  ['study degree education university college certificate', 'I have a B.E. in Artificial Intelligence and Data Science from Savitribai Phule Pune University.'],
  ['code python developer programming javascript react next fastapi sql aws cloud', 'I write Python, JavaScript and SQL, build with FastAPI, Next.js and React, and run work on AWS.'],
  ['print order orders toronto vendor job ticket', 'I led the team that automated print orders in n8n for a print company in Toronto: one order creates its invoice and job ticket and finds its vendor.'],
  ['hire contact book meet email talk reach work together available project', 'The quickest way is to book a call and tell me what your team still does by hand.'],
  ['who tanishq you do what hello hi', "I'm Tanishq. I automate the manual middle of a business: orders, leads, calls and chats, using automations, AI agents and voice agents."],
];

export const questions = [
  'Can you build a voice agent?',
  'Do you work with HubSpot?',
  'How much does it cost?',
  'Where are you based?',
  'What did you do with documents?',
  'Have you built a website?',
];

export const steps: [string, string][] = [
  ['Find it', 'The process your team does by hand, and what it costs you now.'],
  ['Price it', 'You see the scope and the cost before anything is built.'],
  ['Build it', 'To that number, with a person checking wherever the machine is unsure.'],
  ['Hand it over', 'Documented, so your team can follow it.'],
];
