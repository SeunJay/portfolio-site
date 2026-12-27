"use client";

import { useEffect, useRef } from "react";

const FOLLOWS_MOUSE =
  "(hover: hover) and (pointer: fine) and (prefers-reduced-motion: no-preference)";

/** A soft light behind its parent section. Follows a real mouse, otherwise stays still. */
export default function CursorGlow() {
  const ref = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const glow = ref.current;
    const section = glow?.parentElement;
    if (!glow || !section) return;

    const query = window.matchMedia(FOLLOWS_MOUSE);
    let frame = 0;

    const onMove = (event: PointerEvent) => {
      if (!query.matches) return;
      cancelAnimationFrame(frame);
      frame = requestAnimationFrame(() => {
        const box = section.getBoundingClientRect();
        glow.style.setProperty("--glow-x", `${event.clientX - box.left}px`);
        glow.style.setProperty("--glow-y", `${event.clientY - box.top}px`);
      });
    };

    section.addEventListener("pointermove", onMove);
    return () => {
      cancelAnimationFrame(frame);
      section.removeEventListener("pointermove", onMove);
    };
  }, []);

  return (
    <div
      ref={ref}
      aria-hidden="true"
      className="bg-glow pointer-events-none absolute inset-0"
    />
  );
}
