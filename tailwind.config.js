/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,jsx}'],
  theme: {
    extend: {
      colors: {
        // Logo-inspired palette: warm cream, sunset peach, timber brown, and slate roof
        cream: {
          50: '#FDF9F4',
          100: '#FAECDD',
          200: '#F4DAC0',
          300: '#EBC39D',
        },
        peach: {
          100: '#FDE8D3',
          200: '#F9CFA8',
          300: '#F2B279',
          400: '#E69553',
          500: '#D47B38',
        },
        timber: {
          50: '#F7F2EE',
          100: '#EDE2D9',
          200: '#D9C3B2',
          600: '#73472E',
          700: '#5C3622',
          800: '#4A2B1B',
          900: '#321C11',
        },
        slateRoof: {
          600: '#435B6E',
          700: '#334756',
          800: '#263642',
          900: '#1B2730',
        },
      },
      fontFamily: {
        sans: ['"Outfit"', 'system-ui', '-apple-system', 'sans-serif'],
        display: ['"Outfit"', 'system-ui', '-apple-system', 'sans-serif'],
      },
      boxShadow: {
        soft: '0 10px 30px -10px rgba(50, 28, 17, 0.10)',
        card: '0 6px 24px -6px rgba(50, 28, 17, 0.08)',
      },
    },
  },
  plugins: [],
};
