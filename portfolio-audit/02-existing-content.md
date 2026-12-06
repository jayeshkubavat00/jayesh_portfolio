# Existing content extraction

Content below is transcribed/summarized from current route source (`src/app/page.tsx`, `about/page.tsx`, `work/page.tsx`, `work/[slug]/page.tsx`, `contact/page.tsx`), centralized data, and shared components. Current exact text appears in quotation marks. Repeated project details are centralized in the catalog and rendered dynamically; refer to [03-project-inventory.md](03-project-inventory.md) for each record. CTA destinations are source routes or URLs, not assumptions.

## 1. Home (`/`)

- **Hero eyebrow:** “FLUTTER DEVELOPER · MOBILE ENGINEER”
- **Heading:** “Engineering mobile experiences. Built to perform.”
- **Copy:** “I’m Jayesh Kubavat, a Flutter developer building cross-platform Android and iOS apps. I bring interfaces, APIs, and platform services together in maintainable mobile products.”
- **CTAs:** “Get in touch” → `/contact`; “View projects” → `#projects`.
- **Location:** from profile data: “Rajkot, Gujarat, India”.
- **Visual:** `/portfolio/hero-phones.png`, alt “Mobile wallet and analytics app concepts”.
- **Highlights:** `2+` Years of experience; `11+` Projects documented; `02` Fintech projects; `02` Mobile platforms.

### Selected projects
Eyebrow “SELECTED PROJECTS”; heading “Built for the real world.” Copy: “Flutter project work across fintech, education, and native integrations. Each detail page separates documented scope from information still to confirm.” Links to first three `featured` records (current order: Ziksu, Teacher App, CyberArk Plugin) and “Browse all 11 projects” → `/work`. Cards show category, role, title, description, first three technologies if present, concept art and detail link. Individual copy/links: see project inventory.

### Services
Eyebrow “WHAT I DO”; heading “Services I offer”; intro “Turning a clear product need into a reliable mobile experience.” Four cards:

- **Mobile App Development:** “Flutter apps for Android and iOS, with platform-specific integrations where needed.”
- **MVP & Feature Delivery:** “Turn an agreed scope into a focused first release with foundations ready for iteration.”
- **API & Firebase Integration:** “Connect app journeys to REST services, Firebase, payments, maps, and notifications.”
- **Architecture & Release:** “Build maintainable app foundations and prepare reliable store releases.”

CTA “Discuss a project” → `/contact`.

### Technical skills
Heading “Tools I work with”; intro “Technologies and patterns drawn from my supplied project and profile information.” Seven categorized groups and labels: Mobile development (Flutter, Dart); State management (GetX, Provider, Riverpod, BLoC); Architecture & patterns (Clean Architecture, MVC, MVVM); Backend & data (Node.js, Express.js, MongoDB, Laravel, Firebase, Supabase); Web development (React.js, Next.js, Tailwind CSS); APIs & integrations (REST APIs, Stripe, Razorpay, Google Maps, Third-party SDKs); Development tools (Figma, Git, GitHub). Category intros: “Cross-platform apps for Android and iOS.”; “Choose an approach that fits the app’s flows.”; “Patterns used to organize application code.”; “Services and data systems listed in my profile.”; “Web frameworks and styling tools I’m developing with.”; “Connect mobile workflows to APIs and third-party services.”; “Tools used to design and collaborate on product work.”

### Engineering in practice / Flutter Lab
Heading “Engineering in practice.” Quote “Good software is felt, not just seen.” Copy: “I favor clear architecture, deliberate state management, and dependable integrations, guided by the needs of the product.” Principles: “Start with the user’s workflow”; “Keep behavior clear and predictable”; “Make code easier to maintain”; “Measure before optimizing”.

A Dart-like code sample initializes Firebase and runs `MyApp`. “Explore the Flutter Lab” describes four simulations; CTA “Open the lab” → `#flutter-lab`. Lab intro says: “Four browser-based simulations inspired by everyday mobile engineering. These are conceptual web demos, not embedded Flutter apps or client products.” Tabs Messaging, Payment, Live location, State management. Messaging demo includes “Could you share the latest build?”, “Just pushed the update. Have a look”, “Send a message”/“Delivered”. Payment shows a sample ₹24,680.00 balance and ₹480.00 simulation with explicit “Simulation only · no payment is processed”. Location says “Rajkot · illustrative map”, simulated, and “No device location is requested”. State demo shows counter behavior. Disclaimer: “WEB SIMULATION · NOT A FLUTTER BUILD”.

### Education
Heading “Academic background”; source profile has BCA (Saurashtra University, Rajkot, 2021–2024) and MSc IT (Saurashtra University, Rajkot, 2024–Present) flagged “Current enrollment status to be confirmed before publication.” Home filters out entries containing that note, so **only BCA is displayed**.

### Project highlights (called milestones in strategy copy)
Eyebrow “PROJECT HIGHLIGHTS”; heading “Selected milestones”; intro “Examples from the documented project list; no awards or outcome metrics are claimed.” Cards: “02 fintech projects” — “Ziksu and ABC UPI project work”; “Cross-platform delivery” — “Work spanning Android and iOS applications”; “Custom Flutter plugin” — “Native SDK integration experience”. These are project-derived facts, not awards.

