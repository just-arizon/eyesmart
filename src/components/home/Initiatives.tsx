"use client";
import Image from "next/image";
import { motion } from "framer-motion";
import css from "../../styles/modules/Initiatives.module.css";
import { initiatives } from "./initiativeData";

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
