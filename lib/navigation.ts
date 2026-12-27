import { experience } from "./experience";

/** Sections on the home page, in order. Each id must exist on the page. */
export const navLinks = [
  { id: "work", label: "Work" },
  ...(experience.length > 0 ? [{ id: "experience", label: "Experience" }] : []),
  { id: "about", label: "About" },
  { id: "stack", label: "Stack" },
  { id: "contact", label: "Contact" },
];
