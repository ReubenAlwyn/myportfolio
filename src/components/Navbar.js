
"use client";

import { useEffect, useState } from "react";
import { motion } from "motion/react";

export default function Navbar() {
  const [activeSection, setActiveSection] = useState("home");

  useEffect(() => {
    const sectionIds = [
      "home",
      "about",
      "work",
      "experience",
      "skills",
      "beyond",
      "contact",
    ];

    const updateActiveSection = () => {
      const marker = window.innerHeight * 0.35;
      let currentSection = "home";

      sectionIds.forEach((id) => {
        const section = document.getElementById(id);

        if (section && section.getBoundingClientRect().top <= marker) {
          currentSection = id;
        }
      });

      setActiveSection(currentSection);
    };

    window.addEventListener("scroll", updateActiveSection, {
      passive: true,
    });

    updateActiveSection();

    return () => {
      window.removeEventListener("scroll", updateActiveSection);
    };
  }, []);

  return (
    <motion.nav
      initial={{ opacity: 0, y: -15 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.8 }}
      className="navbar"
    >
      <a
        href="#home"
        className={`nav-logo ${activeSection === "home" ? "active" : ""}`}
      >
        <img src="/icon.svg" alt="RA Logo" />
      </a>

      <div className="nav-links">
        <a
          href="#about"
          className={activeSection === "about" ? "active" : ""}
        >
          ABOUT
        </a>

        <a
          href="#work"
          className={activeSection === "work" ? "active" : ""}
        >
          PROJECTS
        </a>

        <a
          href="#experience"
          className={activeSection === "experience" ? "active" : ""}
        >
          EDUCATION
        </a>

        <a
          href="#skills"
          className={activeSection === "skills" ? "active" : ""}
        >
          SKILLS
        </a>

        <a
          href="#beyond"
          className={activeSection === "beyond" ? "active" : ""}
        >
          ACHIEVEMENTS
        </a>
      </div>

      <a
        href="#contact"
        className={`nav-contact ${activeSection === "contact" ? "active" : ""}`}
      >
        LET'S TALK <span>↗</span>
      </a>
    </motion.nav>
  );
}
