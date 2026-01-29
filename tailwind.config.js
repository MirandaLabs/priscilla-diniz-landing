
/** @type {import('tailwindcss').Config} */
export default {
  content: [
  './index.html',
  './src/**/*.{js,ts,jsx,tsx}'
],
  theme: {
    extend: {
      colors: {
        'millennial-pink': {
          DEFAULT: '#F5C6D0',
          light: '#FFF0F3',
          dark: '#E8A0B0',
        },
        cream: {
          DEFAULT: '#FFF8F0',
          alt: '#FFFAF5',
        },
        'rose-gold': '#B76E79',
        gold: '#D4AF37',
      },
      fontFamily: {
        pinyon: ['"Pinyon Script"', 'cursive'],
        cormorant: ['"Cormorant Garamond"', 'serif'],
        montserrat: ['"Montserrat"', 'sans-serif'],
      },
      backgroundImage: {
        'gradient-radial': 'radial-gradient(var(--tw-gradient-stops))',
      },
      animation: {
        'float': 'float 6s ease-in-out infinite',
        'spin-slow': 'spin 12s linear infinite',
      },
      keyframes: {
        float: {
          '0%, 100%': { transform: 'translateY(0)' },
          '50%': { transform: 'translateY(-20px)' },
        }
      }
    },
  },
  plugins: [],
}
