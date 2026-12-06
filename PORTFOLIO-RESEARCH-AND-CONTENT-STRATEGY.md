# Portfolio Research & Content Strategy

**Prepared:** December 5, 2026  
**Scope:** Services, project showcase, and project-detail/case-study pathways.  
**Source of truth:** `src/data/projects.ts`, `src/data/profile.ts`, existing page routes and supplied portfolio assets. External examples were reviewed for structure and presentation; their claims and wording are not reused.

## Executive summary

The portfolio already has useful foundations: an 11-project data file, a searchable and filterable `/work` archive, static detail routes at `/work/[slug]`, role and technology metadata, and explicit labels for conceptual artwork. The main content gap is that most detail pages are project records, not evidence-backed case studies: project context, constraints, decisions, outcomes, and individual contributions are not consistently documented.

Keep three layers distinct:

1. **Services** describe the work Jayesh can take on and the customer problem it addresses.
2. **Project showcase** helps visitors scan and compare work quickly.
3. **Case studies** explain context, decisions, individual contribution, and verified outcome on the project-detail route.

The homepage now spotlights three projects (Ziksu, CyberArk Plugin, Teacher App); `/work` remains the complete archive. This uses the supplied project records without implying metrics, client names, or outcomes that are not present.

## Part 1 — Research findings

### Developer and individual portfolios

The following live sites were reviewed on December 5, 2026. The observations are patterns to adapt, not endorsements or content to copy.

