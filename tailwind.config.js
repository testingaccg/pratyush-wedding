/** @type {import('tailwindcss').Config} */
export default {
  // Gate every hover: variant behind @media (hover: hover) — no sticky hover after a tap on phones
  future: { hoverOnlyWhenSupported: true },
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        ivory: '#FBF6EE',
        cream: '#F2E7D8',
        sindoor: {
          DEFAULT: '#8E141C',
          deep: '#5E0B10',
          bright: '#A81C24',
        },
        terracotta: '#B54E2A',
        kansa: {
          DEFAULT: '#B88A2E',
          light: '#E4C77B',
          muted: '#735316', // AA: 6.1:1 on ivory, 5.4:1 on cream
        },
        indigoNight: '#240B0E',
        ink: '#261718',
      },
      transitionTimingFunction: {
        DEFAULT: 'cubic-bezier(0.23, 1, 0.32, 1)', // strong ease-out
      },
      transitionDuration: {
        DEFAULT: '200ms',
      },
      fontFamily: {
        script: ['"Great Vibes"', 'cursive'],
        serif: ['"Cormorant Garamond"', 'Georgia', 'serif'],
        bengali: ['"Noto Serif Bengali"', 'serif'],
        sans: ['"Manrope"', 'system-ui', 'sans-serif'],
      },
    },
  },
  plugins: [],
}
