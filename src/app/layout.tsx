import type { Metadata } from "next";
import type { ReactNode } from "react";
import { Geist, Geist_Mono } from "next/font/google";
import { SiteNav } from "@/components/site-nav";
import { Footer } from "@/components/footer";
import { profile } from "@/data/profile";
import { siteUrl } from "@/lib/site";
import "./globals.css";
const geist = Geist({ subsets: ["latin"], variable: "--font-geist-sans" });
const geistMono = Geist_Mono({ subsets: ["latin"], variable: "--font-geist-mono" });
export const metadata: Metadata = {
  metadataBase: new URL(siteUrl),
  title: { default: "Jayesh Kubavat | Flutter Developer · Mobile App Developer", template: "%s | Jayesh Kubavat" },
  description: "Jayesh Kubavat is a Flutter Developer based in Ahmedabad, India, specializing in cross-platform mobile applications, Firebase integrations, real-time functionality and native Flutter integrations.",
  alternates: { canonical: "/" },
  openGraph: { type: "website", url: siteUrl, locale: "en_IN", siteName: "Jayesh Kubavat", title: "Jayesh Kubavat | Flutter Developer", description: "Flutter mobile application development for Android and iOS." },
  twitter: { card: "summary_large_image", title: "Jayesh Kubavat | Flutter Developer", description: "Flutter development, app integrations and mobile project work." },
  robots: { index: true, follow: true },
};
export default function RootLayout({ children }: { children: ReactNode }) {
  const person = { "@context": "https://schema.org", "@type": "Person", name: profile.name, jobTitle: profile.title, email: profile.email, telephone: profile.phone, url: siteUrl, alumniOf: { "@type": "CollegeOrUniversity", name: "Saurashtra University" }, address: { "@type": "PostalAddress", addressLocality: "Ahmedabad", addressRegion: "Gujarat", addressCountry: "IN" }, sameAs: [profile.linkedin, profile.github], knowsAbout: ["Flutter", "Dart", "Android", "iOS", "Firebase", "Mobile application development", "Native Flutter integrations"] };
  return <html lang="en"><body id="top" className={`${geist.variable} ${geistMono.variable}`}><script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(person).replace(/</g, "\\u003c") }}/><a className="skip-link" href="#main-content">Skip to content</a><SiteNav/><main id="main-content">{children}</main><Footer/></body></html>;
}
