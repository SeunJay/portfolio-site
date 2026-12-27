import type { Metadata } from "next";
import Link from "next/link";
import { buttonStyles } from "@/components/ui/button";

export const metadata: Metadata = { title: "Page not found" };

export default function NotFound() {
  return (
    <section className="relative isolate flex min-h-[calc(100svh-6rem)] items-center overflow-hidden pt-16">
      <div aria-hidden="true" className="bg-grid absolute inset-0 -z-10" />
      <div aria-hidden="true" className="bg-glow absolute inset-0 -z-10" />
      <div className="mx-auto w-full max-w-7xl px-4 py-20 sm:px-6 lg:px-8">
        <p className="font-mono text-label uppercase text-primary">Error 404</p>
        <h1 className="mt-5 max-w-3xl text-display">
          This page{" "}<span className="block text-primary">isn&apos;t here.</span>
        </h1>
        <p className="mt-6 max-w-lg text-lg leading-relaxed text-muted-foreground">
          The link may be old, or the address may have a typo. My work is easy to
          find from the home page.
        </p>
        <div className="mt-9 flex flex-col gap-3 sm:flex-row">
          <Link href="/" className={buttonStyles()}>
            Go home
          </Link>
          <Link href="/#work" className={buttonStyles({ variant: "outline" })}>
            See my work
          </Link>
        </div>
      </div>
    </section>
  );
}
