/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./app/**/*.{js,ts,jsx,tsx,mdx}",
    "./components/**/*.{js,ts,jsx,tsx,mdx}",
  ],
  theme: {
    extend: {
      colors: {
        background: "var(--color-background)",
        foreground: "var(--color-foreground)",
        card: {
          DEFAULT: "var(--color-card)",
          foreground: "var(--color-card-foreground)",
        },
        primary: {
          DEFAULT: "var(--color-primary)",
          foreground: "var(--color-primary-foreground)",
        },
        muted: {
          DEFAULT: "var(--color-muted)",
          foreground: "var(--color-muted-foreground)",
        },
        accent: {
          DEFAULT: "var(--color-accent)",
          foreground: "var(--color-accent-foreground)",
        },
        border: "var(--color-border)",
        input: "var(--color-input)",
        sidebar: {
          DEFAULT: "var(--color-sidebar)",
          foreground: "var(--color-sidebar-foreground)",
        },
        avatar: {
          rose: {
            DEFAULT: "var(--color-avatar-rose)",
            foreground: "var(--color-avatar-rose-foreground)",
          },
          sky: {
            DEFAULT: "var(--color-avatar-sky)",
            foreground: "var(--color-avatar-sky-foreground)",
          },
          lilac: {
            DEFAULT: "var(--color-avatar-lilac)",
            foreground: "var(--color-avatar-lilac-foreground)",
          },
          gold: {
            DEFAULT: "var(--color-avatar-gold)",
            foreground: "var(--color-avatar-gold-foreground)",
          },
          mint: {
            DEFAULT: "var(--color-avatar-mint)",
            foreground: "var(--color-avatar-mint-foreground)",
          },
        },
      },
      fontFamily: {
        display: ['Georgia', '"Times New Roman"', 'serif'],
      },
    },
  },
  plugins: [],
};
