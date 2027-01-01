import type { GlyphName } from "@/data/glyphs";

export const contact = {
  telegram: { label: "@Asilbek_nt", href: "https://t.me/Asilbek_nt" },
  email: { label: "asilbekabdugafforov7@gmail.com", href: "mailto:asilbekabdugafforov7@gmail.com" },
  instagram: { label: "@theasilbek.hq", href: "https://www.instagram.com/theasilbek.hq/" },
  github: { label: "asilbekali", href: "https://github.com/asilbekali" },
  linkedin: { label: "asilbek-abdugafforov", href: "https://www.linkedin.com/in/asilbek-abdugafforov" },
};

export const stack = ["TypeScript", "Node.js", "NestJS", "React", "Next.js", "PostgreSQL", "MongoDB", "Python"] as const;

export type Chapter = {
  title: string;
  text: string;
  visual: "plus" | "generator" | "book" | "robot" | "class" | "work";
};

export const chapters: Chapter[] = [
  {
    title: "A faster plus sign",
    text: "In kindergarten we drew plus signs one by one, in every other box. It felt slow, so I drew one long line across the page and dropped a short one into every box. My teacher called it a mistake. I was looking for a faster way before I knew what a computer was.",
    visual: "plus",
  },
  {
    title: "Grandfather’s generator",
    text: "Science was the language of our home. My grandfather was a physics professor, and my mother is a physics teacher. Once I took his lab equipment up to the roof, spun a small generator and got a painful shock. I ran to him with questions. Why did it shock me? Who invented this? How do we use it?",
    visual: "generator",
  },
  {
    title: "Enter the book",
    text: "On New Year’s Eve 2019 we had no electricity, and I was afraid of the dark. My mother gave my sister and me thick encyclopedias from her school library, and one trick: “Enter the book.” By flashlight I read about radar, the first computers and the network that became the internet. When I looked up, the dark no longer scared me.",
    visual: "book",
  },
  {
    title: "The robot that won",
    text: "In middle school I led our robotics club. I built an autonomous reconnaissance robot with Arduino and C, and it took first place in the Fergana Region Robotics Competition.",
    visual: "robot",
  },
  {
    title: "Three failed exams",
    text: "At the Najot Ta’lim bootcamp I failed the monthly exam three times. Many classmates quit. I kept going, studied with three different groups, and passed the final with 95 out of 100.",
    visual: "class",
  },
  {
    title: "The language wall",
    text: "At Payme I joined the backend team as an intern, and work moved fast in English and Russian. I watched strong technical ideas get lost because someone was missing a word. I left my job to fix that, and founded TH-Labs.",
    visual: "work",
  },
];

export type Project = {
  name: string;
  role: string;
  number: string;
  numberText: string;
  text: string;
  image: string;
  alt: string;
  note?: string;
  links: { label: string; href: string }[];
};

export const projects: Project[] = [
  {
    name: "TH-Labs",
    role: "Founder and CEO of a new AI startup",
    number: "83",
    numberText: "languages. The new voice comes in about 2 seconds.",
    text: "We built it to kill language barriers. It is an AI dubbing system, made from scratch: you speak your language, and they hear theirs.",
    image: "/projects/th-labs.jpg",
    alt: "TH-Labs website: Every call and every video, in your language",
    links: [
      { label: "Try it on th-labs.uz", href: "https://th-labs.uz" },
      { label: "Add it to Chrome", href: "https://chromewebstore.google.com/detail/ldchkkmimnmciglkoajfjmjlnlgdbmkk" },
    ],
  },
  {
    name: "Hamroh",
    role: "Full-stack developer",
    number: "3",
    numberText: "languages in one panel: Uzbek, Russian and English.",
    text: "A relative of mine is a manager at a care center for older people. He told me how hard it was to keep track of other branches, employees and events. So I built one panel for all of it.",
    image: "/projects/hamroh.jpg",
    alt: "Hamroh admin panel: totals and a monthly calendar of activities",
    note: "sample data",
    links: [
      { label: "See the panel code", href: "https://github.com/asilbekali/Hamroh-admin-panel" },
      { label: "Visit hamroh.org", href: "https://hamroh.org" },
    ],
  },
  {
    name: "EduSearch",
    role: "My idea, backend developer",
    number: "500+",
    numberText: "students and 20 education centers used it while I was on the project.",
    text: "Students and education centers find each other here. You say what you want to learn, and it shows courses near you. I have since moved on.",
    image: "/projects/edusearch-map.png",
    alt: "A drawing of EduSearch: a student looks for English courses and sees the nearest education centers on a map",
    note: "English courses near you",
    links: [],
  },
  {
    name: "Lexora",
    role: "My own project",
    number: "200",
    numberText: "students, in about 10 groups at an IELTS center, practice with it.",
    text: "They use it to write better. It teaches English words and shows exactly which letter you got wrong.",
    image: "/projects/lexora.jpg",
    alt: "Lexora: a box to add a word, a button to start practice, and learning statistics",
    note: "sample data",
    links: [{ label: "See the code", href: "https://github.com/asilbekali/Lexora" }],
  },
];

