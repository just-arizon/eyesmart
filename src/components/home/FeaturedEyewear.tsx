"use client";
import { motion } from "framer-motion";
import { reveal } from "./motion";
import { ArrowUpRight } from "lucide-react";
import { frames, type Panel } from "./data";

export function Frame({ index }: { index: number }) {
  return (
    <span
      className="frame-photo"
      style={{ backgroundPosition: "center " + index * 50 + "%" }}
      role="img"
      aria-label={
        frames[index].finish +
        " " +
        frames[index].name.toLowerCase() +
        " frames"
      }
    />
  );
}

export default function FeaturedEyewear({
  show,
}: {
  show: (item: Panel) => void;
}) {
  return (
    <section className="styles" id="frames">
      <span className="label">Featured eyewear</span>
      <motion.h2 {...reveal()}>Find your frame shape.</motion.h2>
      <div className="products">
        {frames.map((frame, index) => (
          <motion.button
            key={frame.name}
            {...reveal(index * 0.11)}
            whileHover={{ scale: 1.025 }}
            whileTap={{ scale: 0.98 }}
            onClick={() => show({ ...frame, frame: index })}
          >
            <Frame key="photo" index={index} />
            <span key="caption" className="caption">
              <span>
                {frame.name}
                <span>{frame.finish}</span>
              </span>
              <ArrowUpRight />
            </span>
          </motion.button>
        ))}
      </div>
    </section>
  );
}