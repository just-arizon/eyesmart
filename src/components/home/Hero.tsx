"use client";

import Image from "next/image";
import { useRouter } from "next/navigation";

import { ArrowRight, ArrowUpRight, } from "lucide-react";
import FrameMorph from "./FrameMorph";
import "../../app/animations.css";

export default function Hero() {
  const router = useRouter();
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
          We bring eye care to schools, communities and workplaces across Nigeria.
        </p>

        <div className="lg:flex lg:gap-3 grid gap-3">
          <button
            onClick={() => {
              document.getElementById("get-eye-care")?.scrollIntoView({
                behavior: "smooth",
              });
            }}
            className="bg-[#ACD044]"
          >
            Get Eye Care <ArrowRight size={21} />
          </button>
          <button
            onClick={() => {
              router.push("/partnerships");
            }}
          >
            Partner With Us  <ArrowUpRight size={19} />
          </button>
        </div>
      </div>
    </section>
  );
}
