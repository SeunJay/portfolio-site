import { skillGroups } from "@/lib/profile";
import Reveal from "./motion/Reveal";
import Section from "./Section";
import SectionHeading from "./SectionHeading";

export default function Stack() {
  return (
    <Section id="stack">
      <Reveal>
        <SectionHeading label="Stack" title="What I" accent="build with." />
      </Reveal>

      <div className="mt-14 border-b lg:mt-20">
        {skillGroups.map((group) => (
          <Reveal
            key={group.name}
            className="grid gap-4 border-t py-8 lg:grid-cols-12 lg:gap-14 lg:py-10"
          >
            <h3 className="font-mono text-label uppercase text-muted-foreground lg:col-span-3 lg:pt-2">
              {group.name}
            </h3>
            <ul className="flex flex-wrap gap-x-8 gap-y-2 text-2xl font-semibold tracking-tight sm:text-3xl lg:col-span-9">
              {group.skills.map((skill) => (
                <li key={skill}>{skill}</li>
              ))}
            </ul>
          </Reveal>
        ))}
      </div>
    </Section>
  );
}
