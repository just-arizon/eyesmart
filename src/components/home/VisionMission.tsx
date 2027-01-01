"use client";
import Image from "next/image";
import { MotionConfig, motion } from "framer-motion";
import css from "../../styles/modules/VisionMission.module.css";

const cards = [
  {
    title: "Our vision",
    text: "A world where avoidable vision problems no longer limit what people can learn or do.",
    image: "/vision.webp",
    alt: "A child wearing glasses reading in a classroom",
  },
  {
    title: "Our mission",
    text: "To make eye care easier to reach through education, screening and prescription glasses.",
    image: "/mission.webp",
    alt: "An optometrist examining a patient's eyes",
  },
];

export default function VisionMission() {
  return (
    <MotionConfig reducedMotion="user">
      <section id="vision-mission" className={css.section} aria-label="Our vision and mission">
        {cards.map((card, index) => (
          <motion.article
            key={card.title}
            className={css.card}
            initial={{ opacity: 0, y: 64 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.3 }}
            transition={{ duration: 0.8, delay: index * 0.18, ease: "easeOut" }}
          >
            <Image className={css.photo} src={card.image} alt={card.alt} fill unoptimized />
            <div className={css.panel}>
              <h2>{card.title}</h2>
              <p>{card.text}</p>
            </div>
          </motion.article>
        ))}
      </section>
    </MotionConfig>
  );
}
