/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,jsx}'],
  theme: {
    extend: {
      colors: {
        brand: { DEFAULT: '#123C2E', secondary: '#1F5A43', accent: '#A6C98B' },
        mint: '#F1F7EF',
        canvas: '#F8FAF7',
        ink: { DEFAULT: '#202923', muted: '#727C75' },
        line: '#E2E8E1',
      },
      fontFamily: {
        display: ['Fraunces', 'Georgia', 'serif'],
        sans: ['"Hanken Grotesk"', 'system-ui', 'sans-serif'],
      },
      maxWidth: { page: '76rem' },
      boxShadow: { lift: '0 12px 32px -16px rgba(18,60,46,0.28)' },
    },
  },
  plugins: [],
};
