"use client";
import { motion } from "framer-motion";
import { reveal } from "./motion";

export default function About() {
  return (
    <section className="story" id="about">
      <motion.div {...reveal()}>
        <span className="label">About EyeSmart</span>
        <h2>From your eye exam to your favourite pair.</h2>
      </motion.div>
      <motion.p {...reveal(0.14)}>
        EyeSmart Vision Foundation brings an eye clinic and an optical store
        together in Nigeria. Meet with an optometrist, understand your
        prescription and try on frames in the same visit.
      </motion.p>
    </section>
  );
}
