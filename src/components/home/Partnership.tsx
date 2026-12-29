"use client";
import { useState } from "react";
import Image from "next/image";
import { MotionConfig, motion, type Variants } from "framer-motion";
import { ArrowUpRight } from "lucide-react";
import PartnershipModal, { type EnquiryMode } from "./PartnershipModal";
import css from "../../styles/modules/Partnership.module.css";

const lines = ["Better sight", "starts with", "partnership."];
const ease = [0.22, 1, 0.36, 1] as const;

const photo: Variants = {
  hidden: { scale: 1.08 },
  visible: { scale: 1, transition: { duration: 1.8, ease } },
};
const line: Variants = {
  hidden: { y: "110%" },
  visible: (delay: number) => ({
    y: "0%",
    transition: { duration: 0.8, delay, ease },
  }),
};
const fadeUp: Variants = {
  hidden: { opacity: 0, y: 24 },
  visible: (delay: number) => ({
    opacity: 1,
    y: 0,
    transition: { duration: 0.6, delay, ease },
  }),
};
const lens: Variants = {
  hidden: { pathLength: 0 },
  visible: { pathLength: 1, transition: { duration: 2.2, delay: 0.3, ease: "easeInOut" } },
};

export default function Partnership() {
  const [mode, setMode] = useState<EnquiryMode | null>(null);

  return (
    <MotionConfig reducedMotion="user">
      <motion.section
        id="partnerships"
        className={css.banner}
        aria-labelledby="partnership-title"
        initial="hidden"
        whileInView="visible"
        viewport={{ once: true, amount: 0.3 }}
      >
        <div className={css.media}>
          <motion.div className={css.photo} variants={photo}>
            <Image
              src="/partnership.webp"
              alt="Nigerian students, workers and older adults smiling together"
              fill
              unoptimized
            />
          </motion.div>
          <svg className={css.lens} viewBox="0 0 200 200" aria-hidden="true">
            <motion.circle cx="100" cy="100" r="98" variants={lens} />
          </svg>
        </div>

        <div className={css.content}>
          <motion.span className={css.label} variants={fadeUp} custom={0}>
            Partner with us
          </motion.span>

          <h2 id="partnership-title" className={css.heading}>
            {lines.map((text, i) => (
              <span key={text} className={css.mask}>
                <motion.span className={css.line} variants={line} custom={0.15 + i * 0.12}>
                  {text}{" "}
                </motion.span>
              </span>
            ))}
          </h2>

          <motion.p className={css.lead} variants={fadeUp} custom={0.55}>
            Together, we can bring prescription glasses, cataract support and
            quality eye care closer to schools, workplaces and underserved
            communities.
          </motion.p>

          <div className={css.actions}>
            <motion.div variants={fadeUp} custom={0.7}>
              <button type="button" className={css.primary} onClick={() => setMode("partner")}>
                Become a Partner <ArrowUpRight size={20} aria-hidden="true" />
              </button>
            </motion.div>
            <motion.div variants={fadeUp} custom={0.82}>
              <button type="button" className={css.secondary} onClick={() => setMode("support")}>
                Support Our Work <ArrowUpRight size={20} aria-hidden="true" />
              </button>
            </motion.div>
          </div>
        </div>
      </motion.section>

      <PartnershipModal mode={mode} onClose={() => setMode(null)} />
    </MotionConfig>
  );
}