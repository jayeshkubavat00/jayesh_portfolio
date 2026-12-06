import type { Metadata } from "next";
import { Archive } from "@/components/archive";
export const metadata: Metadata = { title: "Project Archive", description: "Browse Jayesh Kubavat’s Flutter mobile application projects across social rewards, creator leagues, native integrations, fintech, education and more.", alternates: { canonical: "/work" } };
export default function WorkPage() { return <section className="page-shell section-wrap"><div className="page-hero"><span className="eyebrow">PROJECT ARCHIVE / 12 ENTRIES</span><h1>Selected mobile<br/><em>project work.</em></h1><p>Browse the additional projects and featured work by category, role or technology. Concept art is labeled and is not presented as a released application screenshot.</p></div><Archive/></section>; }
