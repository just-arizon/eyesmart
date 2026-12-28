"use client";

import Image from "next/image";
import { ArrowRight } from "lucide-react";
import FrameMorph from "./FrameMorph";
import "../../app/animations.css";

export default function Hero() {
  return (
       <section className="hero relative overflow-hidden flex items-end text-white">
      <Image
        src="/hero.webp"
        alt="A smiling woman wearing glasses"
        fill
        priority
        unoptimized
      />
      <FrameMorph />

      <div className="relative">
        <h1>
          See Better.
          <br />
          Live Brighter.
        </h1>

        <p>
          Personalised eye care and eyewear that feels like you, all in one
          place.
        </p>

        <button
          onClick={() => {
            location.hash = "frames";
          }}
        >
          Explore Eyewear <ArrowRight size={21} />
        </button>
      </div>
    </section>
  );
}