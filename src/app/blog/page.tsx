import Image from "next/image";
import EditorialPage from "../../components/EditorialPage";
import SitePageFrame from "../../components/SitePageFrame";
import { stories } from "../../components/home/OurImpact/impactData";
import css from "../../styles/modules/EditorialPage.module.css";

export default function BlogPage() {
  return (
    <SitePageFrame>
      <EditorialPage
        eyebrow="Notes and stories"
        title="Blog"
        description="Everyday eye care guidance and stories about the small moments when clearer vision makes a difference."
      >
        <div className={css.storyGrid}>
          {stories.map((story) => (
            <article className={css.storyCard} key={story.title}>
              <div className={css.storyImage}>
                <Image src={story.src} alt={story.alt} fill unoptimized />
              </div>
              <div className={css.storyCopy}>
                <h2>{story.title}</h2>
                <p>{story.text}</p>
              </div>
            </article>
          ))}
        </div>
      </EditorialPage>
    </SitePageFrame>
  );
}
