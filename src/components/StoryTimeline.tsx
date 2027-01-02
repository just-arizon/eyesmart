"use client";
import { useState } from "react";
import Image from "next/image";
import css from "../styles/modules/OurStory.module.css";

const milestones = [
  {
    year: "Access",
    title: "Connecting people with eye care",
    text: "We help people access eye examinations, prescription glasses and the next step in care when it is needed.",
    image: "/01.webp",
  },
  {
    year: "Community",
    title: "Taking care closer to home",
    text: "Community screening and eye health education help bring vision support closer to where people live.",
    image: "/initiative-community.webp",
  },
  {
    year: "Today",
    title: "Working across Nigeria",
    text: "We work with communities, schools and eye care providers to improve access to quality eye care.",
    image: "/initiative-schools.webp",
  },
];

export default function StoryTimeline() {
  const [active, setActive] = useState(0);
  const item = milestones[active];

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
