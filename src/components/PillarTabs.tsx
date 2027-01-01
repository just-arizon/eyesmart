"use client";
import { useState } from "react";
import Image from "next/image";
import css from "../styles/modules/WhatWeDoPage.module.css";

export type Tab = { label: string; title: string; text: string; image: string; alt: string };

export default function PillarTabs({ tabs, overlap = false }: { tabs: Tab[]; overlap?: boolean }) {
  const [active, setActive] = useState(0);
  const tab = tabs[active];

  return (
    <>
      <div className={css.tabs}>
        {tabs.map((t, i) => (
          <button key={t.label} type="button" aria-pressed={i === active} onClick={() => setActive(i)}>
            {t.label}
          </button>
        ))}
      </div>
      <div className={`${css.feature} ${overlap ? css.overlap : ""}`} aria-live="polite">
        <div className={css.featurePhoto}>
          <Image src={tab.image} alt={tab.alt} fill unoptimized />
        </div>
        <div className={css.featureCopy}>
          <h3>{tab.title}</h3>
          <p>{tab.text}</p>
        </div>
      </div>
    </>
  );
}