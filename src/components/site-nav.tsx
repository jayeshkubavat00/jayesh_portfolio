"use client";
import Link from "next/link";
import Image from "next/image";
import { useEffect, useState, useSyncExternalStore } from "react";
import { Menu, Moon, Sun, X } from "lucide-react";
import { profile } from "@/data/profile";

const links = [
  { label: "Home", href: "/#home" },
  { label: "Work", href: "/#projects" },
  { label: "Case studies", href: "/case-studies" },
  { label: "Skills", href: "/skills" },
  { label: "About", href: "/about" },
  { label: "Contact", href: "/contact" },
];

export function SiteNav() {
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);
  const theme = useSyncExternalStore(
    (callback) => {
      window.addEventListener("storage", callback);
      window.addEventListener("portfolio-theme-change", callback);
      return () => {
        window.removeEventListener("storage", callback);
        window.removeEventListener("portfolio-theme-change", callback);
      };
    },
    () => localStorage.getItem("portfolio-theme") === "light" ? "light" : "dark",
    () => "dark",
  );
  useEffect(() => { document.documentElement.dataset.theme = theme; }, [theme]);
  const toggleTheme = () => {
    const next = theme === "dark" ? "light" : "dark";
    localStorage.setItem("portfolio-theme", next);
    document.documentElement.dataset.theme = next;
    window.dispatchEvent(new Event("portfolio-theme-change"));
  };
  useEffect(() => { const update = () => setScrolled(window.scrollY > 20); update(); window.addEventListener("scroll", update, { passive: true }); return () => window.removeEventListener("scroll", update); }, []);
  useEffect(() => { const onKey = (event: KeyboardEvent) => { if (event.key === "Escape") setOpen(false); }; window.addEventListener("keydown", onKey); return () => window.removeEventListener("keydown", onKey); }, []);
  return <header className={`site-header ${scrolled ? "is-scrolled" : ""}`}><nav className="nav-inner" aria-label="Main navigation">
    <Link className="brand" href="/" aria-label="Jayesh Kubavat home"><Image className="brand-logo" src="/portfolio/logo-nav.png" alt="" width={180} height={156}/><span className="brand-name">JAYESH KUBAVAT</span></Link>
    <div className="desktop-links">{links.map((item) => <Link key={item.label} href={item.href}>{item.label}</Link>)}</div>
    <Link className="nav-resume" href="/contact">Let’s connect <span>↗</span></Link>
    <button className="theme-toggle" onClick={toggleTheme} aria-label={`Switch to ${theme === "dark" ? "light" : "dark"} mode`} title={`Switch to ${theme === "dark" ? "light" : "dark"} mode`}>{theme === "dark" ? <Sun size={16}/> : <Moon size={16}/>}</button>
    <button className="menu-toggle" aria-label={open ? "Close menu" : "Open menu"} aria-expanded={open} aria-controls="mobile-navigation" onClick={() => setOpen((value) => !value)}>{open ? <X size={20}/> : <Menu size={20}/>}</button>
  </nav>{open && <div className="mobile-menu" id="mobile-navigation">{links.map((item) => <Link key={item.label} href={item.href} onClick={() => setOpen(false)}>{item.label}<span>↗</span></Link>)}<a href={`tel:${profile.phone.replace(/\s/g, "")}`}>Call Jayesh</a><button onClick={toggleTheme}>{theme === "dark" ? "Light mode" : "Dark mode"}</button></div>}</header>;
}
