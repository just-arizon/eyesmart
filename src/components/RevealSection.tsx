"use client";

import type { ReactNode } from "react";
import { MotionConfig, motion } from "framer-motion";

type RevealSectionProps = {
  children: ReactNode;
  className?: string;
  id?: string;
  labelledBy?: string;
  ariaLabel?: string;
  delay?: number;
};

export default function RevealSection({
  children,
  className,
  id,
  labelledBy,
  ariaLabel,
  delay = 0,
}: RevealSectionProps) {
  return (
    <MotionConfig reducedMotion="user">
      <motion.section
        className={className}
        id={id}
        aria-labelledby={labelledBy}
        aria-label={ariaLabel}
        initial={{ opacity: 0, y: 28 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, amount: 0.12 }}
        transition={{ duration: 0.65, delay, ease: [0.22, 1, 0.36, 1] }}
      >
        {children}
      </motion.section>
    </MotionConfig>
  );
}
