"use client";
import { useState } from "react";
import Image from "next/image";
import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import { ArrowUpRight, Plus } from "lucide-react";
import EnquiryModal from "./EnquiryModal";
import { eyeCareOptions, type EyeCareOption } from "./eyeCareOptions";
import css from "../../styles/modules/GetEyeCare.module.css";

export default function GetEyeCare() {
  const [openId, setOpenId] = useState<string | null>(eyeCareOptions[0].id);
  const [photoId, setPhotoId] = useState(eyeCareOptions[0].id);
  const [enquiry, setEnquiry] = useState<EyeCareOption | null>(null);
  const reduce = useReducedMotion();
  const photo = eyeCareOptions.find((o) => o.id === photoId)!;

  return (
    <section id="get-eye-care" className={css.section} aria-labelledby="eye-care-title">
      <div className={css.intro}>
        <span className={css.label}>Get eye care</span>
        <h1 id="eye-care-title" className={css.heading}>
          How can we
          <br />
          help you?
        </h1>
        <p className={css.lead}>
          Whether you need glasses, cataract support or guidance for someone you
          care about, we&apos;re here to help you take the next step.
        </p>
      </div>

      <div className={css.media}>
        <AnimatePresence initial={false}>
          <motion.div
            key={photo.id}
            className={css.frame}
            initial={{ opacity: 0, scale: reduce ? 1 : 1.06 }}
            animate={{ opacity: 1, scale: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: reduce ? 0 : 0.7, ease: "easeOut" }}
          >
            <Image src={photo.image} alt={photo.alt} fill unoptimized />
          </motion.div>
        </AnimatePresence>
      </div>

      <div className={css.list}>
        {eyeCareOptions.map((option, index) => {
          const open = openId === option.id;
          return (
            <div key={option.id} className={css.item}>
              <h2 className={css.itemHeading}>
                <button
                  type="button"
                  id={`${option.id}-button`}
                  className={css.trigger}
                  aria-expanded={open}
                  aria-controls={`${option.id}-panel`}
                  onClick={() => {
                    setOpenId(open ? null : option.id);
                    setPhotoId(option.id);
                  }}
                >
                  <span className={css.number} aria-hidden="true">
                    {String(index + 1).padStart(2, "0")}
                  </span>
                  <span className={css.itemTitle}>{option.title}</span>
                  <span className={css.icon} aria-hidden="true">
                    <Plus size={20} />
                  </span>
                </button>
              </h2>
              <motion.div
                id={`${option.id}-panel`}
                role="region"
                aria-labelledby={`${option.id}-button`}
                className={css.panel}
                inert={!open}
                initial={false}
                animate={{ height: open ? "auto" : 0, opacity: open ? 1 : 0 }}
                transition={{ duration: reduce ? 0 : 0.4, ease: "easeInOut" }}
              >
                <div className={css.panelInner}>
                  <p>{option.description}</p>
                  <button
                    type="button"
                    className={css.primary}
                    onClick={() => setEnquiry(option)}
                  >
                    {option.cta} <ArrowUpRight size={19} />
                  </button>
                </div>
              </motion.div>
            </div>
          );
        })}
      </div>

      <EnquiryModal option={enquiry} onClose={() => setEnquiry(null)} />
    </section>
  );
}
