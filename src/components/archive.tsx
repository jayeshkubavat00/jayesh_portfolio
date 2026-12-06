"use client";
import { useMemo, useState } from "react";
import { Search, SlidersHorizontal } from "lucide-react";
import { projects, projectCategories } from "@/data/projects";
import { ProjectCard } from "./project-card";

export function Archive() {
  const [category, setCategory] = useState("All Projects");
  const [role, setRole] = useState("All roles");
  const [query, setQuery] = useState("");
  const results = useMemo(() => projects
    .filter((project) => (category === "All Projects" || project.category === category))
    .filter((project) => role === "All roles" || (role === "Solo developed" ? project.role.toLowerCase().includes("solo") : project.role.toLowerCase().includes("team")))
    .filter((project) => `${project.title} ${project.category} ${project.description} ${project.fullDescription ?? ""} ${project.technologies.join(" ")} ${project.features.join(" ")}`.toLowerCase().includes(query.toLowerCase()))
    .sort((a, b) => a.displayOrder - b.displayOrder), [category, role, query]);

  return <>
    <div className="archive-controls">
      <label className="search-field"><Search size={17}/><span className="sr-only">Search projects</span><input value={query} onChange={(event) => setQuery(event.target.value)} placeholder="Search projects or technologies"/></label>
      <label className="role-filter"><SlidersHorizontal size={16}/><span className="sr-only">Filter by role</span><select value={role} onChange={(event) => setRole(event.target.value)}><option>All roles</option><option>Solo developed</option><option>Team developed</option></select></label>
    </div>
    <div className="filter-list" role="group" aria-label="Filter projects by category">{projectCategories.map((item) => <button key={item} className={item === category ? "active" : ""} onClick={() => setCategory(item)} aria-pressed={item === category}>{item}</button>)}</div>
    <p className="result-count" aria-live="polite">{results.length} {results.length === 1 ? "project" : "projects"}</p>
    {results.length ? <div className="archive-results">
      {results.some((project) => !project.collection) && <div className="archive-grid">{results.filter((project) => !project.collection).map((project) => <ProjectCard key={project.id} project={project}/>)}</div>}
      {results.some((project) => project.collection === "Education Applications") && <section className="project-collection"><header><span className="eyebrow">EDUCATION APPLICATIONS</span><h2>Teacher App / My School App</h2><p>Two separate applications, each with its own project details and store listing.</p></header><div className="archive-grid">{results.filter((project) => project.collection === "Education Applications").map((project) => <ProjectCard key={project.id} project={project}/>)}</div></section>}
    </div> : <div className="empty-state"><span>NO MATCHES</span><h2>Nothing in this filter.</h2><p>Try another search or category.</p><button onClick={() => { setCategory("All Projects"); setRole("All roles"); setQuery(""); }}>Clear filters ↗</button></div>}
  </>;
}
