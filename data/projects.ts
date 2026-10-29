export type ProjectEvent = {
  title: string;
  sub: string;
  time: string;
  code?: string;
};

export type Project = {
  slug: string;
  title: string;
  kicker: string;
  tagline?: string;
  quote?: string;
  description: string;
  stack: string[];
  year: string;
  image?: string;
  events?: ProjectEvent[];
  live?: string;
};

// Featured work — shown in the tabbed showcase.
export const featured: Project[] = [
  {
    slug: "th-labs",
    title: "TH-Labs",
    kicker: "AI dubbing with voice preservation",
    tagline: "Translate any video.\nKeep the speaker's voice.",
    quote: "From research paper to product",
    description:
      "A cascaded ASR → NMT → TTS-VC → Sync pipeline behind a live dubbing Studio for 30+ languages, plus the product landing page and an admin console for plans, credits and users.",
    stack: ["Next.js", "FastAPI", "Python", "Docker"],
    year: "2026",
    image: "/work/thlabs.jpg",
    events: [
      { title: "Dub finished", sub: "EN → UZ · voice preserved", time: "2 min", code: "JOB-2041" },
      { title: "Lip-sync aligned", sub: "Drift under 40 ms", time: "Now" },
    ],
    live: "https://th-labs.uz",
  },
  {
    slug: "hamroh",
    title: "Hamroh",
    kicker: "Admin panel for hamroh.org",
    tagline: "Run every branch\nfrom one place.",
    quote: "I built their admin panel",
    description:
      "Admins and super admins manage branches, staff, participants, activities, attendance, announcements and reports.",
    stack: ["React", "TypeScript", "NestJS", "PostgreSQL"],
    year: "2026",
    image: "/work/hamroh.jpg",
    events: [
      { title: "Event check-in open", sub: "214 participants registered", time: "10 min", code: "EVT-0612" },
      { title: "Attendance report sent", sub: "Chilonzor branch", time: "Now" },
    ],
    live: "https://hamroh.org/",
  },
  {
    slug: "lexora",
    title: "Lexora",
    kicker: "AI vocabulary & spelling trainer",
    tagline: "Learn the word.\nThen spell it right.",
    quote: "Anki + a spelling coach + an AI tutor",
    description:
      "Add English words and AI fills in meaning, pronunciation, an example and a memory tip — then quizzes you and marks mistakes character by character.",
    stack: ["React", "Vite", "Express", "AI"],
    year: "2026",
    image: "/work/lexora.jpg",
    events: [
      { title: "“ephemeral” added", sub: "Meaning + memory tip generated", time: "1 min" },
      { title: "Spelling streak", sub: "18 correct in a row", time: "Now", code: "+18" },
    ],
    live: "https://lexora-liard-alpha.vercel.app",
  },
  {
    slug: "nasiya",
    title: "Nasiya",
    kicker: "Installment sales for shops",
    tagline: "Sell on credit.\nNever lose track of a debt.",
    quote: "Nasiya for Shops",
    description:
      "Automates buy-now-pay-later sales between shop owners and customers: customer lists, debt amounts, payment history, statistics and reports, product management — secured with JWT and RBAC.",
    stack: ["NestJS", "Prisma", "PostgreSQL", "React"],
    year: "2025",
    image: "/work/nasiya.jpg",
    events: [
      { title: "New nasiya recorded", sub: "6 months · 2 400 000 so'm", time: "3 min", code: "NS-2271" },
      { title: "Payment received", sub: "Installment 2 of 6 · reminder sent", time: "Now" },
    ],
  },
  {
    slug: "ustatop",
    title: "UstaTop",
    kicker: "Service marketplace backend",
    tagline: "Masters, tools\nand orders — sorted.",
    quote: "RBAC, search and filters at scale",
    description:
      "Manages masters, tools and orders with role-based access, filtering, pagination, search and sorting across regional and product data.",
    stack: ["NestJS", "Prisma", "PostgreSQL"],
    year: "2025",
    image: "/work/ustatop.jpg",
    events: [
      { title: "New order assigned", sub: "Plumber · Yunusobod", time: "4 min", code: "ORD-5530" },
      { title: "Tool returned", sub: "Rotary hammer · checked", time: "Now" },
    ],
  },
];

// Secondary work — shown as a compact index.
export const more: Project[] = [
  {
    slug: "cody",
    title: "Cody",
    kicker: "Personal blog",
    description: "My personal engineering blog.",
    stack: ["Next.js", "TypeScript"],
    year: "2026",
    live: "https://cody-indol.vercel.app",
  },
  {
    slug: "vocabek",
    title: "VocaBek",
    kicker: "Telegram bot + web",
    description: "Save new vocabulary and memorise it easily.",
    stack: ["TypeScript", "Telegraf", "Next.js"],
    year: "2026",
    live: "https://voca-bek.vercel.app",
  },
  {
    slug: "skillswap",
    title: "SkillSwap",
    kicker: "Course platform",
    description: "Auth, role-based access, course management and enrollment.",
    stack: ["NestJS", "Prisma", "React"],
    year: "2026",
  },
  {
    slug: "bionest",
    title: "Bionest.uz",
    kicker: "Digital identity profiles",
    description: "Google OAuth, MongoDB users, bios, skills and links in one place.",
    stack: ["Next.js", "MongoDB", "OAuth"],
    year: "2026",
  },
  {
    slug: "intex",
    title: "Intex",
    kicker: "Full-stack web app",
    description: "NestJS + Prisma backend with JWT, RBAC and Swagger docs.",
    stack: ["NestJS", "Prisma", "React"],
    year: "2025",
    live: "https://intex-blush.vercel.app",
  },
  {
    slug: "callmatch",
    title: "CallMatch",
    kicker: "Real-time video",
    description: "Peer-to-peer video calling in the browser.",
    stack: ["WebRTC", "Socket.io", "React"],
    year: "2025",
    live: "https://video-call-project-gilt.vercel.app",
  },
];
