# Jayesh Kubavat — Portfolio

A responsive portfolio built with Next.js App Router, TypeScript, Tailwind CSS, Framer Motion, and Lucide icons. It includes dark and light themes, a selected project showcase, a searchable project archive, detail pages, an interactive Flutter Lab, and a contact form. Portfolio facts live in typed files under `src/data`.

## Run locally

```bash
npm ci
npm run dev
```

Open `http://localhost:3000`.

## Production

```bash
npm run typecheck
npm run lint
npm run build
npm start
```

Deploy to Vercel by importing this repository. Set `NEXT_PUBLIC_SITE_URL` to the canonical production origin in the project environment settings. Without it, metadata uses the local development origin.

## Updating the portfolio

- Profile, education, location, and contact details: `src/data/profile.ts`.
- Add or update projects: `src/data/projects.ts`. Each project supplies a slug, role, category, description, features, technologies, store URLs, accent color, and a `featured` flag. Project-detail routes and sitemap entries are generated from this list.
- Replace conceptual artwork: update `ProjectArt` in `src/components/project-art.tsx` or add authorized project images under `public/images/projects/`. Do not present concept artwork as product screenshots.
- Availability copy: `src/data/profile.ts` and the contact page. Confirm current preference before changing.
- Global palette and responsive layout: `src/app/globals.css`.

## Contact

The form validates fields in the browser and prepares a `mailto:` message. It does not send or store submissions. A server-side email provider, rate limiting and spam controls require service credentials and deployment configuration; none were supplied. Do not report a submission as successful unless the visitor's email client opens.

## Resume and content review

The source résumé itself was not present in the workspace or supplied attachment. This site therefore does not publish a generated résumé file; the résumé links ask the visitor to request it by email. The profile states that the MSc is in progress and asks that current status be confirmed; remote/relocation preference and the notice period also need confirmation. Store listings that did not match the project descriptions were removed. Retained links still need Jayesh’s ownership and attribution confirmation.

## Content strategy

See `PORTFOLIO-COPY-PLAYBOOK.md` for the full site copy and editorial audit. See `PORTFOLIO-RESEARCH-AND-CONTENT-STRATEGY.md` for the portfolio research, service strategy, project selection, and case-study framework.

## Quality notes

See `QUALITY-REPORT.md` for the latest build status and content review items.
