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
        pine: {
          50:  '#f0faf4',
          100: '#d9f2e3',
          200: '#b5e4c8',
          300: '#7dcda4',
          400: '#45b07c',
          500: '#22935d',
          600: '#14754a',
          700: '#105d3b',
          800: '#0e4a30',
          900: '#0b3d28',
          950: '#062218',
        },
        gold: {
          300: '#f0d27a',
          400: '#e8c052',
          500: '#d4a017',
          600: '#b8860b',
          700: '#9a6f06',
        },
        cream: {
          50:  '#fefcf7',
          100: '#fdf8ec',
          200: '#faf0d4',
          300: '#f5e3b0',
        },
        earth: {
          100: '#f5ede3',
          200: '#e8d5bc',
          300: '#d4b896',
          400: '#b8916a',
          500: '#8b6543',
        },
      },
      fontFamily: {
        serif: ['"Playfair Display"', 'Georgia', 'serif'],
        sans:  ['"DM Sans"', 'system-ui', 'sans-serif'],
        mono:  ['"JetBrains Mono"', 'monospace'],
      },
      backgroundImage: {
        'hero-pattern': "url('/images/hero-bg.jpg')",
      },
      animation: {
        'fade-in': 'fadeIn 0.8s ease-out forwards',
        'slide-up': 'slideUp 0.6s ease-out forwards',
        'float': 'float 3s ease-in-out infinite',
        'shimmer': 'shimmer 2s linear infinite',
      },
      keyframes: {
        fadeIn: {
          '0%': { opacity: '0' },
          '100%': { opacity: '1' },
        },
        slideUp: {
          '0%': { opacity: '0', transform: 'translateY(30px)' },
          '100%': { opacity: '1', transform: 'translateY(0)' },
        },
        float: {
          '0%, 100%': { transform: 'translateY(0px)' },
          '50%': { transform: 'translateY(-8px)' },
        },
        shimmer: {
          '0%': { backgroundPosition: '-200% 0' },
          '100%': { backgroundPosition: '200% 0' },
        },
      },
    },
  },
  plugins: [],
}
