
"use client";

import { motion } from "motion/react";
import FluidBackground from "./FluidBackground";
import ChromeSphere from "./ChromeSphere";
import { useEffectsEnabled } from "./EffectsContext";

export default function Hero() {
  const effectsEnabled = useEffectsEnabled();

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
    </section>
  );
}
