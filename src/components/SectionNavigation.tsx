"use client";

import { useEffect, useState } from "react";

const sections = [
  { id: "pesan", label: "Surat" },
  { id: "doa", label: "Doa" },
  { id: "penutup", label: "Penutup" },
] as const;

export function SectionNavigation() {
  const [activeSection, setActiveSection] = useState<string | null>(null);

  useEffect(() => {
    if (!("IntersectionObserver" in window)) return;

    const visibleSections = new Map<Element, number>();
    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (entry.isIntersecting) {
            visibleSections.set(entry.target, entry.boundingClientRect.top);
          } else {
            visibleSections.delete(entry.target);
          }
        }

        const active = [...visibleSections.entries()].sort(
          ([, aTop], [, bTop]) => aTop - bTop,
        )[0]?.[0];

        setActiveSection(active?.id ?? null);
      },
      { rootMargin: "-22% 0px -62% 0px", threshold: 0 },
    );

    for (const section of sections) {
      const element = document.getElementById(section.id);
      if (element) observer.observe(element);
    }

    return () => observer.disconnect();
  }, []);

  return (
    <nav className="site-topline__nav" aria-label="Navigasi halaman">
      {sections.map(({ id, label }) => (
        <a key={id} href={`#${id}`} aria-current={activeSection === id ? "location" : undefined}>
          {label}
        </a>
      ))}
    </nav>
  );
}