### About snippet
Badge image `/portfolio/logo-badge-about.png`, text “RAJKOT · INDIA”. Heading “An engineer who cares about details.” Copy uses profile summary: “I build cross-platform Android and iOS applications with Flutter, thoughtful interfaces, reliable integrations and maintainable architecture. My experience spans fintech, education, digital identity, healthcare and real-time communication.” Additional copy: “Across fintech, education, identity, healthcare, and communication projects, I focus on clear implementation boundaries and the details that support everyday workflows.” CTA “Read more about my work” → `/about`. Fact chips repeat location, title, `2+ years` experience, “Project inquiries welcome”.

### Home contact
Eyebrow “CONTACT”; heading “Have a mobile project to discuss?” Copy: “Share the product, feature, or integration you’re working on. I’ll be glad to hear more.” CTAs “Start a conversation” → `/contact`; “Email Jayesh” → `mailto:jayeshkubavat00@gmail.com`.

## 2. About (`/about`)

Metadata title “About Jayesh”; description identifies Jayesh as Flutter mobile application developer in Rajkot, India and Android/iOS project work.

Eyebrow “ABOUT JAYESH KUBAVAT”; heading “Mobile software, built with care.” Subtitle “Flutter development, thoughtful interfaces, and the engineering behind dependable app experiences.” Identity: “I’m Jayesh, a Flutter mobile application developer based in Rajkot, India.” Body describes cross-platform apps; work spans fintech, education, digital identity, healthcare, mobility, real-time communication; independent and team contributions; interest in architecture/state, API/SDK integration, real-time behavior and interaction detail; learning React, Node.js and Express.js. Facts: “FOCUS / Flutter · Dart · Mobile apps”, “EXPERIENCE / 2+ years”, “PLATFORMS / Android · iOS”. CTA “Discuss a project” → `/contact`. Working principles: “Understand the workflow. Keep implementation clear. Integrate carefully. Improve from evidence.” Visual is text-built JK monogram, no profile photograph.

## 3. Technical Skills

There is **no standalone Skills route/section page**. Skill groups are on Home, described above. Navigation “Skills” points to `/#skills`.

## 4. Featured and 5. Case Studies

No separate case-studies landing section. Featured cards and project detail routes are data-driven. Detail page template includes “PROJECT [id] / [category]”, title/category, description, role/platform chips, ProjectArt, explicit “Concept artwork for this portfolio; it is not a screenshot of the released application.” Sections: “PROJECT SUMMARY / Scope & context.”, “DOCUMENTED CONTRIBUTION”, “FEATURES / What the app supports.”, “TECHNOLOGY / Tools used on the project.” and caveat that project technology records do not map tools to specific features. Store CTA is “Google Play” or “App Store” only when URL exists; otherwise “No store link in the project record”. Footer states confirm attribution before reusing store material. Previous/Next navigation links to adjacent catalog entry. There are no dates, problem/solution narratives, outcome metrics, or authentic screenshots established in the template.

## 6. Other Projects

Implemented as the same `/work` archive, not a distinct home section. All 11 records and links are in [03-project-inventory.md](03-project-inventory.md). Archive heading “Selected mobile project work.” Description: “Browse project summaries by category, role, or technology. Each entry reflects the available project record, and every portfolio illustration is identified as concept artwork.” Search placeholder “Search projects or technologies”; category filters; role options “All roles”, “Solo Developed”, “Team Developed”; clear state “Nothing in this filter.” / “Try a different keyword or clear the selected category.”

## 7. Services

Four home cards listed above; no separate services route. Technical skill labels are separate. CTA destination is Contact.

## 8. Education

Home displays only BCA. MSc is in profile data but suppressed from display pending status confirmation.

## 9. Achievements

No section titled Achievements. “Selected milestones” uses 3 project-based facts. No certificates/awards/testimonials found.

## 10. Testimonials

**NOT FOUND.** No testimonial route/component/copy or testimonial record found. The content playbook also states none were supplied.

## 11. Contact (`/contact`)

Metadata title “Contact”; description invites mobile engineering, Flutter and professional inquiries. Heading “Have a mobile project to discuss?” Copy: “Tell me what you’re building, improving, or trying to connect. I welcome thoughtful project and professional inquiries.” LinkedIn CTA opens profile in a new tab. Contact intro says form opens an email application, site does not store or send submissions. Email shown: `jayeshkubavat00@gmail.com`; location: “Rajkot, Gujarat, India”. Form fields: Name (required), Email (required, email input), Company or organization (optional), Subject (required), Message (required, min 10 chars); button “Prepare email”; note “Opens your email application. No data is stored here.” On submit prepares a mailto containing fields; notice explains email app should open. Copy button copies address or shows copy fallback. No actual sending confirmation.

## Other shared text and content notes

- Footer: “Flutter development for Android and iOS.”, Projects, About, Contact, Email, LinkedIn; dynamic copyright; “Flutter Developer · Rajkot, Gujarat, India”; Back to top.
- 404: “This page is unavailable.” Copy says address may have changed; Browse projects → `/work`.
- **Duplicate/repeated:** location, title, experience and project facts recur in Home, About, Footer and cards. Email appears in nav/contact/footer.
- **Naming inconsistencies:** “Selected Projects” vs archive “Selected mobile project work”; “Selected milestones” is project-highlight content, not formal achievements. Target user brief’s ZAZU/Fantasy and experience facts do not appear in app data.
- **Not found:** user-positioning location Ahmedabad (source says Rajkot); employment history; AI-assisted development; testimonials; formal awards; résumé file; authenticated project imagery; exact project dates/outcomes; GitHub/demo links.

