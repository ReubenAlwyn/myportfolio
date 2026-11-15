
"use client";

import { motion } from "motion/react";
import FluidBackground from "./FluidBackground";

export default function About() {
  return (
    <section className="about" id="about">
     <FluidBackground
  color={{ r: 1, g: 1, b: 1 }}
  className="dark-fluid"
/>
      <div className="section-label">
        <span>01 / ABOUT</span>
        <span>A LITTLE CONTEXT</span>
      </div>

      <div className="about-content">

        <motion.h2
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8 }}
        >
          CURIOUS
          <br />
          <span>BY DEFAULT.</span>
        </motion.h2>

        
<motion.div
  className="about-description"
  initial={{ opacity: 0, y: 25 }}
  whileInView={{ opacity: 1, y: 0 }}
  viewport={{ once: true }}
  transition={{
    duration: 0.8,
    delay: 0.2,
  }}
>
  <motion.p
    className="about-lead"
    initial={{ opacity: 0, y: 15 }}
    whileInView={{ opacity: 1, y: 0 }}
    viewport={{ once: true }}
    transition={{ duration: 0.6, delay: 0.3 }}
  >
    Interested in how technology can
    make complicated things feel simple.
  </motion.p>

  <motion.p
    initial={{ opacity: 0, y: 15 }}
    whileInView={{ opacity: 1, y: 0 }}
    viewport={{ once: true }}
    transition={{ duration: 0.6, delay: 0.45 }}
  >
    I build, experiment and learn across
    software development, computer vision
    and connected systems. I enjoy taking
    an idea apart, understanding the problem,
    and finding a way to bring it to life.
  </motion.p>
</motion.div>


      </div>

    </section>
  );
}
