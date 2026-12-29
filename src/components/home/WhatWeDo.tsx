"use client";
import Image from "next/image";
import { MotionConfig, motion } from "framer-motion";
import { ArrowUpRight } from "lucide-react";
import css from "../../styles/modules/WhatWeDo.module.css";

// Replace each href with the real destination
const services = [
  {
    id: "glasses",
    number: "01",
    title: "Glasses to Correct Vision",
    description:
      "We help children and adults access professional eye examinations, appropriate prescriptions and affordable glasses.",
    cta: "Explore glasses support",
    href: "#glasses-support",
    image: "/what-we-do-glasses.webp",
    alt: "A Nigerian schoolchild wearing glasses in a sunlit classroom",
  },
  {
    id: "cataract",
    number: "02",
    title: "Cataract Surgery Support",
    description:
      "We help people access specialist assessments, referrals and cataract surgery through partnerships with eye care providers.",
    cta: "Explore cataract support",
    href: "#cataract-support",
    image: "/what-we-do-cataract.webp",
    alt: "An older Nigerian adult having an eye examination with an optometrist",
  },
];

const enter = (delay = 0) => ({
  initial: { opacity: 0, y: 36 },
  whileInView: { opacity: 1, y: 0 },
  viewport: { once: true, amount: 0.2 },
  transition: { duration: 0.7, delay, ease: "easeOut" as const },
});

export default function WhatWeDo() {
  return (
    <MotionConfig reducedMotion="user">
      <section className={css.section} id="what-we-do" aria-labelledby="what-we-do-title">
        <motion.div {...enter()} className={css.intro}>
          <div>
            <span className={css.label}>What we do</span>
            <h2 id="what-we-do-title" className={css.heading}>
              Two ways we help
              <br />
              people see better.
            </h2>
          </div>
          <p className={css.lead}>
            We focus on two essential interventions that help people overcome
            avoidable vision problems and live more independently.
          </p>
        </motion.div>

        <div className={css.grid}>
          {services.map((service, index) => (
            <motion.div key={service.id} {...enter(index * 0.15)} className={css.item}>
              <a
                className={css.card}
                href={service.href}
                aria-labelledby={`${service.id}-title ${service.id}-cta`}
                aria-describedby={`${service.id}-description`}
              >
                <Image
                  className={css.photo}
                  src={service.image}
                  alt={service.alt}
                  fill
                  unoptimized
                />
                <span className={css.shade} aria-hidden="true" />
                <span className={css.number} aria-hidden="true">
                  {service.number}
                </span>

                <span className={css.content}>
                  <span className={css.text}>
                    <span
                      id={`${service.id}-title`}
                      className={css.title}
                      role="heading"
                      aria-level={3}
                    >
                      {service.title}
                    </span>
                    <span className={css.reveal}>
                      <span className={css.revealInner}>
                        <span id={`${service.id}-description`} className={css.description}>
                          {service.description}
                        </span>
                        <span id={`${service.id}-cta`} className={css.cta}>
                          {service.cta}
                        </span>
                      </span>
                    </span>
                  </span>
                  <span className={css.arrow} aria-hidden="true">
                    <ArrowUpRight size={26} />
                  </span>
                </span>
              </a>
            </motion.div>
          ))}
        </div>
      </section>
    </MotionConfig>
  );
}