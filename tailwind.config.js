/** @type {import('tailwindcss').Config} */
module.exports = {
  content: [
    './app/**/*.{js,ts,jsx,tsx}',
    './components/**/*.{js,ts,jsx,tsx}',
  ],
  theme: {
    extend: {
      fontFamily: {
        display: ['var(--font-display)'],
        body: ['var(--font-body)'],
        mono: ['var(--font-mono)'],
      },
      colors: {
        ink: {
          DEFAULT: '#0A0A0F',
          50: '#F5F5F7',
          100: '#E8E8EF',
          200: '#C8C8D8',
          400: '#8888A0',
          600: '#44445A',
          800: '#1A1A28',
          900: '#0A0A0F',
        },
        signal: {
          blue: '#2563FF',
          teal: '#00C9A7',
          amber: '#F59E0B',
          coral: '#FF4D6D',
          purple: '#7C3AED',
        }
      },
      animation: {
        'fade-up': 'fadeUp 0.5s ease forwards',
        'pulse-slow': 'pulse 3s ease-in-out infinite',
      },
      keyframes: {
        fadeUp: {
          from: { opacity: 0, transform: 'translateY(16px)' },
          to: { opacity: 1, transform: 'translateY(0)' }
        }
      }
    },
  },
  plugins: [],
}
