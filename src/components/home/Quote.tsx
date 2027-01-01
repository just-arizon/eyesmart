"use client";
import Image from "next/image";
import { MotionConfig, motion } from "framer-motion";
import css from "../../styles/modules/Quote.module.css";

// DUMMY quotes. Replace with real ones used with permission, then set isSample to false.
const isSample = true;

const people = [
  { quote: "I can see the board from my seat now, and I enjoy joining in during lessons.", name: "Sample name", role: "Student", image: "/quote-1.webp" },
  { quote: "Reading prices and counting change is much easier with my new glasses.", name: "Sample name", role: "Trader", image: "/quote-2.webp" },
  { quote: "The outreach brought eye checks close to home for many of our neighbours.", name: "Sample name", role: "Community leader", image: "/quote-3.webp" },
];

export default function Quote() {
  if (isSample && process.env.NODE_ENV === "production") return null;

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