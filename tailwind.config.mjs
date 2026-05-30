/** @type {import('tailwindcss').Config} */
export default {
  content: ['./src/**/*.{astro,html,js,jsx,ts,tsx,md,mdx}'],
  theme: {
    extend: {
      colors: {
        cream: {
          50: '#FFFCF8',
          100: '#FFF7F0',
          200: '#FFEFE0',
          300: '#FFE5CC',
        },
        coral: {
          100: '#FFE4E8',
          200: '#FFC9D0',
          300: '#FFA7B3',
          400: '#FF8095',
          500: '#FF6B82',
          600: '#F45770',
        },
        peach: {
          100: '#FFEAD9',
          200: '#FFD2B0',
          300: '#FFB888',
          400: '#FF9C5E',
        },
        mint: {
          100: '#DFF5E9',
          200: '#B8E8D1',
          300: '#8FD9B6',
        },
        butter: {
          100: '#FFF6D1',
          200: '#FFE99A',
          300: '#FFD86B',
        },
        lavender: {
          100: '#EFE4FF',
          200: '#D8C2FF',
        },
        ink: {
          DEFAULT: '#4A3540',
          light: '#7A6470',
          soft: '#A89098',
        },
      },
      fontFamily: {
        display: ['Fredoka', 'system-ui', 'sans-serif'],
        body: ['Quicksand', 'system-ui', 'sans-serif'],
        hand: ['"Caveat"', 'cursive'],
      },
      boxShadow: {
        cute: '0 4px 20px -2px rgba(255, 107, 130, 0.15)',
        cuter: '0 8px 30px -4px rgba(255, 107, 130, 0.25)',
        soft: '0 2px 12px -2px rgba(74, 53, 64, 0.08)',
      },
      borderRadius: {
        '4xl': '2rem',
        '5xl': '2.5rem',
      },
    },
  },
  plugins: [],
};
