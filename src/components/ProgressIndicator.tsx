'use client';

import { useEffect, useState } from "react";
import { motion } from "framer-motion";

const sections = [
  { id: "hero", label: "Start" },
  { id: "problem", label: "Challenge" },
  { id: "system", label: "Ecosystem" },
  { id: "growth", label: "Timeline" },
  { id: "origin", label: "Origin" },
  { id: "outcomes", label: "Outcomes" },
  { id: "values", label: "Values" },
  { id: "offers", label: "Offers" },
  { id: "final-cta", label: "Ready?" },
];

export default function ProgressIndicator() {
  const [activeSection, setActiveSection] = useState("hero");

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            setActiveSection(entry.target.id);
          }
        });
      },
      { threshold: 0.5 }
    );

    sections.forEach(({ id }) => {
      const element = document.getElementById(id);
      if (element) observer.observe(element);
    });

    return () => observer.disconnect();
  }, []);

  const scrollTo = (id: string) => {
    const element = document.getElementById(id);
    if (element) {
      element.scrollIntoView({ behavior: "smooth" });
    }
  };

  return (
    <div className="fixed right-8 top-1/2 -translate-y-1/2 flex flex-col gap-4 z-50 hidden lg:flex">
      {sections.map((section) => (
        <button
          key={section.id}
          onClick={() => scrollTo(section.id)}
          className="group relative flex items-center justify-end"
        >
          <span className="absolute right-8 px-2 py-1 bg-zinc-800 text-white text-xs rounded opacity-0 group-hover:opacity-100 transition-opacity whitespace-nowrap">
            {section.label}
          </span>
          <motion.div
            animate={{
              scale: activeSection === section.id ? 1.5 : 1,
              backgroundColor: activeSection === section.id ? "#fff" : "#555",
            }}
            className="w-3 h-3 rounded-full transition-colors duration-300"
          />
        </button>
      ))}
    </div>
  );
}
