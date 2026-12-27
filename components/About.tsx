import { profile } from "@/lib/profile";
import Reveal from "./motion/Reveal";
import Section from "./Section";
import SectionHeading from "./SectionHeading";

export default function About() {
  return (
    <Section id="about">
      <Reveal className="grid gap-10 lg:grid-cols-2 lg:gap-16">
        <SectionHeading label="About" title="Frontend first, at home" accent="across the stack." />
        <div className="space-y-5 text-pretty text-lg leading-relaxed text-muted-foreground lg:pt-9">
          {profile.about.map((paragraph) => (
            <p key={paragraph}>{paragraph}</p>
          ))}
        </div>
      </Reveal>
    </Section>
  );
}
