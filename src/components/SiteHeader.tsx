"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import Image from "next/image";
import { usePathname } from "next/navigation";
import { ArrowUpRight, Menu, X } from "lucide-react";

export default function SiteHeader({ onGetEyeCare }: { onGetEyeCare?: () => void }) {
  const pathname = usePathname();
  const [menuOpen, setMenuOpen] = useState(false);
  const [homeTab, setHomeTab] = useState("home");

  useEffect(() => {
    function syncHomeTab() {
      const hash = window.location.hash;
      setHomeTab(hash === "#about" ? "about" : hash === "#impact" ? "impact" : "home");
    }

    if (pathname === "/") syncHomeTab();
    window.addEventListener("hashchange", syncHomeTab);
    window.addEventListener("popstate", syncHomeTab);
    return () => {
      window.removeEventListener("hashchange", syncHomeTab);
      window.removeEventListener("popstate", syncHomeTab);
    };
  }, [pathname]);

  const activeTab = pathname === "/programmes"
    ? "programmes"
    : pathname === "/"
      ? homeTab
      : "";
  const homeHref = pathname === "/" ? "#home" : "/#home";
  const aboutHref = pathname === "/" ? "#about" : "/#about";
  const impactHref = pathname === "/" ? "#impact" : "/#impact";

  function closeMenu(tab?: string) {
    setMenuOpen(false);
    if (tab && pathname === "/") setHomeTab(tab);
  }

  return (
    <header className="relative flex items-center justify-between">
      <Link className="brand flex items-center" href={homeHref} onClick={() => closeMenu("home")}>
        <Image
          src="/EyeSmartLogo.svg"
          alt="EyeSmart Vision Foundation"
          width={90}
          height={40}
          priority
        />
      </Link>
      <nav className={menuOpen ? "open" : ""} aria-label="Main">
        <Link href={homeHref} aria-current={activeTab === "home" ? "page" : undefined} onClick={() => closeMenu("home")}>
          Home
        </Link>
        <Link href={aboutHref} aria-current={activeTab === "about" ? "page" : undefined} onClick={() => closeMenu("about")}>
          About
        </Link>
        <Link href="/programmes" aria-current={activeTab === "programmes" ? "page" : undefined} onClick={() => closeMenu("programmes")}>
          Our Programmes
        </Link>
        <Link href={impactHref} aria-current={activeTab === "impact" ? "page" : undefined} onClick={() => closeMenu("impact")}>
          Our Impact
        </Link>
      </nav>
      {onGetEyeCare ? (
        <button className="book" onClick={onGetEyeCare}>
          Get Eye Care <ArrowUpRight size={19} />
        </button>
      ) : (
        <Link className="book" href="/#get-eye-care">
          Get Eye Care <ArrowUpRight size={19} />
        </Link>
      )}
      <button
        className="toggle"
        aria-label="Menu"
        aria-expanded={menuOpen}
        onClick={() => setMenuOpen((open) => !open)}
      >
        {menuOpen ? <X /> : <Menu />}
      </button>
    </header>
  );
}
