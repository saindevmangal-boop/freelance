/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,jsx}'],
  theme: {
    extend: {
      fontFamily: {
        display: ['"Fraunces"', 'serif'],
        sans: ['"Inter"', 'system-ui', 'sans-serif'],
        mono: ['"IBM Plex Mono"', 'monospace'],
      },
      colors: {
        paper: '#F6F4EE',
        card: '#FFFFFF',
        ink: {
          900: '#1B241E',
          800: '#252F28',
          600: '#4C574E',
          400: '#8A9389',
          200: '#D9DCD3',
          100: '#EAEBE4',
        },
        forest: {
          50: '#EBF2ED',
          100: '#D3E4D8',
          500: '#2F6B4F',
          600: '#255740',
          700: '#1C4331',
        },
        amber: {
          50: '#FBF1DF',
          100: '#F5E1B8',
          500: '#D9932E',
          600: '#B87A22',
        },
        clay: {
          50: '#FBEBE5',
          500: '#C1552F',
          600: '#A5461F',
        },
      },
      boxShadow: {
        card: '0 1px 2px rgba(27, 36, 30, 0.04), 0 1px 12px rgba(27, 36, 30, 0.03)',
      },
    },
  },
  plugins: [],
};