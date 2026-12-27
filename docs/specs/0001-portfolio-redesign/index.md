# 0001. Portfolio redesign for hiring teams

**Date**: 2026-12-27
**Status**: In Progress

## Summary

The portfolio becomes a bold, dark, single theme site aimed at hiring teams. It takes the energy of `abinand-dev.netlify.app` (huge type, small monospace labels, grid and glow) but uses its own lime accent and your real product screenshots. It adds work history, a CV and three case study pages, so the proof of your work no longer depends on live links. It is built inside the current app, starting with one thin slice you can judge early.

## Requirements

**User stories**:
- As a recruiter, I want to see in seconds what you do, where you worked and your CV, so that I can decide whether to talk to you.
- As an engineering manager, I want to read how you approached a real problem, so that I can judge your skill.
- As any visitor, I want to contact you easily from any device.

**Acceptance criteria**:

*Look and motion*
- **AC-1**: Every page uses one dark theme built from shared tokens. No component holds a raw colour class such as `bg-blue-600` or `text-gray-900`.
- **AC-2**: The hero shows the open to work badge, the headline "Complex products, made simple.", a short intro, a "View my work" button (goes to `#work`), a "Get in touch" button (goes to `#contact`), and a layered stack of the three featured project screenshots with two fact cards.
- **AC-3**: There is no splash screen. The hero headline is readable from first paint, and its entrance finishes within 0.8 seconds.
- **AC-4**: Sections reveal once on scroll, a progress bar tracks scroll position, and the hero glow follows a mouse. With reduced motion turned on, nothing moves or scales and the glow stays still. With JavaScript off, all content is visible.

*Home page content*
- **AC-5**: After the hero, the order is Work, Experience, About, Stack, Contact.
- **AC-6**: Work shows EventPorte, Duduplugs and Sloud as large rows, then Vaulta, Payaza Website and Payaza Blog in a smaller grid. Screenshots keep their proportions.
- **AC-7**: A live project shows a "Visit site" link. A closed project (Vaulta) shows a quiet "No longer live" tag and no link. The Payaza Blog link is `https://www.payaza.africa/blog`.
- **AC-8**: Experience lists each role with company, title, dates and 2 to 3 wins, newest first. It holds only real facts from you. If the list is empty, the section and its nav link do not appear.
- **AC-9**: No image shows the name or face of a real product user other than you.

*Case studies*
- **AC-10**: `/work/eventporte`, `/work/duduplugs` and `/work/sloud` each show the title, overview, role, years, tech, problem, approach and captioned screenshots, plus links back to all work and on to the next case study. A featured row links to its page only when the case study exists.
- **AC-11**: An unknown address, including `/work/anything-else`, shows a styled 404 page with a link home.

*Navigation and contact*
- **AC-12**: The nav bar stays at the top, marks the current section, and has a CV button that opens the PDF in a new tab. If no CV path is set, the button does not appear.
- **AC-13**: On phones, a menu button opens a full screen overlay with the nav links, CV and social links. It closes on Escape, on the close button and on choosing a link. Focus stays inside while it is open, then returns to the menu button.
- **AC-14**: Contact offers the form, your email and your city. No phone number appears anywhere on the site.
- **AC-15**: A valid message sends through Getform, then the form clears and shows a success message. Repeated clicks send it once.
- **AC-16**: If sending fails or takes longer than 15 seconds, the typed text stays, and an error appears beside the button with a retry option and your email address.
- **AC-17**: A submission with the hidden spam trap field filled in is not sent.

*Quality*
- **AC-18**: Lighthouse on mobile, run on a production build, scores at least 90 for performance and 95 for accessibility, best practices and SEO, on the home page and one case study.
- **AC-19**: Everything works by keyboard with a visible focus ring. Text contrast meets WCAG AA (the common accessibility standard: at least 4.5 to 1 for body text).
- **AC-20**: Nothing scrolls sideways from 360 to 1920 pixels wide, and tap targets are at least 44 pixels on phones.
- **AC-21**: Each page has its own title, description, canonical address and link preview image. The site has a sitemap, a robots file and `Person` structured data.
- **AC-22**: Vercel Web Analytics records page views, with no cookie banner.

