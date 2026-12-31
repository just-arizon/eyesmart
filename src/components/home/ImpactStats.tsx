"use client";
import Link from "next/link";
import AnimatedCounter from "./AnimatedCounter";
import { impactStats } from "./impactStatsData";
import css from "../../styles/modules/ImpactStats.module.css";

const isPreview = process.env.NODE_ENV !== "production";

function EyeMotif({ className }: { className: string }) {
  return (
    <svg className={className} viewBox="0 0 200 200" aria-hidden="true">
      <path d="M5 100Q100 0 195 100Q100 200 5 100Z" />
      <path d="M30 100Q100 30 170 100Q100 170 30 100Z" />
      <circle cx="100" cy="100" r="30" />
      <circle cx="100" cy="100" r="12" />
    </svg>
  );
}

export default function ImpactStats() {
  const stats = impactStats.map((s) => {
    const real = s.verified && s.value !== null;
    const preview = !real && isPreview;
    return {
      ...s,
      shown: real ? s.value : preview ? s.previewValue : null,
      mock: preview,
    };
  });
  if (stats.length === 0) return null;

  return (
    <section id="impact-stats" className={css.band} aria-labelledby="impact-stats-title">
      <EyeMotif className={`${css.motif} ${css.topLeft}`} />
      <EyeMotif className={`${css.motif} ${css.bottomRight}`} />

      <h2 id="impact-stats-title" className={css.title}>Our Impact</h2>

      <ul className={css.grid}>
        {stats.map((stat, i) => (
          <li key={stat.id}>
            <span className={css.number}>
              {stat.shown === null ? (
                <span aria-label="Coming soon">—</span>
              ) : (
                <>
                  <AnimatedCounter value={stat.shown} delay={i * 0.15} />
                  {stat.showPlus && "+"}
                </>
              )}
            </span>
            <p className={css.label}>
              <strong>{stat.bold}</strong> {stat.rest}
            </p>
          </li>
        ))}
      </ul>

      <Link className={css.button} href="/partnerships">
        Support Our Work
      </Link>

      {stats.some((s) => s.mock) && (
        <p className={css.mock}>Sample figures for preview, not real data</p>
      )}
      {!isPreview && stats.some((s) => s.shown === null) && (
        <p className={css.mock}>Verified figures coming soon.</p>
      )}
    </section>
  );
}
