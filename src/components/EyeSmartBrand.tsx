import css from "../styles/modules/EyeSmartBrand.module.css";

export default function EyeSmartBrand() {
  return (
    <span className={css.brand}>
      <img src="/eyesmart-logo.webp" alt="" width="90" height="40" />
      <span className={css.copy}>
        <strong>Eye Smart Vision Foundation</strong>
        <span>The smart way to better sight.</span>
      </span>
    </span>
  );
}
