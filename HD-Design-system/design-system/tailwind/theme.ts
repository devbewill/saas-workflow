/**
 * HD Design System - Tailwind Theme Configuration
 *
 * This file defines the complete Tailwind CSS v4 theme for HD.
 * Import this in your tailwind.config.ts or use the CSS variables directly.
 *
 * Color system:
 * - Brand colors: gold (CTA), navy (primary), navy-dark (footer)
 * - Semantic colors: primary, secondary, muted, destructive
 * - Alert colors: error, warning, success, info
 * - UI colors: foreground, background, border, ring
 */

export const hdDesignSystemTheme = {
  extend: {
    colors: {
      // Brand Colors
      "brand-gold": "hsl(43 96% 56%)",
      "brand-gold-light": "hsl(43 96% 72%)",
      "brand-gold-dark": "hsl(43 96% 42%)",
      "brand-navy": "hsl(220 65% 20%)",
      "brand-navy-light": "hsl(220 50% 35%)",
      "brand-navy-dark": "hsl(220 70% 12%)",

      // Semantic Colors
      background: "hsl(var(--background))",
      foreground: "hsl(var(--foreground))",
      card: "hsl(var(--card))",
      "card-foreground": "hsl(var(--card-foreground))",
      popover: "hsl(var(--popover))",
      "popover-foreground": "hsl(var(--popover-foreground))",
      primary: "hsl(var(--primary))",
      "primary-foreground": "hsl(var(--primary-foreground))",
      secondary: "hsl(var(--secondary))",
      "secondary-foreground": "hsl(var(--secondary-foreground))",
      muted: "hsl(var(--muted))",
      "muted-foreground": "hsl(var(--muted-foreground))",
      accent: "hsl(var(--accent))",
      "accent-foreground": "hsl(var(--accent-foreground))",
      destructive: "hsl(var(--destructive))",
      "destructive-foreground": "hsl(var(--destructive-foreground))",
      border: "hsl(var(--border))",
      input: "hsl(var(--input))",
      ring: "hsl(var(--ring))",

      // Alert/Status Colors
      "alert-error": "hsl(var(--alert-error))",
      "alert-warning": "hsl(var(--alert-warning))",
      "alert-success": "hsl(var(--alert-success))",
      "alert-info": "hsl(var(--alert-info))",

      // Sidebar Colors
      sidebar: "hsl(var(--sidebar))",
      "sidebar-foreground": "hsl(var(--sidebar-foreground))",
      "sidebar-primary": "hsl(var(--sidebar-primary))",
      "sidebar-primary-foreground": "hsl(var(--sidebar-primary-foreground))",
      "sidebar-accent": "hsl(var(--sidebar-accent))",
      "sidebar-accent-foreground": "hsl(var(--sidebar-accent-foreground))",
      "sidebar-border": "hsl(var(--sidebar-border))",
      "sidebar-ring": "hsl(var(--sidebar-ring))",

      // Chart Colors
      "chart-1": "hsl(var(--chart-1))",
      "chart-2": "hsl(var(--chart-2))",
      "chart-3": "hsl(var(--chart-3))",
      "chart-4": "hsl(var(--chart-4))",
      "chart-5": "hsl(var(--chart-5))",
    },

    borderRadius: {
      lg: "var(--radius-lg)",
      md: "calc(var(--radius) - 2px)",
      sm: "calc(var(--radius) - 4px)",
      xl: "calc(var(--radius) + 4px)",
      "2xl": "calc(var(--radius) + 8px)",
      "3xl": "calc(var(--radius) + 12px)",
    },

    boxShadow: {
      card: "0 1px 3px 0 rgb(0 0 0 / 0.04), 0 0 0 1px var(--border)",
      elevated: "0 4px 12px -2px hsl(220 65% 12% / 0.06), 0 2px 4px -2px hsl(220 65% 12% / 0.04)",
      prominent: "0 12px 32px -4px hsl(220 65% 12% / 0.08), 0 4px 8px -2px hsl(220 65% 12% / 0.04)",
    },

    animation: {
      "accordion-down": "accordion-down 0.2s ease-out",
      "accordion-up": "accordion-up 0.2s ease-out",
    },

    keyframes: {
      "accordion-down": {
        from: { height: 0 },
        to: { height: "var(--radix-accordion-content-height)" },
      },
      "accordion-up": {
        from: { height: "var(--radix-accordion-content-height)" },
        to: { height: 0 },
      },
    },

    spacing: {
      0: "0px",
      1: "0.25rem",      // 4px
      2: "0.5rem",       // 8px
      3: "0.75rem",      // 12px
      4: "1rem",         // 16px
      6: "1.5rem",       // 24px
      8: "2rem",         // 32px
      10: "2.5rem",      // 40px
      12: "3rem",        // 48px
      16: "4rem",        // 64px
      20: "5rem",        // 80px
      24: "6rem",        // 96px
    },

    fontSize: {
      xs: ["0.75rem", { lineHeight: "1rem" }],        // 12px
      sm: ["0.875rem", { lineHeight: "1.25rem" }],    // 14px
      base: ["1rem", { lineHeight: "1.5rem" }],       // 16px
      lg: ["1.125rem", { lineHeight: "1.75rem" }],    // 18px
      xl: ["1.25rem", { lineHeight: "1.75rem" }],     // 20px
      "2xl": ["1.5rem", { lineHeight: "2rem" }],      // 24px
      "3xl": ["1.875rem", { lineHeight: "2.25rem" }], // 30px
      "4xl": ["2.25rem", { lineHeight: "2.5rem" }],   // 36px
      "5xl": ["3rem", { lineHeight: "1.2" }],         // 48px
    },

    fontFamily: {
      sans: ["Inter", "ui-sans-serif", "system-ui", "sans-serif"],
      mono: ["ui-monospace", "SFMono-Regular", "'SF Mono'", "Menlo", "monospace"],
    },

    fontWeight: {
      normal: "400",
      medium: "500",
      semibold: "600",
      bold: "700",
    },

    lineHeight: {
      none: "1",
      tight: "1.25",
      snug: "1.375",
      normal: "1.5",
      relaxed: "1.625",
      loose: "2",
    },

    letterSpacing: {
      tighter: "-0.05em",
      tight: "-0.025em",
      normal: "0",
      wide: "0.025em",
      wider: "0.05em",
      widest: "0.1em",
    },

    maxWidth: {
      container: "64rem",  // 1024px
      prose: "65ch",
      "screen-sm": "640px",
      "screen-md": "768px",
      "screen-lg": "1024px",
      "screen-xl": "1280px",
      "screen-2xl": "1536px",
    },

    opacity: {
      0: "0",
      5: "0.05",
      10: "0.1",
      20: "0.2",
      25: "0.25",
      30: "0.3",
      40: "0.4",
      50: "0.5",
      60: "0.6",
      70: "0.7",
      75: "0.75",
      80: "0.8",
      90: "0.9",
      95: "0.95",
      100: "1",
    },

    transitionDuration: {
      0: "0ms",
      75: "75ms",
      100: "100ms",
      150: "150ms",
      200: "200ms",
      300: "300ms",
      500: "500ms",
      700: "700ms",
      1000: "1000ms",
    },

    transitionTimingFunction: {
      linear: "linear",
      in: "cubic-bezier(0.4, 0, 1, 1)",
      out: "cubic-bezier(0, 0, 0.2, 1)",
      "in-out": "cubic-bezier(0.4, 0, 0.2, 1)",
      bounce: "cubic-bezier(0.68, -0.55, 0.265, 1.55)",
    },
  },

  // CSS Variables for light/dark modes
  // These should be defined in src/index.css as documented
  // Light mode (default):
  //   --background: hsl(0 0% 100%);
  //   --foreground: hsl(220 65% 12%);
  //   --primary: hsl(218 57% 27%);
  //   --destructive: hsl(0 72% 51%);
  //   etc.
  //
  // Dark mode (.dark class):
  //   --background: hsl(220 25% 8%);
  //   --foreground: hsl(220 14% 92%);
  //   --primary: hsl(43 96% 56%);
  //   --destructive: hsl(0 62% 30%);
  //   etc.
}

