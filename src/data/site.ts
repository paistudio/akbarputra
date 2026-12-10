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
  title: "Akbar Putra | AI Automation and SaaS Product Builder",
  // The search-result snippet (about 150 characters).
  description:
    "Akbar Putra builds AI automations and SaaS products that run in production with n8n, Supabase, Next.js and Bubble. Former UX lead, Top Rated on Upwork.",
  // Role and employer for search engines' structured data.
  jobTitle: "AI Automation and SaaS Product Builder",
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
    line: "I build AI automations and SaaS products that run in production.",
    // An optional separate line above the About paragraph (role label, availability). Both are now part of `about`; empty hides the line.
    role: "",
    open: "",
  },
  // The About paragraph. {mekari} and {upwork} become links.
  about:
    "I’m a product builder across UX design, engineering and AI automation, with 15 years in digital products, five of them in UX design at {mekari}. Today I run Paistudio, a Bubble Agency Partner, and I’m Top Rated on {upwork} with 100% Job Success across 30 projects. I’m open to client projects, contract roles and full-time roles, remote.",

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
