/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  darkMode: 'class',
  theme: {
    extend: {
      colors: {
        brand: {
          50: '#fff1f2',
          100: '#ffe4e6',
          200: '#fecdd3',
          300: '#fda4af',
          400: '#fb7185',
          500: '#f43f5e',
          600: '#e11d48', // otakudesu red signature accent
          700: '#be123c',
          800: '#9f1239',
          900: '#881337',
          accent: '#e11d48',
        },
        dark: {
          bg: '#0B0E14',
          surface: '#121721',
          card: '#181F2C',
          hover: '#222A3A',
          border: '#2A3447',
          text: '#E2E8F0',
          muted: '#94A3B8'
        },
        cyanNeon: '#06b6d4',
        amberGold: '#f59e0b'
      },
      fontFamily: {
        sans: ['Plus Jakarta Sans', 'Inter', 'system-ui', 'sans-serif'],
        mono: ['Fira Code', 'monospace']
      },
      boxShadow: {
        'glow-red': '0 0 20px -3px rgba(225, 29, 72, 0.45)',
        'glow-cyan': '0 0 20px -3px rgba(6, 182, 212, 0.45)',
        'card-dark': '0 8px 30px rgba(0, 0, 0, 0.4)'
      }
    },
  },
  plugins: [],
}