/** How TH-Labs got its own voice data and models. */
export const making = [
  "We went street by street and asked strangers to read a book aloud for about 1 minute.",
  "Their voices became our own audio data.",
  "We trained our own AI models on it.",
];

/** Who works with TH-Labs today. */
export const partners: { name: string; logo: string; href?: string; flag?: boolean }[] = [
  { name: "TechJobs", logo: "/logos/techjobs.svg", href: "https://techjobs.uz" },
  { name: "Najot Ta’lim", logo: "/logos/najot-talim.svg", href: "https://najottalim.uz" },
  { name: "A Korean university", logo: "/logos/korea.svg", flag: true },
  { name: "2 Malaysian companies", logo: "/logos/malaysia.svg", flag: true },
];

export type Small = { name: string; text: string; image: string; problem: string; does: string; tech: GlyphName[]; live?: string; focus?: string };

export const smaller: Small[] = [
  {
    name: "Cody",
    text: "Blog platform",
    image: "/small/cody.jpg",
    problem: "Posts on social media get lost in the feed.",
    does: "A blog of your own for texts, photos and videos. Readers can join and leave comments.",
    tech: ["Next.js", "TypeScript", "Vercel"],
    live: "https://cody-indol.vercel.app",
  },
  {
    name: "VocaBek",
    text: "Telegram bot for learning words",
    image: "/small/vocabek.jpg",
    problem: "New English words are easy to write down and easy to forget.",
    does: "You send a word, its meaning and an example. The bot makes a neat card and posts it to your Telegram channel.",
    tech: ["Next.js", "TypeScript", "Telegram bot"],
  },
  {
    name: "Nasiya app",
    text: "Buy now, pay later in shops",
    image: "/small/phone-shop.jpg",
    focus: "32% 40%",
    problem: "People often buy phones, laptops and furniture now and pay later. Sellers wrote those loans in a notebook.",
    does: "The seller gives the loan in the app. It reminds customers about the loan and the payment date, and they can pay with it too.",
    tech: ["NestJS", "Prisma", "PostgreSQL", "React"],
  },
  {
    name: "UstaTop",
    text: "Find a craftsman nearby",
    image: "/small/ustatop.jpg",
    problem: "It is hard to find a good craftsman and the right tools.",
    does: "You choose a craftsman by experience and rating, add the tools you need, and order both together.",
    tech: ["NestJS", "Prisma", "PostgreSQL", "Telegram bot"],
  },
  {
    name: "Video call",
    text: "Calls right in the browser",
    image: "/small/video-call.jpg",
    problem: "Most call apps want you to install something first.",
    does: "Two people open a page and see each other. The video goes straight from one browser to the other.",
    tech: ["WebRTC", "Socket.IO", "Express", "Node.js"],
  },
  {
    name: "Shop Baza",
    text: "Stock and sales for shops",
    image: "/small/shop-baza.png",
    problem: "Shop owners lose track of what is in stock and what was sold.",
    does: "It counts goods, sales and money, and each worker sees only their own part.",
    tech: ["NestJS", "TypeScript", "Prisma", "PostgreSQL"],
  },
];

