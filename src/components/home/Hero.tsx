"use client";

import { useEffect, useLayoutEffect, useRef, useState } from "react";
import Image from "next/image";
import { Great_Vibes } from "next/font/google";
import { MotionConfig, motion, useReducedMotion } from "framer-motion";
import { ChevronLeft, ChevronRight, Pause, Play } from "lucide-react";
import css from "../../styles/modules/Hero.module.css";

const script = Great_Vibes({ subsets: ["latin"], weight: "400" });

const slides = [
  { image: "https://img.magnific.com/free-photo/beauti-american-african-adult-afro_1303-1375.jpg?semt=ais_hybrid&w=740&q=80", alt: "An older adult wearing glasses" },
  { image: "https://i.pinimg.com/1200x/91/85/ee/9185ee6bce07df04e4bb96782d10af92.jpg", alt: "A worker wearing glasses" },
  { image: "https://lh3.google.com/u/0/d/1JQ7Rh3zUPSnQiOaps190F1lGuHepSWHg=w1920-h826-iv1?auditContext=forDisplay", alt: "A student wearing glasses" },
  { image: "https://lh3.google.com/u/0/d/1tIFllrFf9MxauM_KBWwZ-R2TZOj9WvIm=w1920-h826-iv1?auditContext=forDisplay", alt: "A student wearing glasses" },

];

export default function Hero() {
  const [index, setIndex] = useState(1);
  const [paused, setPaused] = useState(false);
  const [trackTransition, setTrackTransition] = useState(true);
  const track = useRef<HTMLDivElement>(null);
  const startX = useRef<number | null>(null);
  const reduce = useReducedMotion();
  const extendedSlides = [slides[slides.length - 1], ...slides, slides[0]];

  function go(direction: -1 | 1) {
    setIndex((current) => {
      const logical = current === 0 ? slides.length : current > slides.length ? 1 : current;
      if (reduce) {
        return ((logical - 1 + direction + slides.length) % slides.length) + 1;
      }
      if (direction > 0) return logical === slides.length ? slides.length + 1 : logical + 1;
      return logical === 1 ? 0 : logical - 1;
    });
  }

  useLayoutEffect(() => {
    if (trackTransition) return;
    const element = track.current;
    if (!element) return;
    void element.offsetWidth;
    const frame = requestAnimationFrame(() => setTrackTransition(true));
    return () => cancelAnimationFrame(frame);
  }, [trackTransition]);

  useEffect(() => {
    if (paused || reduce) return;
    const timer = setInterval(() => {
      setIndex((current) => {
        const logical = current > slides.length ? 1 : current;
        return logical + 1;
      });
    }, 5000);
    return () => clearInterval(timer);
  }, [paused, reduce]);

  function finishTransition() {
    if (index === 0 || index === slides.length + 1) {
      setTrackTransition(false);
      setIndex(index === 0 ? slides.length : 1);
    }
  }

  const selectedIndex = index === 0 ? slides.length - 1 : index > slides.length ? 0 : index - 1;

  return (
    <MotionConfig reducedMotion="user">
      <section
        className={css.section}
        aria-labelledby="hero-title"
        aria-roledescription="carousel"
        onPointerDown={(e) => (startX.current = e.clientX)}
        onPointerUp={(e) => {
          if (startX.current === null) return;
          const delta = e.clientX - startX.current;
          if (Math.abs(delta) > 50) go(delta < 0 ? 1 : -1);
          startX.current = null;
        }}
      >
        <div
          ref={track}
          className={`${css.track} ${trackTransition ? "" : css.snap}`}
          style={{ transform: `translateX(-${index * 100}%)` }}
          onTransitionEnd={finishTransition}
        >
          {extendedSlides.map((slide, i) => (
            <div key={`${i}-${slide.image}`} className={css.slide} aria-hidden={i !== index}>
              <Image
                src={slide.image}
                alt={slide.alt}
                fill
                priority={i === 1}
                unoptimized
                draggable={false}
              />
            </div>
          ))}
        </div>

        <motion.div
          className={css.copy}
          initial={{ opacity: 0, y: 24 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7 }}
        >
          <h1 id="hero-title" className={css.heading} aria-label="See Better. To better sight.">
            <span aria-hidden="true">
              There's a smarter way.
              <br />
              {/* <span className={`${script.className} ${css.initial}`}>L</span> */}
              To better sight.
            </span>
          </h1>
          <p className={css.lead}>
            We bring eye care to schools, communities and workplaces across Nigeria.
          </p>
        </motion.div>

        <div className={css.controls}>
          <button type="button" aria-label="Previous slide" onClick={() => go(-1)}>
            <ChevronLeft size={20} />
          </button>
          {slides.map((slide, i) => (
            <button
              key={slide.image}
              type="button"
              className={css.dot}
              aria-label={`Show slide ${i + 1}`}
              aria-current={i === selectedIndex}
              onClick={() => setIndex(i + 1)}
            />
          ))}
          <button type="button" aria-label="Next slide" onClick={() => go(1)}>
            <ChevronRight size={20} />
          </button>
          <button
            type="button"
            aria-label={paused ? "Play slideshow" : "Pause slideshow"}
            onClick={() => setPaused((p) => !p)}
          >
            {paused ? <Play size={18} /> : <Pause size={18} />}
          </button>
        </div>
      </section>
    </MotionConfig>
  );
}
