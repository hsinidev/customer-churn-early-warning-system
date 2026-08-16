/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        'bg-base': '#04060a',
        'surface-radar': '#0a0f1c',
        'surface-card': '#121b2f',
        'accent-crimson': '#dc2626',
        'accent-amber': '#f59e0b',
        'accent-emerald': '#10b981',
        'accent-cyan': '#06b6d4',
        'border-radar': '#1d2c4b',
      },
    },
  },
  plugins: [],
}
