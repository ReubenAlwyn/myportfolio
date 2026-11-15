
"use client";

import { motion } from "motion/react";
import FluidBackground from "./FluidBackground";
import Image from "next/image";
import { Download, ArrowUpRight, Play, X } from "lucide-react";
import { useState } from "react";
const projects = [
  {
    number: "01",
    title: "Swipe2Shop",
    category: "WEB DEVELOPMENT",
    image: "/projects/swipe2shop.png",
    link: "https://swipe2shopwelcome.vercel.app/",
  },
  {
    number: "02",
    title: "TripPrep",
    category: "TRAVEL / WEB",
    image: "/projects/tripprep.png",
    link: "https://mytripprep.vercel.app/",
  },
  {
    number: "03",
    title: "OHO: Shawarma Panic",
    category: "GAME DEVELOPMENT",
    image: "/projects/oho.png",
    link: "https://ohoshawarmapanic.freebuff.app/",
  },
  {
    number: "04",
    title: "PulseLock",
    category: "INTERACTIVE / GAME",
    image: "/projects/pulselock.png",
    link: "https://pulselock.lovable.app/",
  },
];

const games = [
  {
    number: "01",
    title: "VEIL",
    category: "ACTION / STORY PLATFORMER",
    description:
      "An awakening in an unfamiliar apartment. A city filled with secrets. And a truth hidden behind something far more dangerous than a monster.",
    details: ["GODOT 4.7.2", "PIXEL ART", "BOSS COMBAT"],
    video: "/projects/games/veil-trailer.mp4",
    poster: "/projects/games/veil-thumbnail.png",
    screenshots: [
      {
        src: "/projects/games/veil-city.png",
        alt: "VEIL neon city environment",
      },
      {
        src: "/projects/games/veil-combat.png",
        alt: "VEIL sword combat gameplay",
      },
      {
        src: "/projects/games/veil-boss.png",
        alt: "VEIL SENTINEL-09 boss battle",
      },
    ],
    download: "https://github.com/ReubenAlwyn/myportfolio/releases/download/v1.0.0/veil-windows.zip",
downloadName: "VEIL-Windows.zip",
  },
  {
    number: "02",
    title: "IGNIS",
    category: "PUZZLE / PLATFORMER",
    description:
      "Two realities occupy the same space. Switch between what is perceived and what is true, and question everything the world shows you.",
    details: ["GODOT 4.7", "REALITY SWITCHING", "PUZZLE DESIGN"],
    video: "/projects/games/ignis-trailer.mp4",
    poster: "/projects/games/ignis-thumbnail.png",
    screenshots: [
      {
        src: "/projects/games/ignis-perceived.png",
        alt: "IGNIS perceived world",
      },
      {
        src: "/projects/games/ignis-true.png",
        alt: "IGNIS true world",
      },
      {
        src: "/projects/games/ignis-puzzle.png",
        alt: "IGNIS reality shifting puzzle",
      },
    ],
    download: "https://github.com/ReubenAlwyn/myportfolio/releases/download/v1.0.0/ignis-windows.zip",
downloadName: "IGNIS-Windows.zip",
  },
];

