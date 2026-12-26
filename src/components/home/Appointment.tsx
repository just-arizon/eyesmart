"use client";
import { motion } from "framer-motion";
import { reveal } from "./motion";
import { Eye, ArrowUpRight } from "lucide-react";
export default function Appointment({ plan }: { plan: () => void }) {
  return (
    <motion.section {...reveal()} className="visit">
      <Eye aria-hidden="true" strokeWidth={0.6} />
      <div>
        <span className="label">Your appointment</span>
        <h2>Ready for an eye exam?</h2>
      </div>
      <motion.button
        whileHover={{ scale: 1.05 }}
        whileTap={{ scale: 0.97 }}
        onClick={plan}
      >
        Plan your visit <ArrowUpRight />
      </motion.button>
    </motion.section>
  );
}