## Decision

**Chosen option**: Option 2: Redesign inside the current app, with case study pages

Rebuild the interface in the existing Next.js 16, React 19 and Tailwind 3 app, with typed content files, three statically built case study pages and a single dark theme.

## Rationale

Reasoning, options and the reference site study: see [rationale.md](rationale.md).

## Feature design

### Design source

The reference is `https://abinand-dev.netlify.app/`, for energy only. Take the type scale contrast, mono labels, thin bordered cards, grid, glow and progress bar. Do not take its orange, splash screen, particle network, globe, scrolling strip or themed form wording.

### Theme tokens

Replace the values in `:root` in [app/globals.css](../../../app/globals.css), delete the `.dark` block, and set `color-scheme: dark`. Keep the shadcn variable names.

| Token | HSL value | Use |
|---|---|---|
| `--background` | `0 0% 3%` | Page |
| `--foreground` | `0 0% 98%` | Headlines, main text |
| `--card` | `0 0% 6%` | Cards, form |
| `--muted-foreground` | `0 0% 64%` | Body text, labels |
| `--primary` | `76 86% 63%` (lime, `#C6F24E`) | Main button, labels, one phrase per section |
| `--primary-foreground` | `0 0% 5%` | Text on lime |
| `--border` | `0 0% 15%` | Hairline borders |
| `--input` | `0 0% 45%` | Field borders (kept lighter so fields are easy to see) |
| `--ring` | same as `--primary` | Focus ring |
| `--destructive` | `0 90% 71%` | Error text |

Set the remaining names (`--popover`, `--secondary`, `--muted`, `--accent` and their foregrounds) to matching neutrals. Remove the unused chart colours. Lime is a highlight, never a large background.

### Type and layout

- Geist and Geist Mono through `next/font/google`, exposed as CSS variables and mapped to `font-sans` and `font-mono`.
- Hero headline: `clamp(2.75rem, 7vw, 6rem)`, weight 800 to 900, letter spacing about `-0.04em`, line height 1. "made simple." is in lime.
- Section headline: `clamp(2rem, 4.5vw, 3.5rem)`. Body: at least 16px.
- Labels: Geist Mono, 12px or larger, uppercase, wide spacing.
- Content width is `max-w-7xl`, with left aligned section headings. Sections have 96 to 128px of vertical space on desktop and 64 to 80px on phones.
- On phones the hero stacks: text first, screenshots below. Fact cards stay inside the screen edge.

### Data model

Content lives in typed files. There is no database.

| File | Holds |
|---|---|
| `lib/projects.ts` | `Project[]`, in display order |
| `lib/experience.ts` | `Experience[]`, newest first |
| `lib/profile.ts` | `Profile`, `SkillGroup[]` |

```ts
type Shot = { image: StaticImageData; alt: string; caption: string };

type CaseStudy = {
  overview: string;      // 40 to 80 words
  problem: string;       // 80 to 150 words
  approach: string;      // 120 to 250 words
  screenshots: Shot[];   // at least 1
};

type ProjectBase = {
  slug: string;          // unique key, used in the URL
  title: string;
  summary: string;       // 1 sentence
  image: StaticImageData;
  imageAlt: string;
  technologies: string[];
  featured: boolean;
};

type ProjectStatus =
  | { status: "live"; liveUrl: string }
  | { status: "closed"; liveUrl?: never };

// A case study requires role and years
type ProjectStory =
  | { caseStudy: CaseStudy; role: string; years: string }
  | { caseStudy?: undefined; role?: string; years?: string };

export type Project = ProjectBase & ProjectStatus & ProjectStory;

export type Experience = {
  company: string;
  title: string;
  start: string;         // "YYYY-MM"
  end?: string;          // empty means "Present"
  wins: [string, string] | [string, string, string];
  technologies?: string[];
};

export type SkillGroup = { name: string; skills: string[] };

export type Profile = {
  name: string;
  headline: { lead: string; accent: string };
  intro: string;         // hero, up to 30 words
  about: string[];       // up to 90 words in total
  city: string;
  email: string;
  socials: { label: "GitHub" | "LinkedIn" | "X"; url: string }[];
  heroFacts: [HeroFact, HeroFact];
  openToWork: boolean;
  cvPath?: string;       // "/cv.pdf"
};
type HeroFact = { value: string; label: string };
```

