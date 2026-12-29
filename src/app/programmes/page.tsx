import SiteHeader from "../../components/SiteHeader";
import Footer from "../../components/home/Footer";
import Initiatives from "../../components/home/Initiatives";

export default function ProgrammesPage() {
  return (
    <>
      <main className="px-4 sm:px-8">
        <SiteHeader />
        <Initiatives />
      </main>
      <Footer />
    </>
  );
}
