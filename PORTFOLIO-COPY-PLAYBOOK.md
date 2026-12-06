# Portfolio Content Playbook

**Reviewed:** December 5, 2026  
**Purpose:** Editorial source of truth for the existing portfolio. Copy is limited to `src/data/profile.ts`, `src/data/projects.ts`, the supplied prompt, and current page behavior. See [PORTFOLIO-RESEARCH-AND-CONTENT-STRATEGY.md](./PORTFOLIO-RESEARCH-AND-CONTENT-STRATEGY.md) for external research and the service/case-study strategy.

## Part 1 — Content audit

### Existing content

- Routes: Home, About, Contact, Work archive, eleven `/work/[slug]` project-detail pages, and a 404 page.
- Existing homepage sections: Hero, Project Showcase, Services, Technical Skills, Engineering in Practice, interactive Flutter Lab, Education, project-derived highlights, About, Contact.
- Working content/features: searchable and filterable archive; role/category tags; project detail navigation; store links on selected projects; contact form that prepares an email in the visitor’s email app; LinkedIn link; theme toggle; footer navigation.

### Copy problems corrected

- Removed an unsupported SaaS claim from the hero.
- Replaced vague “real-world businesses” language with a concrete Flutter/Android/iOS description.
- Replaced “Achievements” with “Selected milestones”/“Project highlights”; the site has no supplied awards or certificates.
- Organized technology chips by practical category rather than presenting one undifferentiated list.
- Reframed project-detail pages as documented project records. They do not contain sufficient evidence to support full problem/solution/results stories.
- Removed a public “open to opportunities” availability claim because the profile says current availability needs confirmation.
- Kept the MSc entry in the source data but withheld it from the public Education card while its current status is explicitly unconfirmed.
- Updated the navigation email subject so “Contact me” no longer opens a request for a résumé.

### Remaining gaps

- No résumé file was supplied; the site should not promise a downloadable résumé.
- No testimonials, named referees, certifications, awards, or verified professional outcome metrics were supplied.
- No authentic project screenshots were supplied. Current project artwork is concept art and remains labelled accordingly.
- The source data flags MSc enrollment as needing confirmation. Confirm it before publishing the degree as current.
- Confirm project attribution for retained store URLs, exact individual contribution on team projects, GitHub/demo URLs, availability/location if either changes, and permissions for client names/logos/screenshots.
- Case-study inputs are missing: dates, original problem and users, constraints, decisions/trade-offs, exact implementation, testing/release evidence, measurable outcome, and lessons.

## Part 2 — Personal brand strategy

### Positioning

**Jayesh Kubavat is a Flutter mobile application developer who builds Android and iOS applications and works on the integrations and app structure that support them.**

### Audience

- Recruiters looking for Flutter/Dart and mobile application experience.
- Product teams that need a mobile feature or integration implemented.
- Developers and technical stakeholders reviewing role, scope, and implementation detail.

### Brand voice

Direct, technically clear, and approachable. Use first person for personal contributions. State team context. Prefer “implemented,” “integrated,” and “contributed” over broad claims such as “transformed,” “scaled,” or “delivered impact” unless project evidence supports them.

### Core message

Flutter mobile development for Android and iOS, with experience spanning app state, APIs, Firebase, third-party SDKs, payments, maps, and real-time features. The portfolio shows project records and the specific contribution available for each one.

### Unique value proposition

The project list spans multiple mobile domains and includes both solo and team work. The strongest differentiator to substantiate further is the CyberArk Flutter plugin and native SDK integration. Avoid describing this as a broader security specialty until the implementation scope and results are documented.

## Part 3 — Complete website copy

### 01. Home

**Eyebrow:** FLUTTER DEVELOPER · MOBILE ENGINEER  
**H1:** Engineering mobile experiences. Built to perform.  
**Supporting copy:** I’m Jayesh Kubavat, a Flutter developer building cross-platform Android and iOS apps. I bring interfaces, APIs, and platform services together in maintainable mobile products.  
**Primary CTA:** Get in touch  
**Secondary CTA:** View projects  
**Credibility highlights:** 2+ years of experience · 11 documented projects · 2 fintech project records · Android and iOS.  
**Selected project intro:** Flutter project work across fintech, education, and native integrations. Each detail page separates documented scope from information still to confirm.  
**Archive CTA:** Browse all 11 projects.  
**Closing CTA heading:** Have a mobile project to discuss?  
**Closing copy:** Share the product, feature, or integration you’re working on. I’ll be glad to hear more.  
**Closing CTA:** Start a conversation · Email Jayesh.

