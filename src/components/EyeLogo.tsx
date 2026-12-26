import { useId } from "react";

const EYE = "M2 23 Q31 -14 62 23 Q31 60 2 23Z";

const styles = `
  .brand .eye-logo {
    display: block !important;
    visibility: visible !important;
    width: 56px;
    height: auto;
    flex-shrink: 0;
  }

  .eye-logo .iris {
    animation: eye-look 6s ease-in-out infinite;
  }

  @keyframes eye-look {
    0%, 10%   { transform: translate(0, 0); }
    16%, 28%  { transform: translate(-9px, 0); }
    36%, 48%  { transform: translate(9px, 0); }
    56%, 64%  { transform: translate(4px, -5px); }
    72%, 80%  { transform: translate(-4px, 4px); }
    88%, 100% { transform: translate(0, 0); }
  }

  @media (prefers-reduced-motion: reduce) {
    .eye-logo .iris { animation: none; }
  }
`;

export default function EyeLogo() {
  const clipId = `eye-clip-${useId().replace(/:/g, "")}`;

  return (
    <>
      <style>{styles}</style>
      <svg className="eye-logo" viewBox="0 0 64 46" width="56" aria-hidden="true">
        <defs>
          <clipPath id={clipId}>
            <path d={EYE} />
          </clipPath>
        </defs>

        <g clipPath={`url(#${clipId})`}>
          <g className="iris">
            <circle cx="32" cy="23" r="13" fill="#749c59" />
            <circle cx="32" cy="23" r="8" />
            <circle cx="36" cy="19" r="3" fill="white" />
          </g>
        </g>

        <path d={EYE} stroke="currentColor" strokeWidth="4" fill="none" />
      </svg>
    </>
  );
}