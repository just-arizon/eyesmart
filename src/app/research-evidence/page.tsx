import Image from "next/image";
import Link from "next/link";
import { Briefcase, Eye, Glasses, Globe } from "lucide-react";
import SitePageFrame from "../../components/SitePageFrame";
import RevealSection from "../../components/RevealSection";
import css from "../../styles/modules/Research.module.css";

export const metadata = { title: "Research and evidence | EyeSmart Vision Foundation" };

const WHO_FACTS = "https://www.who.int/news-room/fact-sheets/detail/blindness-and-visual-impairment";

const facts = [
  { icon: Globe, figure: "2.2bn", text: "people have a near or distance vision impairment" },
  { icon: Glasses, figure: "2 in 3", text: "people in low-income countries who need glasses lack access" },
  { icon: Eye, figure: "1 in 2", text: "people who need cataract surgery lack access" },
  { icon: Briefcase, figure: "US$411bn", text: "estimated annual cost in lost productivity" },
];

const trials = [
  {
    tag: "Income · Nigeria, 2024",
    title: "Reading glasses and earnings",
    text: "After eight months, self-reported median income was 33.4% higher in the group given reading glasses than in the comparison group.",
    href: "https://pmc.ncbi.nlm.nih.gov/articles/PMC10990163",
    image: "https://lh3.google.com/u/0/d/1-mie6bTsl8eOuLJOjeDE1Jtb_x8gj-NY=w1920-h826-iv2?auditContext=prefetch",
  },
  {
    tag: "Learning · Nigeria, 2014",
    title: "Free glasses and maths scores",
    text: "Children with short sight who were given free glasses did modestly better in maths. The gain was smaller than the study was designed to detect.",
    href: "https://pubmed.ncbi.nlm.nih.gov/25249453/",
    image: "https://lh3.google.com/u/0/d/1lVqUrDGm3mbvfnYp91EMQtllDQ9lXekX=w1920-h826-iv1?auditContext=prefetch",
  },
];

const questions = [
  { title: "School eye health", text: "What stops pupils from getting and wearing glasses?" },
  { title: "Cataract pathways", text: "Where do people drop off between screening and surgery?" },
];

const reading = [
  { title: "World report on vision", source: "World Health Organization, 2019", href: "https://cdn.who.int/media/docs/default-source/blindness-and-visual-impairment/9789241516570-eng.pdf" },
  { title: "Blindness and vision impairment: fact sheet", source: "World Health Organization", href: WHO_FACTS },
  { title: "Near glasses and garment worker productivity (PROSPER II)", source: "British Journal of Ophthalmology", href: "https://bjo.bmj.com/content/111/1/137" },
];

export default function ResearchPage() {
  return (
    <SitePageFrame>
      <div className={css.page}>
        <RevealSection>
          <div className={css.hero}>
            <Image src="/clinic.webp" alt="An eye care professional examining a patient" fill priority unoptimized />
          </div>
          <div className={css.heroCard}>
            <p className={css.label}>RESEARCH & EVIDENCE</p>
            <h1>Learning what helps people see, learn and work.</h1>
          </div>
        </RevealSection>

        <RevealSection className={css.section} delay={0.08}>
          <h2>Why eyeglasses and eye care matter</h2>
          <ul className={css.facts}>
            {facts.map(({ icon: Icon, figure, text }) => (
              <li key={figure}>
                <Icon size={36} aria-hidden="true" />
                <strong>{figure}</strong>
                <span>{text}</span>
              </li>
            ))}
          </ul>
          <a className={css.source} href={WHO_FACTS} target="_blank" rel="noopener noreferrer">
            Global figures: World Health Organization
          </a>
        </RevealSection>

        <RevealSection className={css.band} delay={0.08}>
          <p>We want our work to be guided by evidence, and to be open about what we still need to learn.</p>
        </RevealSection>

        <RevealSection className={css.section} delay={0.08}>
          <h2>What the trials show</h2>
          <p className={css.source}>Randomised trials by other researchers, not EyeSmart studies.</p>
          {trials.map((t) => (
            <article key={t.title} className={css.trial}>
              <div>
                <Image src={t.image} alt="" fill unoptimized />
              </div>
              <div>
                <p className={css.tag}>{t.tag}</p>
                <h3>{t.title}</h3>
                <p>{t.text}</p>
                <a className={css.button} href={t.href} target="_blank" rel="noopener noreferrer">
                  Read the study
                </a>
              </div>
            </article>
          ))}
        </RevealSection>

        <RevealSection className={css.section} delay={0.08}>
          <h2>Questions we want to explore</h2>
          <ul className={css.questions}>
            {questions.map((q) => (
              <li key={q.title}>
                <h3>{q.title}</h3>
                <p>{q.text}</p>
              </li>
            ))}
          </ul>
        </RevealSection>

        <RevealSection className={css.section} delay={0.08}>
          <h2>Other studies and reading</h2>
          <ul className={css.reading}>
            {reading.map((r) => (
              <li key={r.title}>
                <h3>{r.title}</h3>
                <p>{r.source}</p>
                <a className={css.button} href={r.href} target="_blank" rel="noopener noreferrer">
                  Read
                </a>
              </li>
            ))}
          </ul>
        </RevealSection>

        <RevealSection className={css.band} delay={0.08}>
          <h2>Research with us</h2>
          <Link className={css.button} href="/partnership">Partner With Us</Link>
        </RevealSection>
      </div>
    </SitePageFrame>
  );
}
