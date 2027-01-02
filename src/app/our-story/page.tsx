import Image from "next/image";
import { Eye, HeartHandshake, Lightbulb } from "lucide-react";
import SitePageFrame from "../../components/SitePageFrame";
import StoryTimeline from "../../components/StoryTimeline";
import css from "../../styles/modules/OurStory.module.css";

export const metadata = { title: "Our story | EyeSmart Vision Foundation" };

// Fill in with real details, then set ready to true
const founder = {
  ready: false,
  name: "Founder's name",
  role: "Founder, EyeSmart Vision Foundation",
  headline: "Why we started",
  quote: "Add the founder's own words here.",
  photo: "/founder.webp",
  video: "", // e.g. "/founder.mp4"
};

const pillars = [
  { icon: HeartHandshake, title: "Our mission", text: "To make eye care easier to reach through education, screening and prescription glasses." },
  { icon: Lightbulb, title: "Our core belief", text: "Clear vision should not be a privilege." },
  { icon: Eye, title: "Our vision", text: "A world where avoidable vision problems no longer limit what people can learn or do." },
];

export default function OurStoryPage() {
  const showFounder = founder.ready || process.env.NODE_ENV !== "production";

  return (
    <SitePageFrame>
      <div className={css.page}>
        <section aria-labelledby="story-title">
          <div className={css.hero}>
            <Image src="https://lh3.google.com/u/0/d/1NUHs5wMJiNq2S_iT8XV_lgNT5-bnP6Sb=w1920-h826-iv2?auditContext=prefetch" alt="An EyeSmart community eye care visit" fill priority unoptimized />
          </div>
          <div className={css.storyCard}>
            <p className={css.label}>Our story</p>
            <h1 id="story-title">
              We started with a simple aim: to bring eye care and eyewear closer to people across Nigeria.
            </h1>
          </div>
        </section>

        <section className={`${css.bleed} ${css.who}`}>
          <p className={css.label}>Who we are</p>
          <h2>A Nigerian non-governmental organisation working to improve access to quality eye care.</h2>
          <ul>
            {pillars.map(({ icon: Icon, title, text }) => (
              <li key={title}>
                <Icon size={88} strokeWidth={1.25} aria-hidden="true" />
                <h3>{title}</h3>
                <p>{text}</p>
              </li>
            ))}
          </ul>
        </section>

        {showFounder && (
          <section className={`${css.bleed} ${css.founder}`}>
            <div className={css.media}>
              {founder.video ? (
                <video controls preload="none" poster={founder.photo} src={founder.video} />
              ) : (
                <Image src={founder.photo} alt={founder.name} fill unoptimized />
              )}
            </div>
            <figure>
              <p className={css.label}>Our founder</p>
              <h2>{founder.headline}</h2>
              <blockquote>{founder.quote}</blockquote>
              <figcaption>
                <strong>{founder.name}</strong>
                <em>{founder.role}</em>
              </figcaption>
            </figure>
          </section>
        )}

        <StoryTimeline />
      </div>
    </SitePageFrame>
  );
}