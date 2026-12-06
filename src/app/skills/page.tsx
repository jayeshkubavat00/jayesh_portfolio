import type { Metadata } from "next";
import { skillGroups } from "@/data/skills";
import { siteUrl } from "@/lib/site";
export const metadata: Metadata = { title: "Technical Skills", description: "Flutter, Dart, native mobile development, state management, Firebase, databases and mobile SDK experience documented for Jayesh Kubavat.", alternates: { canonical: "/skills" }, openGraph: { url: `${siteUrl}/skills`, title: "Technical Skills · Jayesh Kubavat", description: "Flutter and mobile engineering skills documented for Jayesh Kubavat." } };
export default function SkillsPage() {
  return <section className="page-shell section-wrap"><div className="page-hero"><span className="eyebrow">TECHNICAL SKILLS</span><h1>Tools for mobile<br/><em>product engineering.</em></h1><p>A practical overview of mobile technologies, architecture, integrations and development tools from my professional profile.</p></div><div className="skills-page-groups">{skillGroups.map((group) => <section key={group.title}><h2>{group.title}</h2><div className="skills-grid">{group.skills.map((skill) => <span className="skill-chip" key={skill}>{skill}</span>)}</div></section>)}</div></section>;
}
