/** @type {import('tailwindcss').Config} */
module.exports = {
  content: [
    './app/**/*.{js,jsx,ts,tsx}',
    './components/**/*.{js,jsx,ts,tsx}',
  ],
  theme: {
    extend: {
      colors: {
        navy: {
          DEFAULT: '#001B5E',
          dark: '#00164F',
          mid: '#0B1F5C',
          light: '#1E3A75',
        },
        cream: '#F3F0EA',
        offwhite: '#F7F7F4',
        hairline: '#D8D8D8',
        gold: {
          DEFAULT: '#B58A2A',
          light: '#C9A65A',
        },
      },
      fontFamily: {
        sans: [
          '"Noto Sans JP"',
          '"Hiragino Kaku Gothic ProN"',
          '"Hiragino Sans"',
          'Meiryo',
          'sans-serif',
        ],
      },
      letterSpacing: {
        widest2: '0.2em',
      },
      maxWidth: {
        content: '1120px',
      },
      boxShadow: {
        card: '0 2px 16px rgba(0, 27, 94, 0.06)',
        cardHover: '0 8px 32px rgba(0, 27, 94, 0.12)',
      },
    },
  },
  plugins: [],
};
