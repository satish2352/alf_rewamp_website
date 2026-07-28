import type { Config } from "tailwindcss";

const config: Config = {
  darkMode: ["class"],
  content: [
    "./app/**/*.{ts,tsx}",
    "./components/**/*.{ts,tsx}",
    "./lib/**/*.{ts,tsx}",
  ],
  theme: {
    container: {
      center: true,
      padding: { DEFAULT: "1.25rem", lg: "1.5rem" },
      screens: { "2xl": "1320px" },
    },
    extend: {
      colors: {
        // Shadcn semantic tokens (HSL-driven so they work with dark mode)
        border: "hsl(var(--border))",
        input: "hsl(var(--input))",
        ring: "hsl(var(--ring))",
        background: "hsl(var(--background))",
        foreground: "hsl(var(--foreground))",
        primary: {
          DEFAULT: "hsl(var(--primary))",
          foreground: "hsl(var(--primary-foreground))",
        },
        secondary: {
          DEFAULT: "hsl(var(--secondary))",
          foreground: "hsl(var(--secondary-foreground))",
        },
        muted: {
          DEFAULT: "hsl(var(--muted))",
          foreground: "hsl(var(--muted-foreground))",
        },
        accent: {
          DEFAULT: "hsl(var(--accent))",
          foreground: "hsl(var(--accent-foreground))",
        },
        destructive: {
          DEFAULT: "hsl(var(--destructive))",
          foreground: "hsl(var(--destructive-foreground))",
        },
        card: {
          DEFAULT: "hsl(var(--card))",
          foreground: "hsl(var(--card-foreground))",
        },
        popover: {
          DEFAULT: "hsl(var(--popover))",
          foreground: "hsl(var(--popover-foreground))",
        },
        // ALF brand
        alf: {
          red: "#D71920",
          "red-dark": "#B0141A",
          ink: "#0A0A0A",
          surface: "#F5F5F5",
          border: "#E5E7EB",
          text: "#111827",
          // Warm neutrals for the navigation band
          cream: "#F7F2E8",
          "cream-light": "#FDFBF6",
          "cream-border": "#E8E0D2",
        },
      },
      borderRadius: {
        lg: "var(--radius)",
        md: "calc(var(--radius) - 2px)",
        sm: "calc(var(--radius) - 4px)",
      },
      fontFamily: {
        sans: ["var(--font-inter)", "system-ui", "sans-serif"],
        heading: ["var(--font-manrope)", "system-ui", "sans-serif"],
      },
      fontSize: {
        hero: [
          "clamp(2.5rem, 6vw, 4.5rem)",
          { lineHeight: "1.05", letterSpacing: "-0.035em" },
        ],
        section: [
          "clamp(1.875rem, 4vw, 3rem)",
          { lineHeight: "1.1", letterSpacing: "-0.03em" },
        ],
        sub: ["clamp(1.25rem, 2vw, 1.5rem)", { lineHeight: "1.3" }],
      },
      boxShadow: {
        soft: "0 6px 24px rgba(15, 23, 42, 0.06), 0 2px 4px rgba(15, 23, 42, 0.04)",
        lift: "0 20px 50px rgba(15, 23, 42, 0.12)",
        red: "0 14px 40px rgba(215, 25, 32, 0.28)",
      },
      keyframes: {
        "accordion-down": {
          from: { height: "0" },
          to: { height: "var(--radix-accordion-content-height)" },
        },
        "accordion-up": {
          from: { height: "var(--radix-accordion-content-height)" },
          to: { height: "0" },
        },
        pulse: {
          "0%": { transform: "translateX(-50%) scale(1)", opacity: "0.7" },
          "100%": { transform: "translateX(-50%) scale(3.5)", opacity: "0" },
        },
        "hero-zoom": {
          from: { transform: "scale(1.06)" },
          to: { transform: "scale(1)" },
        },
        // Slow-drifting ambient light blooms (hero atmosphere)
        "alf-float": {
          "0%, 100%": { transform: "translate3d(0, 0, 0) scale(1)" },
          "50%": { transform: "translate3d(2.5rem, -1.75rem, 0) scale(1.12)" },
        },
        "alf-drift": {
          "0%, 100%": { transform: "translate3d(0, 0, 0) scale(1.05)" },
          "50%": { transform: "translate3d(-2rem, 1.25rem, 0) scale(1)" },
        },
        // Seamless logo marquee — the track holds 4 copies, so -50% is 2 copies
        "alf-marquee": {
          from: { transform: "translate3d(0, 0, 0)" },
          to: { transform: "translate3d(-50%, 0, 0)" },
        },
        "alf-marquee-reverse": {
          from: { transform: "translate3d(-50%, 0, 0)" },
          to: { transform: "translate3d(0, 0, 0)" },
        },
        // Light bar that sweeps across the certification row, then rests
        "alf-sheen": {
          "0%": { transform: "translateX(-140%) skewX(-18deg)", opacity: "0" },
          "6%": { opacity: "1" },
          "34%": { opacity: "1" },
          "42%, 100%": {
            transform: "translateX(560%) skewX(-18deg)",
            opacity: "0",
          },
        },
        // Vertical variants for the awards columns
        "alf-marquee-y": {
          from: { transform: "translate3d(0, 0, 0)" },
          to: { transform: "translate3d(0, -50%, 0)" },
        },
        "alf-marquee-y-reverse": {
          from: { transform: "translate3d(0, -50%, 0)" },
          to: { transform: "translate3d(0, 0, 0)" },
        },
        // Travelling spark inside the hero scroll cue rail
        "alf-scroll-cue": {
          "0%": { transform: "translateY(-120%)", opacity: "0" },
          "25%": { opacity: "1" },
          "80%": { opacity: "1" },
          "100%": { transform: "translateY(420%)", opacity: "0" },
        },
      },
      animation: {
        "accordion-down": "accordion-down 0.2s ease-out",
        "accordion-up": "accordion-up 0.2s ease-out",
        pulse: "pulse 2.4s ease-out infinite",
        "hero-zoom": "hero-zoom 18s ease-out forwards",
        "alf-float": "alf-float 16s ease-in-out infinite",
        "alf-drift": "alf-drift 22s ease-in-out infinite",
        "alf-scroll-cue":
          "alf-scroll-cue 2.8s cubic-bezier(0.65, 0, 0.35, 1) infinite",
        "alf-marquee": "alf-marquee 42s linear infinite",
        "alf-marquee-reverse": "alf-marquee-reverse 42s linear infinite",
        "alf-sheen": "alf-sheen 7s cubic-bezier(0.4, 0, 0.2, 1) infinite",
        "alf-marquee-y": "alf-marquee-y 38s linear infinite",
        "alf-marquee-y-reverse": "alf-marquee-y-reverse 38s linear infinite",
      },
    },
  },
  plugins: [require("tailwindcss-animate")],
};

export default config;
