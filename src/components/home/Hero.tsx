"use client";

import type { CSSProperties } from "react";
import Image from "next/image";
import { Great_Vibes } from "next/font/google";
import { MotionConfig, motion } from "framer-motion";
import css from "../../styles/modules/Hero.module.css";

const script = Great_Vibes({ subsets: ["latin"], weight: "400" });

// Ordered left to right; the middle card sits in front
const cards = [
  { image: "/hero-1.webp", alt: "An older adult wearing glasses", x: -1.7, drop: 100, rotate: -10, z: 1 },
  { image: "/hero-2.webp", alt: "A worker wearing glasses", x: -0.9, drop: 60, rotate: -5, z: 2 },
  { image: "/hero-3.webp", alt: "A student wearing glasses", x: 0, drop: 30, rotate: 0, z: 3 },
  { image: "/hero-4.webp", alt: "A trader wearing glasses", x: 0.9, drop: 60, rotate: 5, z: 2 },
  { image: "/hero-5.webp", alt: "A driver wearing glasses", x: 1.7, drop: 100, rotate: 10, z: 1 },
];

export default function Hero() {
  return (
    <MotionConfig reducedMotion="user">
      <section className={css.section} aria-labelledby="hero-title">
        <motion.div
          className={css.copy}
          initial={{ opacity: 0, y: 24 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7 }}
        >
          <h1 id="hero-title" className={css.heading} aria-label="See Better. Live Brighter.">
            <span aria-hidden="true">
              See Better.
              <br />
              <span className={`${script.className} ${css.initial}`}>L</span>ive Brighter.
            </span>
          </h1>
          <p className={css.lead}>
            We bring eye care to schools, communities and workplaces across Nigeria.
          </p>
        </motion.div>

        <div className={css.stage}>
          {cards.map((card, index) => (
            <motion.div
              key={card.image}
              className={css.card}
              style={{ "--x": card.x, "--drop": `${card.drop}px`, zIndex: card.z } as CSSProperties}
              initial={{ opacity: 0, y: 120, rotate: 0 }}
              animate={{ opacity: 1, y: 0, rotate: card.rotate }}
              transition={{ duration: 0.8, delay: 0.25 + index * 0.08, ease: "easeOut" }}
              whileHover={{ y: -18, transition: { duration: 0.2 } }}
            >
              <Image src={card.image} alt={card.alt} fill priority unoptimized />
            </motion.div>
          ))}
        </div>
      </section>
    </MotionConfig>
  );
}