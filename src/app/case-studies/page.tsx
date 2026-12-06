import type { Metadata } from "next";
import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import { caseStudySlugs, projects } from "@/data/projects";
import { siteUrl } from "@/lib/site";
export const metadata: Metadata = { title: "Case Studies", description: "Selected Flutter development case studies by Jayesh Kubavat across social rewards, creator leagues, native integration and fintech.", alternates: { canonical: "/case-studies" }, openGraph: { url: `${siteUrl}/case-studies`, title: "Case Studies · Jayesh Kubavat", description: "Selected Flutter development case studies by Jayesh Kubavat." } };
export default function CaseStudiesPage() {
  const selected = caseStudySlugs.map((slug) => projects.find((project) => project.slug === slug)).filter((project) => project !== undefined);
  return <section className="page-shell section-wrap"><div className="page-hero"><span className="eyebrow">SELECTED CASE STUDIES</span><h1>Engineering work,<br/><em>in context.</em></h1><p>Project context, responsibilities and implementation details from the available project records. Unverified outcomes and confidential details are left out.</p></div><div className="case-study-index">{selected.map((project, index) => <article key={project.id}><span className="case-index">0{index + 1} · {project.category}</span><h2>{project.title}</h2><p>{project.description}</p><div className="case-study-meta"><span>{project.role}</span>{project.status && <span>{project.status}</span>}<span>{project.platforms.join(" · ")}</span></div><Link href={`/work/${project.slug}`} className="text-link">Read project details <ArrowUpRight size={15}/></Link></article>)}</div></section>;
}
