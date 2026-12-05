/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,jsx}'],
  theme: {
    extend: {
      fontFamily: { sans: ['Poppins', 'system-ui', 'sans-serif'] },
      colors: {
        bg: 'var(--bg)', card: 'var(--card)', ink: 'var(--ink)', mute: 'var(--mute)',
        brand: 'var(--brand)', brand2: 'var(--brand2)', sun: 'var(--sun)',
        line: 'var(--line)', soft: 'var(--soft)',
      },
    },
  },
  plugins: [],
}