export type Entry = {
  title: string;
  text: string;
  result?: string;
  logo?: string;
  icon?: "trophy" | "tree" | "school";
  href?: string;
};

export const record: { group: string; entries: Entry[] }[] = [
  {
    group: "Startup and work",
    entries: [
      {
        title: "BEYOND Accelerator",
        text: "One of 34 startups chosen from 222",
        result: "Graduated",
        logo: "/logos/beyond.svg",
        href: "https://the-tech.media/news/8-startapov-poluchili-investitsionnye-predlozheniya-na-1-million-po-itogam-beyond-demo-day",
      },
      {
        title: "USolve Hackathon",
        text: "A 3-month startup hackathon with 270 teams",
        result: "Finalist",
        logo: "/logos/u-enter.svg",
      },
      {
        title: "TEAM Hub",
        text: "Startup program at TEAM University, 2025",
        result: "Best Project, $2,000",
        logo: "/logos/team-university.svg",
        href: "https://teamuni.uz/en/teamhub",
      },
      {
        title: "IT Park Uzbekistan",
        text: "I joined as a young software engineer",
        result: "Member",
        logo: "/logos/it-park.svg",
        href: "https://outsource.gov.uz/en",
      },
      {
        title: "Payme",
        text: "One of Uzbekistan’s top payment apps",
        result: "Backend intern",
        logo: "/logos/payme.svg",
        href: "https://payme.uz",
      },
    ],
  },
  {
    group: "Learning and teaching",
    entries: [
      {
        title: "Teaching at Najot Ta’lim",
        text: "Like a second teacher, for Python, C, C++ and MySQL",
        result: "Main teacher’s assistant",
        logo: "/logos/najot-talim.svg",
        href: "https://najottalim.uz",
      },
      {
        title: "Full-stack course, Najot Ta’lim",
        text: "Node.js and React",
        result: "Certificate",
        logo: "/logos/najot-talim.svg",
        href: "https://najottalim.uz",
      },
      {
        title: "Bootcamp, Najot Ta’lim",
        text: "C, C++, Python and MySQL",
        result: "95 out of 100",
        logo: "/logos/najot-talim.svg",
        href: "https://najottalim.uz",
      },
      {
        title: "USAID After School program",
        text: "One year of startup training",
        result: "Certificate",
        logo: "/logos/usaid.png",
      },
    ],
  },
  {
    group: "Science and school",
    entries: [
      {
        title: "RSEF science fair",
        text: "Research, Science and Engineering Fair",
        result: "Our AI dubbing paper",
        logo: "/logos/rsef.png",
        href: "https://www.rsef.uz/en",
      },
      {
        title: "Fergana Robotics Competition",
        text: "With a robot I built in 7th grade",
        result: "1st place",
        icon: "trophy",
      },
      {
        title: "School No. 11",
        text: "Top grade in all 22 subjects",
        result: "Principal’s Award",
        icon: "school",
      },
      {
        title: "Uzbekistan Volunteering Club",
        text: "Planting trees and cleaning streets",
        icon: "tree",
      },
    ],
  },
];

export const moments = [
  { src: "/beyonddeomday_certificate.jpg", w: 2560, h: 1441, text: "We did it! BEYOND Demo Day" },
  { src: "/freshmanteam_mountainshiking.jpg", w: 2560, h: 1700, text: "Freshman Academy team, hiking" },
  { src: "/beyond_demoday.jpg", w: 722, h: 986, text: "On stage at Demo Day" },
  { src: "/incubationprogram.jpg", w: 1280, h: 853, text: "Our first $2,000" },
  { src: "/usolve_withteammates.jpg", w: 2560, h: 1512, text: "The USolve hackathon team" },
  { src: "/beyonddeomdaypitching.jpg", w: 2560, h: 1441, text: "Pitching TH-Labs" },
  { src: "/incubationprogramm.jpg", w: 1280, h: 853, text: "TEAM Hub winners" },
  { src: "/beyondteam.jpg", w: 1280, h: 960, text: "All the BEYOND teams" },
];
