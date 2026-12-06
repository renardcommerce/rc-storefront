const path = require("path")

module.exports = {
  darkMode: "class",
  presets: [require("@medusajs/ui-preset")],
  content: [
    "./src/app/**/*.{js,ts,jsx,tsx}",
    "./src/pages/**/*.{js,ts,jsx,tsx}",
    "./src/components/**/*.{js,ts,jsx,tsx}",
    "./src/modules/**/*.{js,ts,jsx,tsx}",
    "./node_modules/@medusajs/ui/dist/**/*.{js,jsx,ts,tsx}",
  ],
  theme: {
    extend: {
      transitionProperty: {
        width: "width margin",
        height: "height",
        bg: "background-color",
        display: "display opacity",
        visibility: "visibility",
        padding: "padding-top padding-right padding-bottom padding-left",
      },
      colors: {
        // RC CHOICE-palet: waarden staan in src/styles/tokens.css (één bron).
        // gold alleen decoratief/op donker; gold-ink voor gouden tekst op licht.
        paper: "rgb(var(--rc-paper) / <alpha-value>)",
        bone: "rgb(var(--rc-bone) / <alpha-value>)",
        surface: "rgb(var(--rc-surface) / <alpha-value>)",
        line: "rgb(var(--rc-line) / <alpha-value>)",
        gold: {
          DEFAULT: "rgb(var(--rc-gold) / <alpha-value>)",
          ink: "rgb(var(--rc-gold-ink) / <alpha-value>)",
        },
        ink: "rgb(var(--rc-ink) / <alpha-value>)",
        muted: "rgb(var(--rc-muted) / <alpha-value>)",
        success: {
          DEFAULT: "rgb(var(--rc-success) / <alpha-value>)",
          bg: "rgb(var(--rc-success-bg) / <alpha-value>)",
        },
        danger: {
          DEFAULT: "rgb(var(--rc-danger) / <alpha-value>)",
          bg: "rgb(var(--rc-danger-bg) / <alpha-value>)",
        },
        // Kleine tekst: grey-50/60/70 zijn donkerder gezet voor meer contrast.
        grey: {
          0: "#FFFFFF",
          5: "#F9FAFB",
          10: "#F3F4F6",
          20: "#E5E7EB",
          30: "#D1D5DB",
          40: "#9CA3AF",
          50: "#4B5563",
          60: "#374151",
          70: "#1F2937",
          80: "#1F2937",
          90: "#111827",
        },
      },
      boxShadow: {
        card: "var(--rc-shadow-card)",
        "card-hover": "var(--rc-shadow-card-hover)",
        focus: "var(--rc-focus)",
      },
      borderRadius: {
        none: "0px",
        soft: "2px",
        base: "4px",
        rounded: "8px",
        large: "16px",
        field: "var(--rc-radius-sm)",
        card: "var(--rc-radius)",
        panel: "var(--rc-radius-lg)",
        circle: "9999px",
      },
      maxWidth: {
        "8xl": "100rem",
      },
      screens: {
        "2xsmall": "320px",
        xsmall: "512px",
        small: "1024px",
        medium: "1280px",
        large: "1440px",
        xlarge: "1680px",
        "2xlarge": "1920px",
      },
      fontSize: {
        "3xl": "2rem",
        // RC-typografie (tokens.css); koppen schalen vloeiend 375 → 1440 px
        display: ["var(--rc-text-display)", { lineHeight: "1.05", letterSpacing: "-0.02em", fontWeight: "600" }],
        h1: ["var(--rc-text-h1)", { lineHeight: "1.15", letterSpacing: "-0.015em", fontWeight: "600" }],
        h2: ["var(--rc-text-h2)", { lineHeight: "1.2", letterSpacing: "-0.01em", fontWeight: "600" }],
        h3: ["var(--rc-text-h3)", { lineHeight: "1.35", fontWeight: "600" }],
        body: ["var(--rc-text-body)", { lineHeight: "1.6" }],
        small: ["var(--rc-text-small)", { lineHeight: "1.5" }],
        eyebrow: ["var(--rc-text-eyebrow)", { lineHeight: "1.4", letterSpacing: "0.18em", fontWeight: "600" }],
      },
      spacing: {
        gutter: "var(--rc-gutter)",
        section: "var(--rc-section)",
        tap: "var(--rc-tap)",
      },
      minHeight: {
        tap: "var(--rc-tap)",
      },
      minWidth: {
        tap: "var(--rc-tap)",
      },
      fontFamily: {
        sans: [
          "Montserrat Variable",
          "Montserrat",
          "-apple-system",
          "BlinkMacSystemFont",
          "Segoe UI",
          "Roboto",
          "Helvetica Neue",
          "Ubuntu",
          "sans-serif",
        ],
      },
      keyframes: {
        ring: {
          "0%": { transform: "rotate(0deg)" },
          "100%": { transform: "rotate(360deg)" },
        },
        "fade-in-right": {
          "0%": {
            opacity: "0",
            transform: "translateX(10px)",
          },
          "100%": {
            opacity: "1",
            transform: "translateX(0)",
          },
        },
        "fade-in-top": {
          "0%": {
            opacity: "0",
            transform: "translateY(-10px)",
          },
          "100%": {
            opacity: "1",
            transform: "translateY(0)",
          },
        },
        "fade-out-top": {
          "0%": {
            height: "100%",
          },
          "99%": {
            height: "0",
          },
          "100%": {
            visibility: "hidden",
          },
        },
        "accordion-slide-up": {
          "0%": {
            height: "var(--radix-accordion-content-height)",
            opacity: "1",
          },
          "100%": {
            height: "0",
            opacity: "0",
          },
        },
        "accordion-slide-down": {
          "0%": {
            "min-height": "0",
            "max-height": "0",
            opacity: "0",
          },
          "100%": {
            "min-height": "var(--radix-accordion-content-height)",
            "max-height": "none",
            opacity: "1",
          },
        },
        enter: {
          "0%": { transform: "scale(0.9)", opacity: 0 },
          "100%": { transform: "scale(1)", opacity: 1 },
        },
        leave: {
          "0%": { transform: "scale(1)", opacity: 1 },
          "100%": { transform: "scale(0.9)", opacity: 0 },
        },
        "slide-in": {
          "0%": { transform: "translateY(-100%)" },
          "100%": { transform: "translateY(0)" },
        },
      },
      animation: {
        ring: "ring 2.2s cubic-bezier(0.5, 0, 0.5, 1) infinite",
        "fade-in-right":
          "fade-in-right 0.3s cubic-bezier(0.5, 0, 0.5, 1) forwards",
        "fade-in-top": "fade-in-top 0.2s cubic-bezier(0.5, 0, 0.5, 1) forwards",
        "fade-out-top":
          "fade-out-top 0.2s cubic-bezier(0.5, 0, 0.5, 1) forwards",
        "accordion-open":
          "accordion-slide-down 300ms cubic-bezier(0.87, 0, 0.13, 1) forwards",
        "accordion-close":
          "accordion-slide-up 300ms cubic-bezier(0.87, 0, 0.13, 1) forwards",
        enter: "enter 200ms ease-out",
        "slide-in": "slide-in 1.2s cubic-bezier(.41,.73,.51,1.02)",
        leave: "leave 150ms ease-in forwards",
      },
    },
  },
  plugins: [require("tailwindcss-radix")()],
}