| Portfolio | Relevant page | Useful pattern |
|---|---|---|
| [Brittany Chiang](https://brittanychiang.com/) | [Projects](https://brittanychiang.com/) | A concise professional identity leads into work; each project pairs a clear summary with relevant technologies and visual evidence. The archive gives visitors a route to more work without making the landing page a wall of cards. |
| [Rauno Freiberg](https://rauno.me/) | [Projects](https://rauno.me/) | Distinctive visual direction and a minimal navigation keep the author's craft recognizable. The useful lesson is to make the visual identity support the work, not to add animation for its own sake. |
| [Matt Cosh](https://www.mattcosh.com/projects/mattcosh-website) | [Portfolio project case study](https://www.mattcosh.com/projects/mattcosh-website) | A readable case-study path separates overview, problem, build, key features, challenges, and learning. The page also explains why structured local project data helps keep a portfolio maintainable. |
| [Jimmy Tran](https://www.jimmytrandev.com/) | [Featured projects](https://www.jimmytrandev.com/) | Cards combine project type, plain-language description, stack, and concrete project details. The format is scannable; only claims supported by the owner's record should be adopted. |
| [Natasha Pierre-Louis](https://www.natashasfolio.com/) | [Project filters and WirxSpace case study](https://www.natashasfolio.com/) | Project-type filters aid browsing; the detailed project names role, timeline, context, and design/development contributions. This is a strong pattern for keeping a showcase card short while giving a substantial project its own page. |
| [Mark Dino](https://www.markdino.com/projects/mark-dino) | [Portfolio redesign case study](https://www.markdino.com/projects/mark-dino) | The project story explains business context, responsibilities, implementation choices, challenges, and outcome, including the use of data-driven content. It is especially relevant when services and work share a single-page flow. |
| [Goldestern](https://goldestern.com/work) | [Selected projects](https://goldestern.com/work) | A deliberately small project set keeps role, scope, shipped outcome, stack, and reading time close to the decision point; hover, focus, and tap all reveal the same case-study route. |
| [João Victor](https://www.joaovictord.dev/) | [Case studies and service offerings](https://www.joaovictord.dev/) | Case-study cards state contribution and context in the listing itself. Service offerings connect the offer to concrete outputs and work examples instead of only listing tools. |
| [Ian Baumeister](https://ianworks.dev/) | [Projects](https://ianworks.dev/) | Project entries distinguish project type, year, stack, and whether a case-study link is available. The distinction helps visitors avoid mistaking a short card for a full project story. |
| [ThatDRW.dev](https://thatdrw.dev/) | [Portfolio](https://thatdrw.dev/) | The portfolio groups projects, skills, and credentials into navigable sections and dates updates. It illustrates a broad archive, while also showing why a smaller selected set is useful on the landing page. |

### Software agencies and product studios

| Agency | Services | Work / case studies | Useful pattern |
|---|---|---|---|
| [thoughtbot](https://thoughtbot.com/) | [Services](https://thoughtbot.com/services) | [Case studies](https://thoughtbot.com/case-studies) | Services are grouped by product stage and discipline; benefits are explained in terms of decisions and team capability. Case studies add customer voices and outcomes. |
| [Atomic Object](https://atomicobject.com/) | [Platforms and capabilities](https://atomicobject.com/platforms) | [Portfolio](https://atomicobject.com/portfolio) | Industry filters make a large archive useful; featured work uses problem-oriented headlines and outcome evidence. The volume is not a target for an individual portfolio. |
| [Yalantis](https://yalantis.com/) | [Mobile development](https://yalantis.com/services/mobile-development/) | [Works](https://yalantis.com/works/) | Service pages connect user goals to capability categories and technical scope; work entries combine domain, service tags, and specific project context. |
| [Fueled](https://fueled.com/) | [Capabilities](https://fueled.com/) | [Work](https://fueled.com/work/) | Project headlines lead with the problem solved; platform/service tags and images help scanning. Quantified outcomes are prominent where the agency has evidence. |
| [Netguru](https://www.netguru.com/) | [Mobile development](https://www.netguru.com/services/mobile-development) | [Client work](https://www.netguru.com/clients) | Service pages explain a delivery lifecycle; case examples show context, technology, and reported outcomes together. This is a useful model for explaining how an offer translates to a result, without adopting their promises or metrics. |

### Common patterns and cautions

- **Services:** Narrow categories, outcome-oriented descriptions, relevant proof, and one clear contact action work better than a raw skill list. Explain what the client receives and which problem the work fits.
- **Case studies:** A consistent reading path helps compare projects. Role/scope, problem, constraints, decisions, evidence, and outcome should be explicit. Agency result metrics are useful only as a structural pattern; never borrow their numbers.
- **Showcase:** A small featured set plus a complete archive balances editorial focus with breadth. Put image, project name, role, domain, one-sentence scope, and a few relevant tools on each card. Let filters operate on real categories.
- **Avoid:** Feature matrices on every card, decorative motion that hides controls, unsupported impact figures, long stack lists without project context, and presenting concept art as shipped product screenshots.

## Part 2 — Services strategy

### Recommended service categories and ready-to-use copy

These are scoped to the skills and project types already represented in the profile. They do not imply a design agency, guaranteed commercial outcomes, or a broader team than the profile documents.

| Service | Short description | Detailed description | Technologies | Client benefit | CTA |
|---|---|---|---|---|---|
| **Flutter mobile app development** | Cross-platform Android and iOS apps built around real product workflows. | Implement a new mobile product or extend an existing app with Flutter and Dart. Scope can include interface flows, app state, platform APIs, and release preparation. | Flutter, Dart, Android, iOS; GetX, Provider, Riverpod, or BLoC as project fit requires. | A consistent mobile experience across supported platforms, with a codebase the team can continue to evolve. | **Discuss a mobile app** |
| **MVP and feature delivery** | Turn an agreed product scope into a focused mobile release. | Build defined product flows and features in a maintainable Flutter application, leaving room for subsequent iteration. Discovery, product strategy, and design ownership should be described only if confirmed. | Flutter, Dart, state-management and architecture patterns from the project brief. | Put a defined user journey into a testable build and keep later improvements scoped to evidence and feedback. | **Talk through a feature** |
| **Backend and service integration** | Connect app experiences to APIs and platform services. | Integrate REST APIs, Firebase services, real-time capabilities, payment gateways, maps, notifications, and supported SDKs according to product requirements. | REST, Firebase, Node.js/Express APIs, Stripe, Razorpay, Google Maps, Socket.IO, ZegoCloud (only where relevant to the engagement). | Reduce disconnected steps between the mobile workflow and the systems it depends on; make integration behavior visible and maintainable. | **Discuss an integration** |
| **Architecture, optimization, and release support** | Improve app foundations and prepare dependable releases. | Apply Clean Architecture/MVVM/MVC patterns where appropriate, review state management and performance, integrate diagnostics, and assist with Play Store/App Store delivery. | Flutter/Dart, GetX, Provider, Riverpod, BLoC, Firebase Crashlytics, Remote Config, Git. | Make the codebase easier to reason about and the release path more predictable. Avoid promising a specific performance or stability gain before measuring it. | **Review an existing app** |

### Visual presentation and conversion

Use four compact cards, each with: service name, one-sentence client outcome, two-line scope, and a small technology row. Keep the CTA at the end of the section and use one contact destination. On mobile, stack cards in one column and keep the CTA visible after the last card. Icons should indicate the category, not act as the only label.

The implemented home section now uses the four service categories and a single **Discuss a project** link. Keep detailed tech names in the Technical Skills section to avoid duplicating tag clouds in every service card.

## Part 3 — Case studies strategy

### Project selection

Prioritize these three from the current project data:

1. **CyberArk Plugin** — strongest technical differentiation: custom Flutter plugin, CyberArk SDK/authentication, user remembrance, charts, API-driven data, and a documented solo-developer role. Clarify what was personally implemented and which details can be public.
2. **Ziksu** — clearest fintech case: digital wallet, transaction features, real-time financial tracking, Android/iOS, and store links. The role is team developer, so distinguish Jayesh’s contribution from the team’s work.
3. **Teacher App** — clearest solo project record: attendance, messaging, real-time updates, Firebase and REST integration, Android. Obtain project dates, the intended user problem, and the outcome before presenting it as a complete story.

**Alternate:** MySOS for a healthcare/social-impact story, if Jayesh can document the donor-discovery flow, own contribution, and public screenshots. JustIDT is a good alternative for Figma-to-Flutter and API implementation, but its role is team-based and the present record is brief.

### Reusable case-study structure

1. **Snapshot:** product, domain, dates, status, platform, team context, role, and public links.
2. **Context and problem:** who needed the product, what task was difficult, and what evidence established the need.
3. **Constraints and goals:** platform, security, integration, performance, timeline, or business constraints; list only verified ones.
4. **My role:** decisions and implementation personally owned, separated from team contributions.
5. **Approach:** architecture, state management, API/platform integrations, important trade-offs, and why.
6. **Product walkthrough:** key user flows and annotated real screenshots or a short demo.
7. **Outcome:** shipped status and verified usage, business, reliability, or delivery evidence. If unavailable, omit this section until evidence exists.
8. **Reflection:** lesson learned or next improvement, written from the developer’s perspective.
9. **Credits and confidentiality:** collaborators, client permissions, redactions, and image/source attribution.

### Draft copy based on existing records

These are factual project summaries, not complete case studies. The missing evidence below is needed before adding a problem/solution/results narrative.

- **Ziksu — A cross-platform fintech wallet.** “Ziksu is a fintech mobile application with digital-wallet, transaction, and real-time financial-tracking features. Jayesh contributed as a team developer to Flutter work for Android and iOS.” **Need:** exact owned features, architecture/integration decisions, project dates, launch/usage outcome, screenshots approved for publication, and confirmation of store-link attribution.
- **CyberArk Plugin — Extending Flutter with a native security SDK.** “A custom Flutter plugin integrating the CyberArk SDK for authentication, alongside a user-remembrance module, interactive charts, and API-driven data management. The project record identifies Jayesh as a solo developer.” **Need:** target SDK/platform details, plugin/channel design, constraints, exact scope/ownership, security-sensitive redactions, validation/testing evidence, and outcome.
- **Teacher App — Teacher workflows on Android.** “A teacher-management application supporting attendance, messaging, and real-time updates through Firebase and REST API integrations. The project record identifies Jayesh as a solo developer.” **Need:** target users and pain point, which features Jayesh built, data/API design, project dates, release status, outcomes, and approved screenshots.

### Current content gaps

The source data does **not** provide validated timelines, client names, project budgets, challenges/decisions, architecture details for each project, exact individually owned features for team projects, usage/outcome metrics, lessons, or screenshots of the released apps. The supplied project images are portfolio concept artwork; the existing page already labels them as conceptual. Do not replace those labels with “app screenshot” or imply the images are client deliverables.

## Part 4 — Project showcase strategy

### Categories and tiers

- **Featured projects (home):** Ziksu, CyberArk Plugin, Teacher App. Together they cover fintech, native integration, and education; they offer the most informative current role/technical mix.
- **Other projects (archive):** JustIDT, MySOS, DC Parking, SOLIKET, ABC UPI, My School App, Tinker Village: Teacher App, Random Chat. Preserve the full archive and current search/category/role filters.
- **Detailed case studies:** Use the three priority projects above only after collecting the missing facts. A featured card can link to the existing project-detail route, but its current contents should be treated as a project record until expanded with evidence.

### Card content and interaction

Card: image/concept label, title, category, role, one short scope sentence, up to three relevant technologies, and one **View project** action. On hover, raise the card slightly and brighten the border; keep equivalent keyboard focus treatment. Do not make the project name or action the only pointer target. Keep image dimensions reserved to avoid layout shift.

Use a 1-column featured lead card and a compact 2-column supporting layout on desktop; 2 columns on tablet where readable; 1 column on narrow mobile. The `/work` archive remains the full browse/filter destination, rather than repeating all descriptions on the homepage. Keep category and role filters available there and expose the result count to assistive technology.

Live demo and repository actions should only appear when a verified URL exists. The present data contains selected store listings but no GitHub/demo fields, so do not fabricate those buttons. Store links need attribution/ownership confirmation.

## Part 5 — Final website content

### Services section

**Eyebrow:** WHAT I DO  
**Heading:** Services I offer  
**Intro:** Turning a clear product need into a reliable mobile experience.

1. **Flutter mobile app development** — Flutter apps for Android and iOS, with platform-specific integrations where needed.
2. **MVP and feature delivery** — Turn an agreed scope into a focused first release with foundations ready for iteration.
3. **Backend and service integration** — Connect app journeys to REST services, Firebase, payments, maps, and notifications.
4. **Architecture, optimization, and release** — Build maintainable app foundations and prepare reliable store releases.

**Section CTA:** Discuss a project.

### Project showcase section

**Eyebrow:** SELECTED WORK  
**Heading:** Built for the real world.  
**Intro:** A selection of mobile product work across fintech, native integrations, education, healthcare, and more.

Use short, source-backed card copy:

- **Ziksu · Fintech · Team Developer** — Digital wallet, transactions, and real-time financial tracking in a Flutter app for Android and iOS.
- **CyberArk Plugin · Native Integrations · Solo Developer** — Custom Flutter plugin integrating the CyberArk SDK for authentication, with a user-remembrance module, charts, and API-driven data.
- **Teacher App · Education · Solo Developer** — Teacher management with attendance, messaging, and real-time updates using Firebase and REST APIs.

**Archive CTA:** Browse all 11 documented projects.

### Case-study pages

Use the project-specific draft summaries in Part 3 for each lead. Below each summary, publish the shared case-study structure with confirmed details only. Leave the outcome block out until a verifiable result is supplied; do not publish a visible “0%” or placeholder metric.

## Part 6 — UI/UX implementation blueprint

### Section wireframe

1. **Services:** section heading and brief value statement → four service cards → one contact CTA.
2. **Selected projects:** one visually dominant lead card → two supporting cards → archive link.
3. **Archive:** search + category/role filters + accessible result count → project cards → empty state.
4. **Project detail / case study:** snapshot → context/problem → role → implementation → visual evidence → outcome/lesson only if supplied → previous/next navigation.

### Component hierarchy in this codebase

```text
Home
├─ ServicesSection (service data + contact CTA)
├─ FeaturedProjects (ProjectCard / ProjectArt)
│  └─ Link to /work/[slug]
└─ AllProjectsLink → /work

WorkPage
└─ Archive (search, category, role filters, ProjectCard)

ProjectPage (/work/[slug])
├─ ProjectSnapshot
├─ ProjectArt (explicitly conceptual until replaced)
├─ DocumentedContribution
├─ FeaturesAndTechnology
└─ VerifiedLinks + Previous/Next
```

Keep project content in `src/data/projects.ts`, shared card/layout code in `src/components`, and static route generation in `src/app/work/[slug]/page.tsx`. Add optional typed fields for validated case-study narrative only when the facts are supplied; do not copy project-specific paragraphs into repeated JSX branches.

### Responsive behavior

- **Desktop:** 3 featured project cards with one lead card, four service columns, full archive filtering, and 2-column case-study details.
- **Tablet:** 2-column cards/services; stack or reflow the lead project without shrinking descriptions.
- **Mobile:** one-column cards and services; filters wrap or become a horizontally scrollable, labelled control; preserve visible focus, readable type, and non-overlapping actions.
- Test narrow widths (320–375 px), tablet portrait, and wide desktop. Check for horizontal overflow, fixed-header anchor offsets, long project titles, and chips wrapping.

### Motion, themes, access, and performance

- Use brief opacity/translate transitions on cards and links; avoid scroll-jacking, auto-playing video, or motion required to reveal information. Respect `prefers-reduced-motion`.
- Preserve the existing dark/light toggle and verify text contrast, borders, code blocks, forms, focus rings, and concept-art labels in both themes. Remember the theme during navigation and reload.
- Use semantic section headings, descriptive image alternatives, link text that names destinations, visible keyboard focus, and `aria-live` for archive results. Do not make icon-only cards.
- Reuse the supplied local images/SVGs, lazy-load below-fold images, give images dimensions/aspect ratios, and avoid adding a UI dependency. Keep existing metadata, sitemap, and static generation.

## Part 7 — Final recommendations

### Implement first

1. The three-project featured set and improved service copy are now implemented on the homepage.
2. Keep the searchable archive as the definitive list of all 11 records.
3. Expand CyberArk Plugin, Ziksu, and Teacher App into true case studies after the source facts and evidence below are confirmed.

### Improve or de-emphasize

- Replace generic descriptions with one clear task/problem and Jayesh’s personally owned work.
- Avoid repeating identical technology tags in service cards, showcase cards, and long project details.
- Use the concept-art label until actual application screenshots are cleared for use.
- Keep the existing case-study paths, but do not call a short fact sheet a results case study in card accessibility text.
- Do not add client logos, testimonials, awards, or impact figures without proof and permission.

### Additional information needed from Jayesh

For each selected project: timeframe/status, target users and original problem, individual ownership vs team scope, technical decisions and constraints, key flows, testing/release details, measurable outcome and source, permission to name the client, and approved screenshots/video. For Services: confirm whether discovery/UX design, maintenance, and release support are personally offered and what engagement scope is available. Also verify the active education status and store-link attribution already flagged in the existing project data.

### Recommended structure

**Home:** Hero → 3 Selected Projects → Services → Technical skills → Engineering approach → Education → Highlights → About → Contact.  
**Work:** searchable/filterable archive of all documented projects.  
**Project route:** a concise project snapshot today; a detailed evidence-backed case study when its information is available.  
Do not add an Experience section.
