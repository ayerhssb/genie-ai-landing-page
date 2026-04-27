/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,jsx,ts,tsx}",
  ],
  theme: {
    extend: {
      fontFamily: {
        display: ['"Fraunces"', 'serif'],
        sans: ['"Inter Tight"', 'system-ui', 'sans-serif'],
        mono: ['"JetBrains Mono"', 'monospace'],
      },
      colors: {
        ink: '#0A0A0B',
        bone: '#F5F1EA',
        accent: '#FF5B2E',
        muted: '#6B6B70',
      },
      letterSpacing: {
        'tightest': '-0.05em',
      }
    },
  },
  plugins: [],
}
