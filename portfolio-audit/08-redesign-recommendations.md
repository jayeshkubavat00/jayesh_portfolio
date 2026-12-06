# Redesign recommendations and final audit summary

## Existing website overview

The portfolio is a polished, data-driven Next.js App Router site for Jayesh Kubavat, positioned as a Flutter mobile application developer. It has a long-form home page, about/contact pages, searchable/filterable archive, 11 generated project detail pages, theme toggle, four interactive browser simulations, generated SEO routes/metadata and shared navigation/footer. It uses dark/light styling, responsive CSS and conceptual illustrations. Current project facts are centralized in typed files; case detail pages clearly distinguish recorded information from unknowns.

## Current section and page inventory

Home sections: Hero/highlights; Selected Projects; Services; Technical Skills; Engineering in Practice; Flutter Lab; Education; Selected Milestones/project highlights; About; Contact CTA. Other routes: About, Work archive, 11 `/work/[slug]` entries, Contact, 404; generated robots/sitemap/Open Graph image. No dedicated Experience, Case Studies index, Testimonials, or standalone Services/Skills page. See [02-existing-content.md](02-existing-content.md) for headings/copy/functionality.

## Complete project inventory

Current catalog has eleven entries: Ziksu, Teacher App, CyberArk Plugin, J the App (slug JustIDT), MySOS, DC Parking, Soliket, ABC UPI, My School App, Tinker Village: Teacher App, Random Chat. All have detail routes. Five existing raster thumbnails are mapped (Ziksu, Teacher App, CyberArk Plugin, MySOS, DC Parking); other records render generated concept art. No verified GitHub or project website links exist in data. ZAZU and Fantasy from the supplied expected list are absent. ABC UPI is an additional record. Full descriptions, roles, features, technologies, links and image mapping are in [03-project-inventory.md](03-project-inventory.md).

## Available asset inventory

Every file under `public/` is listed in [05-assets-inventory.md](05-assets-inventory.md), with path, format, dimensions where readable, usage and notes. Public assets comprise favicon, portfolio logos/hero/artwork, five project thumbnail files, a Flutter Lab phone graphic, technology-crop PNGs, and social/technology/UI SVG icons. No local fonts, portrait, authentic app screenshots or standalone animation files were found. Some supplied files are not directly used by the inspected UI.

## Current stack

Next.js 16 App Router; React 19; TypeScript; Tailwind CSS plus custom global CSS; Framer Motion/Motion; Lucide React; Geist/Geist Mono through `next/font/google`. Native browser APIs are used for localStorage, clipboard, form validation and `mailto:`. No app backend/database/CMS found. Build/deploy scripts and quality notes: [01-project-overview.md](01-project-overview.md).

## Missing, outdated or contradictory content

- Missing expected featured work: ZAZU and Fantasy.
- Current location Rajkot conflicts with supplied target Ahmedabad.
- Employment timeline from Apliket (May 2023–Feb 2026) and Devine Globe (Mar 2026–Present) is not in site source.
- Current “2+ years” may need review against supplied career chronology; confirm convention.
- AI-assisted development is not mentioned.
- No testimonials, awards/certificates, resume file, authentic screenshots, verified results or outcome metrics.
- Most team project roles lack personal feature-level ownership.
- JustIDT listing/current title and Soliket store/product identification require confirmation. Planning doc descriptions differ from the app’s project data for these two.
- MSc enrollment status is flagged for confirmation and the card is suppressed.
- Store/project links and ownership attribution need Jayesh’s validation.
- Project case pages lack dates, problem, users, constraints, decisions/trade-offs, release evidence, measurable outcomes and lessons.

Detailed source comparison: [07-content-gap-analysis.md](07-content-gap-analysis.md).

## Recommended redesign priorities

1. **Verify facts first:** location, employers/dates/current title, experience count, project names/ownership/links, education, availability and public disclosure limits. Resolve conflicts before design copy is finalized.
2. **Add missing target projects only from source evidence:** build ZAZU and Fantasy records from supplied brief after confirming dates, stack/platforms, release status, ownership and assets. Retain ABC UPI unless Jayesh asks otherwise.
3. **Make contribution visible:** distinguish solo ownership from team contribution in cards and detail pages; avoid generalized claims for group work.
4. **Build 2–3 evidence-backed case studies:** CyberArk Plugin for technical integration, Ziksu for fintech (clearly team-scoped), Teacher App or Fantasy if its details are verified. Use context → role → decisions → implementation → evidence/outcome; omit sections that cannot be substantiated.
5. **Use real visual evidence:** request approved screenshots, logo usage rights and a portrait if desired. Continue clearly labeling illustrative artwork until replaced.
6. **Match the requested navigation/content architecture:** keep Home, About, Skills, Featured Projects, Case Studies, Other Projects, Services, Education, Achievements, Testimonials (only if supported), Contact. Do not create a separate Experience section; include confirmed employment history within About or an agreed existing section.
7. **Clarify achievement and testimonial treatment:** project-derived milestones are not formal achievements; keep them labeled accordingly. Add testimonials only with approved wording and attribution.
8. **Consolidate design tokens and readability:** define type, spacing, radius, color, border/focus and elevation scales; reduce late CSS overrides; check light/dark contrast and small-screen text.
9. **Run production checks after redesign:** set canonical site URL, verify internal/external links, test responsive and keyboard interaction, reduced motion, screen-reader semantics, image loading/performance and accessible contrast.

## Technical audit priorities

Set `NEXT_PUBLIC_SITE_URL` for production. Check route/metadata correctness after content updates. Native `<img>` use means the declared Next image formats may not optimize current images; measure transfer sizes and performance before deciding on a change. Contact is currently a client-side mailto preparation flow, accurately disclosed as non-sending/non-storing. For later browser QA checks, see [06-technical-audit.md](06-technical-audit.md).

## Information requiring Jayesh’s confirmation

- Current location (Ahmedabad vs Rajkot).
- Employer spelling, title, exact dates and current employment status; experience count convention.
- Current MSc status, current availability, and remote/relocation preference.
- ZAZU/Fantasy precise name, dates, platforms, features, stack, solo/team role, public links and screenshots.
- Personal contributions and publication permissions for existing team projects; CyberArk confidentiality boundary.
- Identity/ownership of JustIDT/J the App, Soliket and MySOS listings; accuracy of all remaining store links.
- Formal achievements, testimonials or certifications and publication consent.
- Portfolio domain, GitHub/demo links, résumé and real screenshot/logo licensing.
- Verifiable product outcomes/metrics and what can be disclosed.

## Audit scope and confidence

Verified by repository inspection: source files, current route definitions, typed content, static assets, local configuration and package scripts. The quality report’s dated build/lint statements are attributed to that report. Not independently verified: live production deployment, external URL availability, deployed rendering/accessibility, store ownership, client permissions, current employment/education status, and user-supplied professional claims. No source code, assets, dependencies or existing website files were changed; this audit created the eight Markdown documents in `portfolio-audit/` only.
