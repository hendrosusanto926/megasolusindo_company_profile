/** @type {import('tailwindcss').Config} */
module.exports = {
  content: ['./app/**/*.{ts,tsx}', './components/**/*.{ts,tsx}', './data/**/*.{ts,tsx}', './lib/**/*.{ts,tsx}'],
  theme: {
    extend: {
      colors: {
        ink: 'rgb(var(--color-ink) / <alpha-value>)',
        deep: 'rgb(var(--color-deep) / <alpha-value>)',
        forest: 'rgb(var(--color-forest) / <alpha-value>)',
        emerald: 'rgb(var(--color-emerald) / <alpha-value>)',
        corporate: 'rgb(var(--color-corporate) / <alpha-value>)',
        mint: 'rgb(var(--color-mint) / <alpha-value>)',
        paper: 'rgb(var(--color-paper) / <alpha-value>)',
        charcoal: 'rgb(var(--color-charcoal) / <alpha-value>)',
        line: 'rgb(var(--color-line) / <alpha-value>)',
        fog: 'rgb(var(--color-fog) / <alpha-value>)',
        muted: 'rgb(var(--color-muted) / <alpha-value>)',
        surface: 'rgb(var(--color-surface) / <alpha-value>)'
      },
      fontFamily: {
        sans: ['var(--font-inter)', 'system-ui', 'sans-serif'],
        display: ['var(--font-space-grotesk)', 'var(--font-inter)', 'sans-serif']
      },
      boxShadow: {
        soft: '0 24px 80px rgba(23, 43, 77, 0.10)',
        card: '0 12px 36px rgba(23, 43, 77, 0.08)',
        glow: '0 24px 90px rgba(242, 140, 40, 0.16)'
      },
      backgroundImage: {
        'hero-grid':
          'linear-gradient(to right, rgb(var(--color-line) / 0.72) 1px, transparent 1px), linear-gradient(to bottom, rgb(var(--color-line) / 0.72) 1px, transparent 1px)',
        'mesh-grid':
          'radial-gradient(circle at 20% 20%, rgb(var(--color-ink) / 0.08) 0, transparent 25%), radial-gradient(circle at 80% 10%, rgb(var(--color-mint) / 0.10) 0, transparent 24%), radial-gradient(circle at 50% 80%, rgb(var(--color-deep) / 0.10) 0, transparent 20%)'
      }
    }
  },
  plugins: []
};
