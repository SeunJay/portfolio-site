# Seun Jay's portfolio

The portfolio of Oluwaseun "Seun Jay" Jayeoba, a frontend focused full stack engineer in Lagos, Nigeria.

Built with Next.js 16, React 19, TypeScript, Tailwind CSS 3 and Framer Motion. Hosted on Netlify.

## Run it locally

You need Node.js 20.9 or newer.

```bash
npm install
npm run dev
```

Then open [http://localhost:3000](http://localhost:3000).

| Command | What it does |
|---|---|
| `npm run dev` | Starts the development server |
| `npm run lint` | Checks the code with ESLint |
| `npm run build` | Checks types and makes a production build |
| `npm start` | Serves the production build |

## Change the content

Most text lives in three typed files, so the build fails if something required is missing.

| To change | Edit |
|---|---|
| Name, headline, intro, about text, email, social links, skills | `lib/profile.ts` |
| Projects and case studies | `lib/projects.ts` |
| Work history | `lib/experience.ts` |
| Colours | `app/globals.css` |
| Fonts and type sizes | `tailwind.config.js` |

Good to know:

- **Case studies:** add `caseStudy`, `role` and `years` to a project, and its page appears at `/work/<slug>`.
- **Closed products:** set `status: "closed"` and remove `liveUrl`. The project then shows "No longer live" instead of a link.
- **Work history:** the Experience section and its nav link stay hidden while the list is empty.
- **CV:** put the PDF in `public/` and set `cvPath` in `lib/profile.ts`. The button stays hidden until then.
- **Open to work badge:** set `openToWork` in `lib/profile.ts`.

The design rules are in [design.md](design.md).

## How it's organised

```
app/          Pages, link preview images, sitemap and robots file
components/   Page sections, with shared parts in motion/ and ui/
lib/          Content and helpers
assets/       Fonts used to draw the link preview images
public/       Project screenshots
```

The contact form posts to [Getform](https://getform.io). Its address is in `components/ContactForm.tsx`.

## Deploy

Netlify builds a preview for each pull request.

The site address comes from Netlify's own build settings. To override it, set `NEXT_PUBLIC_SITE_URL` to the full address, such as `https://example.com`.

## License

[MIT License](LICENSE). Feel free to use this as a starting point for your own portfolio.

The licence covers the code only, not the text about me or the product screenshots.
