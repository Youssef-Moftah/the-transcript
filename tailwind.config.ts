import type { Config } from "tailwindcss";

export default {
  content: ["./app/**/*.{ts,tsx}", "./components/**/*.{ts,tsx}"],
  theme: {
    extend: {
      colors: {
        // Semantic theme tokens (follow light / dark mode across all existing pages)
        paper: "rgb(var(--c-paper) / <alpha-value>)",
        slate9: "rgb(var(--c-ink) / <alpha-value>)",
        slate7: "rgb(var(--c-muted) / <alpha-value>)",
        slate5: "rgb(var(--c-faint) / <alpha-value>)",
        slate3: "rgb(var(--c-line) / <alpha-value>)",
        danger: "rgb(var(--c-danger) / <alpha-value>)",
        ok: "rgb(var(--c-ok) / <alpha-value>)",
        warn: "rgb(var(--c-warn) / <alpha-value>)",
        // Fixed architectural accents (NYT x A24 x Nature)
        gold: "#C28E54",
        night: "#090A0C",
        snow: "#F6F4EF",
        obsidian: "#090A0C",
        platinum: "#C8D0D8",
      },
      fontFamily: {
        sans: ["var(--font-sans)", "Inter", "-apple-system", "sans-serif"],
        serif: ["var(--font-serif)", "Georgia", "Times New Roman", "serif"],
        mono: ["var(--font-mono)", "ui-monospace", "SFMono-Regular", "monospace"],
      },
      fontSize: {
        mega: ["clamp(3.2rem, 8.5vw, 7.6rem)", { lineHeight: "0.92", letterSpacing: "-0.025em" }],
      },
    },
  },
  plugins: [],
} satisfies Config;
