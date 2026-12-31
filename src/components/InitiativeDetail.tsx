import Image from "next/image";
import Link from "next/link";
import EditorialPage from "./EditorialPage";
import SitePageFrame from "./SitePageFrame";
import { initiatives } from "./home/initiativeData";
import css from "../styles/modules/EditorialPage.module.css";

export default function InitiativeDetail({ slug }: { slug: string }) {
  const initiative = initiatives.find((item) => item.slug === slug);
  if (!initiative) return null;

  return (
    <SitePageFrame>
      <EditorialPage
        eyebrow="Our Initiatives"
        title={initiative.title}
        description={initiative.details}
      >
        <div className={css.detailLayout}>
          <div className={css.detailImage}>
            <Image src={initiative.image} alt={initiative.alt} fill unoptimized />
          </div>
          <div className={css.detailCopy}>
            <h2>What this initiative focuses on</h2>
            <ul className={css.list}>
              {initiative.focus.map((point) => <li key={point}>{point}</li>)}
            </ul>
            <Link className={css.action} href="/programmes">Explore all programmes</Link>
          </div>
        </div>
      </EditorialPage>
    </SitePageFrame>
  );
}
