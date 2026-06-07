/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      fontFamily: {
        sans: ['DM Sans', 'sans-serif'],
        serif: ['DM Serif Display', 'serif'],
      },
      colors: {
        blue: { DEFAULT: '#2563EB', light: '#1e3a8a', mid: '#3b82f6' },
        accent: { DEFAULT: '#10B981' },
        warn: { DEFAULT: '#F59E0B' },
        crit: { DEFAULT: '#EF4444' },
        surface: '#0D1117',
        card: '#161B22',
        border: '#21262D',
        muted: '#8B949E',
      }
    },
  },
  plugins: [],
}
