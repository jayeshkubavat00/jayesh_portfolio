import Image from "next/image";
import type { Project } from "@/data/projects";

export function ProjectArt({ project, large = false }: { project: Project; large?: boolean }) {
  const image = project.image;
  const imageSizes = large
    ? "(max-width: 760px) 100vw, (max-width: 1100px) 50vw, 70vw"
    : "(max-width: 760px) 100vw, (max-width: 1100px) 50vw, 33vw";

  return <div className={`project-art ${large ? "project-art-large" : ""} ${image ? "has-project-image" : ""}`} style={{ "--project-accent": project.accentColor } as React.CSSProperties} aria-label={image ? undefined : project.imageLabel} role={image ? undefined : "img"}>
    {image && <Image className={`project-art-image ${project.imageType === "screenshot" ? "is-product-screenshot" : ""}`} src={image} alt={project.imageLabel} fill sizes={imageSizes}/>}
    <div className="art-orbit orbit-one"/><div className="art-orbit orbit-two"/>
    {!image && <div className="phone-frame"><div className="phone-island"/><div className="screen-top"><span>{project.title}</span><span>•••</span></div><div className="screen-label">{project.category.toUpperCase()}</div><div className="screen-main"><span className="screen-symbol">{project.id}</span><strong>{project.imageLabel}</strong><small>Concept visualization · not a product screenshot</small></div><div className="screen-lines"><i/><i/><i/></div><div className="screen-action">Explore interface <span>↗</span></div></div>}
    <div className="art-caption"><span className="art-dot"/>{project.imageType === "screenshot" ? "AUTHENTIC APP SCREENSHOT" : "CONCEPT ART · NOT A PRODUCT SCREENSHOT"}</div><div className="art-coordinate">JK / {project.id}</div>
  </div>;
}
