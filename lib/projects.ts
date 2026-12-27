import type { StaticImageData } from "next/image";
import duduplugs from "../public/images/duduplugs.webp";
import eventporte from "../public/images/eventporte.webp";
import eventporteTickets from "../public/images/eventporte-tickets.webp";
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
    role: "Sole frontend developer",
    years: "2023 to 2025",
    caseStudy: {
      overview:
        "EventPorte is a ticketing platform where organisers create events and sell tickets, and people find events and buy them. I was the only frontend developer. In its first six months live, it sold over 500,000 tickets across more than 1,000 events.",
      problem: `Organisers needed an easier way to sell tickets online and see their revenue as sales came in. Attendees needed to find events worth going to and buy tickets without a slow or confusing checkout.

Buying for a group made checkout harder. One person often pays for everyone, but each guest needs their own ticket.`,
      approach: `I built checkout so a buyer can keep some tickets and send the rest to other people, with a different email for each ticket. It works across ticket types in one order, such as regular and VIP. Once payment goes through, each person gets their own ticket by email.

I used Redux Toolkit to keep tickets, quantities and emails in step. Each recipient's details are checked, with errors shown beside the right ticket. If a payment fails, is cancelled or is repeated, the order isn't lost. I also kept the form easy to use on a phone, even with many recipients.`,
      screenshots: [
        {
          image: eventporteTickets,
          alt: "EventPorte Retrieve Tickets page with an email field and a Continue button",
          caption: "Buyers can get their tickets back with just their email address.",
        },
      ],
    },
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
