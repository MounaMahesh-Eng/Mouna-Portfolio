"use client";

import { Menu, X } from "lucide-react";
import { useEffect, useRef, useState } from "react";
import { ThemeToggle } from "@/components/theme-toggle";
import { AgentMotionToggle } from "@/components/section-agents/agent-motion-toggle";

const links = [
  ["home", "Home"], ["about", "About"], ["skills", "Skills"], ["projects", "Projects"],
  ["ai-lab", "AI Lab"], ["research", "Research"], ["contact", "Contact"],
] as const;

export function SiteNavigation() {
  const [active, setActive] = useState("home");
  const [open, setOpen] = useState(false);
  const menuRef = useRef<HTMLDivElement>(null);
  const toggleRef = useRef<HTMLButtonElement>(null);

  useEffect(() => {
    const observer = new IntersectionObserver((entries) => {
      const visible = entries.filter((entry) => entry.isIntersecting).sort((a, b) => b.intersectionRatio - a.intersectionRatio)[0];
      if (visible) setActive(visible.target.id);
    }, { rootMargin: "-24% 0px -58% 0px", threshold: [0, 0.2, 0.5] });
    links.forEach(([id]) => {
      const section = document.getElementById(id);
      if (section) observer.observe(section);
    });
    return () => observer.disconnect();
  }, []);

  useEffect(() => {
    if (!open) return;
    const handleEscape = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        if (menuRef.current?.contains(document.activeElement)) toggleRef.current?.focus();
        setOpen(false);
      }
    };
    window.addEventListener("keydown", handleEscape);
    return () => window.removeEventListener("keydown", handleEscape);
  }, [open]);

  return <nav className="nav" aria-label="Main navigation">
    <a className="brand" href="#home" onClick={() => setOpen(false)}>MOUNA<span>.AI</span></a>
    <div ref={menuRef} id="main-navigation-links" className={`nav-links ${open ? "is-open" : ""}`}>
      {links.map(([id, label]) => <a key={id} href={`#${id}`} aria-current={active === id ? "location" : undefined} onClick={() => setOpen(false)}>{label}</a>)}
      <AgentMotionToggle />
      <ThemeToggle />
    </div>
    <button ref={toggleRef} className="menu-toggle" type="button" aria-controls="main-navigation-links" aria-expanded={open} aria-label={open ? "Close navigation menu" : "Open navigation menu"} onClick={() => setOpen(!open)}>{open ? <X size={19} /> : <Menu size={19} />}</button>
  </nav>;
}
