"use client";
import Image from "next/image";
import Link from "next/link";
import { MotionConfig, motion } from "framer-motion";
import { ArrowUpRight } from "lucide-react";
import css from "../../styles/modules/Partnership.module.css";

// Fill in your confirmed partner, e.g. logo: "/partner-logo.svg"
const partner = { name: "", logo: "", url: "" };

export default function Partners() {
  const hasPartner = Boolean(partner.name && partner.logo);
  const isPreview = process.env.NODE_ENV !== "production";

  return (
    <MotionConfig reducedMotion="user">
      <motion.section
        className={css.section}
        aria-labelledby="partners-title"
        initial={{ opacity: 0, y: 32 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, amount: 0.3 }}
        transition={{ duration: 0.7 }}
      >
        <span className={css.label}>Join the movement</span>
        <h2 id="partners-title" className={css.title}>
          We collaborate across sectors to scale the uptake of eyeglasses.
        </h2>

        <div className={css.slots}>
          {hasPartner ? (
            <a
              className={css.logo}
              href={partner.url || undefined}
              target="_blank"
              rel="noopener noreferrer"
            >
              <Image src={partner.logo} alt={partner.name} width={240} height={96} unoptimized />
            </a>
          ) : (
            isPreview && <div className={css.logo}>Partner logo</div>
          )}
        </div>

        <Link className={css.button} href="/partnership">
          Partner With Us <ArrowUpRight size={18} aria-hidden="true" />
        </Link>
      </motion.section>
    </MotionConfig>
  );
}