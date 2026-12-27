import { featuredProjects, projects } from "@/lib/projects";
import Reveal from "./motion/Reveal";
import ProjectCard from "./ProjectCard";
import ProjectRow from "./ProjectRow";
import Section from "./Section";
import SectionHeading from "./SectionHeading";

const otherProjects = projects.filter((project) => !project.featured);

export default function Projects() {
  return (
    <Section id="work">
      <Reveal>
        <SectionHeading label="Work" title="Products I've" accent="helped build." />
      </Reveal>

      <div className="mt-14 space-y-20 lg:mt-20 lg:space-y-28">
        {featuredProjects.map((project, index) => (
          <ProjectRow key={project.slug} project={project} flipped={index % 2 === 1} />
        ))}
      </div>

      <div className="mt-24 lg:mt-32">
        <h3 className="font-mono text-label uppercase text-muted-foreground">More work</h3>
        <ul className="mt-6 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {otherProjects.map((project, index) => (
            <li key={project.slug}>
              <Reveal index={index} className="h-full">
                <ProjectCard project={project} />
              </Reveal>
            </li>
          ))}
        </ul>
      </div>
    </Section>
  );
}
