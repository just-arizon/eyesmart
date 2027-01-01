"use client";
import Image from "next/image";
import { MotionConfig, motion } from "framer-motion";
import css from "../../styles/modules/Quote.module.css";

const people = [
  { quote: "I can see the board clearly now, and it is easier to follow along in class.", name: "Illustrative quote", role: "Student perspective", image: "/initiative-schools.webp" },
  { quote: "I can read labels and compare prices more easily when I can see clearly.", name: "Illustrative quote", role: "Trader perspective", image: "/initiative-workplace.webp" },
  { quote: "When eye checks happen closer to home, it is easier to learn what support may be needed.", name: "Illustrative quote", role: "Community perspective", image: "/initiative-community.webp" },
];

export default function Quote() {
  return (
    <MotionConfig reducedMotion="user">
      <section className={css.section} aria-label="What people say">
        <div className={css.grid}>
          {people.map((person, i) => (
            <motion.figure
              key={person.image}
              className={css.card}
              initial={{ opacity: 0, y: 40 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.3 }}
              transition={{ duration: 0.6, delay: i * 0.15 }}
              whileHover={{ y: -8, transition: { duration: 0.2 } }}
            >
              <span className={css.badge} aria-hidden="true">”</span>
              <div className={css.face}>
                <blockquote>{person.quote}</blockquote>
                <figcaption>
                  <span className={css.avatar}>
                    <Image src={person.image} alt="" fill unoptimized />
                  </span>
                  <span>
                    <strong>{person.name}</strong>
                    <small>{person.role}</small>
                  </span>
                </figcaption>
              </div>
            </motion.figure>
          ))}
        </div>
      </section>
    </MotionConfig>
  );
}
