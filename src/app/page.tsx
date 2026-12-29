"use client";
import Hero from "../components/home/Hero";
import CategoryStrip from "../components/home/CategoryStrip";
import { MotionConfig } from "framer-motion";
import {
  ArrowUpRight,
  ArrowRight,
  ChevronDown,
  Menu,
  X,
  Glasses,
  Sun,
  Eye,
  ScanEye,
} from "lucide-react";
import { useState, useRef } from "react";

import EyeLogo from "../components/EyeLogo";
import Sections, { Frame, type Panel } from "./sections";
import VisionMission from "../components/home/VisionMission";
import Initiatives from "../components/home/Initiatives";
import Socials from "../components/home/Socials";
import WhatWeDo from "../components/home/WhatWeDo";
import ImpactStats from "../components/home/ImpactStats";
import About from "../components/home/About";
import Footer from "../components/home/Footer";
import OurImpact from "../components/home/OurImpact/OurImpact";
import Appointment from "../components/home/Appointment";
import EyeCare from "../components/home/EyeCare";

const categories = [
  {
    name: "Eyeglasses",
    icon: Glasses,
    copy: "Bring your current prescription or start with an eye exam. Try frames in person to check how they sit on your nose and behind your ears.",
  },
  {
    name: "Sunglasses",
    icon: Sun,
    copy: "Ask about UV protection, prescription lenses and tints for driving or spending time outdoors.",
  },
  {
    name: "Contact Lenses",
    icon: Eye,
    copy: "A contact lens fitting helps you check comfort and fit. Ask your optometrist about wear time and lens care.",
  },
  {
    name: "Eye Exams",
    icon: ScanEye,
    copy: "Bring your current glasses and any questions about changes in your vision. Your optometrist can explain your results and discuss next steps.",
  },
];
const booking = {
  name: "Plan your eye exam",
  copy: "Choose a reason for your visit to see what to bring. Online booking is still in development. No appointment will be made.",
};
const collection = {
  name: "Explore eyewear",
  copy: "What would you like to try?",
};
export default function Home() {
  const [menu, setMenu] = useState("");
  const [panel, setPanel] = useState<Panel>(collection);
  const dialog = useRef<HTMLDialogElement>(null);
  function show(item: Panel) {
    setMenu("");
    setPanel(item);
    dialog.current?.showModal();
  }
  const links = categories.slice(0, 3).map((item) => (
    <button key={item.name} onClick={() => show(item)}>
      {item.name}
      <ArrowUpRight size={17} />
    </button>
  ));
  return (
    <MotionConfig reducedMotion="user">
      <main
        id="home"
        onKeyDown={(e) => {
          if (e.key === "Escape") setMenu("");
        }}
        onClick={(e) => {
          if (!(e.target as HTMLElement).closest("nav,.toggle")) setMenu("");
        }}
      >
        <header className="flex items-center justify-between relative">
          <a className="brand flex items-center" href="#home">
            <EyeLogo />
            <span>
              EyeSmart<small>Vision Foundation</small>
            </span>
          </a>
          <nav className={menu === "mobile" ? "open" : ""} aria-label="Main">
            <a href="#home" aria-current="page" onClick={() => setMenu("")}>
              Home
            </a>
         
            <div className="relative desktop">
              {/* <button
                aria-expanded={menu === "frames"}
                onClick={() => setMenu(menu ? "" : "frames")}
              >
                Eyewear <ChevronDown size={16} />
              </button> */}
              {menu === "frames" && <div className="dropdown">{links}</div>}
            </div>
            {/* <button className="mobile" onClick={() => show(collection)}>
              Eyewear
            </button> */}
            <button
              onClick={() => {
                setMenu("");
                location.hash = "care";
              }}
            >
              About
            </button>
            <button
              onClick={() => {
                setMenu("");
                location.hash = "care";
              }}
            >
              Our Programmes
            </button>
               <button
              onClick={() => {
                setMenu("");
                location.hash = "about";
              }}
            >
              Our Impact
            </button>
          </nav>
          <button className="book" onClick={() => show(booking)}>
            Get Eye Care <ArrowUpRight size={19} />
          </button>
          <button
            className="toggle"
            aria-label="Menu"
            aria-expanded={menu === "mobile"}
            onClick={() => setMenu(menu ? "" : "mobile")}
          >
            {menu ? <X /> : <Menu />}
          </button>
        </header>
        <Hero />
        <CategoryStrip categories={categories} show={show} />
        <VisionMission />
        <About />
        <OurImpact />
        <Initiatives />
        <Socials />
        <WhatWeDo />
        <ImpactStats/>
        <EyeCare />
        <Sections show={show} plan={() => show(booking)} />
        <dialog
          ref={dialog}
          aria-labelledby="title"
          onClick={(e) => {
            if (e.target === dialog.current) dialog.current.close();
          }}
        >
          <article>
            <button
              className="ml-auto"
              aria-label="Close"
              onClick={() => dialog.current?.close()}
            >
              <X />
            </button>
            {panel.frame !== undefined && <Frame index={panel.frame} />}
            <h2 id="title">{panel.name}</h2>
            <p>{panel.copy}</p>
            {panel === collection ? (
              links
            ) : panel === booking ? (
              <>
                {categories.map((c) => (
                  <details key={c.name}>
                    <summary>{c.name}</summary>
                    <p>{c.copy}</p>
                  </details>
                ))}
              </>
            ) : (
              <button className="book" onClick={() => show(booking)}>
                Plan your visit <ArrowRight />
              </button>
            )}
          </article>
        </dialog>
      </main>
      <Footer />
    </MotionConfig>
  );
}
