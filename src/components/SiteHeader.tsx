"use client";

import { useEffect, useRef, useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { ArrowUpRight, ChevronDown, Menu, X } from "lucide-react";
import css from "../styles/modules/SiteHeader.module.css";

const groups = [
  {
    label: "Our Work",
    links: [
      { label: "What we do", href: "/what-we-do" },
    ],
  },
  {
    label: "Impact",
    links: [
      { label: "Research & Evidence", href: "/research-evidence" },
     
    ],
  },
  {
    label: "About Us",
    links: [
      { label: "Our Story", href: "/our-story" },
      { label: "Where We Work", href: "/where-we-work" },
      { label: "Join Our Team", href: "/join-our-team" },
      { label: "Blog", href: "/blog" },
    ],
  },
  {
    label: "Our Initiatives",
    links: [
      { label: "Eye Campus", href: "/initiatives/eye-campus" },
      { label: "EyeSmart Community Care", href: "/initiatives/community-care" },
      { label: "EyeSmart Workforce", href: "/initiatives/eye-workforce" },
    ],
  },
];
export default function SiteHeader({ onGetEyeCare }: { onGetEyeCare?: () => void }) {
  const pathname = usePathname();
  const ref = useRef<HTMLElement>(null);
  const [menuOpen, setMenuOpen] = useState(false);
  const [openGroup, setOpenGroup] = useState<string | null>(null);
  const [headerHidden, setHeaderHidden] = useState(false);
  const busy = menuOpen || openGroup !== null;

  useEffect(() => {
    let previousY = window.scrollY;
    let accumulated = 0;

    function handleScroll() {
      const currentY = window.scrollY;

      if (currentY <= 80 || busy) {
        setHeaderHidden(false);
        accumulated = 0;
      } else {
        accumulated += currentY - previousY;
        if (Math.abs(accumulated) >= 8) {
          setHeaderHidden(accumulated > 0);
          accumulated = 0;
        }
      }
      previousY = currentY;
    }

    window.addEventListener("scroll", handleScroll, { passive: true });
    return () => window.removeEventListener("scroll", handleScroll);
  }, [busy]);

  useEffect(() => {
    function onPointerDown(e: PointerEvent) {
      if (!ref.current?.contains(e.target as Node)) close();
    }
    function onKeyDown(e: KeyboardEvent) {
      if (e.key === "Escape") close();
    }
    document.addEventListener("pointerdown", onPointerDown);
    document.addEventListener("keydown", onKeyDown);
    return () => {
      document.removeEventListener("pointerdown", onPointerDown);
      document.removeEventListener("keydown", onKeyDown);
    };
  }, []);

  function close() {
    setMenuOpen(false);
    setOpenGroup(null);
  }

  const eyeCare = onGetEyeCare ? (
    <button
      type="button"
      className={css.primary}
      onClick={() => {
        close();
        onGetEyeCare();
      }}
    >
      Contact Us <ArrowUpRight size={18} />
    </button>
  ) : (
    <Link className={css.primary} href="/get-eye-care" onClick={close}>
      Donate <ArrowUpRight size={18} />
    </Link>
  );

  const partner = (
    <Link className={css.secondary} href="/partnerships" onClick={close}>
      Donate
    </Link>
  );

  return (
    <header ref={ref} className={`${css.header} ${headerHidden ? css.hidden : ""}`}>
      <Link className={css.brand} href="/" onClick={close}>
        <img className={css.brandLogo} src="/EyeSmartLogo.svg" alt="" width="90" height="40" />
        <span className={css.brandCopy}>
          <strong className={css.brandName}>Eye Smart Vision Foundation</strong>
          <span className={css.brandTagline}>The smart way to better sight.</span>
        </span>
      </Link>

      <nav id="main-nav" className={`${css.nav} ${menuOpen ? css.open : ""}`} aria-label="Main">
        <ul className={css.list}>
          <li>
            <Link
              className={css.item}
              href="/"
              aria-current={pathname === "/" ? "page" : undefined}
              onClick={close}
            >
              Home
            </Link>
          </li>

          {groups.map((group) => {
            const open = openGroup === group.label;
            const id = `menu-${group.label.replace(/\s+/g, "-").toLowerCase()}`;
            return (
              <li
                key={group.label}
                className={css.group}
                onPointerEnter={(event) => {
                  if (event.pointerType === "mouse") setOpenGroup(group.label);
                }}
                onPointerLeave={(event) => {
                  if (event.pointerType === "mouse") setOpenGroup(null);
                }}
              >
                <button
                  type="button"
                  className={css.item}
                  aria-expanded={open}
                  aria-controls={id}
                  onClick={() => setOpenGroup(open ? null : group.label)}
                >
                  {group.label}
                  <ChevronDown size={16} aria-hidden="true" />
                </button>
                <ul id={id} className={css.dropdown} hidden={!open}>
                  {group.links.map((link, index) => (
                    <li key={`${group.label}-${index}`}>
                      <Link href={link.href} onClick={close}>
                        {link.label}
                      </Link>
                    </li>
                  ))}
                </ul>
              </li>
            );
          })}
        </ul>

        <div className={css.mobileActions}>
          {partner}
          {eyeCare}
        </div>
      </nav>

      <div className={css.actions}>
        {partner}
        {eyeCare}
      </div>

      <button
        type="button"
        className={css.toggle}
        aria-label="Menu"
        aria-expanded={menuOpen}
        aria-controls="main-nav"
        onClick={() => {
          setMenuOpen((open) => !open);
          setOpenGroup(null);
        }}
      >
        {menuOpen ? <X /> : <Menu />}
      </button>
    </header>
  );
}
