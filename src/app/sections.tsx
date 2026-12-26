"use client";
import "./sections.css";
import About from "../components/home/About";
import OurImpact from "../components/home/OurImpact/OurImpact";
import EyeCare from "../components/home/EyeCare";
import FeaturedEyewear from "../components/home/FeaturedEyewear";
import Appointment from "../components/home/Appointment";
import Footer from "../components/home/Footer";
import type { Panel } from "../components/home/data";
export type { Panel };
export { Frame } from "../components/home/FeaturedEyewear";
export default function Sections({
  show,
  plan,
}: {
  show: (item: Panel) => void;
  plan: () => void;
}) {
  return (
    <>
      <About />
      <OurImpact />
      <EyeCare />
      <FeaturedEyewear show={show} />
      <Appointment plan={plan} />
      <Footer />
    </>
  );
}
