import Image from "next/image";
import Link from "next/link";
import { ArrowDownRight, ArrowRight, ArrowUpRight, BriefcaseBusiness, Code2, GraduationCap, MapPin, Smartphone } from "lucide-react";
import { profile } from "@/data/profile";
import { caseStudySlugs, projects } from "@/data/projects";
import { skillGroups } from "@/data/skills";
import { FlutterLab } from "@/components/flutter-lab";
import { ProjectArt } from "@/components/project-art";

const featured = [...projects].filter((project) => project.featured).sort((a, b) => a.displayOrder - b.displayOrder);
const caseStudies = caseStudySlugs.map((slug) => projects.find((project) => project.slug === slug)).filter((project) => project !== undefined);
const otherProjects = [...projects].filter((project) => !project.featured).sort((a, b) => a.displayOrder - b.displayOrder);

export default function Home() {
  return <div className="portfolio-home">
    <section className="home-hero section-wrap" id="home">
      <div className="home-hero-copy">
        <div className="eyebrow"><span className="availability-pip"/> FLUTTER DEVELOPER <span className="hero-divider">·</span> MOBILE APPLICATION ENGINEER</div>
        <h1><span className="hero-title-full">Building scalable<br/>mobile experiences<br/><span>with Flutter.</span></span><span className="hero-title-compact">Reliable Flutter<br/><span>apps, built to scale.</span></span></h1>
        <p><span className="hero-summary-full">I’m Jayesh Kubavat, a Flutter developer focused on building reliable Android and iOS applications. I work across application architecture, API integrations, real-time functionality, and native platform capabilities to deliver production-ready mobile experiences.</span><span className="hero-summary-compact">I build dependable Android and iOS apps with Flutter, including API integrations, real-time features, and native platform capabilities.</span></p>
        <div className="home-actions"><Link className="button button-primary" href="#projects">Explore my work <ArrowUpRight size={16}/></Link><Link className="button button-quiet" href="/contact">Let’s connect <ArrowUpRight size={16}/></Link></div>
        <div className="home-location"><MapPin size={14}/> {profile.location}</div>
        <div className="hero-social-links"><a href={profile.linkedin} target="_blank" rel="noreferrer">LinkedIn ↗</a><a href={profile.github} target="_blank" rel="noreferrer">GitHub ↗</a><a href={`mailto:${profile.email}`}>Email</a></div>
      </div>
      <div className="home-hero-art"><span className="hero-glow hero-glow-one"/><span className="hero-glow hero-glow-two"/><Image src="/portfolio/hero-phones.png" alt="Illustrative mobile wallet and analytics interface concepts" width={750} height={666} priority sizes="(max-width: 650px) 100vw, 50vw"/><span className="hero-art-label">ILLUSTRATIVE MOBILE UI · CONCEPT ART</span></div>
      <div className="home-stats" id="highlights"><article><BriefcaseBusiness size={21}/><div><b>{profile.experience}</b><span>Flutter development</span></div></article><article><Smartphone size={21}/><div><b>Android + iOS</b><span>Cross-platform apps</span></div></article><article><Code2 size={21}/><div><b>Solo + team</b><span>Product collaboration</span></div></article></div>
    </section>

    <section className="home-section home-projects section-wrap" id="projects">
      <div className="home-section-heading"><div><span className="eyebrow">FEATURED PROJECTS</span><h2>Mobile products,<br/><span>built with purpose.</span></h2></div><div><p>Selected work across social discovery, creator leagues, native integrations, fintech and mobility.</p><Link href="/work" className="text-link">Explore all projects <ArrowRight size={16}/></Link></div></div>
      <div className="home-project-grid">{featured.map((project, index) => <article className={`home-project-card ${index === 0 ? "home-project-featured" : ""}`} key={project.id}><Link href={`/work/${project.slug}`} className="home-feature-art-link" aria-label={`View ${project.title} details`}><ProjectArt project={project} large={index === 0}/></Link><div className="home-project-copy"><div className="project-meta"><span>{project.category}</span><span>{project.role}</span></div><h3><Link href={`/work/${project.slug}`}>{project.title}<ArrowUpRight size={17}/></Link></h3>{project.status && <span className="status-label">{project.status}</span>}<p>{project.description}</p><div className="tag-row">{project.technologies.slice(0, 4).map((technology) => <span key={technology}>{technology}</span>)}</div><Link href={`/work/${project.slug}`} className="text-link">Project details <ArrowRight size={15}/></Link>{project.websiteUrl && <a className="project-website-link" href={project.websiteUrl} target="_blank" rel="noreferrer">Official website ↗</a>}</div></article>)}</div>
    </section>

    <section className="home-section home-skills section-wrap" id="skills">
      <div className="home-section-heading home-section-heading-small"><div><span className="eyebrow">TECHNICAL SKILLS</span><h2>Tools for mobile<br/>product engineering.</h2></div><p>Skills and tools grounded in the professional profile provided.</p></div>
      <div className="skill-groups">{skillGroups.slice(0, 5).map((group) => <section className="skill-group" key={group.title}><div><h3>{group.title}</h3></div><div className="skills-grid">{group.skills.map((skill) => <span className="skill-chip" key={skill}>{skill}</span>)}</div></section>)}</div>
      <Link className="services-cta text-link" href="/skills">View all technical skills <ArrowRight size={15}/></Link>
    </section>

    <section className="home-section home-experience-mobile section-wrap" aria-labelledby="home-experience-heading">
      <div className="home-section-heading home-section-heading-small"><div><span className="eyebrow">PROFESSIONAL EXPERIENCE</span><h2 id="home-experience-heading">Mobile development<br/>experience.</h2></div><BriefcaseBusiness size={24}/></div>
      <div className="mobile-experience-list">{profile.experienceHistory.map((item) => <article key={item.company}><span>{item.period}</span><div><h3>{item.company}</h3><p>{item.title}</p></div></article>)}</div>
      <Link className="text-link" href="/about">View full profile <ArrowRight size={15}/></Link>
    </section>

    <section className="home-section home-services section-wrap" id="services">
      <div className="home-section-heading home-section-heading-small"><div><span className="eyebrow">WHAT I DO</span><h2>Mobile engineering<br/>from feature to release.</h2></div><p>Focused on implementation and integration work grounded in Flutter experience.</p></div>
      <div className="service-grid">{[
        ["Flutter app development", "Cross-platform application development and maintenance for Android and iOS."],
        ["Firebase and REST integrations", "Connect app workflows with Firebase services and REST APIs."],
        ["Native and SDK integrations", "Integrate native platform capabilities and third-party SDKs, including custom Flutter plugins."],
        ["Real-time mobile features", "Implement chat, notifications, live updates and other connected app experiences."],
        ["App maintenance and optimization", "Resolve issues, improve existing flows and tune application behavior."],
      ].map(([title, description]) => <article className="service-card" key={title}><Code2 size={21}/><h3>{title}</h3><p>{description}</p></article>)}</div>
      <Link className="services-cta text-link" href="/contact">Discuss a project <ArrowUpRight size={14}/></Link>
    </section>

    <section className="home-section home-cases section-wrap" id="case-studies">
      <div className="home-section-heading home-section-heading-small"><div><span className="eyebrow">SELECTED CASE STUDIES</span><h2>More detail on<br/>the engineering.</h2></div><p>Context, responsibilities and documented implementation. No unverified outcome metrics.</p></div>
      <div className="case-study-links">{caseStudies.map((project) => <Link href={`/work/${project.slug}`} key={project.id}><span>{project.category} · {project.role}</span><b>{project.title}</b><small>{project.description}</small><ArrowDownRight size={18}/></Link>)}</div>
      <Link className="services-cta text-link" href="/case-studies">Browse case studies <ArrowRight size={15}/></Link>
    </section>

    <section className="home-section home-other section-wrap" id="other-projects">
      <div className="home-section-heading home-section-heading-small"><div><span className="eyebrow">OTHER PROJECTS</span><h2>Additional product work.</h2></div><Link href="/work" className="text-link">Open project archive <ArrowRight size={16}/></Link></div>
      <div className="other-project-list">{otherProjects.map((project) => <Link href={`/work/${project.slug}`} key={project.id}><span>{project.collection ? "Education Applications" : project.category}</span><b>{project.title}</b><ArrowUpRight size={15}/></Link>)}</div>
      <p className="section-footnote">Teacher App and My School App are separate applications with separate project details.</p>
    </section>

    <section className="home-section home-education section-wrap" id="education">
      <div className="home-section-heading home-section-heading-small"><div><span className="eyebrow">EDUCATION</span><h2>Academic background</h2></div><GraduationCap size={26}/></div>
      <div className="education-cards">{profile.education.map((item) => <article className="education-card" key={item.degree}><div className="education-icon"><GraduationCap size={20}/></div><div><h3>{item.degree}</h3><p>{item.period} · {item.school}</p></div></article>)}</div>
    </section>

    <section className="home-section home-highlights section-wrap" id="highlights-work">
      <div className="home-section-heading home-section-heading-small"><div><span className="eyebrow">ENGINEERING HIGHLIGHTS</span><h2>Selected technical work.</h2></div><p>Project evidence, not awards or unverified metrics.</p></div>
      <div className="engineering-highlight-list"><p><span>01</span> Custom Flutter plugin with native SDK integration.</p><p><span>02</span> Real-time application features across messaging, notifications and live updates.</p><p><span>03</span> Solo development and team collaboration across multiple mobile domains.</p></div>
    </section>

    <section className="home-section home-about section-wrap" id="about" aria-labelledby="home-about-heading">
      <div className="about-badge"><Image src="/portfolio/logo-badge-about.png" alt="Jayesh Kubavat initials logo" width={380} height={376} loading="lazy"/><span>AHMEDABAD · INDIA</span></div>
      <div className="about-main"><span className="eyebrow">ABOUT ME</span><h2 id="home-about-heading">Building the details<br/>that make apps <span>work.</span></h2><p>{profile.summary}</p><Link href="/about" className="text-link">More about my work <ArrowRight size={16}/></Link></div>
      <ul className="about-facts" aria-label="Profile details"><li><MapPin size={16} aria-hidden="true"/>{profile.location}</li><li><Smartphone size={16} aria-hidden="true"/>{profile.title}</li><li><BriefcaseBusiness size={16} aria-hidden="true"/>{profile.experience}</li></ul>
    </section>

    <section className="home-section home-lab-section section-wrap" id="flutter-lab">
      <div className="home-section-heading home-section-heading-small"><div><span className="eyebrow">INTERACTIVE DEMO</span><h2>Explore the Flutter Lab</h2></div><p>Browser simulations only; no real payments or location access.</p></div><FlutterLab/>
    </section>

    <section className="home-contact section-wrap" id="contact"><span className="eyebrow">CONTACT</span><h2>Have a mobile project<br/><span>to discuss?</span></h2><p>Share the product, feature, or integration you’re working on.</p><div className="home-actions"><Link className="button button-primary" href="/contact">Let’s connect <ArrowUpRight size={16}/></Link><a className="button button-quiet" href={`mailto:${profile.email}`}>Email Jayesh</a></div></section>
  </div>;
}
