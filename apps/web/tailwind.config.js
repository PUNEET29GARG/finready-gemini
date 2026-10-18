/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      fontFamily: {
        sans: ['"Plus Jakarta Sans"', 'system-ui', '-apple-system', 'sans-serif'],
      },
      colors: {
        brand: {
          orange: '#FF6A00',
          'orange-hover': '#E65C00',
          'orange-soft': '#FFF3EB',
          red: '#E53935',
          blue: '#0A66C2',
          'blue-soft': '#EEF5FF',
        },
        sidebar: {
          bg: '#121316',
          active: '#1F2229',
          border: '#262930',
        },
        surface: {
          page: '#F8F9FB',
          card: '#FFFFFF',
          muted: '#F1F3F6',
        },
        ink: {
          DEFAULT: '#141414',
          secondary: '#525866',
          muted: '#868C98',
        },
        border: {
          subtle: '#E4E7EC',
        },
      },
    },
  },
  plugins: [],
}
