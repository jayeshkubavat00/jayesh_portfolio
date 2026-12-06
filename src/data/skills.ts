export type SkillGroup = { title: string; skills: readonly string[] };
export const skillGroups: readonly SkillGroup[] = [
  { title: "Mobile Development", skills: ["Flutter", "Dart", "Android", "iOS"] },
  { title: "State Management", skills: ["Riverpod", "GetX", "Provider", "BLoC"] },
  { title: "Architecture", skills: ["Clean Architecture", "MVC", "MVVM", "Layered Architecture"] },
  { title: "Firebase", skills: ["Firestore", "Authentication", "FCM", "Cloud Storage", "Realtime Database", "Crashlytics", "Remote Config"] },
  { title: "Payments", skills: ["Razorpay", "Stripe", "In-App Purchases"] },
  { title: "Real-Time Features", skills: ["Chat", "Calls", "Notifications", "Live Location", "Leaderboards", "Real-Time Updates"] },
  { title: "Native Development", skills: ["Kotlin", "Swift", "Method Channels", "Event Channels", "Flutter Plugin Development"] },
  { title: "Databases", skills: ["SQLite", "SharedPreferences", "Hive", "Flutter Secure Storage"] },
  { title: "Third-Party SDKs", skills: ["ZegoCloud", "Branch SDK", "AppsFlyer", "Google Maps", "TTS/STT"] },
  { title: "AI-Assisted Development Tools", skills: ["OpenAI Codex", "Cursor", "Claude Code", "Trae"] },
  { title: "Development Tools", skills: ["Git", "GitHub", "Android Studio", "VS Code", "Play Store Deployment", "App Store Deployment"] },
];
