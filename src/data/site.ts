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
    badge: "Open to work",
  },
  // The About paragraph. {mekari} and {upwork} become links.
  about:
    "I’m a freelance AI automation specialist. I connect payments, messaging, email and AI into workflows with n8n, and build the apps around them when a project needs one. Before this I spent 15 years in digital products and delivered 100+ projects, covering the full process from product architecture and UX design to development, including five years at {mekari}. Top Rated on {upwork} with 100% Job Success.",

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

  // Automations you have built, one card each. Empty hides the section.
  // DRAFT EXAMPLES: written from your Upwork portfolio as placeholders. Replace each with what really happens.
  // `title` is the trigger, `text` what the automation does and delivers, `tools` the integrations shown as icons.
  // Icons exist for: n8n, Claude, Gemini, Supabase, Next.js, Bubble.io, Stripe, WhatsApp, Telegram, Gmail, Airtable.
  // A tool without an icon is not shown. The cards run in two rows: the first half drifts left, the second half right.
  automations: [
    { title: "A lead writes in on WhatsApp or web chat", text: "AI replies, qualifies the lead and books a slot.", tools: ["WhatsApp", "Claude", "Supabase"] },
    { title: "A contract is uploaded", text: "AI checks it against the firm’s rules and returns a findings report.", tools: ["n8n", "Gemini", "Bubble.io"] },
    { title: "A new prospect is found", text: "Contact emails come from Hunter.io, Ahrefs and Semrush, and AI writes and sends the outreach email offering the product.", tools: [] as string[] },
    { title: "A client books a consulting session", text: "Stripe takes payment and the video call is scheduled.", tools: ["Bubble.io", "Stripe"] },
    { title: "New items arrive from several sources", text: "They are filtered into a digest sent to email, WhatsApp and Telegram.", tools: ["n8n", "Supabase", "Gmail", "WhatsApp", "Telegram"] },
    { title: "A teammate asks for leave or an invoice in Google Chat", text: "Gemini reads the request, the numbers come from Clockify and Google Sheets, and leave goes to a manager for one-click approval.", tools: ["n8n", "Gemini"] }, // Zordon, from your Upwork portfolio
  ],

  // Projects, newest first, shown as a list with small thumbnails. Images in public/work/.
  // `icon` is a square project icon in public/icons/ (for example "/icons/moonion.png");
  // a project without one shows its first letter instead.
  // `iconDark: true` puts a transparent icon on a black tile instead of a white one.
  // `url` adds a small link icon beside the name that opens the project.
  // `did` is your own part in the project, from your Upwork portfolio. Add a result or number you can stand behind.
  // `gallery` holds extra pictures in public/work/ that the hover preview steps through after `image`.
  projects: [
    {
      name: "Moonion",
      line: "AI learning app for kids",
      did: "Full-stack: design, React Native app, Supabase and AI pipeline, launched on Google Play",
      summary: "A learning game for kids on Google Play: each child answers AI-written quizzes and grows a monster from egg to adult.",
      image: "/work/moonion.jpg", icon: "/icons/moonion.png", gallery: ["/work/moonion-2.jpg", "/work/moonion-3.jpg", "/work/moonion-4.jpg"],
      url: "https://playmoonion.com",
    },
    { name: "Qustomer", line: "AI lead handling and booking platform", did: "Full-stack: architecture, back end, AI integration and UI, on Next.js and Supabase", summary: "", image: "/work/lead-inbox.jpg", icon: "/icons/qustomer.png", iconDark: true, gallery: ["/work/lead-inbox-2.jpg", "/work/lead-inbox-3.jpg", "/work/lead-inbox-4.jpg", "/work/lead-inbox-5.jpg"], url: "https://qustomer.id" },
    { name: "Discovery Property", line: "Property platform with automated commissions and marketing reports", did: "Platform to automate commission schemes and reports across 20k+ listings and thousands of booking orders", summary: "", image: "/work/discovery-property.jpg", icon: "", gallery: [] as string[], url: "https://discoveryproperty.id" },
    { name: "Zordon", line: "AI office assistant inside Google Chat", did: "Automation engineer: n8n workflows with Gemini, Clockify and Google Sheets, API integrations and testing", summary: "", image: "/work/zordon.jpg", icon: "", gallery: ["/work/zordon-2.jpg", "/work/zordon-3.jpg", "/work/zordon-4.jpg"], url: "" },
    { name: "AEdigo", line: "Multi-sided construction service marketplace", did: "Product design and Bubble build: multi-role flows, database, matching and payments", summary: "", image: "/work/aedigo.jpg", icon: "", gallery: ["/work/aedigo-2.jpg", "/work/aedigo-3.jpg", "/work/aedigo-4.jpg"], url: "https://aedigo.com" },
    { name: "Lawservice", line: "AI contract-checking SaaS for a law firm", did: "UX and UI, Bubble front end, n8n and Gemini back end with RAG", summary: "", image: "/work/contract-checker.jpg", icon: "/icons/lawservice.png", iconDark: true, gallery: ["/work/contract-checker-2.jpg", "/work/contract-checker-3.jpg", "/work/contract-checker-4.jpg"], url: "" },
    { name: "Surte Global", line: "Sourcing platform for importers", did: "Full-stack: UI/UX design and no-code build on Bubble.io", summary: "", image: "/work/surte.jpg", icon: "", gallery: ["/work/surte-2.jpg", "/work/surte-3.jpg"], url: "https://surteglobal.com" },
  ],

  // Client testimonials. `source` is where the feedback was given ("Upwork" or "Contra") and `url` an
  // optional link to it. `rating` is the stars the client gave (out of 5); 0 hides the stars.
  testimonials: [
    { quote: "Paistudio built the first version of my platform and was a pleasure to work with throughout. He executed what I asked clearly and reliably, communicated well, and was easy to collaborate with. Happy to recommend him. Thanks for getting us off the ground", name: "Richie F.", role: "Founder, WWAAVE", rating: 5, source: "Upwork", url: "https://www.upwork.com/freelancers/appai" },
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
