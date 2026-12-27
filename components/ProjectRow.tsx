import Image from "next/image";
import type { Project } from "@/lib/projects";
import { cn } from "@/lib/utils";
import Reveal from "./motion/Reveal";
import ProjectLinks from "./ProjectLinks";
import Tag from "./ui/tag";

type ProjectRowProps = { project: Project; flipped: boolean };

export default function ProjectRow({ project, flipped }: ProjectRowProps) {
  const meta = [project.role, project.years].filter(Boolean).join(", ");

  return (
    <Reveal>
      <article className="group grid items-center gap-8 lg:grid-cols-12 lg:gap-14">
        <div
          className={cn(
            "overflow-hidden rounded-lg border bg-card transition-colors duration-300 group-hover:border-primary/60 lg:col-span-7",
            flipped && "lg:order-2",
          )}
        >
          <Image
            src={project.image}
            alt={project.imageAlt}
            placeholder="blur"
            sizes="(min-width: 1280px) 44rem, (min-width: 1024px) 58vw, 100vw"
            className="h-auto w-full transition-transform duration-500 motion-safe:group-hover:scale-[1.03]"
          />
        </div>

        <div className="lg:col-span-5">
          {meta && <p className="mb-3 font-mono text-sm text-muted-foreground">{meta}</p>}
          <h3 className="text-3xl font-bold tracking-tight sm:text-4xl">{project.title}</h3>
          <p className="mt-4 text-pretty text-lg leading-relaxed text-muted-foreground">
            {project.summary}
          </p>
          <ul className="mb-8 mt-6 flex flex-wrap gap-2" aria-label="Built with">
            {project.technologies.map((name) => (
              <li key={name}>
                <Tag>{name}</Tag>
              </li>
            ))}
          </ul>
          <ProjectLinks project={project} />
        </div>
      </article>
    </Reveal>
  );
}