Relationships: a project has zero or one case study. Experience and skill groups stand alone.

Remove the old `id`, `github`, `category` and `demo` fields. The placeholder GitHub links go with them.

### Routes and outside calls

| Surface | Kind | Input | Output | Access | Errors |
|---|---|---|---|---|---|
| `/` | Static page | none | Home page | Public | none |
| `/work/[slug]` | Static page, from `generateStaticParams`, with `dynamicParams = false` | `slug` (awaited, since `params` is a promise) | Case study | Public | 404 when unknown |
| `not-found` | Static page | none | Styled 404 | Public | none |
| `opengraph-image` (home and case study) | Built image, 1200 by 630 | `slug` for a case study | PNG | Public | none |
| `sitemap.xml`, `robots.txt` | Built files | Project list | Files | Public | none |
| Getform endpoint already in [components/Contact.tsx](../../../components/Contact.tsx) | `POST`, form data | `name`, `email`, `message`, spam trap | Any 2xx status is success | Public | Other status, network failure, 15 second timeout |

### Value sourcing

| Where | Value | Source |
|---|---|---|
| Hero | Badge "Open to new roles" | Shown when `profile.openToWork` is true |
| Hero | Headline, intro | `profile.headline`, `profile.intro` (drafted from the current hero and About text, approved by you) |
| Hero | Screenshots | `image` of the three `featured` projects, in list order |
| Hero | Fact cards | `profile.heroFacts`. Start with "6+ years" / "Building web products" and "4 domains" / "Payments, ticketing, social, commerce", both drawn from the current site text |
| Work | Large rows or small grid | `featured` |
| Work | "Visit site" or "No longer live" | `status`, `liveUrl` |
| Work | "Read case study" link | `caseStudy` exists, then `/work/${slug}` |
| Experience | Dates | `start` and `end`, formatted as "Mar 2023 to Present" |
| Case study | Next link | Next project with a case study, in list order, wrapping to the first |
| Nav | Current section | The section in view (IntersectionObserver). On a case study page, links go to `/#work` and so on, and "Work" is marked |
| Metadata | Site address | `NEXT_PUBLIC_SITE_URL`, else `https://` plus `VERCEL_PROJECT_PRODUCTION_URL`, else `http://localhost:3000` |
| Metadata | Case study title, description | "`title` case study, `profile.name`" and `summary` |
| Structured data | `Person` fields | `profile`: name, email, city, social links; job title "Frontend focused full stack engineer" |
| Contact | Email in the error message | `profile.email` |
| Footer | Year | Date at build time |

### Components

| Component | State | Notes |
|---|---|---|
| `Navbar` | Rebuild | Includes `MobileMenu` |
| `Hero`, `About`, `Contact`, `Footer` | Rebuild | Footer is one slim row |
| `Projects` | Rebuild | Uses `ProjectRow` (large) and `ProjectCard` (small) |
| `Experience`, `Stack` | New | Stack groups: Frontend (React, Next.js, TypeScript, Tailwind CSS), Backend (Node.js, NestJS, GraphQL, PostgreSQL, MongoDB), Tools (Docker, Git) |
| `MobileMenu` | New | Native `<dialog>` opened with `showModal()`. Lock page scroll while open |
| `Reveal`, `ScrollProgress`, `CursorGlow` | New | The only shared motion parts |
| `SectionHeading`, `Button`, `Tag`, `SocialLinks` | New | `SocialLinks` replaces three copies of the same icons |
| `ui/spinner` | Keep | |
| `ui/sonner` | Remove | Form messages are inline |

Sections are server components by default. Only the nav, menu, motion parts and form run in the browser.

### Motion rules

