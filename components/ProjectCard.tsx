import Image from "next/image";
import type { Project } from "@/lib/projects";
import ProjectLinks from "./ProjectLinks";

export default function ProjectCard({ project }: { project: Project }) {
  return (
    <article className="group flex h-full flex-col overflow-hidden rounded-lg border bg-card transition-colors duration-300 hover:border-primary/60">
      <div className="aspect-[1.74] overflow-hidden border-b">
        <Image
          src={project.image}
          alt={project.imageAlt}
          placeholder="blur"
          sizes="(min-width: 1024px) 26rem, (min-width: 640px) 50vw, 100vw"
          className="size-full object-cover object-top transition-transform duration-500 motion-safe:group-hover:scale-[1.03]"
        />
      </div>
      <div className="flex flex-1 flex-col p-6">
        <h3 className="text-xl font-bold tracking-tight">{project.title}</h3>
        <p className="mt-2 text-pretty leading-relaxed text-muted-foreground">
          {project.summary}
        </p>
        <p className="mb-6 mt-4 font-mono text-xs leading-relaxed text-muted-foreground">
          {project.technologies.join(", ")}
        </p>
        <div className="mt-auto">
          <ProjectLinks project={project} />
        </div>
      </div>
    </article>
  );
}
