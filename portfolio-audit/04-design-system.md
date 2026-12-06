# Design system audit

**Source:** `src/app/globals.css`, `tailwind.config.ts`, `src/app/layout.tsx`, JSX/TSX styles and `src/data/projects.ts`. Colors below distinguish named global tokens from visible component-specific colors.

## Colors and themes

Global dark defaults: `--bg #08090c`; `--bg2 #0d1016`; `--surface #131821`; `--text #f5f7fa`; `--secondary #a1a9b8`; `--muted #778194`; `--blue #54c5f8`; `--blue2 #027dfd`; `--cyan #9cebff`; `--line rgba(255,255,255,.085)`; `--green #32d583`; `--max 1440px`. Further CSS uses violet, border/overlay colors and project-specific accents; some are literal colors instead of centralized variables (e.g. violet family `#a75cff`/`#9757ff`, green `#00c884`, blue `#4488ff`).

Light theme is implemented via `html[data-theme="light"]` and a second color-variable rule in CSS, toggled and saved as `portfolio-theme` in localStorage; default is dark. Light overrides cover selected home backgrounds/shadows, not every color. Theme toggle lives in nav desktop and mobile; no separate system-preference initialization was observed.

## Type

Geist sans and Geist Mono are loaded from `next/font/google` as CSS variables. Base body: 17px after a later readability override (earlier rule 16px), line-height 1.6. Eyebrows/section indices use Consolas/SF Mono fallback, letter spacing `.14em`; initial 11px is later reset to 13px. Many early declarations use very small 6–10px type, then late overrides set major prose to 15px, cards/section labels mostly 14–16px. Mobile late overrides raise hero copy to 16px and some headings/labels to 12–13px. This order-dependent cascade creates a risk that some lesser labels remain very small and makes intended type scale hard to audit. Heading sizes often use `clamp()` and `letter-spacing` negative values.

## Spacing, shape, elevation

No explicit spacing scale token system found. CSS uses repeated fixed values and grid gaps: 5–30px; common section gutters 96px desktop, 52px tablet, 34px phone (28px ≤370px); max main width 1440px, nav 1320px, footer 1120px. Radius values range roughly 8–22px and pills/rounded UI; no shared radius tokens found. Shadows use literal rgba/black glows (header blur/shadow, cards, hero artwork, accent glows); theme overrides adjust some card shadows. Lines use global translucent border token.

## Buttons, cards and navigation

Buttons: `.button`, primary/quiet variants and text links; rounded, compact, arrow/icon CTA, theme toggle and circular menu control. Cards: project art/copy, all-project CTA, service, skill chips, education and milestone cards; 1px translucent borders, dark surface, varying radius/padding. Navigation is fixed, initially transparent; on scroll becomes translucent dark blur with border/shadow. Mobile has menu overlay. Focus styles are selectively in CSS; review full keyboard focus behavior in browser before redesign.

Project artwork uses per-project `accentColor` values in `src/data/projects.ts`. Cards and home use a mixture of accents including blue/violet/green/orange. Concept overlay label and coordinate are consistent across art.

## Responsive behavior

- **>900px:** broad main gutters and desktop nav; multi-column hero, project grids and skill groups.
- **≤900px:** main home width max 760px, nav compresses, hero/layout sizes adjust.
- **≤650px:** mobile nav, stacked hero and many sections, 2-column service cards, 3-column skill chips, education/milestones single column, about facts grid; Flutter device scaled.
- **≤370px:** smaller gutters/headings; skill chips become 2 columns.

This is CSS breakpoints only; no responsive design framework plugin is configured. README and quality report state no current browser-based responsive verification.

## Interaction and motion styling

Smooth-scroll and `scroll-padding-top:100px`; header transitions on scroll; hero artwork drift animation; card/chip/button transitions; Framer Motion enter transition in Lab; theme changes; active mobile menu; Lab interactions. `prefers-reduced-motion` rule disables hero drift and some CSS transitions, and `useReducedMotion()` suppresses Lab's initial animation. Validate scroll behavior, focus/menu semantics and low-motion behavior at actual viewport sizes.

## Inconsistencies and issues to carry into redesign

- CSS file has a long sequence of original compact typography rules followed by late readability overrides; make a tokenized, auditable scale.
- Global named palette coexists with literal accent colors and multiple project accents.
- Light-theme overrides cover selected home elements; inspect inner route/card contrast in both themes.
- Site claims responsive layout in README but no visual/keyboard test evidence is recorded.
- Template currently has spacing/type declarations suggesting extremely small card and metadata labels, then overrides; verify computed styles to ensure any labels remain legible.
- No design tokens for spacing, radii, typography scale, focus ring or elevation beyond partial color variables.
