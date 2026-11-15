
"use client";

import { motion } from "motion/react";
import FluidBackground from "./FluidBackground";
import {
  SiPython,
  FaCoffee,
  SiJavascript,
  SiHtml5,
  SiCss,
  SiReact,
  SiNextdotjs,
  SiTailwindcss,
  SiGit,
  SiEspressif,
  SiArduino,
  SiPostgresql,
} from "react-icons/si";
import { FaJava } from "react-icons/fa";

const groups = [
  {
    number: "01",
    title: "DEVELOPMENT",
    tools: [
      { name: "Python", icon: SiPython },
      { name: "Java", icon: FaJava},
      { name: "JavaScript", icon: SiJavascript },
      { name: "HTML", icon: SiHtml5 },
      { name: "CSS", icon: SiCss },
    ],
  },
  {
    number: "02",
    title: "WEB & TOOLS",
    tools: [
      { name: "React", icon: SiReact },
      { name: "Next.js", icon: SiNextdotjs },
      { name: "Tailwind CSS", icon: SiTailwindcss },
      { name: "Git", icon: SiGit },
    ],
  },
  {
    number: "03",
    title: "SYSTEMS",
    tools: [
      { name: "ESP32", icon: SiEspressif },
      { name: "Arduino", icon: SiArduino },
      { name: "Blynk", mark: "B" },
      { name: "PostgreSQL", icon: SiPostgresql },
    ],
  },
];

export default function Skills() {
  return (
    <section className="skills" id="skills">
      <FluidBackground />
      <div className="section-label">
        <span>04 / CAPABILITIES</span>
        <span>MY TOOLKIT</span>
      </div>

      <div className="toolkit-heading">
        <div>
          <p>THE TECHNOLOGIES BEHIND MY WORK</p>
          <h2>
            MY <span>STACK.</span>
          </h2>
        </div>
        <span className="toolkit-count">13 TOOLS / AND COUNTING</span>
      </div>

      <div className="toolkit-groups">
        {groups.map((group, index) => (
          <motion.div
            className="toolkit-group"
            key={group.number}
            initial={{ opacity: 0, y: 25 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: index * 0.12 }}
          >
            <div className="toolkit-group-heading">
              <span>{group.number} / 03</span>
              <h3>{group.title}</h3>
            </div>

            
<div className="toolkit-grid">
  {group.tools.map((tool, toolIndex) => {
    const Icon = tool.icon;

    return (
      <motion.div
        className="toolkit-item"
        key={tool.name}
        initial={{ opacity: 0, y: 15 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{
          duration: 0.45,
          delay: toolIndex * 0.07,
        }}
      >
        <div className="toolkit-icon">
          {Icon ? <Icon /> : <span>{tool.mark}</span>}
        </div>
        <span className="toolkit-name">{tool.name}</span>
      </motion.div>
    );
  })}
</div>

          </motion.div>
        ))}
      </div>

      <div className="toolkit-footer">
        <span>BUILT WITH CURIOSITY.</span>
        <span>ALWAYS EXPLORING ↗</span>
      </div>
    </section>
  );
}
