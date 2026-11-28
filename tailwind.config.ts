import type { Config } from "tailwindcss";

const config: Config = {
  content: [
    "./src/pages/**/*.{js,ts,jsx,tsx,mdx}",
    "./src/components/**/*.{js,ts,jsx,tsx,mdx}",
    "./src/app/**/*.{js,ts,jsx,tsx,mdx}",
    "./src/motion/**/*.{js,ts,jsx,tsx,mdx}",
  ],
  theme: {
    extend: {
      colors: {
        obsidian: {
          DEFAULT: "var(--color-background)",
          deep: "var(--color-background-deep)",
          surface: "var(--color-surface)",
          elevated: "var(--color-surface-elevated)",
          metallic: "var(--color-metallic)",
        },
        electric: {
          DEFAULT: "var(--color-primary)",
          hover: "var(--color-primary-hover)",
        },
        // Design System Mapping (Backwards compatible across existing routes)
        ivory: {
          DEFAULT: "var(--color-background)",
          2: "var(--color-surface)",
        },
        ink: {
          DEFAULT: "var(--color-text-primary)",
        },
        charcoal: {
          DEFAULT: "var(--color-surface)",
          900: "var(--color-background)",
        },
        graphite: {
          DEFAULT: "var(--color-surface-elevated)",
        },
        stone: {
          DEFAULT: "var(--color-text-secondary)",
        },
        gold: {
          DEFAULT: "var(--color-primary)",
          soft: "var(--color-primary-hover)",
          deep: "var(--color-primary)",
        },
        line: {
          DEFAULT: "var(--color-border)",
          dark: "var(--color-border)",
        },
        paper: {
          DEFAULT: "var(--color-background)",
          2: "var(--color-surface)",
        },
        lime: {
          DEFAULT: "var(--color-primary)",
          soft: "var(--color-primary-hover)",
          ink: "var(--color-background-deep)",
        },
        accent: {
          DEFAULT: "var(--color-primary)",
          tint: "var(--color-primary-hover)",
          shade: "var(--color-primary)",
          subtle: "rgba(200, 255, 50, 0.12)",
        },
        surface: {
          base: "var(--color-background)",
          warm: "var(--color-background)",
          muted: "var(--color-surface)",
          dark: "var(--color-background-deep)",
          card: "var(--color-surface)",
          glass: "rgba(11, 11, 11, 0.85)",
        },
      },
      fontFamily: {
        display: ["var(--font-manrope)", "'Space Grotesk'", "-apple-system", "sans-serif"],
        sans: ["var(--font-inter)", "'Inter Variable'", "-apple-system", "BlinkMacSystemFont", "Segoe UI", "sans-serif"],
        grotesk: ["var(--font-space-grotesk)", "var(--font-manrope)", "sans-serif"],
        serif: ["'Instrument Serif'", "Georgia", "serif"],
        mono: ["'JetBrains Mono Variable'", "'JetBrains Mono'", "monospace"],
      },
      fontSize: {
        "fs-hero": "clamp(3rem, 5.8vw, 6.25rem)",
        "fs-h2": "clamp(2.25rem, 4vw, 4rem)",
        "fs-h3": "clamp(1.375rem, 2vw, 1.75rem)",
        "fs-body": "1.0625rem",
        "fs-small": "0.75rem",
      },
      borderRadius: {
        card: "18px",
        modal: "24px",
        pill: "9999px",
      },
      boxShadow: {
        "soft-sm": "0 8px 24px rgba(0, 0, 0, 0.25)",
        "soft-md": "0 12px 32px rgba(0, 0, 0, 0.32)",
        "soft-lg": "0 20px 60px rgba(0, 0, 0, 0.40)",
        "card-dark": "0 8px 24px rgba(0, 0, 0, 0.25), inset 0 1px 0 rgba(255, 255, 255, 0.05)",
        "elevated-dark": "0 20px 60px rgba(0, 0, 0, 0.40), inset 0 1px 0 rgba(255, 255, 255, 0.05)",
        glass: "0 20px 60px rgba(0, 0, 0, 0.40)",
        "lime-glow": "0 8px 28px rgba(200, 255, 50, 0.15)",
        "accent-subtle": "0 0 24px rgba(200, 255, 50, 0.08)",
      },
      transitionTimingFunction: {
        editorial: "cubic-bezier(0.22, 1, 0.36, 1)",
        spring: "cubic-bezier(0.34, 1.56, 0.64, 1)",
      },
      keyframes: {
        "wall-up": {
          to: { transform: "translateY(-50%)" },
        },
        "wall-down": {
          from: { transform: "translateY(-50%)" },
          to: { transform: "translateY(0%)" },
        },
        "spin-slow": {
          "0%": { transform: "rotate(0deg)" },
          "100%": { transform: "rotate(360deg)" },
        },
        marquee: {
          "0%": { transform: "translateX(0%)" },
          "100%": { transform: "translateX(-50%)" },
        },
      },
      animation: {
        "spin-slow": "spin-slow 20s linear infinite",
        marquee: "marquee 25s linear infinite",
      },
    },
  },
  plugins: [],
};

export default config;
