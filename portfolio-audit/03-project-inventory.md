# Project inventory

**Catalog source:** `src/data/projects.ts`; cards and detail routes use this array. Current project-card art/links are documented here. Where `technologies: []`, this means the data record supplies none, even if general experience may suggest them. Detail URL pattern: `/work/[slug]`. All portfolio art is marked concept artwork, never a product screenshot. No GitHub or standalone website URL fields exist in the project type/data.

## Projects present (11)

### 1. Ziksu (`/work/ziksu`)
- **Category:** Fintech / Digital Payments; **role:** Team Developer; individual feature ownership not specified; **featured:** yes; platforms Android, iOS.
- **Description:** “An Australian digital payments platform designed to simplify everyday transfers through QR payments, PayID and financial management tools for individuals and businesses.”
- **Features:** Instant QR payments; personal and business accounts; KYC onboarding; PayID and PayTo capabilities; bank linking, transfers and refunds; bill splitting and spending insights.
- **Technologies:** none listed in project record. **Contribution:** individual feature-level responsibility not verified.
- **Store links:** [Google Play](https://play.google.com/store/apps/details?id=com.ziksu.comp&pli=1); [App Store](https://apps.apple.com/au/app/ziksu-instant-payments-24-7/id1568933849).
- **Artwork:** `public/portfolio/ziksu-phone.png` (390×432), mapped by `src/components/project-art.tsx`; concept-art data label.
- **Card:** detail link, category/role, description, no technology tags.

### 2. Teacher App (`/work/teacher-app`)
- **Category:** Education; **role:** Solo Developer; **featured:** yes; platform Android.
- **Description:** “A teacher management application supporting attendance, messaging and real-time updates, with Firebase and REST API integration.”
- **Features:** Teacher management; attendance; messaging; real-time updates.
- **Technologies:** Flutter, Firebase, REST APIs. **Contribution:** “Designed and developed the application as a solo developer, according to the supplied project brief.”
- **Store link:** [Google Play](https://play.google.com/store/apps/details?id=com.school.teacher.app).
- **Artwork:** `/portfolio/thumb-taskerhub.png` (390×246), mapped to this slug; concepts disclaimer.
- **Card:** category/role/description and up to 3 technology tags.

### 3. CyberArk Plugin (`/work/cyberark-plugin`)
- **Category:** Native Integrations; **role:** Solo Developer; **featured:** yes; platforms Android, iOS.
- **Description:** “A custom Flutter plugin integrating the CyberArk SDK for authentication, with a user remembrance module, interactive charts and API-driven data management.”
- **Features:** Flutter plugin development; third-party SDK integration; secure authentication; interactive charts.
- **Technologies:** Flutter, Dart, CyberArk SDK, REST APIs. **Contribution:** built a custom Flutter plugin and supporting app features; proprietary implementation details omitted.
- **Store links:** NOT FOUND in record. **GitHub/website:** NOT FOUND.
- **Artwork:** `/portfolio/thumb-opinion-plugin.png` (390×246), mapped to slug; concept.
- **Card:** category/role/description/tags.

### 4. JustIDT (record title “J the App”, slug `justidt`; `/work/justidt`)
- **Category:** Professional Knowledge / Community; **role:** Team Developer; individual feature ownership not specified; **featured:** yes; platforms Android, iOS.
- **Description:** “A knowledge-sharing platform for India’s indirect tax community, bringing GST and Customs updates, expert articles, learning media and professional discussions together.”
- **Features:** Regulatory updates and expert articles; educational videos and audio; professional discussions including anonymous posts; search/content discovery; social sign-in and premium subscription.
- **Technologies:** none listed. **Contribution:** feature-level responsibilities not verified.
- **Store links:** [Google Play](https://play.google.com/store/apps/details?id=com.justidt.app&hl=en_IN&gl=GB); [App Store](https://apps.apple.com/in/app/j-the-app/id6474557031). `QUALITY-REPORT.md` says IDs resolve to “J the App” and flags attribution/name mismatch confirmation; links are therefore hidden pending confirmation per report.
- **Artwork:** `public/portfolio/thumb-justidt.png` (390×246) is available but **not mapped** to slug `justidt` in current thumb map; generic conceptual art is rendered for this slug.

### 5. MySOS (`/work/mysos`)
- **Category:** Healthcare; **role:** Team Developer; **featured:** yes; platforms Android, iOS.
- **Description:** “A mobile application that helps users discover nearby blood donors and register as donors, using location functionality and push notifications.”
- **Features:** Nearby donor discovery; donor registration; location; push notifications.
- **Technologies:** Flutter, Firebase. **Contribution:** contributed to a healthcare/social impact app; exact work unspecified.
- **Google Play:** [listing](https://play.google.com/store/apps/details?id=in.mysos.app). App Store link NOT FOUND in project record; `QUALITY-REPORT.md` says supplied Apple ID was not verifiable and hidden pending confirmation.
- **Artwork:** `/portfolio/thumb-mysos.png` (390×246), mapped; concept.

### 6. DC Parking (`/work/dc-parking`)
- **Category:** Mobility; **role:** Team Developer; **featured:** yes; platforms Android, iOS.
- **Description:** “A parking booking application featuring online payments, car wash services and Google Maps integration with Amazon Pay.”
- **Features:** Parking reservations; online payments; car wash services; Google Maps; Amazon Pay.
- **Technologies:** Flutter, Google Maps, Amazon Pay. **Contribution:** contributed to a mobile parking/booking application; exact scope not specified.
- **Store links:** NOT FOUND. **GitHub/website:** NOT FOUND.
- **Artwork:** `/portfolio/thumb-dc-parking.png` (390×246), mapped; concept.

### 7. Soliket (`/work/soliket`)
- **Category:** E-commerce / Grocery Delivery; **role:** Team Developer; individual feature ownership not specified; **featured:** yes; platform Android.
- **Description:** “A mobile grocery shopping app focused on product discovery, online ordering and local delivery.”
- **Features:** Grocery catalogue browsing; product discovery; mobile ordering; local delivery workflows.
- **Technologies:** none listed. **Contribution:** feature-level responsibilities not verified.
- **Google Play:** [listing](https://play.google.com/store/apps/details?id=com.soliket.customerapp&hl=en_US). App Store, site and GitHub NOT FOUND. Quality report says supplied IDs resolve to grocery shopping apps and should be confirmed for attribution; link visibility is described as hidden pending confirmation.
- **Artwork:** no mapped thumbnail; generated concept.

### 8. ABC UPI (`/work/abc-upi`)
- **Category:** Fintech; **role:** Individual contribution not specified; **featured:** no; platform Android.
- **Description:** “A UPI payment application supporting scan-to-pay functionality through QR and barcode scanning.”
- **Features:** UPI payments; QR scanning; barcode scanning.
- **Technologies:** Flutter, Dart. Contribution scope NOT FOUND.
- **Store/site/GitHub links:** NOT FOUND.
- **Artwork:** no mapped thumbnail; generated concept.

### 9. My School App (`/work/my-school-app`)
- **Category:** Education / School Communication; **role:** Team Developer; individual feature ownership not specified; **featured:** yes; platform Android.
- **Description:** “A school-parent communication app that makes attendance updates, academic information, notices and learning resources accessible to families.”
- **Features:** Attendance notifications; homework/exam schedules; notices/circulars; learning resources/document sharing; teacher communication/push notifications.
- **Technologies:** none listed. Contribution specifics NOT FOUND.
- **Google Play:** [listing](https://play.google.com/store/apps/details?id=com.atlas.myschool.app&hl=en_IN). App Store/site/GitHub NOT FOUND.
- **Artwork:** no mapped thumbnail; generated concept.

### 10. Tinker Village: Teacher App (`/work/tinker-village-teacher`)
- **Category:** Education; **role:** Team Developer; **featured:** no; platform Android.
- **Description:** “A classroom portfolio and teacher upskilling application supporting hands-on STEM activities, 5E pedagogy lesson plans and experiential learning tools.”
- **Features:** Classroom portfolio; STEM activities; 5E lesson plans; experiential learning.
- **Technologies:** Flutter, Dart. Contribution: “Contributed to a teacher upskilling and classroom portfolio application.”
- **Google Play:** [listing](https://play.google.com/store/apps/details?id=com.tinkervillage.app&hl=en). Other link types NOT FOUND.
- **Artwork:** no mapped thumbnail; generated concept.

### 11. Random Chat (`/work/random-chat`)
- **Category:** Real-Time Communication; **role:** Flutter Developer; ownership scope not specified; **featured:** no; platforms Android, iOS.
- **Description:** “A Firebase-powered live chat application supporting multiple users, chat blocking and modern mobile interfaces.”
- **Features:** Real-time messaging; multi-user communication; chat blocking; Firebase.
- **Technologies:** Flutter, Firebase. Contribution: worked on a live chat app; individual scope unspecified.
- **Store/site/GitHub links:** NOT FOUND.
- **Artwork:** no mapped thumbnail; generated concept.

## Expected-name comparison

| Expected | Found in current project data? | Notes |
|---|---|---|
| ZAZU | No | NOT FOUND |
| Fantasy | No | NOT FOUND |
| CyberArk Plugin | Yes | exact title |
| Ziksu | Yes | exact title |
| DC Parking | Yes | exact title |
| Teacher App | Yes | exact title |
| My School App | Yes | exact title |
| SOLIKET | Yes, “Soliket” | case differs; user brief title capitalization differs |
| JustIDT | Yes, record title is “J the App” | slug remains `justidt`; naming/attribution discrepancy needs confirmation |
| MySOS | Yes | exact title |
| Tinker Village | Yes, “Tinker Village: Teacher App” | broader label represented |
| Random Chat | Yes | exact title |
| Fantasy etc. expected list completeness | N/A | Catalog also contains **ABC UPI**, absent from user’s expected list |

`PORTFOLIO-COPY-PLAYBOOK.md` contains older/colliding summaries for JustIDT and Soliket (see gap analysis): those planning-document descriptions do not match the current typed project catalog. The live implementation uses the typed catalog above.

## Card and detail layout

Archive `ProjectCard` is an article with linked artwork, category/role line, title/detail link, paragraph and up to three technology chips; `ProjectArt` uses 5 slug-specific thumbnails, otherwise a CSS conceptual phone illustration. Home cards use a separate linked composition, with first feature card expanded. Detail route provides header metadata, art and disclaimer, contribution/features/technologies sections, store links, cyclic previous/next. All project image records have `imageType: "concept"`. No source screenshots are verified authentic product captures.
