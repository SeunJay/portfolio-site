type HeroFact = { value: string; label: string };

export type SocialLabel = "GitHub" | "LinkedIn" | "X";

export type Profile = {
  name: string;
  role: string;
  headline: { lead: string; accent: string };
  /** Hero text, up to 30 words */
  intro: string;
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