### 02. About Me

**Eyebrow:** ABOUT JAYESH KUBAVAT  
**H1:** Mobile software, built with care.  
**Intro:** I’m Jayesh, a Flutter mobile application developer based in Rajkot, India.  
**Body:** I build cross-platform Android and iOS applications with Flutter. My documented project work spans fintech, education, digital identity, healthcare, mobility, and real-time communication. I’ve worked independently on some projects and contributed as part of teams on others.

I’m interested in how mobile products fit together: app architecture and state, API and SDK integrations, real-time behavior, and the small interaction details people rely on every day.

I’m also learning React, Node.js, and Express.js to broaden my understanding of the systems around mobile apps.

**Working principles:** Understand the workflow. Keep implementation clear. Integrate carefully. Improve from evidence.  
**CTA:** Discuss a project.

### 03. Technical Skills

**H2:** Tools I work with  
**Intro:** Technologies and patterns drawn from my supplied project and profile information.

| Category | Intro | Skills |
|---|---|---|
| Mobile development | Cross-platform apps for Android and iOS. | Flutter, Dart, Android, iOS |
| State management | Choose an approach to fit the app’s flows. | GetX, Provider, Riverpod, BLoC |
| Architecture & patterns | Patterns used to organize application code. | Clean Architecture, MVC, MVVM |
| Backend & data | Services and data systems listed in my profile. | Node.js, Express.js, MongoDB, Laravel, Firebase, Supabase |
| Web development | Web frameworks and styling tools I’m developing with. | React.js, Next.js, Tailwind CSS |
| APIs & integrations | Connect mobile workflows to APIs and third-party services. | REST APIs, Stripe, Razorpay, Google Maps, third-party SDKs |
| Development tools | Tools used to design and collaborate on product work. | Figma, Git, GitHub |

Do not add proficiency percentages. For any skill not used in a documented project, avoid implying project-specific experience unless Jayesh confirms it.

### 04. Featured Projects

**Eyebrow:** SELECTED PROJECTS  
**H2:** Built for the real world.  
**Intro:** Flutter project work across fintech, education, and native integrations. Each detail page separates documented scope from information still to confirm.

#### Ziksu

**Category:** Fintech · **Role:** Team Developer  
**Card copy:** A fintech mobile application with digital-wallet, transaction, and real-time financial-tracking features.  
**Platforms/technologies:** Android, iOS · Flutter, Dart  
**CTA:** View Ziksu project details.

#### CyberArk Plugin

**Category:** Native Integrations · **Role:** Solo Developer  
**Card copy:** A custom Flutter plugin integrating the CyberArk SDK for authentication, with a user-remembrance module, interactive charts, and API-driven data.  
**Technologies:** Flutter, Dart, CyberArk SDK, REST APIs  
**CTA:** View CyberArk Plugin project details.

#### Teacher App

**Category:** Education · **Role:** Solo Developer  
**Card copy:** A teacher-management app supporting attendance, messaging, and real-time updates through Firebase and REST API integrations.  
**Platform/technologies:** Android · Flutter, Firebase, REST APIs  
**CTA:** View Teacher App project details.

### 05. Case Studies / Project Details

The current project records do not substantiate full stories. Use these opening summaries now; add the remaining headings only when the details are confirmed.

#### Ziksu — project summary

Ziksu is a fintech mobile application with digital-wallet, transaction, and real-time financial-tracking features. Jayesh contributed as a team developer to a Flutter application for Android and iOS.

#### CyberArk Plugin — project summary

A custom Flutter plugin integrating the CyberArk SDK for authentication, alongside a user-remembrance module, interactive charts, and API-driven data management. The project record identifies Jayesh as a solo developer.

#### Teacher App — project summary

A teacher-management application supporting attendance, messaging, and real-time updates through Firebase and REST API integrations. The project record identifies Jayesh as a solo developer; Android is the documented platform.

