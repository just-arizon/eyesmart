import type { ReactNode } from "react";
import css from "../styles/modules/EditorialPage.module.css";

export default function EditorialPage({
  eyebrow,
  title,
  description,
  children,
}: {
  eyebrow: string;
  title: string;
  description: string;
  children?: ReactNode;
}) {
  return (
    <article className={css.page}>
      <header className={css.intro}>
        <p className={css.eyebrow}>{eyebrow}</p>
        <h1 className={css.title}>{title}</h1>
        <p className={css.description}>{description}</p>
      </header>
      {children && <div className={css.content}>{children}</div>}
    </article>
  );
}
