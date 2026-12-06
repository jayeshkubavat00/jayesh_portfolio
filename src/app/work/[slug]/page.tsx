import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowLeft, ArrowRight, ExternalLink } from "lucide-react";
import { ProjectArt } from "@/components/project-art";
import { projects } from "@/data/projects";
import { siteUrl } from "@/lib/site";

const orderedProjects = [...projects].sort((a, b) => a.displayOrder - b.displayOrder);
export function generateStaticParams() { return orderedProjects.map((project) => ({ slug: project.slug })); }
export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }): Promise<Metadata> {
  const { slug } = await params;
  const project = projects.find((item) => item.slug === slug);
  if (!project) return {};
  return { title: `${project.title} project`, description: project.description, alternates: { canonical: `/work/${project.slug}` }, openGraph: { url: `${siteUrl}/work/${project.slug}`, title: `${project.title} · Jayesh Kubavat`, description: project.description, type: "article" } };
}
export default async function ProjectPage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const index = orderedProjects.findIndex((project) => project.slug === slug);
  if (index < 0) notFound();
  const project = orderedProjects[index];
  const previous = orderedProjects[(index + orderedProjects.length - 1) % orderedProjects.length];
  const next = orderedProjects[(index + 1) % orderedProjects.length];
  const related = orderedProjects.filter((item) => item.slug !== slug && (item.featured || item.category === project.category)).slice(0, 3);
  const externalLinks: { label: string; href: string }[] = [];
  if (project.websiteUrl) externalLinks.push({ label: "Official website", href: project.websiteUrl });
  if (project.playStoreUrl) externalLinks.push({ label: "Google Play", href: project.playStoreUrl });
  if (project.appStoreUrl) externalLinks.push({ label: "App Store", href: project.appStoreUrl });
  if (project.githubUrl) externalLinks.push({ label: "GitHub", href: project.githubUrl });
  return <article className="case-page section-wrap"><Link className="back-link" href="/work"><ArrowLeft size={15}/> Back to projects</Link>
    <header className="case-header"><span className="eyebrow">PROJECT {project.id} / {project.category.toUpperCase()}</span><h1>{project.title}<br/><em>{project.category}</em></h1><p>{project.description}</p><div className="case-tags"><span>ROLE · {project.role}</span>{project.status && <span>STATUS · {project.status}</span>}{project.platforms.map((platform) => <span key={platform}>{platform}</span>)}</div></header>
    <div className="case-art"><ProjectArt project={project} large/></div>{project.imageType === "concept" && <p className="concept-note">Concept artwork for portfolio presentation; it is not a screenshot of the released application.</p>}
    <div className="case-details"><section><span className="eyebrow">PROJECT CONTEXT</span><h2>What the app<br/><em>does.</em></h2><p>{project.caseStudy?.overview ?? project.fullDescription ?? project.description}</p></section><section><span className="eyebrow">MY ROLE</span><h2>{project.role}</h2><ul className="case-list">{project.contributions.map((contribution) => <li key={contribution}>{contribution}</li>)}</ul></section><section><span className="eyebrow">KEY FEATURES</span><h2>Product<br/><em>functionality.</em></h2><ul className="case-list">{project.features.map((feature) => <li key={feature}>{feature}</li>)}</ul></section><section><span className="eyebrow">TECHNOLOGY</span><h2>Tools and<br/><em>platforms.</em></h2><div className="tag-row">{project.technologies.map((technology) => <span key={technology}>{technology}</span>)}</div><p className="case-caveat">Only technologies listed in the available project record are shown.</p></section></div>
    {project.caseStudy && <section className="case-study-implementation" aria-labelledby="implementation-heading"><div><span className="eyebrow">IMPLEMENTATION NOTES</span><h2 id="implementation-heading">How the app<br/><em>was built.</em></h2></div><div><ul className="case-list">{project.caseStudy.technicalApproach.map((detail) => <li key={detail}>{detail}</li>)}</ul><p className="case-scope"><strong>Project scope:</strong> {project.caseStudy.scopeBoundary}</p></div></section>}
    {externalLinks.length > 0 && <div className="availability-row"><div><span className="eyebrow">PROJECT LINKS</span><p>External project destinations from the available project record.</p></div><div className="store-links">{externalLinks.map((link) => <a key={link.label} href={link.href} target="_blank" rel="noreferrer">{link.label}<ExternalLink size={14}/></a>)}</div></div>}
    {related.length > 0 && <section className="related-projects"><span className="eyebrow">RELATED PROJECTS</span><div>{related.map((item) => <Link href={`/work/${item.slug}`} key={item.id}><span>{item.category}</span><b>{item.title}</b><ArrowRight size={15}/></Link>)}</div></section>}
    <nav className="case-pagination" aria-label="Project navigation"><Link href={`/work/${previous.slug}`}><span><ArrowLeft size={15}/> PREVIOUS</span><b>{previous.title}</b></Link><Link href={`/work/${next.slug}`}><span>NEXT <ArrowRight size={15}/></span><b>{next.title}</b></Link></nav>
  </article>;
}
