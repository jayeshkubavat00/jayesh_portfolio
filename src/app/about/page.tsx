import type { Metadata } from "next";
import Link from "next/link";
import { ArrowUpRight, BriefcaseBusiness, MapPin } from "lucide-react";
import { profile } from "@/data/profile";
export const metadata: Metadata = { title: "About Jayesh", description: "About Jayesh Kubavat, Flutter Mobile App Developer based in Ahmedabad, India, and his mobile engineering work.", alternates: { canonical: "/about" } };

export default function AboutPage() {
  return <section className="about-page section-wrap">
    <div className="page-hero"><span className="eyebrow">ABOUT JAYESH KUBAVAT</span><h1>Mobile software,<br/>built with <em>care.</em></h1><p>Flutter development, thoughtful interfaces and the engineering behind dependable app experiences.</p></div>
    <div className="about-page-grid"><div className="about-page-mark"><div className="monogram-large">JK<span/></div><p><MapPin size={15}/> {profile.location}</p></div><div className="about-page-copy"><span className="eyebrow">WHO I AM</span><p className="about-lead">I’m Jayesh, a Flutter Mobile App Developer based in Ahmedabad, India.</p><p>{profile.summary}</p><p>My work spans social discovery, fintech, education, healthcare, mobility, digital identity and real-time communication. I have developed independently and contributed within teams, with a focus on solving product needs through maintainable app architecture and careful integrations.</p><p>My technical interests include native Android and iOS integrations, custom Flutter plugins, real-time mobile behavior and AI-assisted software development.</p><div className="about-facts"><div><span>FOCUS</span><b>Flutter · Dart · Mobile apps</b></div><div><span>EXPERIENCE</span><b>{profile.experience}</b></div><div><span>PLATFORMS</span><b>Android · iOS</b></div></div><Link className="text-link" href="/contact">Discuss a project <ArrowUpRight size={16}/></Link></div></div>
    <section className="about-history" aria-labelledby="background-heading"><div><span className="eyebrow">PROFESSIONAL BACKGROUND</span><h2 id="background-heading">Experience in<br/><em>mobile development.</em></h2></div><div className="about-history-list">{profile.experienceHistory.map((item) => <article key={item.company}><span>{item.period}</span><div><h3>{item.company}</h3><p>{item.title}</p></div><BriefcaseBusiness size={18}/></article>)}</div></section>
    <div className="about-bottom-note"><span className="eyebrow">WORKING PRINCIPLES</span><p>Understand the workflow. Keep implementation clear. Integrate carefully. Improve from evidence.</p></div>
  </section>;
}
