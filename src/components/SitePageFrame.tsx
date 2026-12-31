import type { ReactNode } from "react";
import SiteHeader from "./SiteHeader";
import Footer from "./home/Footer";

export default function SitePageFrame({ children }: { children: ReactNode }) {
  return (
    <>
      <main>
        <SiteHeader />
        {children}
      </main>
      <Footer />
    </>
  );
}
