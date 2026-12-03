/** @type {import('tailwindcss').Config} */
module.exports = {
  content: [
    "./app/**/*.{js,jsx}",
    "./components/**/*.{js,jsx}",
    "./data/**/*.{js,jsx}",
  ],
  theme: {
    screens: {
      'xs': '375px',
      'sm': '640px',
      'md': '768px',
      'lg': '1024px',
      'xl': '1280px',
      '2xl': '1536px',
    },
    extend: {
      colors: {
        brand: {
          navy: {
            DEFAULT: '#142B50',
            dark: '#0C1B33',
            light: '#1E3F75',
            deep: '#07101E',
            soft: '#EEF3FA',
          },
          yellow: {
            DEFAULT: '#FACC15',
            hover: '#EAB308',
            light: '#FEF08A',
            dark: '#CA8A04',
            champagne: '#FFFBEB',
          },
          sky: {
            DEFAULT: '#0EA5E9',
            soft: '#E0F2FE',
          },
          light: '#F4F7FB',
          dark: '#0F172A',
          muted: '#526077',
          border: '#DCE4F0',
        },
      },
      fontFamily: {
        sans: ['var(--font-inter)', 'system-ui', '-apple-system', 'BlinkMacSystemFont', '"Segoe UI"', 'Roboto', 'sans-serif'],
        display: ['var(--font-jakarta)', 'var(--font-inter)', 'system-ui', 'sans-serif'],
      },
    },
  },
  plugins: [],
};
