/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,ts,jsx,tsx}'],
  theme: {
    extend: {
      colors: {
        capricorn: {
          navy: '#111111',
          navyDark: '#0a0a0a',
          navyLight: '#2a2a2a',
          amber: '#C9A84C',
          amberLight: '#DFC06A',
        },
      },
      fontFamily: {
        sans: ['Inter', 'system-ui', 'sans-serif'],
      },
    },
  },
  plugins: [],
}

