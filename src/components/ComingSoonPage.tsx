import SitePageFrame from "./SitePageFrame";
import css from "../styles/modules/ComingSoon.module.css";

export default function ComingSoonPage() {
  return (
    <SitePageFrame>
      <section className={css.page} aria-labelledby="coming-soon-title">
        <h1 id="coming-soon-title">Coming Soon</h1>
      </section>
    </SitePageFrame>
  );
}
