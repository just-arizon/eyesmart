import Link from "next/link";
import EditorialPage from "../../components/EditorialPage";
import SitePageFrame from "../../components/SitePageFrame";
import css from "../../styles/modules/EditorialPage.module.css";

export default function JoinOurTeamPage() {
  return (
    <SitePageFrame>
      <EditorialPage
        eyebrow="About Us"
        title="Join Our Team"
        description="Help make eye care easier to reach. We welcome people who want to contribute to practical vision support in schools, communities and workplaces."
      >
        <ul className={css.list}>
          <li><strong>Bring your experience</strong>Share your skills in eye care, education, community work or programme support.</li>
          <li><strong>Work with communities</strong>Help connect people with useful eye health information and support.</li>
          <li><strong>Start a conversation</strong>Tell us what you could contribute and how you would like to get involved.</li>
        </ul>
        <Link className={css.action} href="/#get-eye-care">Contact EyeSmart</Link>
      </EditorialPage>
    </SitePageFrame>
  );
}
