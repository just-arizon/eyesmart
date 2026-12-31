"use client";
import { useEffect, useState } from "react";
import { motion } from "framer-motion";
import { reveal } from "./motion";
import { ArrowUp } from "lucide-react";
import { FaInstagram, FaTiktok, FaXTwitter, FaYoutube } from "react-icons/fa6";
import EyeSmartBrand from "../EyeSmartBrand";
import { siteNavigationGroups } from "../siteNavigation";
import css from "../../styles/modules/Footer.module.css";

// Replace with your real contact details and profile links
const WHATSAPP = "https://wa.me/234XXXXXXXXXX";
const EMAIL = "mailto:hello@example.com";
const INSTAGRAM = "https://instagram.com";

const socials = [
  { name: "X", href: "https://x.com", icon: FaXTwitter },
  { name: "TikTok", href: "https://tiktok.com", icon: FaTiktok },
  { name: "YouTube", href: "https://youtube.com", icon: FaYoutube },
  { name: "Instagram", href: INSTAGRAM, icon: FaInstagram },
];

const columns = [
  ...siteNavigationGroups,
  {
    label: "Contact",
    links: [
      { label: "WhatsApp", href: WHATSAPP },
      { label: "Email", href: EMAIL },
      { label: "Instagram", href: INSTAGRAM },
    ],
  },
];

export default function Footer() {
  const [showTop, setShowTop] = useState(false);

  useEffect(() => {
    function updateVisibility() {
      setShowTop(window.scrollY >= window.innerHeight * 0.5);
    }

    updateVisibility();
    window.addEventListener("scroll", updateVisibility, { passive: true });
    window.addEventListener("resize", updateVisibility);
    return () => {
      window.removeEventListener("scroll", updateVisibility);
      window.removeEventListener("resize", updateVisibility);
    };
  }, []);

  return (
    <>
      <motion.footer {...reveal(0, 14)} className={css.footer}>
        <div className={css.grid}>
          <div>
            <EyeSmartBrand />
            <div className={css.socials}>
              {socials.map(({ name, href, icon: Icon }) => (
                <a key={name} href={href} aria-label={name} target="_blank" rel="noopener noreferrer">
                  <Icon aria-hidden="true" />
                </a>
              ))}
            </div>
          </div>

          {columns.map((column) => (
            <div key={column.label}>
              <h3>{column.label}</h3>
              <ul>
                {column.links.map((link, index) => (
                  <li key={`${column.label}-${index}`}>
                    <a href={link.href}>{link.label}</a>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>
      </motion.footer>
      <button
        className={css.top}
        data-visible={showTop}
        type="button"
        aria-label="Back to top"
        onClick={() => window.scrollTo({ top: 0, behavior: "smooth" })}
      >
        <ArrowUp />
      </button>
    </>
  );
}
