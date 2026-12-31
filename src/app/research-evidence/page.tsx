import EditorialPage from "../../components/EditorialPage";
import SitePageFrame from "../../components/SitePageFrame";
import css from "../../styles/modules/EditorialPage.module.css";

export default function ResearchEvidencePage() {
  return (
    <SitePageFrame>
      <EditorialPage
        eyebrow="Impact"
        title="Research & Evidence"
        description="We want people to understand what our eye care work achieves. Clear records help us learn, improve programmes and report progress responsibly."
      >
        <ul className={css.list}>
          <li><strong>Screening and reach</strong>Recording who our programmes reach in schools, communities and workplaces.</li>
          <li><strong>Access to care</strong>Tracking support for prescription glasses, specialist assessments and cataract surgery.</li>
          <li><strong>Responsible reporting</strong>Publishing totals only when the underlying figures have been checked.</li>
        </ul>
      </EditorialPage>
    </SitePageFrame>
  );
}
