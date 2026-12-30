"use client";
import type { CSSProperties } from "react";
import { motion } from "framer-motion";
import AnimatedCounter from "./AnimatedCounter";
import { impactStats, type ImpactStat } from "./impactStatsData";
import css from "../../styles/modules/ImpactStats.module.css";

const isPreview = process.env.NODE_ENV !== "production";

function resolve(stat: ImpactStat) {
  if (stat.verified && stat.value !== null) {
    return { ...stat, shown: stat.value, mock: false };
  }
  return isPreview ? { ...stat, shown: stat.previewValue, mock: true } : null;
}

export default function ImpactStats() {
  const stats = impactStats.map(resolve).filter((s) => s !== null);
  if (stats.length === 0) return null;

  return (
    <section className={css.section} aria-labelledby="impact-stats-title">
      <h2 id="impact-stats-title" className={css.label}>
        Our impact in numbers
      </h2>

      <div className={css.wrap}>
        {stats.length === 4 && (
          <motion.svg
            className={css.line}
            viewBox="0 0 1200 60"
            preserveAspectRatio="none"
            aria-hidden="true"
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, amount: 0.8 }}
          >
            <motion.path
              d="M0 40 C150 0 250 0 400 30 S650 60 800 30 S1050 0 1200 25"
              variants={{ hidden: { pathLength: 0 }, visible: { pathLength: 1 } }}
              transition={{ duration: 2, ease: "easeInOut" }}
            />
          </motion.svg>
        )}

        <ul className={css.grid} style={{ "--cols": stats.length } as CSSProperties}>
          {stats.map((stat, index) => {
            const chars = stat.shown.toLocaleString("en-NG").length + 1;
            return (
              <li key={stat.id} className={css.item}>
                <motion.span
                  className={css.divider}
                  aria-hidden="true"
                  initial={{ scaleY: 0 }}
                  whileInView={{ scaleY: 1 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.8, delay: index * 0.15 }}
                />
                <div className={css.value}>
                  <span
                    className={css.number}
                    style={{ "--chars": chars } as CSSProperties}
                  >
                    <AnimatedCounter value={stat.shown} delay={index * 0.15} />
                    {stat.showPlus && <span className={css.plus}>+</span>}
                  </span>
                </div>
                <p className={css.name}>{stat.label}</p>
                {stat.note && <p className={css.meta}>{stat.note}</p>}
                {stat.mock && <p className={css.mock}>Sample figure, not real data</p>}
                {!stat.mock && stat.period && <p className={css.meta}>{stat.period}</p>}
                {!stat.mock && stat.source && (
                  <p className={css.meta}>Source: {stat.source}</p>
                )}
              </li>
            );
          })}
        </ul>
      </div>
    </section>
  );
}
