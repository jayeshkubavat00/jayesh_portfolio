export type ProjectStatus = "Production / Public" | "MVP" | "Concept / Internal" | "Archived";

export type Project = {
  id: string;
  slug: string;
  title: string;
  category: string;
  role: string;
  status?: ProjectStatus;
  description: string;
  fullDescription?: string;
  features: string[];
  technologies: string[];
  contributions: string[];
  platforms: string[];
  image?: string;
  gallery?: string[];
  websiteUrl?: string;
  playStoreUrl?: string;
  appStoreUrl?: string;
  githubUrl?: string;
  accentColor: string;
  featured: boolean;
  displayOrder: number;
  collection?: string;
  imageType: "concept" | "screenshot";
  imageLabel: string;
  caseStudy?: {
    overview: string;
    technicalApproach: string[];
    scopeBoundary: string;
  };
};

export const projects: Project[] = [
  {
    id: "01", slug: "zazu", title: "ZAZU", category: "Social / Rewards",
    role: "Solo Flutter Developer", description: "A US-based social and business discovery platform where businesses promote services, create rewards, engage customers through posts and sponsor events.",
    fullDescription: "ZAZU helps people discover local businesses, challenges, rewards and events. Businesses can promote their services, publish posts, create reward programs and sponsor events. Jayesh independently handled Flutter application development; backend development was handled separately by the backend team.",
    features: ["Challenges where users participate and earn points", "Business event claiming and sponsored events", "Blitz, which groups challenges and brings together points and leaderboards", "Business services, reward coupons and customer engagement through posts"],
    technologies: ["Flutter", "Dart", "Riverpod", "REST APIs", "Firebase Cloud Messaging"], contributions: ["Independently handled Flutter application development and improved existing app functionality", "Fixed production issues and optimized application performance", "Integrated REST APIs and Firebase Cloud Messaging, including notification redirection", "Improved reward coupon and business functionality", "Optimized feed loading"],
    caseStudy: { overview: "ZAZU is a US-based social and business discovery platform. Businesses promote their services, run rewards, engage customers through posts and sponsor local events.", technicalApproach: ["Built and maintained the Flutter application using Dart and Riverpod.", "Integrated the client with REST APIs developed by a separate backend team.", "Integrated Firebase Cloud Messaging and implemented notification redirection into the relevant app flows.", "Improved feed loading and existing business, reward coupon, challenge, event and Blitz functionality.", "Blitz groups multiple challenges together and presents points and leaderboards."], scopeBoundary: "Jayesh owned Flutter application development. Backend development was handled separately by the backend team." },
    platforms: ["Android", "iOS"], websiteUrl: "https://doyouzazu.com/", accentColor: "#51c7a6", featured: true, displayOrder: 1, imageType: "concept", imageLabel: "Concept artwork for the ZAZU social and rewards platform"
  },
  {
    id: "02", slug: "fantasy", title: "Fantasy", category: "Fantasy Sports / Creator Leagues",
    role: "Flutter Developer", status: "MVP", description: "An influencer-based fantasy league MVP where users join leagues, draft creators and compete based on influencers’ niche and audience reach.",
    fullDescription: "Fantasy is an influencer-based fantasy league MVP. Users can create or join public and private leagues, discover influencers by niche and audience reach, and take part in scheduled drafts. An iOS build has been uploaded but is not publicly available to general users.",
    features: ["Influencer-based league creation", "Public and private leagues", "Real-time influencer drafting over socket-based communication", "Swipe-based influencer selection", "League start and end time configuration", "Points-based leaderboards", "Firebase and Branch SDK integrations"],
    technologies: ["Flutter", "Dart", "Firebase", "Socket-based communication", "Branch SDK"], contributions: ["Developed the Flutter application MVP and its league, influencer discovery and drafting experiences", "Implemented swipe-based selection and user-facing league workflows", "Worked with the documented Firebase, socket-based communication and Branch SDK integrations"],
    caseStudy: { overview: "Fantasy is an influencer-based fantasy league MVP. Users participate in leagues built around influencers, their niche and audience reach.", technicalApproach: ["Implemented the Flutter application flows for league creation, public and private league participation, influencer discovery and drafting.", "The real-time draft experience uses socket-based communication. Server ownership and protocol details are not specified in the project record.", "Swipe-based influencer selection is part of the documented user interaction.", "Firebase and Branch SDK are listed in the project stack; detailed configuration and deep-link routing rules are not documented.", "The project record does not identify an application state-management package or pattern, so none is attributed.", "League start and end times can be configured, with a points-based leaderboard experience."], scopeBoundary: "This record describes Flutter application implementation. Backend development and ownership are not attributed to Jayesh." },
    platforms: ["iOS build uploaded; not publicly available"], accentColor: "#8b79e8", featured: true, displayOrder: 2, imageType: "concept", imageLabel: "Concept illustration for an influencer fantasy league; not a product screenshot"
  },
  {
    id: "03", slug: "cyberark-plugin", title: "CyberArk Plugin", category: "Native Integrations",
    role: "Solo Developer", description: "A custom Flutter plugin integrating the CyberArk SDK for secure authentication and supporting application functionality.",
    fullDescription: "A custom Flutter plugin connecting Flutter with the CyberArk SDK for authentication. Additional user remembrance, charts and API-driven data details are included only as the existing project record describes them; proprietary implementation specifics are not published.",
    features: ["Custom Flutter plugin development", "Native SDK integration", "Secure authentication", "Supporting app functionality"],
    technologies: ["Flutter", "Dart", "CyberArk SDK"], contributions: ["Developed a custom Flutter plugin and integrated the native SDK", "Additional implementation specifics are intentionally not published"],
    platforms: ["Android", "iOS"], image: "/portfolio/thumb-opinion-plugin.png", accentColor: "#a78bfa", featured: true, displayOrder: 3, imageType: "concept", imageLabel: "Illustration of Flutter to native SDK integration"
  },
  {
    id: "04", slug: "ziksu", title: "Ziksu", category: "Fintech / Digital Payments",
    role: "Team Developer; individual feature ownership not specified", description: "An Australian digital payments platform designed to simplify everyday transfers through QR payments, PayID and financial management tools for individuals and businesses.",
    features: ["Instant QR payments", "Personal and business accounts", "KYC onboarding", "PayID and PayTo capabilities", "Bank linking, transfers and refunds", "Bill splitting and spending insights"], technologies: [],
    contributions: ["Contributed as a team developer; individual feature ownership is not specified"], platforms: ["Android", "iOS"],
    image: "/portfolio/ziksu-phone.png", playStoreUrl: "https://play.google.com/store/apps/details?id=com.ziksu.comp&pli=1", appStoreUrl: "https://apps.apple.com/au/app/ziksu-instant-payments-24-7/id1568933849", accentColor: "#71d7ad", featured: true, displayOrder: 4, imageType: "concept", imageLabel: "Concept artwork representing a digital payments app"
  },
  {
    id: "05", slug: "dc-parking", title: "DC Parking", category: "Mobility",
    role: "Team Developer", description: "A parking booking application featuring online payments, car wash services and Google Maps integration with Amazon Pay.",
    features: ["Parking reservations", "Online payments", "Car wash services", "Google Maps", "Amazon Pay"], technologies: ["Flutter", "Google Maps", "Amazon Pay"],
    contributions: ["Contributed to a mobile parking and booking application; individual feature ownership is not specified"], platforms: ["Android", "iOS"], image: "/portfolio/thumb-dc-parking.png", accentColor: "#f5b75d", featured: true, displayOrder: 5, imageType: "concept", imageLabel: "Conceptual parking map"
  },
  {
    id: "06", slug: "teacher-app", title: "Teacher App", category: "Education",
    role: "Solo Developer", description: "A teacher management application supporting attendance, messaging and real-time updates, with Firebase and REST API integration.",
    features: ["Teacher management", "Attendance", "Messaging", "Real-time updates"], technologies: ["Flutter", "Firebase", "REST APIs"],
    contributions: ["Designed and developed the application as a solo developer, according to the supplied project brief"], platforms: ["Android"], image: "/portfolio/thumb-taskerhub.png", playStoreUrl: "https://play.google.com/store/apps/details?id=com.school.teacher.app", accentColor: "#76aaff", featured: false, displayOrder: 6, collection: "Education Applications", imageType: "concept", imageLabel: "Conceptual classroom interface"
  },
  {
    id: "07", slug: "my-school-app", title: "My School App", category: "Education",
    role: "Team Developer; individual feature ownership not specified", description: "A school-parent communication app that makes attendance updates, academic information, notices and learning resources accessible to families.",
    features: ["Attendance notifications", "Homework and exam schedules", "School notices and circulars", "Learning resources and document sharing", "Teacher communication and push notifications"], technologies: [],
    contributions: ["Product description is available; Jayesh’s feature-level responsibilities are not specified"], platforms: ["Android"], playStoreUrl: "https://play.google.com/store/apps/details?id=com.atlas.myschool.app&hl=en_IN", accentColor: "#f3ab7d", featured: false, displayOrder: 7, collection: "Education Applications", imageType: "concept", imageLabel: "Concept artwork representing a school communication app"
  },
  {
    id: "08", slug: "soliket", title: "Soliket", category: "E-commerce / Grocery Delivery",
    role: "Team Developer; individual feature ownership not specified", description: "A mobile grocery shopping app focused on product discovery, online ordering and local delivery.",
    features: ["Grocery catalogue browsing", "Product discovery", "Mobile ordering", "Local delivery workflows"], technologies: [],
    contributions: ["Product description is available; individual feature ownership is not specified"], platforms: ["Android"], accentColor: "#b9d37b", featured: false, displayOrder: 8, imageType: "concept", imageLabel: "Concept artwork representing grocery shopping"
  },
  {
    id: "09", slug: "justidt", title: "J the App", category: "Professional Knowledge / Community",
    role: "Team Developer; individual feature ownership not specified", description: "A knowledge-sharing platform for India’s indirect tax community, bringing GST and Customs updates, expert articles, learning media and professional discussions together.",
    features: ["Regulatory updates and expert articles", "Educational videos and audio", "Professional discussions", "Search and content discovery", "Social sign-in and premium subscription"], technologies: [],
    contributions: ["Current listing identity and project attribution need owner confirmation"], platforms: ["Android", "iOS"], accentColor: "#7bc9ec", featured: false, displayOrder: 9, imageType: "concept", imageLabel: "Concept artwork representing a professional knowledge app"
  },
  {
    id: "10", slug: "mysos", title: "MySOS", category: "Healthcare",
    role: "Team Developer", description: "A mobile application that helps users discover nearby blood donors and register as donors, using location functionality and push notifications.",
    features: ["Nearby donor discovery", "Donor registration", "Location functionality", "Push notifications"], technologies: ["Flutter", "Firebase"],
    contributions: ["Contributed to a healthcare and social impact mobile application; specific feature ownership is not specified"], platforms: ["Android", "iOS"], image: "/portfolio/thumb-mysos.png", accentColor: "#ff7c7c", featured: false, displayOrder: 10, imageType: "concept", imageLabel: "Conceptual donor discovery map"
  },
  {
    id: "11", slug: "tinker-village-teacher", title: "Tinker Village: Teacher App", category: "Education",
    role: "Team Developer", description: "A classroom portfolio and teacher upskilling application supporting hands-on STEM activities, 5E pedagogy lesson plans and experiential learning tools.",
    features: ["Classroom portfolio", "STEM activities", "5E pedagogy lesson plans", "Experiential learning"], technologies: ["Flutter", "Dart"],
    contributions: ["Contributed to a teacher upskilling and classroom portfolio application"], platforms: ["Android"], playStoreUrl: "https://play.google.com/store/apps/details?id=com.tinkervillage.app&hl=en", accentColor: "#e9c573", featured: false, displayOrder: 11, imageType: "concept", imageLabel: "Conceptual STEM lesson interface"
  },
  {
    id: "12", slug: "random-chat", title: "Random Chat", category: "Real-Time Communication",
    role: "Flutter Developer; ownership scope not specified", description: "A Firebase-powered live chat application supporting multiple users, chat blocking and modern mobile interfaces.",
    features: ["Real-time messaging", "Multi-user communication", "Chat blocking"], technologies: ["Flutter", "Firebase"],
    contributions: ["Worked on a live chat application; individual ownership scope is not specified"], platforms: ["Android", "iOS"], accentColor: "#74d4c3", featured: false, displayOrder: 12, imageType: "concept", imageLabel: "Conceptual real-time messaging interface"
  }
];

export const projectCategories = ["All Projects", "Social / Rewards", "Fantasy Sports / Creator Leagues", "Native Integrations", "Fintech / Digital Payments", "Mobility", "Education", "E-commerce / Grocery Delivery", "Professional Knowledge / Community", "Healthcare", "Real-Time Communication"];

export const caseStudySlugs = ["zazu", "fantasy", "cyberark-plugin", "ziksu"] as const;
