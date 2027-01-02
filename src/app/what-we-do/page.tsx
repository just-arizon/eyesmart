import Image from "next/image";
import SitePageFrame from "../../components/SitePageFrame";
import RevealSection from "../../components/RevealSection";
import PillarTabs, { type Tab } from "../../components/PillarTabs";
import Partners from "../../components/home/Partnership";
import css from "../../styles/modules/WhatWeDoPage.module.css";

const img = {
  school: { image: "https://i.pinimg.com/1200x/06/72/e3/0672e3aaba4c6a56726a04b99ab357ef.jpg", alt: "A pupil having an eye check at school" },
  community: { image: "/initiative-community.webp", alt: "A community member having an eye screening" },
  work: { image: "/initiative-workplace.webp", alt: "A worker having an eye check" },
  glasses: { image: "/what-we-do-glasses.webp", alt: "A student wearing glasses" },
  choosing: { image: "/01.webp", alt: "A woman being helped to choose glasses" },
  clinic: { image: "/clinic.webp", alt: "An eye care professional examining a patient" },
};

const served = [
  {
    name: "Communities",
    text: "We bring eye screening and eye health education closer to where people live, and guide those who need further care on their next step.",
    ...img.community,
  },
  {
    name: "Children",
    text: "Clear sight helps a child see the board, read comfortably and join in. We help identify vision needs and connect children to glasses.",
    ...img.glasses,
  },
  {
    name: "Adults",
    text: "From close work to recognising faces, vision shapes daily life. We help adults access eye examinations, glasses and cataract support.",
    ...img.choosing,
  },
];

const pillars = ["Access", "Collaboration", "Systems change"];

const access: Tab[] = [
  { label: "Eyeglasses", title: "See to learn and earn", text: "We connect people with eye examinations, appropriate prescriptions and glasses.", ...img.glasses },
  { label: "Community care", title: "Care closer to home", text: "Screening and eye health education in local communities.", ...img.community },
];

const systems: Tab[] = [
  { label: "Early identification", title: "Finding vision needs early", text: "We support practical ways to identify vision needs before they hold people back.", ...img.clinic },
  { label: "Follow up care", title: "Connecting people to care", text: "We help people find suitable follow up care after screening.", ...img.community },
];

export default function WhatWeDoPage() {
  return (
    <SitePageFrame>
      <div className={css.page}>
        <RevealSection className={css.hero} labelledBy="page-title">
          <div className={css.heroPhoto}>
            <Image src={img.school.image} alt={img.school.alt} fill priority unoptimized />
          </div>
          <div className={css.heroCard}>
            <p className={css.label}>WHAT WE DO</p>
            <h1 id="page-title">Bringing eye care closer to everyone.</h1>
          </div>
        </RevealSection>

        <RevealSection className={css.section} delay={0.08}>
          <h2>Who we serve</h2>
          <ul className={css.served}>
            {served.map((p) => (
              <li key={p.name}>
                <div><Image src={p.image} alt={p.alt} fill unoptimized /></div>
                <h3>{p.name}</h3>
                <p>{p.text}</p>
              </li>
            ))}
          </ul>
        </RevealSection>

        <RevealSection className={css.band} delay={0.08}>
          <h2>We advance our mission through three connected pillars.</h2>
          <ul>
            {pillars.map((p, i) => (
              <li key={p}><a href={`#pillar-${i + 1}`}>{p}</a></li>
            ))}
          </ul>
        </RevealSection>

        <RevealSection id="pillar-1" className={css.section} delay={0.08}>
          <p className={css.label}>Pillar 1</p>
          <h2>Access to eye care</h2>
          <PillarTabs tabs={access} />
        </RevealSection>

        <RevealSection id="pillar-2" className={css.section} delay={0.08}>
          <p className={css.label}>Pillar 2</p>
          <h2>Collaborative action</h2>
          <div className={css.feature}>
            <div className={css.featurePhoto}>
              <Image src={img.choosing.image} alt={img.choosing.alt} fill unoptimized />
            </div>
            <div className={css.featureCopy}>
              <h3>Care works best together</h3>
              <p>We partner with communities, schools and eye care providers to bring services closer.</p>
            </div>
          </div>
        </RevealSection>

        <RevealSection id="pillar-3" className={css.section} delay={0.08}>
          <p className={css.label}>Pillar 3</p>
          <h2>Systems change</h2>
          <PillarTabs tabs={systems} overlap />
        </RevealSection>

        <Partners />
      </div>
    </SitePageFrame>
  );
}
