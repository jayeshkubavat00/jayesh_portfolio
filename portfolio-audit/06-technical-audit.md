# SEO and technical audit

This is a source inspection, not a live URL crawl or browser audit. No production domain was established from repository evidence. Any runtime-dependent finding is marked accordingly.

## Metadata and crawl files

- Root metadata in `src/app/layout.tsx`: title template `Jayesh Kubavat | Flutter Developer` / `%s | Jayesh Kubavat`; description: “Jayesh Kubavat is a Flutter developer building Android and iOS applications with Dart, Firebase, API integrations, and maintainable app architecture.” Canonical `/`; Open Graph and Twitter title/descriptions/card present; `robots:{index:true,follow:true}`.
- About, Work, Contact and project detail routes set page-specific title, description and canonical. Project detail adds Open Graph article metadata.
- `src/app/opengraph-image.tsx` generates a 1200×630 PNG; alt text identifies Jayesh and Flutter Mobile Application Developer. `public/favicon.svg` exists.
- `src/app/robots.ts` allows all and advertises `${siteUrl}/sitemap.xml`. `src/app/sitemap.ts` generates home, work, about, contact and 11 project URLs with dynamic current `lastModified`, monthly change frequency and priorities.
- `siteUrl` is `NEXT_PUBLIC_SITE_URL` or `http://localhost:3000`. README explicitly says to set production canonical origin. A deployment without configuration may emit incorrect canonical, Open Graph, robots sitemap and sitemap host URLs.
- JSON-LD `Person` schema in root layout includes name, job title, email, URL, Rajkot/Gujarat/India, LinkedIn and knowsAbout. Static address fields say Rajkot, aligned with profile, but conflict with the supplied user positioning (Ahmedabad).

## Semantics and accessibility signals

Positive source evidence: root `<html lang="en">`; skip-to-content link; `<main>`; labeled main navigation; heading hierarchy is present; meaningful image alt text for hero and about badge (logo nav/footer intentionally empty alt); search/select have screen-reader-only labels; archive filters expose pressed state and result count; contact fields are labeled, required fields use native validation; status messages use `aria-live`; mobile menu has accessible label and expanded state; Lab tabs expose role/selected state; reduced-motion support exists.

Needs verification/improvement: project art uses `role="img"` on CSS-built DOM with an `aria-label`; validate announcements. Lab's payment/location content is carefully simulated but map refresh changes nested text directly rather than React state. Contact submit status can announce preparation but cannot verify mail client launch/delivery. Theme initialization occurs in a client effect, so possible initial flash is not measured. Test keyboard order, visible focus, contrast in both themes, menu focus behavior, zoom/reflow and screen-reader semantics in a browser. No accessibility audit was reported.

## Images and performance

Assets are PNG and SVG; no WebP/JPEG project images were found. Source uses native `<img>` tags (hero, logos, skill icons, CSS background images via ProjectArt); `next.config.ts` image formats setting alone does not optimize these native images. `loading="lazy"` is applied to about logo and skill icons, hero uses `fetchPriority="high"`; project-art backgrounds do not declare responsive `srcset`. Actual bundle, transfer sizes, caching, CWV/Lighthouse and image loading have not been measured. Geist fonts via `next/font/google` may require build-time font availability; repo report says build succeeded on its date.

## Links and navigation

Internal links in inspected source are route constants or generated from project slugs; sitemap likewise. Static code review did not perform a live status/crawl check, so **broken internal links: NOT VERIFIED**. Project store URLs are external, use `target="_blank"` and `rel="noreferrer"` in detail template. LinkedIn also opens a new tab with noreferrer. `QUALITY-REPORT.md` (2026-12-05) records app listing name/ID discrepancies for JustIDT, Soliket and MySOS Apple listing, and requests attribution confirmation. No GitHub/demo/project website links are present. Contact `mailto:` is expected to invoke the visitor's email client, not a backend.

## Responsive and runtime checks

CSS declares 900px/650px/370px breakpoints and reduced-motion. No browser screenshot, console, mobile responsiveness, interaction, keyboard or Lighthouse checks were reported for the latest pass in `QUALITY-REPORT.md`. Build/typecheck pass is reported for 2026-12-05; lint issue and nonfatal `z-index` build warning are documented there. Not rerun as part of this analysis-only task.

## Technical findings / follow-up

1. Configure `NEXT_PUBLIC_SITE_URL` with verified production origin before deployment.
2. Validate every external store listing, name, ownership and attribution; hide disputed links until resolved.
3. Run real viewport, keyboard, contrast, reduced-motion and accessibility checks.
4. Inspect image bytes and optimize responsive delivery based on measured largest contentful paint and asset sizes.
5. Review metadata accuracy, especially location and experience against confirmed current facts.
6. Contact form is mailto-only; the UI accurately discloses this. If reliable submission is required, it needs an approved delivery service and spam handling.
7. No server routes, CMS or analytics were found in inspected application source.
