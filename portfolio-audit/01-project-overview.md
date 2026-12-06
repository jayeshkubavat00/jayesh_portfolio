# Project overview

**Evidence base:** Repository files present in `D:\portfolio`, especially `package.json`, `src/app`, `src/components`, `src/data`, `public`, `README.md`, `QUALITY-REPORT.md`, and the two portfolio planning documents. Findings below describe the checked-in/current filesystem content, not an independently browsed production deployment. Missing evidence is labeled.

## Technology and structure

- **Framework:** Next.js `^16.4.0` App Router, React `^19.3.0`, TypeScript `^5.8.0` (from `package.json`). The installed Next docs are present under `node_modules/next/dist/docs/`, but no source code was changed in this documentation-only audit.
- **Styling:** global CSS in `src/app/globals.css`, Tailwind CSS `^3.4.17` directives/configuration, CSS custom properties and responsive media queries.
- **Motion/icons:** Framer Motion `^12.23.24` and Motion subpackages; Lucide React `^0.468.0`; custom static SVG icon files.
- **Fonts:** `Geist` and `Geist_Mono` loaded with `next/font/google` in `src/app/layout.tsx`. No local font files found.
- **No backend/database dependency found.** Contact interaction launches a prefilled `mailto:` URL; there is no server submission handler in the inspected app.

## Repository layout

```text
D:\portfolio\
├── public/
│   ├── favicon.svg
│   └── portfolio/                 # raster artwork, SVG icon collections
├── src/
│   ├── app/                       # App Router pages, metadata, CSS, route handlers
│   │   ├── about/page.tsx
│   │   ├── contact/page.tsx
│   │   ├── work/page.tsx
│   │   ├── work/[slug]/page.tsx
│   │   ├── layout.tsx, page.tsx, globals.css
│   │   ├── not-found.tsx, opengraph-image.tsx, robots.ts, sitemap.ts
│   ├── components/                # site-nav, footer, project-card, project-art,
│   │                                archive, contact-form, flutter-lab
│   ├── data/                      # profile.ts, projects.ts
│   └── lib/site.ts                # canonical URL fallback
├── package.json / package-lock.json
├── next.config.ts, tailwind.config.ts, postcss.config.mjs
├── tsconfig.json, eslint.config.mjs
├── README.md, QUALITY-REPORT.md
├── PORTFOLIO-COPY-PLAYBOOK.md
└── PORTFOLIO-RESEARCH-AND-CONTENT-STRATEGY.md
```

`node_modules/`, `.next/`, and `tsconfig.tsbuildinfo` were present at audit time. `git status` could not be inspected because this directory did not resolve as a Git worktree (`fatal: not a git repository`). No conclusion is made about tracked/untracked state.

## Routes and navigation

| Route | Source | Purpose |
|---|---|---|
| `/` | `src/app/page.tsx` | Long-form home page with project, services, skills, lab, education, highlights, about and contact sections |
| `/about` | `src/app/about/page.tsx` | About profile and working principles |
| `/work` | `src/app/work/page.tsx` | Searchable/filterable 11-entry project archive |
| `/work/[slug]` | `src/app/work/[slug]/page.tsx` | Static project details generated from `src/data/projects.ts` |
| `/contact` | `src/app/contact/page.tsx` | Email form, email address and LinkedIn |
| 404 | `src/app/not-found.tsx` | Archive recovery link |
| `/robots.txt`, `/sitemap.xml` | `src/app/robots.ts`, `src/app/sitemap.ts` | Generated crawler metadata |
| Open Graph image | `src/app/opengraph-image.tsx` | Generated 1200×630 PNG |

Desktop nav links are Home, Projects, Skills, Services, Education, About (home anchors); Contact me is an email CTA. Mobile nav repeats those anchors, adds Email Jayesh, and has theme control. Footer links to Projects (`/work`), About (`/about`), Contact (`/contact`), email, LinkedIn and `#top`. Detail pages link back to archive and use previous/next cyclic navigation through the project array.

## Reusable components and interaction

- `SiteNav`: fixed header, scroll state, mobile menu, Escape close, persisted light/dark choice in `localStorage`.
- `ProjectCard` + `ProjectArt`: linked archive cards and project art; select slugs map to supplied thumbnail files, all other visuals are generated conceptual phone artwork. All carry conceptual-art labeling.
- `Archive`: client-side text search, category and role filters, live result count and clear-filters empty state. Role filter exact-value behavior is limited to `Solo Developer` and `Team Developer` records.
- `FlutterLab`: four browser UI simulations (messaging, payment state, location, counter/state); explicitly states these are simulations, do not process payment, and do not request actual device location. Uses Framer Motion and reduced-motion hook.
- `ContactForm`: browser-required fields, clipboard copy, `mailto:` preparation and status text; no server persistence/delivery.
- `Footer`: shared identity, site links and current year.

## Responsive and motion implementation

CSS breakpoints found at 900px, 650px and 370px; mobile navigation appears at 650px and under. Grid/card/layout changes occur across these breakpoints. `prefers-reduced-motion: reduce` disables hero drift and selected transitions; Flutter Lab uses Framer Motion's reduced-motion hook. The codebase includes a skip link and labeled controls. Actual rendered behavior has not been independently browser-tested in this audit.

## Build, deployment and known verification

`package.json` scripts: `dev` = `next dev`; `build` = `next build --webpack`; `start` = `next start`; `lint` = `eslint .`; `typecheck` = `tsc --noEmit`. `next.config.ts` disables `X-Powered-By` and declares AVIF/WebP formats for Next image handling; observed page markup uses regular `<img>` elements, so this setting does not establish optimized delivery for those assets. README recommends Vercel and `NEXT_PUBLIC_SITE_URL`; absent that env value, `src/lib/site.ts` uses `http://localhost:3000`.

`QUALITY-REPORT.md` records typecheck/build passing on 2026-12-05, a non-fatal static generation `z-index` warning, 11 generated detail routes, lint not re-run (prior config serialization failure), and no latest browser responsive/keyboard/reduced-motion/console/Lighthouse check. These are repository-reported results, not rerun in this audit.

## Third-party dependencies

Runtime: `next`, `react`, `react-dom`, `framer-motion`, `motion-dom`, `motion-utils`, `lucide-react`. Development/build: TypeScript, Tailwind, PostCSS, Autoprefixer, ESLint/Next ESLint config, Node/React type packages, `@next/swc-wasm-nodejs`, `@eslint/eslintrc`. Exact versions/ranges: `package.json`; lock resolution: `package-lock.json`.
