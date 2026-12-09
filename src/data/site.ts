// All page copy lives here. Facts come from Akbar's Upwork profile (Dec 2026).
// Lines marked TODO still need a real value from you.
export const site = {
  name: "Akbar Putra",
  initials: "AP",
  email: "hello@akbarputra.com", // TODO: confirm the real address
  url: "https://akbarputra.com",
  description:
    "Akbar Putra builds AI automation and SaaS products that run in production: n8n, Supabase, Next.js and Bubble, designed by a former UX lead.",

  // Local time shown in the header. IANA zone name, the city and the label beside it.
  clock: { zone: "Asia/Jakarta", city: "Sidoarjo", label: "GMT+7" },

  // Your portrait in public/, e.g. "/me.jpg". Empty shows your initials.
  photo: "", // TODO: add a portrait
  cv: "/cv.pdf", // TODO: add public/cv.pdf

  intro: {
    hello: "Halo, I’m Akbar.",
    line: "I build AI automations and SaaS products that run in production.",
  },
  // The About paragraph. {mekari} and {upwork} become links.
  about:
    "Before building, I spent five years leading UX at {mekari}. Today I run Paistudio, a Bubble Agency Partner, and I’m Top Rated on {upwork} with 100% Job Success across 30 projects.",

  // Toolkit icons: slugs from the simple-icons set.
  toolkit: ["n8n", "Claude", "Supabase", "Next.js", "Figma"],

  // Work experience, newest first.
  experience: [
    { years: "2022 – now", role: "Founder, Bubble and SaaS builder", company: "Paistudio" },
    { years: "2018 – 2023", role: "Lead UX Designer", company: "Mekari" },
    { years: "2016 – 2018", role: "Front-end and Mobile Lead", company: "Sleekr" },
    { years: "2015 – 2016", role: "Front-end Developer", company: "Harnods" },
  ],

  // Projects, newest first. The first one is also the large showcase. Images in public/work/.
  projects: [
    {
      name: "Moonion",
      line: "Learning game for kids, React Native and Supabase",
      summary: "A learning game for kids on Google Play: each child answers AI-written quizzes and grows a monster from egg to adult.",
      image: "/work/moonion.jpg",
      url: "", // TODO: the Google Play link
    },
    { name: "AI Lead Inbox", line: "WhatsApp, web chat, Supabase, Next.js", summary: "", image: "/work/lead-inbox.jpg", url: "" },
    { name: "Zordon", line: "Google Chat assistant, n8n, Gemini", summary: "", image: "/work/zordon.jpg", url: "" },
    { name: "Contract Checker", line: "Legal SaaS, RAG, Bubble", summary: "", image: "/work/contract-checker.jpg", url: "" },
    { name: "OzAnimart", line: "Framer website redesign", summary: "", image: "/work/ozanimart.jpg", url: "" },
  ],

  // Real client reviews from Upwork, with the job they were left on.
  testimonials: [
    { quote: "Akbar built the first version of my platform and was a pleasure to work with throughout.", name: "Marketplace founder", role: "on Upwork, 2026" },
    { quote: "Akbar was great to work with. He has the knowledge to do anything we asked for. Definitely will work with him again.", name: "SaaS MVP client", role: "on Upwork, 2026" },
    { quote: "Akbar has an eye for UI/UX design. I really enjoy working with him!", name: "EZ Docs", role: "on Upwork, 2024" },
  ],

  // Teams and clients from your public portfolio and work history.
  // `logo` is an SVG or PNG in public/clients/; without one the name is shown as text.
  clients: [
    { name: "Mekari", logo: "" },
    { name: "Sleekr", logo: "" },
    { name: "OzAnimart", logo: "" },
    { name: "ReplyRabbit", logo: "" },
    { name: "Vodio", logo: "" },
    { name: "Poteq", logo: "" },
  ],

  // Your cal.com link without the domain, e.g. "akbarputra/30min". Empty shows a slot.
  cal: "", // TODO

  // Footer links. Only the ones with a url are shown.
  socials: [
    { label: "Upwork", url: "https://www.upwork.com/freelancers/appai" },
    { label: "LinkedIn", url: "" }, // TODO
    { label: "GitHub", url: "" }, // TODO
    { label: "Instagram", url: "" }, // TODO
  ],
};

export const links: Record<string, string> = {
  mekari: "https://mekari.com",
  upwork: "https://www.upwork.com/freelancers/appai",
};
