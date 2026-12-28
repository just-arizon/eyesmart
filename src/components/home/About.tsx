"use client";
import { motion } from "framer-motion";
import { reveal } from "./motion";

export default function About() {
  return (
    <section className="story" id="about">
      <motion.div {...reveal()}>
        <span className="label">About EyeSmart</span>
        <div>
 <h2>Can every child see the board?</h2>
 <motion.p {...reveal(0.14)}>
        A student may read a book easily and still struggle to follow a lesson
        from the back row. An eye check can help find out why. EyeSmart Vision
        Foundation is a Nigerian non-governmental organisation. We help people
        recognise vision changes, get screened and access prescription glasses.
      </motion.p>
        </div>
       
      </motion.div>
     
    </section>
  );
}
