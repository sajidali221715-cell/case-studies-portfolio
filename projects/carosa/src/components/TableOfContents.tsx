"use client";

import React, { useEffect, useState } from "react";

interface Section {
  id: string;
  label: string;
}

const SECTIONS: Section[] = [
  { id: "hero", label: "Hero" },
  { id: "platform-overview", label: "Platform Overview" },
  { id: "understanding-the-problem", label: "Understanding The Problem" },
  { id: "our-approach", label: "Our Approach" },
  { id: "our-vision", label: "Our Vision" },
  { id: "business-control", label: "Business Control" },
  { id: "our-contribution", label: "Our Contribution" },
  { id: "performance-insights", label: "Performance Insights" },
  { id: "get-in-touch", label: "Get In Touch" },
];

export default function TableOfContents() {
  const [activeId, setActiveId] = useState<string>("hero");

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        // Find the section that is currently most visible in the viewport
        const visibleEntry = entries.find((entry) => entry.isIntersecting);
        if (visibleEntry) {
          setActiveId(visibleEntry.target.id);
        }
      },
      {
        rootMargin: "-20% 0px -60% 0px", // Focus on sections in the top-middle half of screen
        threshold: 0.1,
      }
    );

    SECTIONS.forEach((section) => {
      const el = document.getElementById(section.id);
      if (el) observer.observe(el);
    });

    return () => {
      SECTIONS.forEach((section) => {
        const el = document.getElementById(section.id);
        if (el) observer.unobserve(el);
      });
    };
  }, []);

  const scrollToSection = (e: React.MouseEvent<HTMLAnchorElement>, id: string) => {
    e.preventDefault();
    const element = document.getElementById(id);
    if (element) {
      const offset = 90; // offset for sticky mobile header
      const bodyRect = document.body.getBoundingClientRect().top;
      const elementRect = element.getBoundingClientRect().top;
      const elementPosition = elementRect - bodyRect;
      const offsetPosition = elementPosition - offset;

      window.scrollTo({
        top: offsetPosition,
        behavior: "smooth",
      });
      setActiveId(id);
    }
  };

  return (
    <>
      {/* Mobile & Tablet Sticky Top Bar Navigation */}
      <div className="sticky top-0 z-40 w-full border-b border-slate-200/60 bg-white/80 backdrop-blur-md dark:border-zinc-800/80 dark:bg-zinc-950/80 lg:hidden">
        <div className="flex items-center justify-start overflow-x-auto px-4 py-3 scrollbar-none gap-2">
          {SECTIONS.map((section) => {
            const isActive = activeId === section.id;
            return (
              <a
                key={section.id}
                href={`#${section.id}`}
                onClick={(e) => scrollToSection(e, section.id)}
                className={`shrink-0 rounded-full px-4 py-1.5 text-xs font-bold transition-all duration-300 ${
                  isActive
                    ? "bg-brand-blue text-white dark:bg-brand-green dark:text-zinc-950"
                    : "text-slate-500 hover:bg-slate-100 hover:text-slate-900 dark:text-zinc-400 dark:hover:bg-zinc-900 dark:hover:text-white"
                }`}
              >
                {section.label}
              </a>
            );
          })}
        </div>
      </div>

      {/* Desktop Sticky Sidebar Navigation */}
      <nav className="hidden lg:block sticky top-24 w-64 pr-6">
        <div className="relative border-l border-slate-200/80 dark:border-zinc-800 py-2">
          {/* Active indicator bar */}
          <div
            className="absolute left-0 w-[2px] bg-brand-blue dark:bg-brand-green transition-all duration-300"
            style={{
              height: "28px",
              transform: `translateY(${
                SECTIONS.findIndex((s) => s.id === activeId) * 36 + 4
              }px)`,
            }}
          />

          <ul className="space-y-2">
            {SECTIONS.map((section) => {
              const isActive = activeId === section.id;
              return (
                <li key={section.id} className="h-7 flex items-center">
                  <a
                    href={`#${section.id}`}
                    onClick={(e) => scrollToSection(e, section.id)}
                    className={`pl-4 text-xs font-bold uppercase tracking-wider transition-colors duration-250 ${
                      isActive
                        ? "text-brand-blue dark:text-brand-green"
                        : "text-slate-400 hover:text-slate-700 dark:text-zinc-500 dark:hover:text-zinc-300"
                    }`}
                  >
                    {section.label}
                  </a>
                </li>
              );
            })}
          </ul>
        </div>
      </nav>
    </>
  );
}
