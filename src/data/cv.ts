// The CV, printed to public/cv.pdf with `npm run cv:pdf` (preview the sheets at /cv-print).
// DRAFT: written from your LinkedIn and Upwork profiles. Edit freely; lines marked TODO need your input.
import { site } from "./site";

export const cv = {
  title: "Freelance AI Automation Specialist",
  location: "Sidoarjo, East Java, Indonesia",

  summary:
    "Freelance AI automation specialist. I connect payments, messaging, email and AI into workflows with n8n, and build the SaaS back ends and front ends around them when a project needs one. 15 years in digital products, covering the full process from product architecture and UX design to development: front-end and mobile engineering first, then five years at Mekari, where I led design for the Talenta HRIS and Platform and Growth tribes. Top Rated on Upwork with 100% Job Success across 30 projects.",

  // Newest first, from LinkedIn. `points` are short and factual; add results and numbers you can stand behind.
  experience: [
    {
      years: "Dec 2023 – now",
      role: "Founder and Director",
      company: "Paistudio",
      points: [
        "Help founders and teams build SaaS, AI and automation products with Bubble, Framer, n8n, Supabase and Next.js, from wireframes to a validated MVP.",
        "Design and build SaaS products and internal tools from idea to launch, as a registered Bubble Agency Partner.",
        "Integrate AI workflows and automation, using Claude and OpenAI steps to classify, summarise, translate and route data.",
        "Top Rated on Upwork: 100% Job Success across 30 projects and more than 2,300 hours logged.",
        "Build and publish no-code templates on the Bubble Marketplace.",
      ],
    },
    {
      years: "Jul 2021 – Dec 2023",
      role: "Lead UI/UX Designer",
      company: "Mekari",
      points: [
        "Named Top 1 Mekari Culture Awardee, Biggest Impact 2023, for setting up a proper design process and creating the Pixel design system that unifies the experience across Mekari products.",
        "Led design for the Talenta (HRIS) and Platform and Growth tribes, and built a design-process culture in the new Platform and Growth tribe.",
        "Worked with stakeholders to bring the new design system to legacy products through revamps and discovery research.",
        "Created the Triple Diamond design process and a design ideation framework in Miro, applied across several Mekari products.",
        "Supported UX engineers in rolling out Pixel 2 in Talenta.",
      ],
    },
    {
      years: "Dec 2018 – Jul 2021",
      role: "UI/UX Designer",
      company: "Mekari",
      points: [
        "Designed helpful, efficient solutions for the HRIS product.",
        "Worked closely with product owners and UX researchers through discovery and solution validation.",
      ],
    },
    {
      years: "Nov 2017 – Nov 2018",
      role: "Mobile Software Engineer",
      company: "Sleekr",
      points: [
        "Led a small team building and maintaining MySleekr, the React Native employee app for claims, leave, overtime, the staff directory and approvals, on iOS and Android.",
        "Reviewed code, paired with other developers and managed production releases.",
      ],
    },
    {
      years: "Mar 2016 – Nov 2017",
      role: "Lead Front-end Developer",
      company: "Sleekr",
      points: [
        "Led the front-end team in feature planning for the HR and accounting software.",
        "Managed and reviewed the core front-end repository, built with Angular 2 and TypeScript.",
      ],
    },
    {
      years: "Feb 2015 – Mar 2016",
      role: "Front-end Developer",
      company: "Harnods",
      points: ["Turned Photoshop interface designs into clean, responsive HTML and CSS, using Sass, jQuery and Bootstrap."],
    },
    {
      years: "May 2014 – Feb 2015",
      role: "Web Designer and Front-end Developer",
      company: "Jakarta Denshi",
      points: ["Designed and built websites for Japanese e-commerce clients at a Japanese-owned IT company in Surabaya."],
    },
    {
      years: "Jul 2011 – May 2014",
      role: "Web Designer and Front-end Developer",
      company: "DheZign Online Solution",
      points: ["Designed and built websites, brand identities and WordPress themes for brands including Mito, Campina, Asus, Telkomsel and Lenovo."],
    },
    {
      years: "Mar 2011 – Aug 2011",
      role: "Web Designer",
      company: "Indonetwork",
      points: ["Analysed the UX and designed the interface for a B2B marketplace site."],
    },
    {
      years: "Apr 2012 – Apr 2020",
      role: "UI/UX Designer, self-employed",
      company: "4S Digital Studio",
      points: ["Ran a small software studio alongside full-time roles, focused on efficient, user-friendly interfaces."],
    },
  ],

  // Taken from the project list on the home page.
  projects: site.projects.map((p) => ({ name: p.name, line: p.line, url: p.url })),

  skills: [
    { group: "AI and automation", items: ["n8n", "Zapier", "Make", "Claude API", "OpenAI API", "AI agents"] },
    { group: "Product build", items: ["Supabase", "Postgres", "Next.js", "Bubble", "Stripe", "API integration", "Airtable"] },
    { group: "Design", items: ["UX and UI design", "Figma", "Product design for SaaS"] },
  ],

  languages: ["Indonesian", "English"],

  // From LinkedIn. Empty hides the section.
  certifications: [
    { year: "2019", name: "Self Leadership, Building Trust and First Time Manager", issuer: "Ken Blanchard" },
  ],

  // TODO: add your education (none on LinkedIn), e.g. { years: "2011 – 2015", degree: "…", school: "…" }. Empty hides the section.
  education: [] as { years: string; degree: string; school: string }[],
};
