import {
  motion,
  useScroll,
  useTransform,
  useReducedMotion,
} from "framer-motion";
import { useRef } from "react";
import css from "../../../styles/modules/OurImpact.module.css";
export default function ImpactLine() {
  const ref = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ["start end", "center center"],
  });
  const length = useTransform(scrollYProgress, [0, 0.95], [0, 1]);
  const reduce = useReducedMotion();
  return (
    <div ref={ref} className={css.line}>
      <svg
        width="100%"
        height="100%"
        viewBox="0 0 1200 400"
        preserveAspectRatio="none"
        aria-hidden="true"
      >
        <motion.path
          style={{ pathLength: reduce ? 1 : length }}
          d="M-30 20 C100 60 12 410 190 366 S420 25 553 114 S680 409 859 356 S984 13 1120 49 S1130 356 1250 316"
          fill="none"
          stroke="#85b661"
          strokeWidth="6"
          vectorEffect="non-scaling-stroke"
        />
      </svg>
    </div>
  );
}
