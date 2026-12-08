/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,jsx}'],
  theme: {
    extend: {
      colors: {
        maroon: {
          DEFAULT: '#4A101C', // Primary – Deep Maroon
          50: '#F7EFEF',
          100: '#EAD5D8',
          200: '#D4A9B0',
          300: '#B87A87',
          400: '#8F4655',
          500: '#6B2A35',
          600: '#4A101C',
          700: '#3B0D16',
          800: '#2E0A11',
          900: '#210710',
          950: '#15050A',
        },
        gold: {
          DEFAULT: '#C6A15B', // Secondary – Champagne Gold
          light: '#D8BC7E',
          pale: '#EBDDBE',
          dark: '#A8843F',
          deep: '#8A6B31',
        },
        ivory: '#FAF7F0', // Background – Warm Ivory
        beige: '#EDE4D5', // Accent – Soft Beige
        charcoal: '#292421', // Text – Dark Charcoal
        whatsapp: '#25D366',
        whatsappDark: '#1EBE5D',
      },
      fontFamily: {
        serif: ['"Playfair Display"', '"Cormorant Garamond"', 'Georgia', 'serif'],
        sans: ['Inter', 'Manrope', 'system-ui', '-apple-system', 'sans-serif'],
      },
      letterSpacing: {
        widest2: '0.28em',
      },
      boxShadow: {
        soft: '0 10px 40px -12px rgba(42, 8, 14, 0.18)',
        card: '0 16px 44px -18px rgba(42, 8, 14, 0.25)',
      },
    },
  },
  plugins: [],
}
