/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,ts,jsx,tsx}'],
  theme: {
    extend: {
      colors: {
        forest: {
          50: '#f0f5f0',
          100: '#d9e8d9',
          200: '#b3d1b3',
          300: '#80b380',
          400: '#4d8f4d',
          500: '#2d6a2d',
          600: '#1f5c1f',
          700: '#164d16',
          800: '#0f3d0f',
          900: '#082e08',
        },
        cream: '#F8F4EE',
        beige: '#EDE8DF',
        gold: '#B8975A',
        'gold-light': '#D4B07A',
        'warm-white': '#FAFAF7',
        'matte-black': '#1A1A18',
        mauve: '#C4A4A0',
        'mauve-light': '#E8D5D3',
        'mauve-dark': '#9E7B78',
        'mauve-bg': '#F2E8E7',
      },
      fontFamily: {
        serif: ['Cormorant Garamond', 'Georgia', 'serif'],
        sans: ['Inter', 'system-ui', 'sans-serif'],
      },
      fontSize: {
        '7xl': ['4.5rem', { lineHeight: '1.05' }],
        '8xl': ['6rem', { lineHeight: '1' }],
        '9xl': ['8rem', { lineHeight: '0.95' }],
      },
      letterSpacing: {
        'luxury': '0.15em',
        'editorial': '0.08em',
      },
      transitionDuration: {
        '400': '400ms',
      },
    },
  },
  plugins: [],
};
