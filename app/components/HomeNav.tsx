"use client";

import { Menu, X } from "lucide-react";
import Image from "next/image";
import { useEffect, useRef, useState } from "react";

const navItems = [
  { label: "Selected Work", href: "#selected-work", section: "selected-work" },
  { label: "Experience", href: "#experience", section: "experience" },
  { label: "Contact", href: "#contact", section: "contact" },
  { label: "LinkedIn", href: "https://www.linkedin.com/in/kaung-htike-san-61192125a/", external: true },
];

export default function HomeNav() {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [activeSection, setActiveSection] = useState("selected-work");
  const pendingSection = useRef<string | null>(null);
  const animationFrame = useRef<number | null>(null);

  useEffect(() => {
    const updateActiveSection = () => {
      if (pendingSection.current) {
        const target = document.getElementById(pendingSection.current);
        if (target && target.getBoundingClientRect().top > 120) return;
        pendingSection.current = null;
      }

      const marker = window.innerHeight * 0.35;
      let currentSection = "selected-work";
      ["selected-work", "experience", "contact"].forEach((id) => {
        const section = document.getElementById(id);
        if (section && section.getBoundingClientRect().top <= marker) currentSection = id;
      });
      setActiveSection((previous) => previous === currentSection ? previous : currentSection);
    };

    const scheduleUpdate = () => {
      if (animationFrame.current !== null) return;
      animationFrame.current = window.requestAnimationFrame(() => {
        animationFrame.current = null;
        updateActiveSection();
      });
    };

    updateActiveSection();
    window.addEventListener("scroll", scheduleUpdate, { passive: true });
    window.addEventListener("resize", scheduleUpdate);
    return () => {
      window.removeEventListener("scroll", scheduleUpdate);
      window.removeEventListener("resize", scheduleUpdate);
      if (animationFrame.current !== null) window.cancelAnimationFrame(animationFrame.current);
    };
  }, []);

  return (
    <header className={`site-nav ${mobileMenuOpen ? "site-nav--open" : ""}`} aria-label="Primary navigation">
      <div className="site-nav__main">
        <a className="brand-mark" href="#top" aria-label="Kaung Htike San home"><Image src="/logo.png" alt="Kaung Htike San logo" width={42} height={42} priority /></a>
        <nav className={`nav-links ${mobileMenuOpen ? "nav-links--open" : ""}`}>
          {navItems.map((item) => (
            <a
              className={`nav-link ${item.section === activeSection ? "nav-link--active" : ""}`}
              href={item.href}
              key={item.label}
              target={item.external ? "_blank" : undefined}
              rel={item.external ? "noreferrer" : undefined}
              onClick={(event) => {
                setMobileMenuOpen(false);
                if (!item.section) return;
                event.preventDefault();
                pendingSection.current = item.section;
                setActiveSection(item.section);
                document.getElementById(item.section)?.scrollIntoView({ behavior: "smooth", block: "start" });
              }}
            >
              {item.label}
            </a>
          ))}
        </nav>
        <button className="mobile-menu-toggle" type="button" aria-label={mobileMenuOpen ? "Close navigation menu" : "Open navigation menu"} aria-expanded={mobileMenuOpen} onClick={() => setMobileMenuOpen((open) => !open)}>
          {mobileMenuOpen ? <X aria-hidden="true" size={20} /> : <Menu aria-hidden="true" size={20} />}
        </button>
      </div>
      <div className="availability"><span className="availability__dot" />Available for work</div>
    </header>
  );
}
