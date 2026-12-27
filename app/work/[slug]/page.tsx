import { ArrowLeft, ArrowRight, ArrowUpRight } from "lucide-react";
import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import Reveal from "@/components/motion/Reveal";
import { buttonStyles } from "@/components/ui/button";
import Tag from "@/components/ui/tag";
import { pageMetadata } from "@/lib/metadata";
import { profile } from "@/lib/profile";
import { caseStudies } from "@/lib/projects";

type Props = { params: Promise<{ slug: string }> };

// Only the case studies listed below exist. Anything else is a 404.
export const dynamicParams = false;

export function generateStaticParams() {
  return caseStudies.map(({ slug }) => ({ slug }));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params;
  const project = caseStudies.find((item) => item.slug === slug);
  if (!project) return {};
  return pageMetadata({
    title: `${project.title} case study, ${profile.name}`,
    description: project.summary,
    path: `/work/${slug}`,
  });
}

function Story({ title, text }: { title: string; text: string }) {
  return (
    <Reveal className="grid gap-6 border-t py-14 lg:grid-cols-3 lg:gap-12 lg:py-20">
      <h2 className="text-heading">{title}</h2>
      <div className="max-w-2xl space-y-5 text-lg leading-relaxed text-muted-foreground lg:col-span-2">
        {text.split("\n\n").map((paragraph) => (
          <p key={paragraph}>{paragraph}</p>
        ))}
      </div>
    </Reveal>
  );
}

export default async function CaseStudyPage({ params }: Props) {
  const { slug } = await params;
  const index = caseStudies.findIndex((item) => item.slug === slug);
  if (index === -1) notFound();

  const project = caseStudies[index];
  const next = caseStudies[(index + 1) % caseStudies.length];
  const { overview, problem, approach, screenshots } = project.caseStudy;

  return (
    <article className="pt-16">
      <header className="relative isolate overflow-hidden">
        <div aria-hidden="true" className="bg-grid absolute inset-0 -z-10" />
        <div aria-hidden="true" className="bg-glow absolute inset-0 -z-10" />
        <div className="mx-auto max-w-7xl px-4 pb-14 pt-10 sm:px-6 lg:px-8 lg:pb-20 lg:pt-16">
          <Link
            href="/#work"
            className="inline-flex h-11 items-center gap-2 font-mono text-sm text-muted-foreground transition-colors hover:text-primary"
          >
            <ArrowLeft aria-hidden="true" className="size-4" />
            All work
          </Link>

          <p className="mt-8 font-mono text-label uppercase text-primary">Case study</p>
          <h1 className="hero-rise mt-4 text-display">{project.title}</h1>
          <p className="mt-6 max-w-2xl text-pretty text-lg leading-relaxed text-muted-foreground sm:text-xl sm:leading-relaxed">
            {overview}
          </p>

          <dl className="mt-10 grid gap-8 border-t pt-8 sm:grid-cols-2 lg:grid-cols-4">
            <div>
              <dt className="font-mono text-label uppercase text-muted-foreground">Role</dt>
              <dd className="mt-2">{project.role}</dd>
            </div>
            <div>
              <dt className="font-mono text-label uppercase text-muted-foreground">Years</dt>
              <dd className="mt-2">{project.years}</dd>
            </div>
            <div>
              <dt className="font-mono text-label uppercase text-muted-foreground">Built with</dt>
              <dd className="mt-3 flex flex-wrap gap-2">
                {project.technologies.map((name) => (
                  <Tag key={name}>{name}</Tag>
                ))}
              </dd>
            </div>
            <div>
              <dt className="font-mono text-label uppercase text-muted-foreground">Status</dt>
              <dd className="mt-3">
                {project.status === "live" ? (
                  <a
                    href={project.liveUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className={buttonStyles({ variant: "outline", size: "small" })}
                  >
                    Visit site
                    <ArrowUpRight aria-hidden="true" className="size-4" />
                    <span className="sr-only">(opens in a new tab)</span>
                  </a>
                ) : (
                  <Tag>No longer live</Tag>
                )}
              </dd>
            </div>
          </dl>
        </div>
      </header>

      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="overflow-hidden rounded-lg border">
          <Image
            src={project.image}
            alt={project.imageAlt}
            placeholder="blur"
            preload
            sizes="(min-width: 1280px) 76rem, 100vw"
            className="h-auto w-full"
          />
        </div>

        <div className="mt-14 lg:mt-20">
          <Story title="The problem" text={problem} />
          <Story title="My approach" text={approach} />
        </div>

        <section aria-labelledby="screens" className="border-t py-14 lg:py-20">
          <h2 id="screens" className="text-heading">
            A closer look
          </h2>
          <div className="mt-10 grid gap-10">
            {screenshots.map((shot) => (
              <Reveal key={shot.caption}>
                <figure>
                  <div className="overflow-hidden rounded-lg border">
                    <Image
                      src={shot.image}
                      alt={shot.alt}
                      placeholder="blur"
                      sizes="(min-width: 1280px) 76rem, 100vw"
                      className="h-auto w-full"
                    />
                  </div>
                  <figcaption className="mt-4 text-muted-foreground">
                    {shot.caption}
                  </figcaption>
                </figure>
              </Reveal>
            ))}
          </div>
        </section>
      </div>

      {next.slug !== project.slug && (
        <Link href={`/work/${next.slug}`} className="group block border-t bg-card">
          <div className="mx-auto flex max-w-7xl items-center justify-between gap-6 px-4 py-14 sm:px-6 lg:px-8 lg:py-20">
            <div>
              <p className="font-mono text-label uppercase text-muted-foreground">
                Next case study
              </p>
              <p className="mt-3 text-heading transition-colors group-hover:text-primary">
                {next.title}
              </p>
            </div>
            <ArrowRight
              aria-hidden="true"
              className="size-10 shrink-0 transition-colors group-hover:text-primary"
            />
          </div>
        </Link>
      )}
    </article>
  );
}
