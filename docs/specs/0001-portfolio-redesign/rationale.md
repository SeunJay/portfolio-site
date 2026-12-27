# 0001. Portfolio redesign: reasoning

The decision record for [the build spec](index.md). You don't need this file to build.

## Context

The current site is a clean but generic one page portfolio: light background, blue and purple gradients, centred headings, an even card grid. It introduces a person ("Hi, I'm Seun Jay") without saying what they are good at. The main audience is hiring teams, who scan fast, and the two things they look for first, work history and a CV, are missing.

The proof is also fragile. Every project card leans on a "Live Demo" button. Vaulta has shut down and its address no longer resolves, and the Payaza Blog has moved. More products may close over time, so the site needs evidence that outlives them.

There are defects too, found while reading the code:

- No navigation on phones (links are hidden below the `md` breakpoint with nothing in their place).
- The phone link dials `+1234567890` while showing a different number.
- Project screenshots are stretched (`object-fill`), and the six files total about 15 MB.
- Project data holds placeholder `johndoe` GitHub links.
- Colours are hard coded in every component (`bg-blue-600`, `text-gray-900`), although theme tokens (named colour values) already exist.

The site is small (about 1,260 lines), has one maintainer, no database and no tests. Leaving it as is means the portfolio undersells the work it shows.

## Reference site study

Source: `https://abinand-dev.netlify.app/`, viewed on 2026-12-27 at 1440 and 390 pixels wide.

| What it does | Take it? | Why |
|---|---|---|
| Near black canvas (`#050505`) with one hot accent | Yes, with lime | Strong focus. A different accent avoids a clone |
| Very heavy, tight headlines (76px hero, weight 900) | Yes | The biggest single source of its impact |
| Small, widely spaced monospace labels | Yes | Gives order and a technical feel |
| Thin bordered cards, faint grid, soft glow | Yes | Depth at almost no cost |
| Scroll progress bar | Yes | Cheap and useful |
| Floating fact cards over the hero visual | Yes | Good spot for quick facts |
| Splash screen that needs a click or scroll | No | Delays every visitor |
| Particle network, globe, fluid simulation (3 canvases) | No | Constant processor use, says nothing about your work |
| Themed form labels ("Payload data packet") | No | Harder to read |
| Auto scrolling project strip | No | Hard to read and to use by keyboard; many cards were still blank when scrolled to |
| Services and sales copy | No | Aimed at clients, not hiring teams |

It also ships one script bundle of about 631 KB (uncompressed). This design aims much lower.

## Options considered

### Option 1: Restyle in place

Keep the sections and layout. Change colours, fonts and spacing, and fix the defects.

**Pros**:
- Smallest change, quickest to ship.
- Low risk.

**Cons**:
- Still no work history, CV or case studies, which hiring teams need.
- A dark coat of paint on a generic layout stays generic.

### Option 2: Redesign inside the current app, with case study pages

Keep the repo, framework and form service. Replace the theme, rebuild each section, and add a case study page per featured project from typed content files.

**Pros**:
- Fixes both the look and the missing proof.
- Adds only one package and removes two.
- Reverting one merge restores the old site.

**Cons**:
- Touches nearly every component.
- Depends on content only you can supply.

### Option 3: Start fresh from a template or new project

**Pros**:
- A polished look on day one.
- No old code to work around.

**Cons**:
- Looks like everyone else using that template, which defeats the goal.
- Repeats setup that already works here.

## Rationale

Option 2 wins because the gap is in content and structure as much as looks. Hiring teams need history, depth and a CV, and Option 1 supplies none of them. Option 3 trades away the "own identity" you asked for, and saves little on a codebase this small.

Case studies matter more since Vaulta closed. A written page with screenshots still works when the product behind it is gone. That is also why each project carries a `live` or `closed` status, and why nothing on the page depends on a live link.

Smaller calls made while writing the spec:

| Call | Pick | Why | Runner up |
|---|---|---|---|
| Headline | "Complex products, made simple." | True of every project. The earlier idea, "products people trust with money", invites the wrong question after a payments company went bankrupt | "Frontend engineering, end to end." |
| Hero screenshots | The three featured projects | Vaulta was in the original pick, but is now closed with no case study to open | Keep Vaulta in the stack |
| Form feedback | Inline message beside the button | It stays visible and can hold the email fallback. Lets `sonner` and `next-themes` go | Keep the popup |
| Phone menu | Native `<dialog>` | The browser handles focus and the Escape key | A dialog library |
| Animation loading | `LazyMotion` with `domAnimation` | Loads a smaller part of a library already in use | Full `motion` components |
| Link previews | Images generated by Next.js | They stay in step with the content | Hand made image files |
| Theme tokens | Reuse the existing shadcn variable names | `components.json` tools keep working | New names |
