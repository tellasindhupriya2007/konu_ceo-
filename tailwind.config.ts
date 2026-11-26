import type { Config } from "tailwindcss";

const config: Config = {
  content: [
    "./pages/**/*.{js,ts,jsx,tsx,mdx}",
    "./components/**/*.{js,ts,jsx,tsx,mdx}",
    "./app/**/*.{js,ts,jsx,tsx,mdx}",
  ],
  theme: {
    extend: {
      colors: {
        // Brand
        brand: {
          DEFAULT: "#0F1C3F",   // deep navy — primary text, sidebar
          mid:    "#1E3A5F",   // slightly lighter navy
          soft:   "#2D5282",   // used for active states
        },
        accent: {
          DEFAULT: "#0369A1",  // professional blue — links, highlights
          light:   "#E0F2FE",  // blue tint backgrounds
        },
        // Surfaces
        surface: {
          DEFAULT: "#FFFFFF",
          subtle:  "#F8FAFC",  // page background
          muted:   "#F1F5F9",  // section backgrounds, table rows
          border:  "#E2E8F0",  // all borders
          divider: "#F1F5F9",  // internal dividers
        },
        // Text
        text: {
          primary:   "#0F172A",
          secondary: "#475569",
          tertiary:  "#94A3B8",
          disabled:  "#CBD5E1",
        },
        // RAG — only used for status indicators
        rag: {
          green:    "#15803D",
          greenBg:  "#F0FDF4",
          greenBdr: "#BBF7D0",
          amber:    "#B45309",
          amberBg:  "#FFFBEB",
          amberBdr: "#FDE68A",
          red:      "#B91C1C",
          redBg:    "#FFF1F2",
          redBdr:   "#FECDD3",
          neutral:  "#64748B",
          neutralBg:"#F8FAFC",
        },
      },
      fontFamily: {
        sans: ["Inter", "-apple-system", "BlinkMacSystemFont", "sans-serif"],
        mono: ["JetBrains Mono", "Menlo", "monospace"],
      },
      fontSize: {
        "2xs": ["0.625rem", { lineHeight: "0.875rem" }],  // 10px
      },
      spacing: {
        "18": "4.5rem",
      },
      borderRadius: {
        "sm": "0.25rem",
        DEFAULT: "0.375rem",
        "md": "0.5rem",
        "lg": "0.75rem",
        "xl": "1rem",
      },
      boxShadow: {
        "card":  "0 1px 2px 0 rgb(0 0 0 / 0.05)",
        "panel": "0 1px 3px 0 rgb(0 0 0 / 0.08), 0 1px 2px -1px rgb(0 0 0 / 0.04)",
        "float": "0 4px 16px 0 rgb(0 0 0 / 0.08), 0 1px 4px 0 rgb(0 0 0 / 0.04)",
      },
      keyframes: {
        "fade-in": { from: { opacity: "0", transform: "translateY(4px)" }, to: { opacity: "1", transform: "translateY(0)" } },
        "slide-in": { from: { opacity: "0", transform: "translateX(-8px)" }, to: { opacity: "1", transform: "translateX(0)" } },
      },
      animation: {
        "fade-in":  "fade-in 0.15s ease-out",
        "slide-in": "slide-in 0.2s ease-out",
      },
    },
  },
  plugins: [],
};
export default config;
