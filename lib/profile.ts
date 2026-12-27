type HeroFact = { value: string; label: string };

export type SkillGroup = { name: string; skills: string[] };

export type SocialLabel = "GitHub" | "LinkedIn" | "X";

export type Profile = {
  name: string;
  role: string;
  headline: { lead: string; accent: string };
  /** Hero text, up to 30 words */
  intro: string;
  /** One item per paragraph, up to 90 words in total */
  about: string[];
  city: string;
  email: string;
  socials: { label: SocialLabel; url: string }[];
  heroFacts: [HeroFact, HeroFact];
  /** Shows the "Open to new roles" badge */
  openToWork: boolean;
  /** For example "/cv.pdf". The CV button stays hidden until this is set */
  cvPath?: string;
};

export const profile: Profile = {
  name: "Seun Jay",
  role: "Frontend focused full stack engineer",
  headline: { lead: "Complex products,", accent: "made simple." },
  intro:
    "I turn complicated product requirements into fast, reliable web apps that people find easy to use, from the interface through to the API.",
  about: [
    "I'm a frontend focused full stack engineer with over 6 years of professional experience. I work mainly in React, Next.js and TypeScript, and I also work confidently on the Node.js services behind them.",
    "I've built B2B payment platforms, event ticketing, customer verification flows, analytics dashboards and reusable UI components, taking them from concept to deployment with cross functional teams.",
  ],
  city: "Lagos, Nigeria",
  email: "seunjay92@gmail.com",
  socials: [
    { label: "GitHub", url: "https://github.com/SeunJay" },
    { label: "LinkedIn", url: "https://linkedin.com/in/oluwaseunjayeoba" },
    { label: "X", url: "https://x.com/iamseunjay" },
  ],
  heroFacts: [
    { value: "6+ years", label: "Building web products" },
    { value: "4 domains", label: "Payments, ticketing, social, commerce" },
  ],
  openToWork: true,
};

export const skillGroups: SkillGroup[] = [
  { name: "Frontend", skills: ["React", "Next.js", "TypeScript", "Tailwind CSS"] },
  {
    name: "Backend",
    skills: ["Node.js", "NestJS", "GraphQL", "PostgreSQL", "MongoDB"],
  },
  { name: "Tools", skills: ["Docker", "Git"] },
];
