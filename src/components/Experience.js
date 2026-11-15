
"use client";

import { motion } from "motion/react";
import FluidBackground from "./FluidBackground";

export default function Experience() {
  return (
    <section className="experience" id="experience">
      <FluidBackground
  color={{ r: 1, g: 1, b: 1 }}
  className="dark-fluid"
/>
      <div className="section-label">
        <span>03 / EDUCATION</span>
        <span>BACKGROUND</span>
      </div>

      <motion.div
        className="education-content"
        initial={{ opacity: 0, y: 30 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 0.8 }}
      >
        <p className="education-tag">CURRENTLY STUDYING AT</p>

        <h2>
          KJ SOMAIYA
          <br />
          <span>ENGINEERING.</span>
        </h2>

        
<div className="education-details">
  <p>SECOND YEAR | B.TECH |  
    COMPUTER ENGINEERING |   
    CGPA - 9.08 |  VIDYAVIHAR, MUMBAI</p>
  
</div>

      </motion.div>
    </section>
  );
}
