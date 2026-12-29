"use client";

import Image from "next/image";
import { motion, useReducedMotion } from "framer-motion";
import { stories } from "./impactData";
import css from "../../../styles/modules/OurImpact.module.css";

export default function ImpactPhoto({
  index,
  open,
}: {
  index: number;
  open: () => void;
}) {
  const item = stories[index];
  const reduce = useReducedMotion();

  // Animation order: centre, left, right, outer left, outer right
  const animationOrder = [3, 1, 0, 2, 4];

  return (
    <motion.button
      type="button"
      className={css.photo}
      aria-label={item.title}
      aria-haspopup="dialog"
      onClick={open}
      initial={
        reduce
          ? false
          : {
              opacity: 0,
              scale: 0.3,
              rotate: 0,
            }
      }
      whileInView={{
        opacity: 1,
        scale: 1,
        rotate: item.angle,
        transition: {
          type: "spring",
          stiffness: 180,
          damping: 16,
          mass: 0.8,
          delay: reduce ? 0 : animationOrder[index] * 0.18,
        },
      }}
      viewport={{
        once: true,
        amount: 0.2,
      }}
      whileHover={
        reduce
          ? {}
          : {
              scale: 1.08,
              rotate: 0,
              y: -8,
              transition: {
                type: "spring",
                stiffness: 300,
                damping: 20,
              },
            }
      }
      whileTap={{
        scale: 0.96,
      }}
      style={{
        transformOrigin: "center center",
      }}
      transition={{
        type: "spring",
        stiffness: 260,
        damping: 20,
      }}
    >
      <Image
        src={item.src}
        alt={item.alt}
        fill
        unoptimized
        draggable={false}
      />
    </motion.button>
  );
}