import type { Config } from "tailwindcss";

/**
 * Design tokens from the approved prototype (rdgovernance-home-v3.html).
 * Do not change these values without a corresponding prototype update.
 */
const config: Config = {
  content: [
    "./app/**/*.{ts,tsx,mdx}",
    "./components/**/*.{ts,tsx}",
    "./content/**/*.mdx",
  ],
  theme: {
    extend: {
      colors: {
        indigo: {
          DEFAULT: "#1E2F55",
          deep: "#162442",
          soft: "#2C4173",
        },
        teal: {
          DEFAULT: "#0B6B5D",
          soft: "#0E8271",
          tint: "#E3F0EE",
        },
        amber: {
          DEFAULT: "#9A5A0B",
          tint: "#F6EDE0",
        },
        paper: "#F6F8FA",
        ink: "#1A2333",
        muted: "#5A6678",
        line: "#DDE3EA",
      },
      fontFamily: {
        heading: ["var(--font-heading)", "system-ui", "sans-serif"],
        body: ["var(--font-body)", "system-ui", "sans-serif"],
        mono: ["var(--font-mono)", "ui-monospace", "monospace"],
      },
      borderRadius: {
        card: "12px",
        pill: "999px",
      },
      spacing: {
        // 8px grid helpers
        "18": "4.5rem",
        "22": "5.5rem",
      },
      maxWidth: {
        wrap: "72rem",
      },
      boxShadow: {
        card: "0 1px 2px rgba(26, 35, 51, 0.06), 0 4px 16px rgba(26, 35, 51, 0.06)",
        "card-hover":
          "0 2px 4px rgba(26, 35, 51, 0.08), 0 12px 28px rgba(26, 35, 51, 0.1)",
      },
      typography: {
        DEFAULT: {
          css: {
            "--tw-prose-body": "#1A2333",
            "--tw-prose-headings": "#1E2F55",
            "--tw-prose-links": "#0B6B5D",
            "--tw-prose-bold": "#1A2333",
            "--tw-prose-quotes": "#1E2F55",
            "--tw-prose-quote-borders": "#0B6B5D",
            "--tw-prose-code": "#9A5A0B",
            maxWidth: "none",
          },
        },
      },
    },
  },
  plugins: [require("@tailwindcss/typography")],
};

export default config;
