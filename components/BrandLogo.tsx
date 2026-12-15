import React from "react";

interface BrandLogoProps {
  variant?: "primary" | "compact" | "monochrome";
  polarity?: "light" | "dark" | "auto";
  size?: "sm" | "md" | "lg";
  showTagline?: boolean;
}

/**
 * Architectural Editorial Brand Mark for THE TRANSCRIPT.
 * Monochrome ink/alabaster typographic axis fused with a minimal transcription fork
 * and restrained burnished-copper active-site accent.
 */
export default function BrandLogo({
  variant = "primary",
  polarity = "auto",
  size = "sm",
  showTagline = false,
}: BrandLogoProps) {
  const px = size === "lg" ? 40 : size === "md" ? 32 : 26;
  const primary =
    polarity === "light" ? "#F2EFE9" : polarity === "dark" ? "#111214" : "currentColor";
  const accent = variant === "monochrome" ? primary : "#C28E54";
  const secondary = variant === "monochrome" ? primary : polarity === "dark" ? "#5A6068" : "#9EA3AB";

  return (
    <span className="inline-flex items-center gap-2.5 select-none leading-none">
      <svg
        width={px}
        height={px}
        viewBox="0 0 44 44"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        aria-hidden="true"
        className="shrink-0"
      >
        <rect
          x="1.25"
          y="1.25"
          width="41.5"
          height="41.5"
          rx="1.5"
          stroke={primary}
          strokeOpacity="0.24"
          strokeWidth="1.2"
        />
        <path d="M11 12H33M22 12V33" stroke={primary} strokeWidth="2" strokeLinecap="square" />
        <path
          d="M13 19C17.5 19 18 23.5 22 23.5C26 23.5 26.5 28 31 28"
          stroke={secondary}
          strokeWidth="1.5"
          strokeLinecap="round"
        />
        <path
          d="M13 28C17.5 28 18 23.5 22 23.5C26 23.5 26.5 19 31 19"
          stroke={accent}
          strokeWidth="1.5"
          strokeLinecap="round"
        />
        <circle cx="22" cy="23.5" r="2.1" fill={primary} />
      </svg>

      {variant !== "compact" && (
        <span className="flex flex-col gap-0.5">
          <span
            className="font-serif tracking-[0.06em] uppercase"
            style={{
              fontSize: size === "lg" ? "1.8rem" : size === "md" ? "1.35rem" : "1.15rem",
              color: primary,
            }}
          >
            THE TRANSCRIPT
          </span>
          {showTagline && (
            <span
              className="font-mono text-[0.6rem] uppercase tracking-[0.16em] opacity-65"
              style={{ color: primary }}
            >
              Where Biology Meets Discovery
            </span>
          )}
        </span>
      )}
    </span>
  );
}
