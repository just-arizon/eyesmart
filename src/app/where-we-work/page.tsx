import SitePageFrame from "../../components/SitePageFrame";
import Initiatives from "../../components/home/Initiatives";
import VisionMission from "../../components/home/VisionMission";

export default function WhereWeWorkPage() {
  return (
    <SitePageFrame>
      <Initiatives />
      <VisionMission />
    </SitePageFrame>
  );
}
