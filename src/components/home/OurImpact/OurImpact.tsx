"use client";
import { useRef, useState } from "react";
import { ArrowRight, X } from "lucide-react";
import Image from "next/image";
import ImpactLine from "./ImpactLine";
import ImpactPhoto from "./ImpactPhoto";
import { stories } from "./impactData";
import css from "./OurImpact.module.css";
export default function OurImpact() {
  const dialog = useRef<HTMLDialogElement>(null);
  const [selected, select] = useState(2);
  const current = stories[selected];
  return (
    <section className={css.impact} id="impact" aria-labelledby="impact-title">
      <div className={css.heading}>
        <span className="label">Our impact</span>
        <h2 id="impact-title">Every eye has a story.</h2>
      </div>
      <div className={css.gallery}>
        <ImpactLine />
        {stories.map((story, i) => (
          <ImpactPhoto
            key={story.src}
            index={i}
            open={() => {
              select(i);
              dialog.current?.showModal();
            }}
          />
        ))}
      </div>
      <p className={css.caption}>
        Reading the board. Threading a needle. Finding frames that feel right.
      </p>
      <button
        className={css.read}
        onClick={() => {
          select(2);
          dialog.current?.showModal();
        }}
      >
        Explore the stories <ArrowRight size={20} />
      </button>
      <dialog
        className={css.modal}
        ref={dialog}
        aria-labelledby="story-title"
        onClick={(event) => {
          if (event.target === dialog.current) dialog.current.close();
        }}
      >
        <div>
          <button
            className={css.close}
            aria-label="Close story"
            onClick={() => dialog.current?.close()}
          >
            <X />
          </button>
          <Image
            alt={current.alt}
            src={current.src}
            width={500}
            height={350}
            unoptimized
          />
          <div className={css.copy} aria-live="polite">
            <h3 id="story-title">{current.title}</h3>
            <p>{current.text}</p>
          </div>
          <button
            className={css.read}
            onClick={() => select((selected + 1) % stories.length)}
          >
            Next story <ArrowRight size={19} />
          </button>
        </div>
      </dialog>
    </section>
  );
}
