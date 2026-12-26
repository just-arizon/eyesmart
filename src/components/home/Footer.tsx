"use client";
import { motion } from "framer-motion";
import { reveal } from "./motion";
import { ArrowUp } from "lucide-react";
import EyeLogo from "../EyeLogo";
export default function Footer() {
  return (
    <motion.footer {...reveal(0, 14)}>
      <div>
        <EyeLogo />
        <strong>EyeSmart Vision Foundation</strong>
        <p>The smart way to better sight.</p>
      </div>
      <a href="#about">About us</a>
      <a href="#care">Eye care</a>
      <a href="#frames">Eyewear</a>
      <a href="#home" aria-label="Back to top">
        <ArrowUp />
      </a>
    </motion.footer>
  );
}
