
"use client";

import { motion } from "motion/react";
import FluidBackground from "./FluidBackground";
import ChromeSphere from "./ChromeSphere";
import { useEffectsEnabled, useEffectsControls } from "./EffectsContext";

export default function Hero() {
  const effectsEnabled = useEffectsEnabled();
  const { ready, toggleEffects } = useEffectsControls();

  return (
    <section className="hero" id="home">
      {effectsEnabled && <FluidBackground />}

      <div className="hero-meta">
        <span>PORTFOLIO / 2026</span>
      </div>

      <div className="hero-content">
        <motion.p
          className="hero-eyebrow"
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7 }}
        >
          DESIGNING. DEVELOPING. BUILDING.
        </motion.p>

        <motion.h1
          initial={{ opacity: 0, y: 40 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1, delay: 0.2 }}
        >
          REUBEN
          <br />
          <span>ALWYN.</span>
        </motion.h1>
      </div>

      {effectsEnabled && <ChromeSphere />}

      {ready && (
        <button
          className={`effects-toggle ${
            effectsEnabled ? "is-on" : "is-off"
          }`}
          onClick={toggleEffects}
          aria-label={`Turn visual effects ${
            effectsEnabled ? "off" : "on"
          }`}
          aria-pressed={effectsEnabled}
        >
          <span className="effects-toggle-label">
            Visual effects
          </span>

          <span className="effects-switch">
            <span className="effects-switch-knob" />
          </span>

          <span className="effects-toggle-status">
            {effectsEnabled ? "ON" : "OFF"}
          </span>
        </button>
      )}
    </section>
  );
}
