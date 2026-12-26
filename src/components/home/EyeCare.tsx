"use client";
import { motion } from "framer-motion";
import { reveal } from "./motion";
import { services } from "./data";
import { useState } from "react";
import { useReducedMotion } from "framer-motion";
import { Plus } from "lucide-react";
import Image from "next/image";
const Photo = motion.create(Image);
export default function EyeCare() {
  const [active, setActive] = useState(0);
  const reduce = useReducedMotion();
  return (
    <motion.section {...reveal()} className="care" id="care">
      <Photo
        initial={reduce ? false : { clipPath: "inset(0 0 22% 0 round 22px)" }}
        whileInView={{ clipPath: "inset(0 0 0% 0 round 22px)" }}
        viewport={{ once: true }}
        transition={{ duration: 0.8 }}
        src="/clinic.webp"
        width={1200}
        height={900}
        alt="An optometrist helping a visitor try on glasses"
        unoptimized
      />
      <div>
        <span className="label">Eye care</span>
        <h2>What can we help you with?</h2>
        {services.map(([title, copy], i) => (
          <div key={title}>
            <h3>
              <button
                className="service"
                aria-expanded={active === i}
                aria-controls={"service-" + i}
                onClick={() => setActive(active === i ? -1 : i)}
              >
                {title}
                <motion.span animate={{ rotate: active === i ? 45 : 0 }}>
                  <Plus size={20} />
                </motion.span>
              </button>
            </h3>
            <motion.div
              id={"service-" + i}
              aria-hidden={active !== i}
              initial={false}
              animate={{
                height: active === i ? "auto" : 0,
                opacity: active === i ? 1 : 0,
              }}
              transition={{ duration: reduce ? 0 : 0.32 }}
              style={{ overflow: "hidden" }}
            >
              <p>{copy}</p>
            </motion.div>
          </div>
        ))}
      </div>
    </motion.section>
  );
}
