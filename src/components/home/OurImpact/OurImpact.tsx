"use client";
import { useRef, useState } from "react";
import { ArrowRight, X } from "lucide-react";
import Image from "next/image";
import ImpactLine from "./ImpactLine";
import ImpactPhoto from "./ImpactPhoto";
import { stories } from "./impactData";
import css from "../../../styles/modules/OurImpact.module.css";
import { motion } from "framer-motion";
import { reveal } from "../motion";

export default function OurImpact() {
  const dialog = useRef<HTMLDialogElement>(null);
  const [selected, select] = useState(2);
  const current = stories[selected];
  return (
    <section className={css.impact} id="impact" aria-labelledby="impact-title">
      <div className={css.heading}>
        <motion.span {...reveal()} className="label">
          Our impact
        </motion.span>

        <motion.h2 {...reveal(0.08)} id="impact-title">
          What changes when you see clearly?
        </motion.h2>

        <motion.p {...reveal(0.16)} className="text-right p-0">
          For a child, it's seeing the classroom board. For a tailor, it's threading a needle. For an older adult, it's recognising familiar faces. Better vision creates opportunities to learn, work and live independently.
        </motion.p>
      </div>
      <motion.div {...reveal(0.2)} className={css.gallery}>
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
      </motion.div>
      <motion.button
        {...reveal(0.24)}
        whileHover={{ scale: 1.025 }}
        whileTap={{ scale: 0.98 }}
        className={css.read}
        onClick={() => {
          select(2);
          dialog.current?.showModal();
        }}
      >
         <ArrowRight size={20} />
        Support An Outreach
      </motion.button>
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