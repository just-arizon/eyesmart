"use client";
import { motion } from "framer-motion";
import css from "../../styles/modules/VisionMission.module.css";

const cards = [
  {
    title: "Our vision",
    text: "A world where avoidable vision problems no longer limit what people can learn or do.",
    tone: css.dark,
    from: -60,
  },
  {
    title: "Our mission",
    text: "To make eye care easier to reach through education, screening and prescription glasses.",
    tone: css.light,
    from: 60,
  },
];

export default function VisionMission() {
  return (
    <section className={css.section} aria-label="Our vision and mission">
      {cards.map((card, index) => (
        <motion.article
          key={card.title}
          className={`${css.card} ${card.tone}`}
          initial={{ opacity: 0, x: card.from }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true, amount: 0.3 }}
          transition={{ duration: 0.7, delay: index * 0.15, ease: "easeOut" }}
          whileHover={{ y: -8, transition: { duration: 0.2 } }}
        >
          <h2>{card.title}</h2>
          <p>{card.text}</p>
        </motion.article>
      ))}
    </section>
  );
}