function GameShowcase({ game, index }) {
  const [showPreview, setShowPreview] = useState(false);

  return (
    <motion.article
      className="game-showcase"
      initial={{ opacity: 0, y: 45 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.12 }}
      transition={{ duration: 0.8, delay: index * 0.12 }}
    >
      <div className="game-showcase-top">
        <span>GAME / {game.number}</span>
        <span>{game.category}</span>
      </div>

      <div className="game-showcase-heading">
        <h3>{game.title}<span>.</span></h3>
        <p>{game.description}</p>
      </div>

      <div className="game-video-wrap">

  {!showPreview ? (
    <div className="game-thumbnail">
      <Image
        src={game.poster}
        alt={`${game.title} gameplay thumbnail`}
        fill
        priority={false}
        sizes="(max-width: 700px) 100vw, 85vw"
      />

      <div className="game-thumbnail-overlay">
        <span className="game-thumbnail-label">
          GAMEPLAY / {game.number}
        </span>

        <button
          className="game-preview-button"
          onClick={() => setShowPreview(true)}
        >
          <Play size={17} fill="currentColor" />
          VIEW GAMEPLAY PREVIEW
        </button>
      </div>
    </div>
  ) : (
    <div className="game-preview-player">
      <video
        className="game-video"
        controls
        autoPlay
        playsInline
        preload="metadata"
        poster={game.poster}
      >
        <source src={game.video} type="video/mp4" />
        Your browser does not support HTML video.
      </video>

      <button
        className="game-preview-close"
        onClick={() => setShowPreview(false)}
      >
        <X size={16} />
        CLOSE PREVIEW
      </button>
    </div>
  )}

</div>

      <div className="game-gallery">
        {game.screenshots.map((screenshot, i) => (
          <div className="game-gallery-image" key={screenshot.src}>
            <Image
              src={screenshot.src}
              alt={screenshot.alt}
              fill
              sizes="(max-width: 700px) 100vw, 33vw"
            />
            <span>0{i + 1}</span>
          </div>
        ))}
      </div>

      <div className="game-showcase-bottom">
        <div className="game-details">
          {game.details.map((detail) => (
            <span key={detail}>{detail}</span>
          ))}
        </div>

        <a
          className="game-download"
          href={game.download}
          download={game.downloadName}
        >
          <Download size={17} />
          <span>DOWNLOAD GAME</span>
          <ArrowUpRight size={17} />
        </a>
      </div>
    </motion.article>
  );
}

export default function Projects() {
  return (
    <section className="projects" id="work">
      <FluidBackground />

      <div className="section-label">
        <span>02 / PROJECTS</span>
        <span>2026 — PRESENT</span>
      </div>

      <div className="projects-heading">
        <div>
          <p className="projects-kicker">A FEW THINGS I'VE BUILT :</p>
          <h2>MY<br />PROJECTS<span>.</span></h2>
        </div>
        <p className="projects-count">04 PROJECTS</p>
      </div>

      <div className="projects-grid">
        {projects.map((project, index) => (
          <motion.article
            key={project.number}
            className="project-card"
            initial={{ opacity: 0, y: 35 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.7, delay: index * 0.12 }}
          >
            <a
              href={project.link}
              target="_blank"
              rel="noopener noreferrer"
              className="project-image-link"
            >
              <div className="project-image-wrap">
                <Image
                  src={project.image}
                  alt={`${project.title} preview`}
                  className="project-image"
                  fill
                  sizes="(max-width: 768px) 100vw, 50vw"
                />
                <div className="project-image-overlay">
                  <span>EXPLORE PROJECT</span>
                </div>
                <span className="project-image-index">
                  {project.number}
                </span>
              </div>
            </a>

            <div className="project-info">
              <span className="project-category">
                <span className="project-dot" />
                {project.category}
              </span>
              <h3>{project.title}</h3>
            </div>
          </motion.article>
        ))}
      </div>

      <div className="projects-footer">
        <span>INDEPENDENT WORK / 2026</span>
        <span>MORE TO COME <span className="footer-dot">↗</span></span>
      </div>

      {/* GAME DEVELOPMENT SHOWCASES */}

      <div className="games-section-heading">
        <div>
          <p className="projects-kicker">INTERACTIVE WORLDS / BUILT WITH GODOT</p>
          <h2>GAME<br />DEVELOPMENT<span>.</span></h2>
        </div>
        <span className="games-section-count">02 GAMES</span>
      </div>

      <div className="games-showcase-list">
        {games.map((game, index) => (
          <GameShowcase
            key={game.number}
            game={game}
            index={index}
          />
        ))}
      </div>

      <div className="games-footer">
        <span>DESIGNED. DEVELOPED. PLAYED.</span>
        <span>END OF GAME ARCHIVE <span className="footer-dot">↗</span></span>
      </div>
    </section>
  );
}
