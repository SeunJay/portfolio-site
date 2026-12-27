"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useState } from "react";
import { navLinks } from "@/lib/navigation";
import { profile } from "@/lib/profile";
import MobileMenu from "./MobileMenu";
import ScrollProgress from "./motion/ScrollProgress";
import { buttonStyles } from "./ui/button";

/** The home page section crossing the middle of the screen, or null */
function useSectionInView(enabled: boolean) {
  const [id, setId] = useState<string | null>(null);

  useEffect(() => {
    if (!enabled) return;

    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          const { id } = entry.target;
          if (entry.isIntersecting) setId(id);
          else setId((current) => (current === id ? null : current));
        }
      },
      { rootMargin: "-50% 0px -50% 0px" },
    );

    for (const link of navLinks) {
      const section = document.getElementById(link.id);
      if (section) observer.observe(section);
    }
    return () => observer.disconnect();
  }, [enabled]);

  return enabled ? id : null;
}

export default function Navbar() {
  const pathname = usePathname();
  const sectionId = useSectionInView(pathname === "/");
  const activeId = pathname.startsWith("/work/") ? "work" : sectionId;

  return (
    <header className="fixed inset-x-0 top-0 z-50 border-b bg-background/85 backdrop-blur-md">
      <ScrollProgress />
      <div className="mx-auto flex h-16 max-w-7xl items-center justify-between px-4 sm:px-6 lg:px-8">
        <Link
          href="/"
          className="flex h-11 items-center gap-2 font-mono text-sm font-medium transition-colors hover:text-primary"
        >
          <span aria-hidden="true" className="size-2 rounded-full bg-primary" />
          {profile.name}
        </Link>

        <div className="hidden items-center gap-2 md:flex">
          <nav aria-label="Main">
            <ul className="flex">
              {navLinks.map(({ id, label }) => (
                <li key={id}>
                  <Link
                    href={`/#${id}`}
                    aria-current={activeId === id ? "location" : undefined}
                    className="flex h-11 items-center px-4 font-mono text-sm text-muted-foreground transition-colors hover:text-foreground aria-[current]:text-primary"
                  >
                    {label}
                  </Link>
                </li>
              ))}
            </ul>
          </nav>
          {profile.cvPath && (
            <a
              href={profile.cvPath}
              target="_blank"
              rel="noopener noreferrer"
              className={buttonStyles({ size: "small" })}
            >
              View CV
              <span className="sr-only">(PDF, opens in a new tab)</span>
            </a>
          )}
        </div>

        <MobileMenu activeId={activeId} />
      </div>
    </header>
  );
}
