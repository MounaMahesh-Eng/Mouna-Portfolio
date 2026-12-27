"use client";

import { useEffect } from "react";

/** Keeps decorative agents paused while their section or browser tab is hidden. */
export function AgentVisibility() {
  useEffect(() => {
    const troupes = Array.from(document.querySelectorAll<HTMLElement>(".agent-troupe"));
    const visibleSections = new Set<Element>();
    const troupesBySection = new Map<Element, HTMLElement[]>();

    for (const troupe of troupes) {
      const section = troupe.closest("section") ?? troupe;
      const sectionTroupes = troupesBySection.get(section) ?? [];
      sectionTroupes.push(troupe);
      troupesBySection.set(section, sectionTroupes);
    }

    const update = () => {
      for (const [section, sectionTroupes] of troupesBySection) {
        const inView = !document.hidden && visibleSections.has(section);
        for (const troupe of sectionTroupes) {
          troupe.dataset.inView = String(inView);
        }
      }
    };

    let observer: IntersectionObserver | undefined;
    if ("IntersectionObserver" in window) {
      observer = new IntersectionObserver((entries) => {
        for (const entry of entries) {
          if (entry.isIntersecting) visibleSections.add(entry.target);
          else visibleSections.delete(entry.target);
        }
        update();
      });
      for (const section of troupesBySection.keys()) observer.observe(section);
    } else {
      // Without IntersectionObserver, keep animations available in the active tab.
      for (const section of troupesBySection.keys()) visibleSections.add(section);
    }

    update();
    document.addEventListener("visibilitychange", update);

    return () => {
      observer?.disconnect();
      document.removeEventListener("visibilitychange", update);
      for (const troupe of troupes) delete troupe.dataset.inView;
    };
  }, []);

  return null;
}
