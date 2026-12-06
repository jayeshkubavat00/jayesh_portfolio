import Link from "next/link";
import Image from "next/image";
import { profile } from "@/data/profile";
export function Footer() {
  return <footer className="footer"><div className="footer-top"><Link className="brand" href="/" aria-label="Jayesh Kubavat home"><Image className="brand-logo" src="/portfolio/logo-footer.png" alt="" width={200} height={210}/><span className="brand-name">JAYESH KUBAVAT</span></Link><p>Flutter development for<br/><span>Android and iOS.</span></p><div className="footer-links"><Link href="/work">Projects</Link><Link href="/case-studies">Case studies</Link><Link href="/about">About</Link><Link href="/contact">Contact</Link><a href={`mailto:${profile.email}`}>Email</a><a href={profile.linkedin} target="_blank" rel="noreferrer">LinkedIn ↗</a><a href={profile.github} target="_blank" rel="noreferrer">GitHub ↗</a></div></div><div className="footer-bottom"><span>© {new Date().getFullYear()} Jayesh Kubavat</span><span>{profile.title} · {profile.location}</span><a href="#top">Back to top ↑</a></div></footer>;
}
