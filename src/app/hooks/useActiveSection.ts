"use client";

import { useEffect, useState } from "react";

export function useActiveSection(
  sectionHrefs: readonly string[],
  defaultSection = "#home"
) {
  const [activeSection, setActiveSection] = useState(defaultSection);

  useEffect(() => {
    const sectionIds = sectionHrefs.map((href) => href.replace("#", ""));
    const observers: IntersectionObserver[] = [];

    const handleIntersect =
      (id: string) => (entries: IntersectionObserverEntry[]) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            setActiveSection(`#${id}`);
          }
        });
      };

    sectionIds.forEach((id) => {
      const el = document.getElementById(id);
      if (el) {
        const observer = new IntersectionObserver(handleIntersect(id), {
          rootMargin: "-30% 0px -55% 0px",
          threshold: 0,
        });
        observer.observe(el);
        observers.push(observer);
      }
    });

    const handleScrollBounds = () => {
      if (window.scrollY < 80) {
        setActiveSection(defaultSection);
      } else if (
        window.innerHeight + window.scrollY >=
        document.documentElement.scrollHeight - 40
      ) {
        const lastHref = sectionHrefs[sectionHrefs.length - 1];
        if (lastHref) setActiveSection(lastHref);
      }
    };

    window.addEventListener("scroll", handleScrollBounds, { passive: true });

    return () => {
      observers.forEach((obs) => obs.disconnect());
      window.removeEventListener("scroll", handleScrollBounds);
    };
  }, [sectionHrefs, defaultSection]);

  return [activeSection, setActiveSection] as const;
}
