---
name: seun-jay-portfolio
source: spec docs/specs/0001-portfolio-redesign (reference for energy only: abinand-dev.netlify.app)
character: "Dark, confident and precise. Very large tight headlines beside small monospace labels, with real product screenshots as the main visual."
tokens: "Colours in app/globals.css, fonts and type sizes in tailwind.config.js. Read them there, never copy them here."
contrast: "On the page background: muted text 8.0:1, lime 15.5:1, field borders 4.2:1. Text on lime 15.0:1."
---

## Build mandate
Every page ships complete: a clear headline, real copy, proof, a next step and the shared nav and footer. No placeholder text.

## Character and direction
One dark theme, one accent. Depth comes from a faint grid, one soft glow and thin borders, not from heavy shadows.

## Composition patterns
- Content width is `max-w-7xl`, left aligned.
- Page openers use `text-display` over `bg-grid` and `bg-glow`. Sections open with `SectionHeading`.
- Sections are divided by a thin border.

## Component and usage rules
- Lime marks the main button, small labels and one phrase per heading. Never a large background.
- Links and buttons share `buttonStyles`. One primary button per view.
- Labels are `font-mono text-label uppercase`. Body text is never monospace.
- Use `Reveal` for scroll entrances and `hero-rise` for page openers. Openers move but never start invisible.
- Screenshots keep their own proportions.

## Responsive and accessibility direction
- Phones: one column, full width buttons, tap targets of at least 44px.
- Motion respects the reduced motion setting, and content shows without JavaScript.
