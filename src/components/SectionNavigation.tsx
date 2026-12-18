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

    const observer = new IntersectionObserver(
      (entries) => {
        const visible = entries
          .filter((entry) => entry.isIntersecting)
          .sort((a, b) => a.boundingClientRect.top - b.boundingClientRect.top);
        if (visible[0]) setActiveSection(visible[0].target.id);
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
