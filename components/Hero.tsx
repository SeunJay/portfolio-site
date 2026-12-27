import { ArrowDown } from "lucide-react";
import Image from "next/image";
import { profile } from "@/lib/profile";
import { featuredProjects } from "@/lib/projects";
import { cn } from "@/lib/utils";
import CursorGlow from "./motion/CursorGlow";
import SocialLinks from "./SocialLinks";
import { buttonStyles } from "./ui/button";
import Tag from "./ui/tag";

/** Front to back, matching the order of the featured projects */
const layers = [
  "bottom-0 left-0 z-30 w-[78%] [animation-delay:100ms]",
  "right-0 top-[19%] z-20 w-[70%] brightness-75 [animation-delay:150ms]",
  "left-[12%] top-0 z-10 w-[62%] brightness-50 [animation-delay:200ms]",
];

function ProductStack() {
  return (
    <div className="relative mx-auto aspect-[5/4] w-full max-w-xl lg:max-w-none">
      {featuredProjects.slice(0, layers.length).map((project, index) => (
        <div
          key={project.slug}
          className={cn(
            "hero-rise absolute overflow-hidden rounded-lg border border-foreground/15 bg-card shadow-2xl shadow-background",
            layers[index],
          )}
        >
          <Image
            src={project.image}
            alt={project.imageAlt}
            placeholder="blur"
            preload={index === 0}
            sizes="(min-width: 1024px) 30rem, 75vw"
            className="h-auto w-full"
          />
        </div>
      ))}

      <dl>
        {profile.heroFacts.map((fact, index) => (
          <div
            key={fact.label}
            className={cn(
              "hero-rise absolute z-40 flex max-w-[11rem] flex-col rounded-lg border bg-card/95 px-4 py-3 shadow-xl shadow-background sm:max-w-[14rem]",
              index === 0 ? "right-0 top-0" : "bottom-[-6%] right-0",
            )}
          >
            <dt className="order-2 mt-1 text-xs text-muted-foreground">{fact.label}</dt>
            <dd className="text-lg font-bold sm:text-xl">{fact.value}</dd>
          </div>
        ))}
      </dl>
    </div>
  );
}

export default function Hero() {
  return (
    <section className="relative isolate overflow-hidden border-b pt-16">
      <div aria-hidden="true" className="bg-grid absolute inset-0 -z-10" />
      <CursorGlow />

      <div className="relative mx-auto grid min-h-[calc(100svh-4rem)] max-w-7xl items-center gap-14 px-4 py-14 sm:px-6 lg:grid-cols-2 lg:gap-12 lg:px-8 lg:py-20">
        <div>
          {profile.openToWork && (
            <Tag className="mb-6 text-foreground">
              <span aria-hidden="true" className="size-2 rounded-full bg-primary" />
              Open to new roles
            </Tag>
          )}
          <p className="font-mono text-label uppercase text-muted-foreground">
            {profile.name}, {profile.role}
          </p>
          <h1 className="hero-rise mt-5 text-display">
            {profile.headline.lead}{" "}
            <span className="block text-primary">{profile.headline.accent}</span>
          </h1>
          <p className="mt-6 max-w-lg text-pretty text-lg leading-relaxed text-muted-foreground">
            {profile.intro}
          </p>
          <div className="mt-9 flex flex-col gap-3 sm:flex-row">
            <a href="#work" className={buttonStyles()}>
              View my work
              <ArrowDown aria-hidden="true" className="size-4" />
            </a>
            <a href="#contact" className={buttonStyles({ variant: "outline" })}>
              Get in touch
            </a>
          </div>
          <SocialLinks className="mt-8" />
        </div>

        <ProductStack />
      </div>
    </section>
  );
}
