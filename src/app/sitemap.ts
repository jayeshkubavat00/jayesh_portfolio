import type { MetadataRoute } from "next";
import { caseStudySlugs, projects } from "@/data/projects";
import { siteUrl } from "@/lib/site";
export default function sitemap(): MetadataRoute.Sitemap {
  return ["", "/work", "/case-studies", "/skills", "/about", "/contact", ...projects.map((project) => `/work/${project.slug}`)].map((path) => ({ url: `${siteUrl}${path}`, lastModified: new Date(), changeFrequency: "monthly", priority: path === "" ? 1 : caseStudySlugs.some((slug) => path === `/work/${slug}`) ? 0.8 : 0.7 }));
}
