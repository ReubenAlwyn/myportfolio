
"use client";

import { useState } from "react";
import FluidBackground from "./FluidBackground";
import { motion } from "motion/react";
import Image from "next/image";
import {
  Trophy,
  Medal,
  Gamepad2,
  ArrowUpRight,
  Award,
  FileBadge,
} from "lucide-react";

const certificates = [
  {
    number: "01",
    title: "BUILD AND GROW",
    subtitle: "AI HACKATHON",
    issuer: "GOOGLE DEVELOPER GROUPS CLOUD MUMBAI",
    image: "/achievements/build-and-grow.png",
  },
  {
    number: "02",
    title: "BIT N BUILD",
    subtitle: "HACKATHON",
    issuer: "GOOGLE DEVELOPER GROUPS",
    image: "/achievements/bit-n-build.png",
  },
  {
    number: "03",
    title: "ONSKILL",
    subtitle: "CERTIFICATE OF COMPLETION",
    issuer: "ONSKILL",
    image: "/achievements/onskill.png",
  },
  {
    number: "04",
    title: "COGNITION '26",
    subtitle: "GAMEJAM / 3RD PLACE",
    issuer: "COGNITION '26",
    image: "/achievements/cognition26.png",
  },
];

function CertificateCard({ certificate }) {
  const [imageFailed, setImageFailed] = useState(false);

  return (
    <article className="certificate-card">
      <div className="certificate-preview">
        {!imageFailed ? (
          <a
            href={certificate.image}
            target="_blank"
            rel="noopener noreferrer"
            aria-label={`View ${certificate.title} certificate`}
          >
            <img
              src={certificate.image}
              alt={`${certificate.title} certificate`}
              onError={() => setImageFailed(true)}
            />
            <span className="certificate-view">
              <ArrowUpRight size={16} />
            </span>
          </a>
        ) : (
          <div className="certificate-placeholder">
            <FileBadge size={27} strokeWidth={1.2} />
            <span>CERTIFICATE</span>
            <small>PREVIEW COMING SOON</small>
          </div>
        )}
      </div>

      <div className="certificate-details">
        <span className="certificate-number">
          {certificate.number} / CERTIFICATE
        </span>
        <h4>{certificate.title}</h4>
        <p>{certificate.subtitle}</p>
        <span className="certificate-issuer">
          {certificate.issuer}
        </span>
      </div>
    </article>
  );
}

export default function Beyond() {
  return (
    <section className="beyond" id="beyond">
      <FluidBackground
  color={{ r: 1, g: 1, b: 1 }}
  className="dark-fluid"
/>
      <div className="section-label">
        <span>05 / SIDEQUESTING</span>
        <span>ACHIEVEMENTS & EXPLORATION</span>
      </div>

      <div className="beyond-heading">
        <div>
          <p className="beyond-kicker">OUTSIDE THE BUILD PROCESS</p>
          <h2>
            MORE THAN
            <br />
            <span>JUST CODE.</span>
          </h2>
        </div>

        <p>
          A few milestones, challenges
          and things I'm exploring.
        </p>
      </div>

      <div className="beyond-grid">

        <motion.article
          className="achievement-feature"
          initial={{ opacity: 0, y: 25 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.7 }}
        >
          <div className="achievement-top">
            <span>FEATURED ACHIEVEMENT / 01</span>
            <Trophy size={21} strokeWidth={1.3} />
          </div>

          <div className="achievement-main">
            <span className="achievement-rank">
                3<span>RD</span>
            </span>
            <p>PLACE</p>
          </div>

          <div className="achievement-bottom">
            <div>
              <span className="achievement-label">
                GAMEJAM
              </span>
              <h3>COGNITION '26</h3>
              <p>THIRD PLACE FINISH</p>
            </div>
            <Award size={30} strokeWidth={1.1} />
          </div>
        </motion.article>

        <motion.article
          className="participation-card"
          initial={{ opacity: 0, y: 25 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.7, delay: 0.1 }}
        >
          <div className="certificates-heading">
            <div>
              <span>CERTIFICATE ARCHIVE</span>
              <h3>CERTIFICATES<span>.</span></h3>
            </div>
            <Medal size={22} strokeWidth={1.3} />
          </div>

          <div className="certificates-list">
            {certificates.map((certificate) => (
              <CertificateCard
                key={certificate.number}
                certificate={certificate}
              />
            ))}
          </div>
        </motion.article>

        <motion.article
          className="exploration-card"
          initial={{ opacity: 0, y: 25 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.7, delay: 0.2 }}
        >
          <div className="exploration-top">
            <span>CURRENTLY EXPLORING / 03</span>
            <Gamepad2 size={22} strokeWidth={1.3} />
          </div>

         
<div className="exploration-content">
  <div className="exploration-text">
    <h3>IN THE<br />MAKING<span>.</span></h3>

    <p>
      Experimenting with 3D worlds, interactive systems
      and experiences that go beyond the screen.
    </p>
  </div>

  <div className="exploration-image">
    <Image
  src="/exploration/unity-game.png"
  alt="The House That Raised Me - Unity game scene"
  fill
  sizes="(max-width: 768px) 100vw, 50vw"
/>
  </div>
</div>


          <div className="exploration-tools">
            <span>UNITY 6.6</span>
            <span>BLENDER</span>
            <span>GAME DEVELOPMENT</span>
          </div>
        </motion.article>

      </div>
    </section>
  );
}
