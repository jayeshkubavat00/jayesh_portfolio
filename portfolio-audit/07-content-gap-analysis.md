# Content gap analysis

**Comparison basis:** current site source (`src/data/profile.ts`, `src/data/projects.ts`, page components) against the professional positioning supplied in the audit request. User-provided target facts are treated as desired content to reconcile, not verified repository facts. No missing claims have been inserted into the website.

## Positioning and profile

| Target information | Current site evidence | Gap / action |
|---|---|---|
| Name: Jayesh Kubavat | Present throughout | Represented |
| Title: Flutter Mobile App Developer | Current profile says “Flutter Mobile Application Developer”; hero says Flutter Developer · Mobile Engineer | Substantively represented; align exact preferred title |
| Ahmedabad, Gujarat, India | Profile, page copy and schema say Rajkot, Gujarat, India | **Conflict. Confirm correct current location** before changing any content/metadata |
| Apliket Technology, May 2023–Feb 2026 | No employer/timeline in profile/site | NOT FOUND. Add only after confirming role/title and whether dates are accurate |
| Devine Globe Technologies, Mar 2026–Present | No employer/timeline in profile/site | NOT FOUND. Add only after confirming current role and end-date status |
| Flutter and Dart | Featured skills, project records | Represented |
| Cross-platform Android/iOS apps | Hero, about, profile | Represented |
| Riverpod, GetX, Provider, BLoC | Skills list and icons | Represented |
| Firebase and REST API integration | Skills and project records | Represented |
| Clean Architecture | Skill group | Represented as a pattern label; project application not evidenced per project |
| Native Android/iOS integrations | CyberArk Plugin is described; general capability in current content | Partially represented; confirm actual native work scope/platform specifics |
| Third-party SDK integration | CyberArk plugin and skills | Represented at a high level |
| Real-time functionality | Teacher App, Random Chat and descriptions | Represented |
| Custom Flutter plugin development | CyberArk project | Represented; proprietary details withheld |
| AI-assisted development tools | Not present | NOT FOUND |

Current summary says “2+ years” experience. By the supplied career timeline (May 2023 to Dec 2026), overall experience would be greater than that if both periods are continuous, but the dates and treatment of any transition/gap must be confirmed. The site’s `2+ years` may be stale; do not silently calculate or replace without confirming counting convention and current role dates.

## Project comparison

### Expected featured projects

- **ZAZU:** NOT FOUND. User brief offers new details (social/business rewards, solo role, features: business, challenges, events, Blitz, coupons, notifications, social feed, leaderboards). These do not exist in current source and need evidence/verification before presentation.
- **Fantasy:** NOT FOUND. User brief describes influencer fantasy league MVP and detailed drafting/social features; no current site record. Confirm dates, contribution and what can be public before creating a record.
- **CyberArk Plugin:** Present and already featured. Current description includes custom plugin, CyberArk SDK auth, user remembrance module, interactive charts and API-driven management; role solo. User brief only describes custom plugin/native SDK/secure auth. Current record adds detail that should be checked for public accuracy.
- **Ziksu:** Present and featured, but team role and individual feature ownership are explicitly unspecified. Existing repository describes payments/PayID/QR and banking tools, not the brief's social/rewards product details.

### Other projects

Present in current catalog: DC Parking, Teacher App, My School App, Soliket/SOLIKET, JustIDT (currently displayed record title “J the App”), MySOS, Tinker Village: Teacher App, Random Chat. The current catalog also contains **ABC UPI**, omitted from the supplied expected list.

Partial content gaps: most records lack verified personal responsibilities or technology-specific mapping. Soliket/JustIDT listing identity and current catalog descriptions have conflicts with the portfolio planning document; listings should not be treated as proof of the owner's contribution. Tinker Village is the only catalog title that explicitly includes Teacher App variant. Details and store links are in [03-project-inventory.md](03-project-inventory.md).

## Target structure check

| Target section | Current representation |
|---|---|
| Home | Present at `/` |
| About Me | Home excerpt + `/about` |
| Technical Skills | Home `#skills`, no separate route |
| Featured Projects | Home cards, data driven; currently first 3 featured records in catalog order are Ziksu, Teacher App, CyberArk Plugin (strategy doc order differs) |
| Case Studies | Project detail template exists, but records are brief project summaries rather than evidence-backed case studies |
| Other Projects | Complete `/work` archive; no separate “Other Projects” home section |
| Services | Four cards on Home; no service detail page |
| Education | BCA visible; MSc hidden pending enrollment confirmation |
| Achievements | Renamed to “Selected milestones” and limited to project facts; no formal achievements present |
| Testimonials | NOT FOUND; no records/content |
| Contact Me | Home CTA + `/contact` |
| Separate Experience section | None. Employment history is absent; target asks not to create a separate section, so if confirmed, place experience facts within About or another agreed layout rather than adding an Experience section. |

## Content that needs confirmation

1. Correct location: Rajkot or Ahmedabad; update body copy, schema, image/OG copy and location references consistently after confirmation.
2. Employment details, title at each company, continuity and current status.
3. Whether “2+ years” remains appropriate and counting method.
4. ZAZU and Fantasy project records, roles, exact work, platforms, dates, release status, stack and public links/assets.
5. CyberArk project detail level and confidentiality/public disclosure bounds.
6. Individual contributions for team projects; verified project titles and attributions.
7. Store URL/identity discrepancies for JustIDT/J the App, Soliket and MySOS Apple.
8. Current MSc enrollment/graduation status.
9. AI-assisted tools used and appropriate description (if user wishes this positioned as skill).
10. Testimonials/awards/certifications, only if authentic and approved.
11. Real project screenshots/logos, usage rights, GitHub/demo URLs, and case study metrics/outcomes.
12. Current availability and remote/relocation preference, flagged for confirmation in source docs.

## Source-document inconsistencies

`PORTFOLIO-COPY-PLAYBOOK.md` contains a prior JustIDT description (“Digital identity app … Figma … real-time API”) and Soliket text (“vegetable-industry glossary … branch-specific branding and Firebase notifications”) that do **not** match current `src/data/projects.ts`, where JustIDT/J the App describes an indirect-tax community and Soliket describes grocery shopping. `PORTFOLIO-RESEARCH-AND-CONTENT-STRATEGY.md` also has older descriptions/featured order than current app catalog. Treat these planning docs as editorial suggestions; the running site uses typed project data. Confirm true product names/details against Jayesh’s own records.
