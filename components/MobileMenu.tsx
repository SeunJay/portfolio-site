"use client";

import { Menu, X } from "lucide-react";
import Link from "next/link";
import { useEffect, useRef } from "react";
import { navLinks } from "@/lib/navigation";
import { profile } from "@/lib/profile";
import SocialLinks from "./SocialLinks";
import { buttonStyles } from "./ui/button";

export default function MobileMenu({ activeId }: { activeId: string | null }) {
  const dialogRef = useRef<HTMLDialogElement>(null);

  const open = () => {
    dialogRef.current?.showModal();
    document.body.style.overflow = "hidden";
  };

  // The browser hands focus back to the menu button when the dialog closes
  const close = () => dialogRef.current?.close();
  const unlockScroll = () => {
    document.body.style.overflow = "";
  };

  // Turning a phone sideways can reveal the desktop nav, so don't leave the menu over it
  useEffect(() => {
    const desktop = window.matchMedia("(min-width: 768px)");
    const onChange = () => desktop.matches && dialogRef.current?.close();
    desktop.addEventListener("change", onChange);
    return () => {
      desktop.removeEventListener("change", onChange);
      unlockScroll();
    };
  }, []);

  return (
    <div className="md:hidden">
      <button
        type="button"
        onClick={open}
        aria-haspopup="dialog"
        className="flex size-11 items-center justify-center rounded-full border bg-card"
      >
        <Menu aria-hidden="true" className="size-5" />
        <span className="sr-only">Open menu</span>
      </button>

      <dialog
        ref={dialogRef}
        aria-label="Menu"
        onClose={unlockScroll}
        className="m-0 h-dvh max-h-none w-screen max-w-none flex-col overflow-y-auto bg-background px-4 pb-10 text-foreground backdrop:bg-background open:flex sm:px-6"
      >
        <div className="flex h-16 shrink-0 items-center justify-between">
          <span className="font-mono text-sm font-medium">{profile.name}</span>
          <button
            type="button"
            onClick={close}
            className="flex size-11 items-center justify-center rounded-full border bg-card"
          >
            <X aria-hidden="true" className="size-5" />
            <span className="sr-only">Close menu</span>
          </button>
        </div>

        <nav aria-label="Main" className="my-auto py-10">
          <ul>
            {navLinks.map(({ id, label }) => (
              <li key={id} className="border-b">
                <Link
                  href={`/#${id}`}
                  onClick={close}
                  aria-current={activeId === id ? "location" : undefined}
                  className="block py-5 text-heading transition-colors active:text-primary aria-[current]:text-primary"
                >
                  {label}
                </Link>
              </li>
            ))}
          </ul>
        </nav>

        <div className="flex flex-wrap items-center justify-between gap-4">
          <SocialLinks />
          {profile.cvPath && (
            <a
              href={profile.cvPath}
              target="_blank"
              rel="noopener noreferrer"
              className={buttonStyles()}
            >
              View CV
              <span className="sr-only">(PDF, opens in a new tab)</span>
            </a>
          )}
        </div>
      </dialog>
    </div>
  );
}