- One `LazyMotion` provider with `domAnimation` and `strict`, using `m` components, inside `MotionConfig reducedMotion="user"`.
- The hero headline moves with a CSS transform only. It never starts invisible, because that delays the largest paint (the moment the main content shows).
- `Reveal`: 24px rise and fade, 0.5 seconds, once, up to 0.08 seconds between siblings. A `<noscript>` style makes everything visible when scripts are off.
- `CursorGlow` updates CSS variables at most once per frame. It runs only for a real mouse, and only without reduced motion.
- The CSS smooth scroll on `html` applies only without reduced motion.
- Card hover: border brightens and the image scales to 1.03. No bouncing.

### Form states

`idle` → `sending` → `sent` or `failed`. `failed` → `sending` on retry. `sent` → `idle` when typing starts again.

- The button stays enabled and the browser's own checks point out missing or invalid fields. It is disabled only while `sending`.
- Messages sit in an `aria-live` region, so screen readers announce them.
- The spam trap is hidden from people, screen readers and the Tab key. If it is filled in, show the success message and send nothing. Confirm Getform's own trap field name in its docs, so its server side check also applies.

### Images

- Shrink the originals to at most 2400px wide, each under 500 KB. Keep PNG or WebP so interface text stays sharp.
- Use `object-cover object-top` in frames that match the screenshots (about 1.74 to 1), static imports with `placeholder="blur"`, and correct `sizes`.
- Preload only the front hero screenshot, using `preload` (Next.js 16 deprecates `priority`).
- Duduplugs: the current screenshot shows other users' names and photos in the feed, stories and suggestions, so cropping isn't enough. Retake it with demo accounts, or blur those details.
- Vaulta and Sloud look like test data ("Tunde Test"). Confirm that before launch.

### Key invariants

- `slug` is unique, and exactly three projects are `featured`.
- A closed project can't have a `liveUrl`, and a case study can't lack a role or years. Types enforce both.
- Case studies use public information only: no internal numbers, and no claims you haven't confirmed.
- No placeholder text reaches production.

### Security model

The site is public and read only, with no accounts. Visitors send a name, email and message straight to Getform, and the site stores nothing. The Getform address is visible in the browser by design. The CV is public once deployed, so remove your home address and phone number from it.

### Configuration required

- `NEXT_PUBLIC_SITE_URL`: the full public address, for example `https://example.com`. Optional until you have a custom domain.
- In the Vercel dashboard: turn on Web Analytics. Check that system environment variables are exposed to the project.

### Critical test scenarios

- Happy path: land, choose "View my work", open the EventPorte case study, go to the next one, return to the work list. Verifies **AC-2**, **AC-6**, **AC-10**
- Form success, with a double click on Send. Verifies **AC-15**
- Form failure (server error, offline, timeout): text is kept, then retry works. Verifies **AC-16**
- Spam trap filled in: no request leaves the browser. Verifies **AC-17**
- Phone menu by keyboard: open, Tab through, Escape, focus returns. Verifies **AC-13**
- Closed project: Vaulta has a tag and no link. Verifies **AC-7**
- Unknown case study address returns a 404. Verifies **AC-11**
- Reduced motion on, then JavaScript off: all content visible and still. Verifies **AC-4**
- Widths 360, 768, 1280 and 1920: no sideways scroll. Verifies **AC-20**

## Content needed from you

Rough notes are fine. They become a draft, and nothing goes live until you approve it.

**Before slice 1**
- EventPorte: your role, the years, and team size if you are happy to share it.
- EventPorte: who used it, and what problem were they stuck on?
- EventPorte: what was the hardest part to build, and how did you solve it?
- EventPorte: 2 to 4 public screenshots.

**Before slice 2**
- Work history: company, title, start and end month, and 2 to 3 wins for each role.

**Before slice 3**
- The same four EventPorte items, for Duduplugs and Sloud.

**Before launch**
- Your CV as a PDF, without your home address or phone number.
- A clean Duduplugs screenshot.

## Build plan

Order: thin slice first. Work on a branch, and review each slice on its Vercel preview link. Merge to `main` once, after slice 4.

