import Image from "next/image";
import { motion, useReducedMotion } from "framer-motion";
import { stories } from "./impactData";
import css from "./OurImpact.module.css";
export default function ImpactPhoto({
  index,
  open,
}: {
  index: number;
  open: () => void;
}) {
  const item = stories[index];
  const reduce = useReducedMotion();
  const lift = reduce ? {} : { rotate: 0, scale: 1.08, y: -10 };
  return (
    <motion.button
      type="button"
      className={css.photo}
      aria-label={item.title}
      aria-haspopup="dialog"
      onClick={open}
      initial={reduce ? false : { x: (2 - index) * 46, opacity: 0, rotate: 0 }}
      whileInView={{
        x: 0,
        opacity: 1,
        rotate: item.angle,
        transition: {
          duration: reduce ? 0 : 0.65,
          delay: reduce ? 0 : Math.abs(2 - index) * 0.09,
        },
      }}
      viewport={{ once: true, amount: 0.12 }}
      whileHover={lift}
      whileFocus={lift}
      transition={{ type: "spring", stiffness: 260, damping: 21 }}
    >
      <Image src={item.src} alt={item.alt} fill unoptimized />
    </motion.button>
  );
}
