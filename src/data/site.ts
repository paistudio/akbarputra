// All page copy lives here. Facts come from Akbar's Upwork profile (Dec 2026).
// Lines marked TODO still need a real value from you.
export const site = {
  name: "Akbar Putra",
  initials: "AP",
  email: "hello@akbarputra.com", // TODO: confirm the real address
  // WhatsApp number, digits only with country code (taken from paistudio.co). Empty hides the option.
  whatsapp: "6282233443399",
  url: "https://akbarputra.com",
  // Shown in the browser tab and as the headline of a search result (keep it under about 60 characters).
  title: "Akbar Putra | Freelance AI Automation Specialist",
  // The search-result snippet (about 150 characters).
  description:
    "Akbar Putra is a freelance AI automation specialist: n8n workflows and AI agents, and the apps around them on Supabase, Next.js and Bubble. Top Rated on Upwork.",
  // Role and employer for search engines' structured data.
  jobTitle: "Freelance AI Automation Specialist",
  company: { name: "Paistudio", url: "https://paistudio.co" },
  // The picture shown when the site is shared (1200 x 630). Rebuild it with `npm run og`.
  ogImage: "/og.jpg",
  // `ga` is the Google Analytics 4 measurement ID ("G-…") and `gtm` the Google Tag Manager container ("GTM-…").
  // Either can be empty. If the GTM container already fires GA4, empty `ga` so visits are not counted twice.
  analytics: { ga: "", gtm: "GTM-K5NLB27V" },

  // Local time shown in the header. IANA zone name, the city and the label beside it.
  clock: { zone: "Asia/Jakarta", city: "Sidoarjo", label: "GMT+7" },

  // Your portrait in public/, e.g. "/me.jpg". Empty shows your initials.
  photo: "/avatar.jpg",
  // The CV as a PDF, opened by Read my CV. Content is in src/data/cv.ts; rebuild the file with `npm run cv:pdf`.
  cv: "/cv.pdf",

  intro: {
    hello: "Halo, I’m Akbar.",
    line: "I build the automations behind your sales, payments and support.",
    // `role` is an optional line above the About paragraph; `badge` is the small label on your photo. Empty hides either.
    role: "",
    badge: "Open for project",
  },
  // The About paragraph. {mekari} and {upwork} become links.
  about:
    "I’m a freelance Product builder & AI automation specialist. I connect payments, messaging, email and AI into workflows with n8n, and build the apps around them when a project needs one. Before this I spent 15 years in digital products and delivered 100+ projects, covering the full process from product architecture and UX design to development, including five years at {mekari}. Top Rated on {upwork} with 100% Job Success.",

  // Toolkit. Each name needs an icon in Page.astro (simple-icons, plus Bubble's own mark); one without shows as text only.
  toolkit: ["n8n", "Claude", "Supabase", "Next.js", "Bubble.io", "Figma"],

  // Work experience, newest first, from LinkedIn (the CV in cv.ts has the full detail). `note` is one short line of scope under the role.
  // `logo` is a square image in public/logos/ (for example
  // "/logos/mekari.png"); a row without one shows the company's first letter instead.
  experience: [
    { years: "2023 – now", role: "Founder and Director", company: "Paistudio", logo: "/logos/paistudio.png", note: "Bubble Agency Partner, Top Rated on Upwork" },
    { years: "2018 – 2023", role: "Lead UI/UX Designer", company: "Mekari", logo: "/logos/mekari.png", note: "Top 1 Mekari Culture Awardee 2023, created the Pixel design system" },
    { years: "2016 – 2018", role: "Lead Front-end and Mobile Engineer", company: "Sleekr", logo: "/logos/sleekr.png", note: "Led the front-end team, then the React Native app team" },
    { years: "2015 – 2016", role: "Front-end Developer", company: "Harnods", logo: "/logos/harnods.svg", note: "" },
    { years: "2014 – 2015", role: "Web Designer and Front-end Developer", company: "Jakarta Denshi", logo: "", note: "" },
    { years: "2011 – 2014", role: "Web Designer and Front-end Developer", company: "DheZign", logo: "", note: "Sites for Mito, Campina, Asus, Telkomsel and Lenovo" },
  ],

  // Projects, newest first, shown as a list with small thumbnails. Images in public/work/.
  // `icon` is a square project icon in public/icons/ (for example "/icons/moonion.png");
  // a project without one shows its first letter instead.
  // `iconDark: true` puts a transparent icon on a black tile instead of a white one.
  // `flows` lists the automations in a project as pills under its description: { name, tools }. `tools` are shown as icons
  // (icons exist for n8n, Claude, Gemini, Supabase, Next.js, Bubble.io, Stripe, WhatsApp, Telegram, Gmail, Airtable; others show no icon).
  // TEST: only Qustomer, Discovery Property, Zordon and Lawservice have flows so far, taken from your portfolio and what you told me.
  // `url` adds a small link icon beside the name that opens the project.
  // `did` is your own part in the project, from your Upwork portfolio. Add a result or number you can stand behind.
  // `gallery` holds extra pictures in public/work/ that the hover preview steps through after `image`.
  // Show the project screenshots (the stacked thumbnails)? Hidden for now; set to true to bring them back.
  showProjectImages: true,
  projects: [
    { name: "Qustomer", pics: [{"src": "/work/qustomer/inbox.webp", "caption": "Inbox"}, {"src": "/work/qustomer/customers.webp", "caption": "Customer pipeline"}, {"src": "/work/qustomer/customer-profile.webp", "caption": "Customer profile"}, {"src": "/work/qustomer/calendar.webp", "caption": "Calendar"}, {"src": "/work/qustomer/workflow.webp", "caption": "Workflow editor"}, {"src": "/work/qustomer/assistant.webp", "caption": "Assistant"}, {"src": "/work/qustomer/audit-log.webp", "caption": "Audit log"}], role: "Full-stack developer: product architecture, backend, AI integration, UI, and testing", description: "Built a multi-tenant platform for a lead-handling agency that turns inbound enquiries into booked appointments. Leads from WhatsApp (official Cloud API), a website chat widget, email, Instagram DM and a lead webhook land in one inbox and one deduplicated customer record. A guardrailed AI assistant replies only from each client's rules and knowledge base and hands over to a human when unsure. A custom visual workflow engine runs follow-ups and reminders, with Google Calendar booking. Postgres row-level security isolates every client, and every config change is audit-logged.", skills: ["Supabase", "Next.js", "Chatbot Development", "AI Development", "WhatsApp"], line: "AI lead handling and booking platform", did: "Full-stack: architecture, back end, AI integration and UI, on Next.js and Supabase", summary: "", image: "/work/qustomer/inbox.webp", icon: "/icons/qustomer.png", iconDark: true, gallery: ["/work/qustomer/customers.webp", "/work/qustomer/customer-profile.webp", "/work/qustomer/calendar.webp", "/work/qustomer/workflow.webp", "/work/qustomer/assistant.webp", "/work/qustomer/audit-log.webp"], flows: [{ name: "WhatsApp lead replies", tools: ["WhatsApp"] }, { name: "Lead qualification", tools: ["Supabase"] }, { name: "Booking", tools: ["Supabase"] }, { name: "Auto content post", tools: [] }, { name: "Social media and email auto replies", tools: [] }], url: "https://qustomer.id" },
    { name: "Lawservice", pics: [{"src": "/work/lawservice/dashboard.webp", "caption": "Dashboard"}, {"src": "/work/lawservice/contract-shield.webp", "caption": "Contract Shield"}, {"src": "/work/lawservice/hiring-pack-form.webp", "caption": "Hiring Pack"}, {"src": "/work/lawservice/hiring-pack-details.webp", "caption": "Hiring Pack details"}, {"src": "/work/lawservice/sign-up.webp", "caption": "Sign up"}, {"src": "/work/lawservice/billing.webp", "caption": "Billing"}, {"src": "/work/lawservice/admin-overview.webp", "caption": "Admin overview"}, {"src": "/work/lawservice/admin-ai-config.webp", "caption": "Admin AI configuration"}], role: "Product designer and developer: UX/UI, Bubble front end, n8n + Gemini back end, and testing", description: "Built a SaaS for a law firm that checks employment contracts against the labour law of the country they're written for. Users upload a contract in any language; Gemini reads it against that country's law, stored in a File Search (RAG) index the firm manages, and returns each risky clause with a severity and a suggested fix. One click rewrites the clause and exports an updated file that keeps the original layout. A second tool, Hiring Pack, drafts a full set of hiring documents from a short form. Plans and single checks are billed through Stripe.", skills: ["AI Development", "Retrieval Augmented Generation", "Bubble.io", "UX & UI Design", "Stripe"], line: "AI contract-checking SaaS for a law firm", did: "UX and UI, Bubble front end, n8n and Gemini back end with RAG", summary: "", image: "/work/lawservice/dashboard.webp", icon: "/icons/lawservice.png", iconDark: true, gallery: ["/work/lawservice/contract-shield.webp", "/work/lawservice/hiring-pack-form.webp", "/work/lawservice/hiring-pack-details.webp", "/work/lawservice/sign-up.webp", "/work/lawservice/billing.webp", "/work/lawservice/admin-overview.webp", "/work/lawservice/admin-ai-config.webp"], flows: [{ name: "Contract compliance check", tools: ["n8n", "Gemini"] }, { name: "RAG", tools: [] }], url: "" },
    { name: "Discovery Property", description: "Built the portal a property agency uses to run its sales team. Agents log in to see their listings, earnings and commission balance, and managers see how their whole group is performing. Commissions are calculated automatically across different schemes and levels, so nobody has to work them out by hand, and marketing reports are generated for the team. It handles 20k+ listings and thousands of booking orders.", line: "Property platform with automated commissions and marketing reports", did: "Platform to automate commission schemes and reports across 20k+ listings and thousands of booking orders", summary: "", image: "/work/discovery-property.webp", icon: "", gallery: [] as string[], flows: [{ name: "Commission schemes", tools: [] as string[] }, { name: "Marketing reports", tools: [] as string[] }], url: "https://discoveryproperty.id" },
    { name: "STG Global", role: "Full-stack build on Bubble: architecture, design and development", description: "Built a platform where a client and a service provider agree on the terms of a job in one shared place, instead of passing PDFs back and forth. Both sides approve before the work starts, and every change or dispute stays on the same record. Users verify their identity with a government ID and phone number, so each side knows who they are dealing with.", skills: ["Stripe Identity", "Twilio", "Bubble.io", "Multi-language"], line: "Service agreement platform for clients and providers", did: "Platform to create, approve and track service agreements, with ID and phone verification", summary: "", image: "/work/stg.webp", icon: "", gallery: [] as string[], flows: [{ name: "Stripe Identity", tools: ["Stripe"] }, { name: "Twilio Phone Verification", tools: [] as string[] }], url: "https://stgloballlc.com" },
    { name: "AEdigo", role: "Bubble Development & Product Design", description: "Built a full multi-sided service marketplace on Bubble from concept to launch. Designed user flows for multiple roles (providers, clients, admins), architected the database, and implemented complex matching logic and payment workflows. Delivered a production-ready platform with clean UX and scalable backend ready to onboard real users from day one.", skills: ["Bubble.io", "SaaS Development", "No-Code Development", "API Integration", "Web Application"], line: "Multi-sided construction service marketplace", did: "Product design and Bubble build: multi-role flows, database, matching and payments", summary: "", image: "/work/aedigo.webp", icon: "", gallery: [], flows: [{ name: "Stripe Connect", tools: ["Stripe"] }, { name: "Multi-user role", tools: [] }, { name: "Marketplace", tools: [] }] as { name: string; tools: string[] }[], url: "https://aedigo.com" },
    { name: "Surte Global", role: "Full-stack build on Bubble: architecture, design and development", description: "Built a platform that helps importers buy products directly from factories in China. A buyer sends a request for a product, and AI asks a few follow-up questions to pin down exactly what they need. A sourcer then finds suppliers and sends back options, with one chat per request to keep every conversation in one place. Buyers pay with in-app credits.", skills: ["Bubble.io", "Claude"], line: "Sourcing platform for importers", did: "Full-stack: UI/UX design and no-code build on Bubble.io", summary: "", image: "/work/surte.webp", icon: "", gallery: [], flows: [{ name: "Claude", tools: ["Claude"] }, { name: "Multi-role user", tools: [] }] as { name: string; tools: string[] }[], url: "https://surteglobal.com" },
  ],

  // Experimental projects: side builds shown as cards below the latest projects (same fields as `projects`; flows and gallery can stay empty).
  experiments: [
    {
      name: "Moonion",
      role: "Designer, Developer, React Native app, Supabase, AI pipeline, and Google Play launch", description: "Moonion is a kids' learning app (ages 5–12) I designed and shipped on Google Play, built with React Native and Supabase. Each child picks a dream job, and it shapes both their monster and their daily quizzes. Every right answer grows the pet from egg to adult. Claude and Gemini write the questions, and Gemini draws each child's clay-style monster. Parents own the account: Google Play Billing purchases need a parent PIN, there are no ads or tracking SDKs, and AI content can be reported in-app.", skills: ["React Native", "Supabase", "AI Development", "Mobile App Development"],
      line: "AI learning app for kids",
      did: "Full-stack: design, React Native app, Supabase and AI pipeline, launched on Google Play",
      summary: "A learning game for kids on Google Play: each child answers AI-written quizzes and grows a monster from egg to adult.",
      image: "/work/moonion.jpg", icon: "/icons/moonion.png", gallery: ["/work/moonion-2.jpg", "/work/moonion-3.jpg", "/work/moonion-4.jpg"],
      flows: [{ name: "Android app", tools: [] }, { name: "Generative image", tools: [] }] as { name: string; tools: string[] }[],
      url: "https://playmoonion.com",
    },
    { name: "Zordon", role: "Automation engineer: workflow architecture, AI integration, API integrations, and testing", description: "Built an office assistant that lives in a team's Google Chat. Staff mention the bot to request leave, ask about their own or a project's hours, and admins generate client invoices, all in plain words. Built in n8n: Gemini works out what the user wants and pulls the details from the message, while every number is calculated in code from live Clockify time entries and a Google Sheets leave log. Leave goes to a manager for one-click approval, and daily, weekly and monthly hour reports post themselves.", skills: ["n8n", "AI Chatbot", "Automation", "Google Workspace", "API Integration"], line: "AI office assistant inside Google Chat", did: "Automation engineer: n8n workflows with Gemini, Clockify and Google Sheets, API integrations and testing", summary: "", image: "/work/zordon.jpg", icon: "", gallery: ["/work/zordon-2.jpg", "/work/zordon-3.jpg", "/work/zordon-4.jpg"], flows: [{ name: "Leave approval", tools: ["n8n", "Gemini"] }, { name: "Hours reports", tools: ["n8n"] }, { name: "Client invoices", tools: ["n8n", "Gemini"] }], url: "" },
  ],

  // Client testimonials. `source` is where the feedback was given ("Upwork" or "Contra") and `url` an
  // optional link to it. `rating` is the stars the client gave (out of 5); 0 hides the stars.
  testimonials: [
    // From Upwork: 5-star feedback. Name and company given by Akbar; his title at Surte Global was not given, so only the company is shown.
    { quote: "Akbar and his team are detail-oriented developers who take the time to fully understand your project and vision. They consistently deliver on time, welcome feedback, and offer valuable suggestions and guidance as your project evolves. If you have a clear vision and are looking for a reliable development team to bring it to life, look no further. Highly recommended!", name: "Carlos M.", role: "Surte Global", rating: 5, source: "Upwork", url: "https://www.upwork.com/freelancers/appai" },
    { quote: "Akbar built the first version of my platform and was a pleasure to work with throughout. He executed what I asked clearly and reliably, communicated well, and was easy to collaborate with. Happy to recommend him. Thanks for getting us off the ground", name: "Richie F.", role: "Founder, WWAAVE", rating: 5, source: "Upwork", url: "https://www.upwork.com/freelancers/appai" },
    { quote: "It has been a great experience working together. Very professional, detail-oriented, and always responsive to feedback. Delivered high-quality work on time and helped improve the project efficiently. Highly recommended!", name: "Sittiporn C.", role: "Founder, AI Lawfirm", rating: 5, source: "Contra", url: "" }, // TODO: your Contra profile link
    // From Upwork: 5-star feedback on the "Bubble.io MVP" contract (May 2025 to March 2026). Name and company given by Akbar.
    { quote: "Akbar was great to work with. He has the knowledge to do anything we asked for. Definitely will work with him again.", name: "Omar A.", role: "Founder, AEdigo", rating: 5, source: "Upwork", url: "https://www.upwork.com/freelancers/appai" },
  ],

  // Clients from your public portfolio (employers are in `experience`).
  // `logo` is an SVG or PNG in public/clients/; without one the name is shown as text.
  // Empty hides the row.
  clients: [] as { name: string; logo: string }[],

  // Your cal.com link without the domain. Opens as a popup from Contact me. Empty hides the option.
  cal: "appai/free-call",

  // Footer links. Only the ones with a url are shown.
  socials: [
    { label: "Upwork", url: "https://www.upwork.com/freelancers/appai" },
    { label: "LinkedIn", url: "https://www.linkedin.com/in/appai/" },
    { label: "GitHub", url: "" }, // TODO
    { label: "Instagram", url: "https://www.instagram.com/appai/" },
  ],
};

export const links: Record<string, string> = {
  mekari: "https://mekari.com",
  upwork: "https://www.upwork.com/freelancers/appai",
};
