
"use client";

import { motion } from "motion/react";
import FluidBackground from "./FluidBackground";
import VisitorCounter from "./VisitorCounter";
import { ArrowUpRight, LinkIcon, Mail, Code2 } from "lucide-react";

export default function Contact() {
  return (
    <section className="contact" id="contact">
      <FluidBackground />

      <div className="section-label">
        <span>06 / CONTACT</span>
        <span>HAVE SOMETHING IN MIND?</span>
      </div>

      <motion.div
        className="contact-content"
        initial={{ opacity: 0, y: 35 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 0.8 }}
      >
        <p className="contact-eyebrow">
          OPEN TO IDEAS, PROJECTS & COLLABORATIONS
        </p>

        <h2>
          LET'S MAKE
          <br />
          <span>SOMETHING.</span>
        </h2>

        <a
          href="mailto:reuben123alwyn@gmail.com"
          className="contact-email"
        >
          GET IN TOUCH
          <ArrowUpRight size={20} />
        </a>
      </motion.div>

      <motion.div
        className="contact-bottom"
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 0.7, delay: 0.25 }}
      >
        <motion.div
          className="contact-socials"
          initial={{ opacity: 0, y: 12 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5, delay: 0.35 }}
        >
          <a
            href="https://github.com/ReubenAlwyn"
            target="_blank"
            rel="noopener noreferrer"
          >
            <Code2 size={19} />
            <span>GITHUB</span>
            <ArrowUpRight size={20} />
          </a>

          <a
            href="https://linkedin.com/in/reuben-alwyn/"
            target="_blank"
            rel="noopener noreferrer"
          >
            <LinkIcon size={19} />
            <span>LINKEDIN</span>
            <ArrowUpRight size={20} />
          </a>

          <a href="mailto:reuben123alwyn@gmail.com">
            <Mail size={19} />
            <span>EMAIL</span>
            <ArrowUpRight size={20} />
          </a>
        </motion.div>

        <div className="contact-footer-meta">
          <p className="contact-credit">
            DESIGNED & BUILT BY REUBEN ALWYN © 2026
          </p>

          <VisitorCounter />
        </div>
      </motion.div>
    </section>
  );
}
