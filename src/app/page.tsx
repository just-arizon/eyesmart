"use client";
import Hero from "../components/home/Hero";
import CategoryStrip from "../components/home/CategoryStrip";
import { MotionConfig } from "framer-motion";
import {
  ArrowUpRight,
  ArrowRight,
  X,
  Glasses,
  Sun,
  Eye,
  ScanEye,
} from "lucide-react";
import { useState, useRef } from "react";

import SiteHeader from "../components/SiteHeader";
import Sections, { Frame, type Panel } from "./sections";
import VisionMission from "../components/home/VisionMission";
import Initiatives from "../components/home/Initiatives";
import Socials from "../components/home/Socials";
import WhatWeDo from "../components/home/WhatWeDo";
import ImpactStats from "../components/home/ImpactStats";
import ImpactTabs from "../components/home/ImpactTabs";
import About from "../components/home/About";
import Footer from "../components/home/Footer";
import OurImpact from "../components/home/OurImpact/OurImpact";
import EyeCare from "../components/home/EyeCare";
import GetEyeCare from "../components/home/GetEyeCare";
import Partnership from "../components/home/Partnership";
import Quote from "../components/home/Quote";
import JoinTeam from "../components/JoinTeam";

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
  const [panel, setPanel] = useState<Panel>(collection);
  const dialog = useRef<HTMLDialogElement>(null);
  function show(item: Panel) {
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
      <SiteHeader onGetEyeCare={() => show(booking)} />
      <main id="home">
        <Hero />
        <VisionMission />
        <ImpactTabs />
        {/* <CategoryStrip categories={categories} show={show} /> */}
        {/* <About /> */}
        {/* <OurImpact /> */}
        {/* <Initiatives /> */}
        {/* <Socials /> */}
        {/* <WhatWeDo /> */}
        <ImpactStats/>
        <Quote />
        <JoinTeam />
        {/* <EyeCare /> */}
        {/* <GetEyeCare /> */}
        {/* <Partnership /> */}
        {/* <Sections show={show} plan={() => show(booking)} /> */}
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