**Slice 1: one thread through everything**
1. [x] Add the theme tokens, fonts and base styles. Remove the light theme values. Satisfies **AC-1**, **AC-19**
2. [x] Reshape `lib/projects.ts`, and add `lib/profile.ts` with the types above. Correct the Payaza links, and mark Vaulta closed. Satisfies **AC-7**
3. [x] Shrink the project images. Satisfies **AC-18**
4. [x] Build `Button`, `Tag`, `SectionHeading`, `SocialLinks` and the motion parts. Satisfies **AC-3**, **AC-4**, **AC-19**
5. [x] Build the nav bar and phone menu. Satisfies **AC-12**, **AC-13**
6. [x] Build the hero. Satisfies **AC-2**, **AC-3**
7. [ ] Build the case study page with EventPorte, and the 404 page. Satisfies **AC-10**, **AC-11** (Page and 404 are built and checked with sample text. Waiting for the EventPorte content.)
8. [x] **Pause for your review of the look on the preview link** before building on it. Satisfies **AC-1**, **AC-2**

**Slice 2: the rest of the home page**

9. [x] Build the Work section with large rows and the small grid. Satisfies **AC-5**, **AC-6**, **AC-7**
10. [ ] Build Experience from your facts. Satisfies **AC-5**, **AC-8** (Section built and checked with sample data. It stays hidden until your work history is in `lib/experience.ts`.)
11. [x] Build About, Stack and the footer. Satisfies **AC-5** (Footer done early, since every page needs it.)
12. [x] Rebuild Contact with its form states and spam trap, and drop the phone number. Satisfies **AC-14**, **AC-15**, **AC-16**, **AC-17**

**Slice 3: the remaining case studies**

13. [ ] Add the Duduplugs and Sloud case studies. Satisfies **AC-10**
14. [ ] Replace the Duduplugs screenshot, and check every image for real people's details. Satisfies **AC-9** (Other users are blurred for now. A clean retake is still better.)

**Slice 4: launch quality**

15. [x] Add metadata, preview images, sitemap, robots and structured data. Satisfies **AC-21**
16. [x] Add `@vercel/analytics` and its `Analytics` component to the root layout. Satisfies **AC-22**
17. [ ] Add the CV and set `cvPath`. Satisfies **AC-12**
18. [x] Remove `sonner`, `next-themes`, the unused starter SVGs and the Unsplash image rule. Satisfies **AC-1**, **AC-18**
19. [ ] Check keyboard use, contrast, all four widths, reduced motion and Lighthouse on a production build, and send one real test message. Satisfies **AC-4**, **AC-15**, **AC-18**, **AC-19**, **AC-20**

## Consequences

**Positive**:
- Hiring teams get your history, CV and depth in one visit.
- Your proof survives when a product closes.
- Changing the accent or text means editing one file.
- Much smaller images, and fewer packages.

**Negative / tradeoffs**:
- Launch waits on your writing: three case studies, your work history and a CV.
- Text changes need a code edit and a deploy.
- Visitors who prefer light pages have no option.
- Public information only means case studies will have few hard numbers.
- The open to work badge is visible to a current employer.

**Neutral**:
- Rolling back means reverting one merge. No data moves.
- The heading "Projects" becomes "Work", so old `#projects` links land at the top of the page.

## Follow-up

- [ ] Decide whether to show your full name. LinkedIn uses "Oluwaseun Jayeoba" and the site says "Seun Jay", so a recruiter with your CV may not connect them.
- [ ] Consider a custom domain, then set `NEXT_PUBLIC_SITE_URL`.
- [ ] Consider a Vaulta case study later. The dashboard is strong work, and it no longer needs a live product.
- [ ] Agent Skills and MCP servers for Vercel and Next.js were put off. A skill could teach the build those conventions, and a Vercel server could read deploy logs.
- [ ] There is no `AGENTS.md`. Running `/audit` would record the stack and these theme rules for later work.
- [ ] Recheck the live links every few months, and mark any closed product as `closed`.
