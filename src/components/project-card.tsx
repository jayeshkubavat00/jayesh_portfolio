import Link from "next/link";
import type { Project } from "@/data/projects";
import { ProjectArt } from "./project-art";

export function ProjectCard({ project, featured = false }: { project: Project; featured?: boolean }) {
  return <article className={`project-card ${featured ? "featured-card" : ""}`}>
    <Link href={`/work/${project.slug}`} className="project-card-art" aria-label={`View ${project.title} project details`}><ProjectArt project={project}/></Link>
    <div className="project-card-copy">
      {project.collection && <span className="collection-label">{project.collection} · separate application</span>}
      <div className="project-meta"><span>{project.category}</span><span>{project.role}</span></div>
      <h3><Link href={`/work/${project.slug}`}>{project.title}<span className="arrow">↗</span></Link></h3>
      <p>{project.description}</p>
      <div className="tag-row">{project.technologies.slice(0, 3).map((technology) => <span key={technology}>{technology}</span>)}</div>
    </div>
  </article>;
}
