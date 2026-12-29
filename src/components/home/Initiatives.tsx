"use client";
import Image from "next/image";
import { motion } from "framer-motion";
import css from "../../styles/modules/Initiatives.module.css";

const initiatives = [
  {
    title: "EyeSmart Campus",
    text: "We work with schools to offer eye checks and help students who struggle to see the board.",
    image: "/initiative-schools.webp",
    alt: "A pupil having an eye check at school",
  },
  {
    title: "EyeSmart Community Care",
    text: "We bring screenings and eye health education to communities where a clinic can be hard to reach.",
    image: "/initiative-community.webp",
    alt: "An optometrist screening a community member",
  },
  {
    title: "EyeSmart Workforce vision",
    text: "We help teams spot vision problems and choose eye protection for the work they do.",
    image: "/initiative-workplace.webp",
    alt: "A tailor wearing glasses while sewing",
  },
];

export default function Initiatives() {
  return (
    <section className={css.section} id="initiatives" aria-labelledby="initiatives-title">
      <span className="label">Our initiatives</span>
      <h2 id="initiatives-title">Where we work</h2>

      <div className={css.cards}>
        {initiatives.map((item, index) => (
          <motion.article
            key={item.title}
            className={css.card}
            initial={{ opacity: 0, y: 40 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.6, delay: index * 0.12 }}
            whileHover={{ y: -8, transition: { duration: 0.2 } }}
          >
            <div className={css.photo}>
              <Image src={item.image} alt={item.alt} fill unoptimized />
            </div>
            <div className={css.copy}>
              <h3>{item.title}</h3>
              <p>{item.text}</p>
            </div>
          </motion.article>
        ))}
      </div>
    </section>
  );
}