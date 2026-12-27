import type { Metadata } from "next";
import About from "@/components/About";
import Contact from "@/components/Contact";
import Experience from "@/components/Experience";
import Hero from "@/components/Hero";
import PersonJsonLd from "@/components/PersonJsonLd";
import Projects from "@/components/Projects";
import Stack from "@/components/Stack";
import { pageMetadata } from "@/lib/metadata";
import { profile } from "@/lib/profile";

export const metadata: Metadata = pageMetadata({
  title: `${profile.name}, ${profile.role}`,
  description: profile.intro,
  path: "/",
});

export default function Home() {
  return (
    <>
      <PersonJsonLd />
      <Hero />
      <Projects />
      <Experience />
      <About />
      <Stack />
      <Contact />
    </>
  );
}
