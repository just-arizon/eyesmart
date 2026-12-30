"use client";
import { motion } from "framer-motion";
import { reveal } from "./motion";
import { ArrowUp } from "lucide-react";
import { FaInstagram, FaTiktok, FaXTwitter, FaYoutube } from "react-icons/fa6";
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
  {
    title: "Foundation",
    links: [
      { label: "About Us", href: "/#about" },
      { label: "Our Impact", href: "/#impact" },
      { label: "Partnerships", href: "/partnerships" },
    ],
  },
  {
    title: "Programmes",
    links: [
      { label: "EyeSmart Campus", href: "/programmes#initiatives" },
      { label: "Community Care", href: "/programmes#initiatives" },
      { label: "Workforce", href: "/programmes#initiatives" },
    ],
  },
  {
    title: "Contact",
    links: [
      { label: "WhatsApp", href: WHATSAPP },
      { label: "Email", href: EMAIL },
      { label: "Instagram", href: INSTAGRAM },
    ],
  },
];

export default function Footer() {
  return (
    <motion.footer {...reveal(0, 14)} className={css.footer}>
      <div className={css.grid}>
        <div>
          <div className={css.brand}>
            <img className={css.brandLogo} src="/EyeSmartLogo.svg" alt="" width="90" height="40" />
            <span className={css.brandCopy}>
              <strong className={css.brandName}>Smart Vision</strong>
              <span className={css.brandTagline}>Smarter way to better sight.</span>
            </span>
          </div>
          <div className={css.socials}>
            {socials.map(({ name, href, icon: Icon }) => (
              <a key={name} href={href} aria-label={name} target="_blank" rel="noopener noreferrer">
                <Icon aria-hidden="true" />
              </a>
            ))}
          </div>
        </div>

       {columns.map((column) => (
  <div key={column.title}>
    <h3>{column.title}</h3>
    <ul>
      {column.links.map((link) => (
        <li key={link.label}>
          <a href={link.href}>{link.label}</a>
        </li>
      ))}
    </ul>
  </div>
))}
      </div>

      <a className={css.top} href="/#home" aria-label="Back to top">
        <ArrowUp />
      </a>
    </motion.footer>
  );
}
