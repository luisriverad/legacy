/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{ts,tsx}'],
  theme: {
    extend: {
      colors: {
        background: 'oklch(0.13 0.005 60)',
        foreground: 'oklch(0.96 0.01 80)',
        muted: 'oklch(0.20 0.006 60)',
        'muted-foreground': 'oklch(0.65 0.015 70)',
        secondary: 'oklch(0.22 0.008 60)',
        accent: 'oklch(0.62 0.20 38)',
        'accent-foreground': 'oklch(0.13 0.005 60)',
        ember: 'oklch(0.52 0.22 28)',
        'ember-foreground': 'oklch(0.96 0.01 80)',
        border: 'oklch(0.28 0.008 60 / 0.6)',
        'brand-ember': '#D7431E',
        'brand-bone': '#ECE6D8',
        'brand-ink': '#14110F',
      },
      fontFamily: {
        display: ['Anton', 'Bebas Neue', 'Inter', 'sans-serif'],
        logo: ['Oswald', 'Anton', 'sans-serif'],
        support: ['Barlow Semi Condensed', 'Inter', 'sans-serif'],
        sans: ['Inter', 'system-ui', 'sans-serif'],
        mono: ['JetBrains Mono', 'monospace'],
      },
    },
  },
  plugins: [],
}