**Recommended story headings when evidence is available:** Overview · Background and users · Problem · Objectives · My role · Constraints and technical challenge · Approach and trade-offs · Architecture and stack · Implementation · Key flows · Verified outcome · Lessons learned. Omit unknown sections rather than publishing placeholders as facts.

### 06. Other Projects / Project Showcase

Use the searchable `/work` archive for all 11 records. Keep each card to title, category, role, one-sentence function, a few relevant technologies, and a project-detail action.

| Project | Category | Concise description | Technologies |
|---|---|---|---|
| JustIDT | Digital Identity | Digital identity app with Flutter interface implementation based on Figma designs and real-time API integration. | Flutter, Dart, REST APIs |
| MySOS | Healthcare | Helps users discover nearby blood donors and register as donors, using location features and notifications. | Flutter, Firebase |
| DC Parking | Mobility | Parking-booking app with online payments, car-wash services, and maps integration. | Flutter, Google Maps, Amazon Pay |
| SOLIKET | Other | Vegetable-industry glossary with branch-specific branding and Firebase notifications. | Flutter, Firebase |
| ABC UPI | Fintech | UPI payment app supporting QR and barcode scan-to-pay. | Flutter, Dart |
| My School App | Education | School-management app for homework tracking, updates, and notifications. | Flutter, Firebase, REST APIs |
| Tinker Village: Teacher App | Education | Teacher upskilling and classroom portfolio app with STEM activities and lesson plans. | Flutter, Dart |
| Random Chat | Real-Time Communication | Firebase-powered multi-user chat app with chat blocking. | Flutter, Firebase |

Keep each role exactly as documented. Do not add GitHub/live-demo buttons until a verified URL is supplied. Keep the concept-art disclaimer visible.

### 07. Services

**Eyebrow:** WHAT I DO  
**H2:** Services I offer  
**Intro:** Turning a clear product need into a reliable mobile experience.

1. **Flutter mobile app development** — Build cross-platform Android and iOS applications with Flutter and Dart. Scope can include app flows, state, platform APIs, and release preparation. **Benefit:** a consistent experience across target platforms and an application codebase the team can continue to evolve. **CTA:** Discuss a mobile app.
2. **MVP and feature delivery** — Implement a clearly defined set of mobile flows or features in a maintainable Flutter application. **Benefit:** put a focused feature set into a testable build and make subsequent iteration easier to scope. **CTA:** Talk through a feature.
3. **Backend and service integration** — Connect applications to REST APIs, Firebase, notifications, payment gateways, maps, and supported third-party SDKs. **Benefit:** make key app workflows work with the services they depend on. **CTA:** Discuss an integration.
4. **Architecture, optimization, and release** — Apply suitable app structure and state patterns, review performance, integrate diagnostics, and assist with store release preparation. **Benefit:** improve maintainability and make release behavior easier to review. **CTA:** Review an existing app.

### 08. Education

**H2:** Academic background  
**Bachelor of Computer Applications** — Saurashtra University, Rajkot · 2021–2024.

The profile also lists an M.Sc. in Information Technology at Saurashtra University, 2024–present, but explicitly flags current enrollment for confirmation. Keep it unpublished until confirmed.

### 09. Achievements

No verified awards, certificates, or measured business outcomes were supplied. The homepage therefore calls this **Selected milestones** and uses project-derived facts only:

- Two fintech project records: Ziksu and ABC UPI.
- Project work spans Android and iOS (not every project runs on both).
- A custom Flutter plugin with native SDK integration is documented.

If formal achievements are later supplied, include issuer/event, date, evidence URL, and the developer’s role. Don’t turn project facts into awards.

### 10. Testimonials

No testimonials are present in the source content. Do not add a testimonial section with placeholder quotes. Better alternatives are a “Project highlights” section (already present), verified store listings, approved screenshots, or concise project case studies. If a testimonial is supplied later, confirm the author’s name, role, organization, wording approval, and project context.

### 11. Contact Me

**H1:** Have a mobile project to discuss?  
**Copy:** Tell me what you’re building, improving, or trying to connect. I welcome thoughtful project and professional inquiries.  
**Social CTA:** View my LinkedIn profile.  
**Form intro:** Use the form to share a little context. It opens a message in your email application; this website does not store or send form submissions.

**Fields and microcopy:**

