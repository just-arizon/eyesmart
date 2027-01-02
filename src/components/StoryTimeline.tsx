"use client";
import { useState } from "react";
import Image from "next/image";
import css from "../styles/modules/OurStory.module.css";

// Replace with real milestones, then set isSample to false
const isSample = true;
const milestones = [
  { year: "Year 1", title: "The beginning", text: "Describe how EyeSmart started.", image: "/story-1.webp" },
  { year: "Year 2", title: "First outreach", text: "Describe your first community visit.", image: "/story-2.webp" },
  { year: "Today", title: "Where we are now", text: "Describe your current work.", image: "/story-3.webp" },
];

export default function StoryTimeline() {
  const [active, setActive] = useState(0);
  const item = milestones[active];

  if (isSample && process.env.NODE_ENV === "production") return null;

  return (
    <section className={css.journey}>
      <h2>Our journey to clear vision</h2>
      <p>Follow the moments that have shaped EyeSmart.</p>

      <div className={css.panel}>
        <div className={css.panelPhoto}>
          <Image src={item.image} alt={item.title} fill unoptimized />
        </div>
        <div className={css.years}>
          {milestones.map((m, i) => (
            <button key={m.year} type="button" aria-pressed={i === active} onClick={() => setActive(i)}>
              {m.year}
            </button>
          ))}
        </div>
        <div className={css.panelCopy} aria-live="polite">
          <h3>{item.title}</h3>
          <p>{item.text}</p>
        </div>
      </div>
    </section>
  );
}