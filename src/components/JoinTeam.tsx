"use client";
import { MotionConfig, motion } from "framer-motion";
import css from "../styles/modules/JoinTeam.module.css";

const APPLY_LINK =
  "mailto:eyesmartvisionfoundation@gmail.com?subject=Joining%20the%20EyeSmart%20team";

function EyeMotif({ className }: { className: string }) {
  return (
    <svg className={className} viewBox="0 0 200 200" aria-hidden="true">
      <path d="M5 100Q100 0 195 100Q100 200 5 100Z" />
      <path d="M30 100Q100 30 170 100Q100 170 30 100Z" />
      <circle cx="100" cy="100" r="30" />
      <circle cx="100" cy="100" r="12" />
    </svg>
  );
}

export default function JoinTeam() {
  return (
    <MotionConfig reducedMotion="user">
      <section className={css.band} aria-labelledby="join-title">
        <EyeMotif className={`${css.motif} ${css.topLeft}`} />
        <EyeMotif className={`${css.motif} ${css.bottomRight}`} />

        <motion.div
          initial={{ opacity: 0, y: 32 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.4 }}
          transition={{ duration: 0.7 }}
        >
          <p className={css.label}>Join Team EyeSmart</p>
          <h2 id="join-title" className={css.title}>
            Help more people experience the wonder of clear vision.
          </h2>
          <a className={css.button} href={APPLY_LINK}>
            View open positions
          </a>
        </motion.div>
      </section>
    </MotionConfig>
  );
}
