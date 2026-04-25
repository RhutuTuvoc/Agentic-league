/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,jsx}'],
  theme: {
    extend: {
      colors: {
        pitch: {
          900: '#0d1f17',
          800: '#1a3a2a',
          700: '#1f4d35',
          600: '#2d6b4a',
        },
        gold: {
          400: '#f5c842',
          500: '#f0a500',
          600: '#d4900a',
        },
        powerplay: '#2ecc71',
        'middle-overs': '#f39c12',
        'death-overs': '#e74c3c',
        'net-practice': '#9b59b6',
      },
      fontFamily: {
        scoreboard: ['"Courier New"', 'monospace'],
      },
      animation: {
        'pulse-fast': 'pulse 0.8s cubic-bezier(0.4, 0, 0.6, 1) infinite',
        'bounce-slow': 'bounce 1.5s infinite',
      },
    },
  },
  plugins: [],
}
