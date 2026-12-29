import { FaInstagram, FaTiktok, FaXTwitter, FaYoutube } from "react-icons/fa6";
import css from "../../styles/modules/Socials.module.css";

// Add your real profile links and follower counts, e.g. count: "1.2K"
const socials = [
  { name: "X", icon: FaXTwitter, color: "#171717", href: "https://x.com", count: "" },
  { name: "TikTok", icon: FaTiktok, color: "#171717", href: "https://tiktok.com", count: "" },
  { name: "YouTube", icon: FaYoutube, color: "#ff0000", href: "https://youtube.com", count: "" },
  {
    name: "Instagram",
    icon: FaInstagram,
    color: "linear-gradient(45deg, #f9a03f, #d6276c, #6a3fc4)",
    href: "https://instagram.com",
    count: "",
  },
];

// Repeated so one group is wide enough to fill large screens
const row = [...socials, ...socials];

export default function Socials() {
  return (
    <section className={css.marquee} aria-label="Follow EyeSmart">
      <div className={css.track}>
        {[0, 1].map((copy) => (
          <ul key={copy} className={css.group} aria-hidden={copy === 1}>
            {row.map(({ name, icon: Icon, color, href, count }, i) => (
              <li key={`${name}-${i}`}>
                <a
                  className={css.pill}
                  href={href}
                  target="_blank"
                  rel="noopener noreferrer"
                  tabIndex={copy === 0 && i < socials.length ? 0 : -1}
                >
                  <span className={css.icon} style={{ background: color }}>
                    <Icon aria-hidden="true" />
                  </span>
                  {name}
                  {count && <strong>• {count}</strong>}
                </a>
              </li>
            ))}
          </ul>
        ))}
      </div>
    </section>
  );
}