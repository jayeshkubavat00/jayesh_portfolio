import type { Metadata } from "next";
import { Archive } from "@/components/archive";
import { siteUrl } from "@/lib/site";
export const metadata: Metadata = { title: "Project Archive", description: "Browse Jayesh Kubavat’s Flutter mobile application projects across social rewards, creator leagues, native integrations, fintech, education and more.", alternates: { canonical: "/work" }, openGraph: { url: `${siteUrl}/work`, title: "Project Archive · Jayesh Kubavat", description: "Browse Flutter mobile application projects by Jayesh Kubavat." } };
export default function WorkPage() { return <section className="page-shell section-wrap"><div className="page-hero"><span className="eyebrow">PROJECT ARCHIVE / 12 ENTRIES</span><h1>Selected mobile<br/><em>project work.</em></h1><p>Browse the additional projects and featured work by category, role or technology. Concept art is labeled and is not presented as a released application screenshot.</p></div><Archive/></section>; }
