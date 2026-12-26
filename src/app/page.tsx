"use client";
import Image from "next/image";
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
const about = {
  name: "About EyeSmart",
  copy: "EyeSmart Vision Foundation brings eye care and eyewear together in Nigeria. Visit us for an eye exam or explore frames that fit your face and everyday routine.",
};
const booking = {
  name: "Plan your eye exam",
  copy: "Choose a reason for your visit to see what to bring. Online booking is still in development. No appointment will be made.",
};
const collection = {
  name: "Explore eyewear",
  copy: "What would you like to try?",
};
type Panel = { name: string; copy: string };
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
          <svg viewBox="0 0 64 46" width="56" aria-hidden="true">
            <path
              d="M2 23 Q31 -14 62 23 Q31 60 2 23Z"
              stroke="currentColor"
              strokeWidth="4"
              fill="none"
            />
            <circle cx="32" cy="23" r="13" fill="#749c59" />
            <circle cx="32" cy="23" r="8" />
            <circle cx="36" cy="19" r="3" fill="white" />
          </svg>
          <span>
            EyeSmart<small>Vision Foundation</small>
          </span>
        </a>
        <nav className={menu === "mobile" ? "open" : ""} aria-label="Main">
          <a href="#home" aria-current="page" onClick={() => setMenu("")}>
            Home
          </a>
          <button onClick={() => show(about)}>About Us</button>
          <div className="relative desktop">
            <button
              aria-expanded={menu === "frames"}
              onClick={() => setMenu(menu ? "" : "frames")}
            >
              Eyewear <ChevronDown size={16} />
            </button>
            {menu === "frames" && <div className="dropdown">{links}</div>}
          </div>
          <button className="mobile" onClick={() => show(collection)}>
            Eyewear
          </button>
          <button onClick={() => show(categories[3])}>Eye Care</button>
        </nav>
        <button className="book" onClick={() => show(booking)}>
          Book an Exam <ArrowUpRight size={19} />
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
      <section className="hero relative overflow-hidden flex items-end text-white">
        <Image
          src="/hero.webp"
          alt="A smiling woman wearing tortoiseshell frames"
          fill
          priority
          unoptimized
        />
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
          <button onClick={() => show(collection)}>
            Explore Eyewear <ArrowRight size={21} />
          </button>
        </div>
      </section>
      <section
        className="strip grid grid-cols-2 lg:grid-cols-4"
        aria-label="Products and services"
      >
        {categories.map(({ name, icon: Icon }, i) => (
          <button key={name} onClick={() => show(categories[i])}>
            <span>
              <Icon />
            </span>
            {name}
            <ArrowUpRight className="ml-auto" size={20} />
          </button>
        ))}
      </section>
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
  );
}
