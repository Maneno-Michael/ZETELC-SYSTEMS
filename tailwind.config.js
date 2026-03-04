export default {
  content: ["./index.html", "./src/**/*.{js,ts,jsx,tsx}"],
  theme: {
    extend: {
      colors: {
        brand: {
          black: '#0a0a0a',
          navy: '#0d1b2a',
          green: '#22c55e',
          greenHover: '#16a34a',
          card: '#111827',
          cardHover: '#1f2937',
          text: '#f1f5f9',
          muted: '#94a3b8',
        }
      },
      fontFamily: {
        sans: ['Inter', 'sans-serif'],
      }
    },
  },
  plugins: [],
}