/**
 * CSS Custom Properties (Variables)
 *
 * These should be defined in src/index.css:
 *
 * :root {
 *   // Radii
 *   --radius: 0.5rem;
 *   --radius-sm: calc(var(--radius) - 4px);
 *   --radius-md: calc(var(--radius) - 2px);
 *   --radius-lg: var(--radius);
 *   --radius-xl: calc(var(--radius) + 4px);
 *   --radius-2xl: calc(var(--radius) + 8px);
 *   --radius-3xl: calc(var(--radius) + 12px);
 *
 *   // Colors (Light Mode)
 *   --background: hsl(0 0% 100%);
 *   --foreground: hsl(220 65% 12%);
 *   --card: hsl(0 0% 100%);
 *   --card-foreground: hsl(220 65% 12%);
 *   --popover: hsl(0 0% 100%);
 *   --popover-foreground: hsl(220 65% 12%);
 *   --primary: hsl(218 57% 27%);
 *   --primary-foreground: hsl(0 0% 100%);
 *   --secondary: hsl(220 14% 96%);
 *   --secondary-foreground: hsl(220 65% 20%);
 *   --muted: hsl(220 14% 96%);
 *   --muted-foreground: hsl(220 10% 46%);
 *   --accent: hsl(220 14% 96%);
 *   --accent-foreground: hsl(220 65% 12%);
 *   --destructive: hsl(0 72% 51%);
 *   --destructive-foreground: hsl(0 0% 100%);
 *   --border: hsl(220 13% 91%);
 *   --input: hsl(220 13% 91%);
 *   --ring: hsl(220 65% 20%);
 *
 *   // Alert Colors (Light Mode)
 *   --alert-error: hsl(0 72% 51%);
 *   --alert-warning: hsl(43 96% 56%);
 *   --alert-success: hsl(152 60% 40%);
 *   --alert-info: hsl(210 70% 50%);
 *
 *   // Sidebar (Light Mode)
 *   --sidebar: hsl(220 65% 14%);
 *   --sidebar-foreground: hsl(220 14% 85%);
 *   --sidebar-primary: hsl(43 96% 56%);
 *   --sidebar-primary-foreground: hsl(220 65% 12%);
 *   --sidebar-accent: hsl(220 50% 22%);
 *   --sidebar-accent-foreground: hsl(0 0% 100%);
 *   --sidebar-border: hsl(220 50% 20%);
 *   --sidebar-ring: hsl(43 96% 56%);
 *
 *   // Chart Colors (Light Mode)
 *   --chart-1: hsl(220 65% 20%);
 *   --chart-2: hsl(43 96% 56%);
 *   --chart-3: hsl(152 60% 40%);
 *   --chart-4: hsl(210 70% 50%);
 *   --chart-5: hsl(0 72% 51%);
 * }
 *
 * .dark {
 *   // Colors (Dark Mode)
 *   --background: hsl(220 25% 8%);
 *   --foreground: hsl(220 14% 92%);
 *   --card: hsl(220 25% 11%);
 *   --card-foreground: hsl(220 14% 92%);
 *   --popover: hsl(220 25% 11%);
 *   --popover-foreground: hsl(220 14% 92%);
 *   --primary: hsl(43 96% 56%);
 *   --primary-foreground: hsl(220 65% 12%);
 *   --secondary: hsl(220 25% 16%);
 *   --secondary-foreground: hsl(220 14% 85%);
 *   --muted: hsl(220 25% 14%);
 *   --muted-foreground: hsl(220 14% 55%);
 *   --accent: hsl(220 25% 16%);
 *   --accent-foreground: hsl(220 14% 92%);
 *   --destructive: hsl(0 62% 30%);
 *   --destructive-foreground: hsl(0 0% 100%);
 *   --border: hsl(220 25% 18%);
 *   --input: hsl(220 25% 18%);
 *   --ring: hsl(43 96% 56%);
 *
 *   // Alert Colors (Dark Mode)
 *   --chart-1: hsl(43 96% 56%);
 *   --chart-2: hsl(220 50% 55%);
 *   --chart-3: hsl(152 60% 50%);
 *   --chart-4: hsl(210 70% 60%);
 *   --chart-5: hsl(0 72% 60%);
 *
 *   // Sidebar (Dark Mode)
 *   --sidebar: hsl(220 30% 8%);
 *   --sidebar-foreground: hsl(220 14% 80%);
 *   --sidebar-primary: hsl(43 96% 56%);
 *   --sidebar-primary-foreground: hsl(220 65% 12%);
 *   --sidebar-accent: hsl(220 30% 14%);
 *   --sidebar-accent-foreground: hsl(220 14% 92%);
 *   --sidebar-border: hsl(220 25% 14%);
 *   --sidebar-ring: hsl(43 96% 56%);
 * }
 */

export default hdDesignSystemTheme
