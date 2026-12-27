import { ArrowRight, ArrowUpRight } from "lucide-react";
import Link from "next/link";
import type { Project } from "@/lib/projects";
import { buttonStyles } from "./ui/button";
import Tag from "./ui/tag";

/** Case study link when one exists, then the live site or a closed tag. */
export default function ProjectLinks({ project }: { project: Project }) {
  return (
    <div className="flex flex-wrap items-center gap-3">
      {project.caseStudy && (
        <Link href={`/work/${project.slug}`} className={buttonStyles({ size: "small" })}>
          Read case study
          <span className="sr-only">: {project.title}</span>
          <ArrowRight aria-hidden="true" className="size-4" />
        </Link>
      )}
      {project.status === "live" ? (
        <a
          href={project.liveUrl}
          target="_blank"
          rel="noopener noreferrer"
          className={buttonStyles({ variant: "outline", size: "small" })}
        >
          Visit site
          <span className="sr-only">: {project.title} (opens in a new tab)</span>
          <ArrowUpRight aria-hidden="true" className="size-4" />
        </a>
      ) : (
        <Tag className="h-11 px-4">No longer live</Tag>
      )}
    </div>
  );
}
