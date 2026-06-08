/** @type {import('tailwindcss').Config} */
export default {
  content: [
    './app/layout.tsx',
    './app/page.tsx',
    './app/rhv-case-study/page.tsx',
    './src/**/*.{js,ts,jsx,tsx,mdx}',
  ],
  theme: {
    extend: {
      boxShadow: {
        'soft-health': '0 26px 70px rgba(38, 67, 98, 0.14)',
        'image-health': '0 24px 60px rgba(21, 75, 112, 0.22)',
      },
      animation: {
        'fade-up': 'fadeUp 760ms ease-out both',
      },
      keyframes: {
        fadeUp: {
          '0%': { opacity: '0', transform: 'translateY(18px)' },
          '100%': { opacity: '1', transform: 'translateY(0)' },
        },
      },
    },
  },
  plugins: [],
};
