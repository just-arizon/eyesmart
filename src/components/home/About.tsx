"use client";
import { motion } from "framer-motion";
import { reveal } from "./motion";

export default function About() {
  return (
    <section className="story" id="about">
      <motion.div {...reveal()}>
        <span className="label">About EyeSmart</span>
        <div>
 <h2>Clear vision should not be a privilege.</h2>
 <motion.p {...reveal(0.14)}>
        EyeSmart Vision Foundation is a Nigerian non-governmental organisation working to improve access to quality eye care. We help people access prescription glasses and cataract surgery so they can learn, work and live more independently.
      </motion.p>
        </div>
       
      </motion.div>
     
    </section>
  );
}
