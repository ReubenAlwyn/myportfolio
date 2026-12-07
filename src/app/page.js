
"use client";

import { useEffect, useState } from "react";
import { EffectsContext } from "../components/EffectsContext";

import Navbar from "../components/Navbar";
import Hero from "../components/Hero";
import About from "../components/About";
import Projects from "../components/Projects";
import Experience from "../components/Experience";
import Skills from "../components/Skills";
import Beyond from "../components/Beyond";
import Contact from "../components/Contact";
import ScrollProgress from "@/components/ScrollProgress";
import SectionDivider from "../components/SectionDivider";
import BackToTop from "../components/BackToTop";

export default function Home() {
  const [effectsEnabled, setEffectsEnabled] = useState(true);
  const [settingsLoaded, setSettingsLoaded] = useState(false);

  useEffect(() => {
    try {
      const savedSetting = localStorage.getItem("portfolio-effects");

      if (savedSetting === "off") {
        setEffectsEnabled(false);
      }
    } catch (error) {
      console.warn("Could not load effects preference:", error);
    }

    setSettingsLoaded(true);
  }, []);

  useEffect(() => {
    if (!settingsLoaded) return;

    try {
      localStorage.setItem(
        "portfolio-effects",
        effectsEnabled ? "on" : "off"
      );
    } catch (error) {
      console.warn("Could not save effects preference:", error);
    }
  }, [effectsEnabled, settingsLoaded]);

  return (
    <EffectsContext.Provider value={effectsEnabled && settingsLoaded}>
      <main>
        <ScrollProgress />
        <Navbar />
        <Hero />
        <SectionDivider />
        <About />
        <SectionDivider />
        <Projects />
        <SectionDivider />
        <Experience />
        <SectionDivider />
        <Skills />
        <SectionDivider />
        <Beyond />
        <SectionDivider />
        <Contact />
        <BackToTop />

        {settingsLoaded && (
          <button
            className={`effects-toggle ${
              effectsEnabled ? "is-on" : "is-off"
            }`}
            onClick={() => setEffectsEnabled((previous) => !previous)}
            aria-label={`Turn visual effects ${
              effectsEnabled ? "off" : "on"
            }`}
            aria-pressed={effectsEnabled}
          >
            <span className="effects-toggle-label">
              Visual effects<br></br>
              (keep off for reduced lag)
            </span>

            <span className="effects-switch">
              <span className="effects-switch-knob" />
            </span>

            <span className="effects-toggle-status">
              {effectsEnabled ? "ON" : "OFF"}
            </span>
          </button>
        )}
      </main>
    </EffectsContext.Provider>
  );
}
