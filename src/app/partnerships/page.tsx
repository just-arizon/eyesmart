import { ArrowUpRight } from "lucide-react";
import SiteHeader from "../../components/SiteHeader";
import Footer from "../../components/home/Footer";

export default function PartnershipsPage() {
  return (
    <>
      <main className="min-h-screen bg-[#f7f8f2] px-6 text-[#102f36] sm:px-10 lg:px-16">
        <SiteHeader />
        <section className="mx-auto max-w-4xl py-24 sm:py-36">
          <p className="mb-5 text-sm font-semibold uppercase tracking-[0.2em] text-[#59712d]">
            Partner with EyeSmart
          </p>
          <h1 className="max-w-3xl text-5xl font-medium leading-[1.05] sm:text-7xl">
            Bring better vision within reach.
          </h1>
          <p className="mt-8 max-w-2xl text-lg leading-relaxed text-[#43565a] sm:text-xl">
            We work with schools, workplaces, eye care providers and community
            organizations to make eye care more accessible across Nigeria.
          </p>
          <a
            href="/#get-eye-care"
            className="mt-10 inline-flex items-center gap-4 rounded-full bg-[#ACD044] px-7 py-4 font-semibold text-[#102f36] transition-colors hover:bg-[#b9dc5b]"
          >
            Explore eye care <ArrowUpRight size={19} aria-hidden="true" />
          </a>
        </section>
      </main>
      <Footer />
    </>
  );
}
