"use client";

import Image from "next/image";
import { useState } from "react";
import css from "../../styles/modules/ImpactTabs.module.css";

const tabs = [

  {
    id: "eye-campus",
    label: "Eye Campus",
    image: "/initiative-schools.webp",
    alt: "A pupil having an eye check at school",
    copy: "A student who struggles to see the board may also struggle to follow lessons. School eye checks can help connect students to support.",
  },
  {
    id: "community-care",
    label: "Community-Care",
    image: "/initiative-community.webp",
    alt: "An optometrist screening a community member",
    copy: "Clearer vision can make it easier to manage everyday tasks, move around confidently and stay connected with others.",
  },
];

export default function ImpactTabs() {
  const [selected, setSelected] = useState(0);
  const tab = tabs[selected];

  return (
    <section className={css.section} aria-labelledby="impact-tabs-title">
      <p className={css.eyebrow}>Why eyeglasses</p>
      <h2 className={css.heading} id="impact-tabs-title">
        Eyeglasses are a powerful tool for
        <br className={css.desktopBreak} /> economic and social development.
      </h2>

      <div className={css.tabs} role="tablist" aria-label="Ways eyeglasses can help">
        {tabs.map((item, index) => (
          <button
            key={item.id}
            id={`impact-tab-${item.id}`}
            className={`${css.tab} ${selected === index ? css.active : ""}`}
            type="button"
            role="tab"
            aria-selected={selected === index}
            aria-controls="impact-tab-panel"
            tabIndex={selected === index ? 0 : -1}
            onClick={() => setSelected(index)}
            onKeyDown={(event) => {
              if (event.key !== "ArrowLeft" && event.key !== "ArrowRight") return;
              event.preventDefault();
              const direction = event.key === "ArrowRight" ? 1 : -1;
              const next = (index + direction + tabs.length) % tabs.length;
              setSelected(next);
              document.getElementById(`impact-tab-${tabs[next].id}`)?.focus();
            }}
          >
            {item.label}
          </button>
        ))}
      </div>

      <div
        className={css.panel}
        id="impact-tab-panel"
        role="tabpanel"
        aria-labelledby={`impact-tab-${tab.id}`}
        tabIndex={0}
      >
        <Image className={css.image} src={tab.image} alt={tab.alt} fill unoptimized />
        <div className={css.note}>
          <p>{tab.copy}</p>
        </div>
      </div>
    </section>
  );
}
