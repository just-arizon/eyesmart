import Image from "next/image";
import { Eye, HeartHandshake, Lightbulb } from "lucide-react";
import SitePageFrame from "../../components/SitePageFrame";
import StoryTimeline from "../../components/StoryTimeline";
import css from "../../styles/modules/OurStory.module.css";

export const metadata = { title: "Our story | EyeSmart Vision Foundation" };

const pillars = [
  {
    icon: HeartHandshake,
    title: "Our mission",
    text: "To make eye care easier to reach through education, screening and prescription glasses.",
  },
  {
    icon: Lightbulb,
    title: "Our core belief",
    text: "Clear vision should not be a privilege.",
  },
  {
    icon: Eye,
    title: "Our vision",
    text: "A world where avoidable vision problems no longer limit what people can learn or do.",
  },
];

const founderPhoto =
  "https://i.pinimg.com/1200x/37/af/f6/37aff6e54ed50f27cd0fe9d957b379d1.jpg";

export default function OurStoryPage() {
  return (
    <SitePageFrame>
      <div className={css.page}>
        <section aria-labelledby="story-title">
          <div className={css.hero}>
            <Image
              src="https://lh3.google.com/u/0/d/1NUHs5wMJiNq2S_iT8XV_lgNT5-bnP6Sb=w1920-h826-iv2?auditContext=prefetch"
              alt="An EyeSmart community eye care visit"
              fill
              priority
              unoptimized
            />
          </div>
          <div className={css.storyCard}>
            <p className={css.label}>Our story</p>
            <h1 id="story-title">
              We started with a simple aim: to bring eye care and eyewear closer
              to people across Nigeria.
            </h1>
          </div>
        </section>

        <section className={`${css.bleed} ${css.who}`}>
          <p className={css.label}>Who we are</p>
          <h2>
            A Nigerian non-governmental organisation working to improve access
            to quality eye care.
          </h2>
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

        <section className={`${css.bleed} ${css.founder}`}>
          <div className={css.media}>
            <Image
              src={founderPhoto}
              alt="Portrait of the EyeSmart Vision Foundation founder"
              fill
              unoptimized
            />
          </div>
          <figure>
            <p className={css.label}>Our founder</p>
            <h2>Why we started</h2>
            <p className={css.statement}>
              EyeSmart Vision Foundation began with a simple aim: to bring eye
              care and eyewear closer to people across Nigeria.
            </p>
          </figure>
        </section>

        <StoryTimeline />
      </div>
    </SitePageFrame>
  );
}
