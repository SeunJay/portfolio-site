import type { StaticImageData } from "next/image";
import duduplugs from "../public/images/duduplugs.webp";
import eventporte from "../public/images/eventporte.webp";
import payazaBlog from "../public/images/payaza-blog.webp";
import payaza from "../public/images/payaza.webp";
import sloud from "../public/images/sloud.webp";
import vaulta from "../public/images/vaulta.webp";

export type Shot = { image: StaticImageData; alt: string; caption: string };

/** Public information only. Separate paragraphs with a blank line. */
export type CaseStudy = {
  overview: string;
  problem: string;
  approach: string;
  screenshots: [Shot, ...Shot[]];
};

type ProjectBase = {
  /** Unique. Used in the case study URL */
  slug: string;
  title: string;
  summary: string;
  image: StaticImageData;
  imageAlt: string;
  technologies: string[];
  /** Large row on the home page, and a place in the hero */
  featured: boolean;
};

type ProjectStatus =
  | { status: "live"; liveUrl: string }
  | { status: "closed"; liveUrl?: never };

/** A case study can't be published without a role and years */
type ProjectStory =
  | { caseStudy: CaseStudy; role: string; years: string }
  | { caseStudy?: undefined; role?: string; years?: string };

export type Project = ProjectBase & ProjectStatus & ProjectStory;
export type ProjectWithCaseStudy = Project & {
  caseStudy: CaseStudy;
  role: string;
  years: string;
};

/** In display order */
export const projects: Project[] = [
  {
    slug: "eventporte",
    title: "EventPorte",
    summary:
      "A modern event ticketing platform for creating, managing, and selling tickets with real-time revenue tracking.",
    image: eventporte,
    imageAlt: "EventPorte home page with event search and a Discover Events button",
    technologies: ["Next.js", "TypeScript", "Tailwind CSS", "Redux Toolkit"],
    featured: true,
    status: "live",
    liveUrl: "https://www.eventporte.com/",
  },
  {
    slug: "duduplugs",
    title: "Duduplugs",
    summary:
      "An African-focused social platform blending engagement, commerce, and community hubs for music, dance, fashion, and culture.",
    image: duduplugs,
    imageAlt: "Duduplugs social feed showing a post with products for sale",
    technologies: ["Next.js", "TypeScript", "Tailwind CSS", "React Query"],
    featured: true,
    status: "live",
    liveUrl: "https://app.duduplugs.com/",
  },
  {
    slug: "sloud",
    title: "Sloud",
    summary:
      "Digital platform for merchants to manage stores, process payments, and track business analytics.",
    image: sloud,
    imageAlt: "Sloud merchant catalog listing products with prices and stock",
    technologies: ["React", "TypeScript", "Tailwind CSS", "Node.js", "MongoDB"],
    featured: true,
    status: "live",
    liveUrl: "https://front.sloud.app/",
  },
  {
    slug: "vaulta",
    title: "Vaulta",
    summary:
      "A cross-border payment solution that enabled fast and secure international transactions for businesses and individuals.",
    image: vaulta,
    imageAlt: "Vaulta dashboard with balances in five currencies and a live exchange rate",
    technologies: ["Next.js", "TypeScript", "Tailwind CSS", "Redux Toolkit"],
    featured: false,
    status: "closed",
  },
  {
    slug: "payaza-website",
    title: "Payaza Website",
    summary: "The official website of Payaza Africa.",
    image: payaza,
    imageAlt: "Payaza Africa website home page",
    technologies: ["Nuxt", "TypeScript", "Tailwind CSS", "Pinia"],
    featured: false,
    status: "live",
    liveUrl: "https://www.payaza.africa/",
  },
  {
    slug: "payaza-blog",
    title: "Payaza Blog",
    summary: "The official blog of Payaza Africa.",
    image: payazaBlog,
    imageAlt: "Payaza Africa blog home page",
    technologies: ["Nuxt", "TypeScript", "Tailwind CSS", "Pinia"],
    featured: false,
    status: "live",
    liveUrl: "https://www.payaza.africa/blog",
  },
];

export const featuredProjects = projects.filter((project) => project.featured);

export const caseStudies = projects.filter(
  (project): project is ProjectWithCaseStudy => project.caseStudy !== undefined,
);
