/** @type {import('tailwindcss').Config} */
export default {
  content: ['./src/**/*.{astro,html,js,jsx,ts,tsx,md,mdx}'],
  theme: {
    extend: {
      colors: {
        canvas: '#FBF8F3',
        surface: '#FFFFFF',
        sunken: '#F4EFE6',
        border: {
          DEFAULT: '#E8E2D5',
          strong: '#D4CCB8',
        },
        ink: {
          DEFAULT: '#1F1B16',
          muted: '#6B655B',
          soft: '#9C958A',
        },
        accent: {
          50: '#FDF6EC',
          100: '#FAE9CC',
          200: '#F2CC85',
          300: '#E5A93D',
          400: '#C9881D',
          500: '#A06614',
          600: '#7A4C0E',
        },
      },
      fontFamily: {
        display: ['Poppins', 'system-ui', 'sans-serif'],
        body: ['Poppins', 'system-ui', 'sans-serif'],
      },
      boxShadow: {
        card: '0 1px 2px rgba(31, 27, 22, 0.04), 0 4px 16px -4px rgba(31, 27, 22, 0.08)',
        pop: '0 2px 4px rgba(31, 27, 22, 0.06), 0 12px 28px -8px rgba(31, 27, 22, 0.12)',
        subtle: '0 1px 2px rgba(31, 27, 22, 0.04)',
      },
      borderRadius: {
        '4xl': '2rem',
      },
    },
  },
  plugins: [],
};
