/** @type {import('tailwindcss').Config} */
module.exports = {
  content: ['./app/**/*.{ts,tsx}', './components/**/*.{ts,tsx}', './data/**/*.{ts,tsx}', './lib/**/*.{ts,tsx}'],
  theme: {
    extend: {
      colors: {
        ink: '#08130F',
        deep: '#10241B',
        forest: '#173F2E',
        emerald: '#2D7956',
        corporate: '#2D7956',
        mint: '#8FE0BC',
        paper: '#F4F7F4',
        charcoal: '#17231C',
        line: '#D8E3DD',
        fog: '#D8E3DD',
        muted: '#5D6B66',
        surface: '#ECF2EE'
      },
      fontFamily: {
        sans: ['var(--font-inter)', 'system-ui', 'sans-serif'],
        display: ['var(--font-space-grotesk)', 'var(--font-inter)', 'sans-serif']
      },
      boxShadow: {
        soft: '0 24px 80px rgba(8, 19, 15, 0.16)',
        card: '0 12px 36px rgba(8, 19, 15, 0.09)',
        glow: '0 24px 90px rgba(45, 121, 86, 0.18)'
      },
      backgroundImage: {
        'hero-grid':
          'linear-gradient(to right, rgba(143, 224, 188, 0.08) 1px, transparent 1px), linear-gradient(to bottom, rgba(143, 224, 188, 0.08) 1px, transparent 1px)',
        'mesh-grid':
          'radial-gradient(circle at 20% 20%, rgba(143, 224, 188, 0.10) 0, transparent 25%), radial-gradient(circle at 80% 10%, rgba(45, 121, 86, 0.14) 0, transparent 24%), radial-gradient(circle at 50% 80%, rgba(8, 19, 15, 0.12) 0, transparent 20%)'
      }
    }
  },
  plugins: []
};
