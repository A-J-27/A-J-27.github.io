# ASHISH ANAND (AJ) - PORTFOLIO

**Live site: <https://a-j-27.github.io/>** — hosted free on GitHub Pages (24/7, worldwide CDN, no watermark).

A personal portfolio for Ashish Anand, a B.Tech Computer Science & Engineering (AI & ML) undergraduate at Parul University, Vadodara (2026–2030).

The single page includes an introduction, education timeline, categorized skills, three interactive projects, training cards, and a contact form. A rotating neural globe, restrained scroll reveals, charcoal surfaces, and mint accents give it a developer aesthetic. The layout adapts to mobile, tablet, and desktop and respects reduced-motion preferences.

## Run locally

Requires Node.js 24 (see `.nvmrc`) and pnpm.

```sh
pnpm install
pnpm dev
```

Open <http://localhost:3000>. No environment variables are required.

## Build a static site

```sh
pnpm build
```

Output goes to `dist/client/`. It contains a prerendered `index.html`, the hashed CSS/JS assets, the favicon, `__forms.html`, and the three demo pages — a fully static folder you can serve with any web server:

```sh
npx serve dist/client
```

There is no Netlify-specific code or configuration in this project; the build is plain Vite and works on any static host.

## Deploying (publishing changes)

The site auto-deploys: push to `main` and `.github/workflows/deploy.yml` builds and publishes
to GitHub Pages in ~1 minute. Locally:

```sh
git add -A
git commit -m "Describe the change"
git push
```

Track a deployment: <https://github.com/A-J-27/A-J-27.github.io/actions>
Live site: <https://a-j-27.github.io/>

## Checks

```sh
pnpm typecheck   # tsc --noEmit
pnpm test        # vitest — ContactForm behaviour
pnpm format      # prettier --write
```

## Project map

- `src/routes/index.tsx`: all five portfolio sections and email copy behavior.
- `src/components/SiteHeader.tsx`: sticky navigation, active section tracking, and mobile menu.
- `src/components/NeuralGlobe.tsx`: responsive canvas illustration and motion controls.
- `src/components/Projects.tsx`: project cards and accessible live-demo dialog.
- `src/components/ContactForm.tsx`: validation, submission, loading, success, and retry states.
- `src/lib/site.ts`: identity, public contact email, and share metadata.
- `src/styles.css`: design tokens, layout, responsive rules, and motion.
- `public/demos/`: calculator, memory matching game, and typing sprint. Each HTML file is a complete downloadable source file.
- `public/__forms.html`: static form registration; its field names must match the React form.

The GitHub and LinkedIn profiles were not supplied, so the site does not guess profile URLs. Project cards provide actual downloadable source and playable demos.

## Contact form

The form posts to `/__forms.html`, which is a Netlify Forms registration page. It works on Netlify only.

To collect messages elsewhere, sign up at [Formspree](https://formspree.io), create a form, and in `src/components/ContactForm.tsx` replace the `fetch('/__forms.html', …)` call with a `fetch` to your Formspree endpoint (e.g. `https://formspree.io/f/<your-id>`), and point the form's `action` at the same URL. Until then the form validates and shows its normal states, and the email link and copy-to-clipboard button work as usual.
