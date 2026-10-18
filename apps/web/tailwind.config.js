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
          orangeHover: '#E65F00',
          orangeSoft: '#FFF3E8',
          red: '#E53935',
          blue: '#1E63E9',
          blueSoft: '#EEF4FF',
        },
        sidebar: {
          bg: '#121316',
          hover: '#1E2025',
          border: '#262930',
          muted: '#9CA3AF',
        },
        surface: {
          page: '#F7F7F5',
          card: '#FFFFFF',
          subtle: '#F1F2F4',
          border: '#E5E7EB',
        },
        ink: {
          primary: '#141414',
          secondary: '#4B5563',
          muted: '#6B7280',
        },
      },
    },
  },
  plugins: [],
}