- Name — placeholder “Your name” — required.
- Email — placeholder “you@example.com” — required and browser-validated as an email address.
- Company or organization — placeholder “Company name” — optional.
- Subject — placeholder “What would you like to discuss?” — required.
- Message — placeholder “A little context helps…” — required, minimum 10 characters.
- Button: **Prepare email**.
- Helper: **Opens your email application. No data is stored here.**
- After submit: **Your email app should open with this message ready. If it does not, email jayeshkubavat00@gmail.com directly.**
- Clipboard fallback: **Copy this address: jayeshkubavat00@gmail.com.**

This is not a server-submitted form. Do not show “Message sent” or “Thanks, we’ll reply” because the site cannot confirm delivery.

### 12. Footer

**Intro:** Flutter development for Android and iOS.  
**Navigation:** Projects · About · Contact · Email · LinkedIn.  
**Role/location:** Flutter Developer · Rajkot, Gujarat, India.  
**Copyright:** © [current year] Jayesh Kubavat.  
No availability claim is shown until current status is confirmed.

## Part 4 — SEO content

### Page titles and descriptions

| Page | Title | Meta description |
|---|---|---|
| Home | Jayesh Kubavat \| Flutter Developer | Jayesh Kubavat is a Flutter developer building Android and iOS applications with Dart, Firebase, API integrations, and maintainable app architecture. |
| About | About Jayesh \| Jayesh Kubavat | Learn about Jayesh Kubavat, a Flutter mobile application developer in Rajkot, India, and his Android and iOS project work. |
| Work | Selected Work \| Jayesh Kubavat | Browse Jayesh Kubavat’s documented Flutter mobile projects across fintech, education, healthcare, mobility, and native integrations. |
| Contact | Contact \| Jayesh Kubavat | Contact Jayesh Kubavat about Flutter mobile development, app features, API integrations, or professional opportunities. |
| Project detail | [Project name] project \| Jayesh Kubavat | Use the project’s existing factual summary, without adding unverified outcomes. |

### Keyword strategy

- **Primary:** Flutter developer; Flutter mobile application developer.
- **Secondary:** Flutter app development; Android and iOS app development; Dart developer; Firebase integration; REST API integration; Flutter plugin development.
- Use terms naturally in page titles, intro copy, project descriptions, and alt text. Do not repeat all terms in every section.

### Heading hierarchy and internal links

- One H1 per page. Home H1: “Engineering mobile experiences. Built to perform.”
- H2 for major home sections: Projects, Services, Technical Skills, Engineering in Practice, Education, Selected milestones, About Me, Contact.
- H3 for service cards, skill categories, and project cards.
- Internal links should say “Browse all projects,” “View [project] details,” “Discuss a project,” or “Read more about Jayesh,” not “click here.”

### Image alternative text

- Hero phones: “Illustrated mobile wallet and analytics app concepts.”
- Project images: “Concept artwork for [project name]; not a product screenshot.” Use the existing `ProjectArt` accessible label and visible concept disclaimer together.
- Logo badge: “Jayesh Kubavat initials logo.”
- Decorative tech SVGs: empty alt text, as currently implemented.

## Part 5 — Editorial quality review

- **Identity consistent:** Flutter/mobile developer, Android/iOS, based on Rajkot profile. No agency positioning or Experience section added.
- **Claims constrained:** 2+ years, 11 listed projects, two fintech records, project role, and tools derive from supplied data. No invented clients, awards, testimonials, results, or availability status.
- **Repetition reduced:** Home hero describes specialization; About adds background and interests; Skills groups tools; Project cards stay short; detail routes carry documented facts; Contact focuses on the inquiry.
- **Technical content:** Skills are categorized. Project-specific technologies remain scoped to each project record. No arbitrary ratings.
- **CTA clarity:** Contact, browse projects, project details, email, and LinkedIn have direct labels.
- **Missing information called out:** MSc status, outcome evidence, case-study context, testimonials, authorizations, and availability remain confirmation items.

## Part 6 — Final implementation-ready content

The copy above is the source for the existing homepage, About, Work archive, project-detail, Contact, navigation, and footer components. Keep the project descriptions and role data in `src/data/projects.ts`; keep profile facts in `src/data/profile.ts`. The current content changes use that existing structure and preserve all routes and interactions.
