/** @type {import('tailwindcss').Config} */
export default {
  content: [
    './index.html',
    './src/**/*.{ts,tsx}',
  ],
  theme: {
    extend: {
      colors: {
        green: {
          800: '#275D38',
          600: '#3E8E41',
          400: '#69B578'
        },
        beige: {
          50: '#FBF6ED',
          100: '#F3EAD8',
          200: '#E7D9BD'
        },
        brown: {
          900: '#3D2F2A',
          700: '#6F5B51',
          500: '#8D7B72'
        }
      },
      fontFamily: {
        serif: ['ui-serif', 'Georgia', 'Cambria', 'Times New Roman', 'Times', 'serif']
      },
      boxShadow: {
        card: '0 10px 15px -3px rgba(0,0,0,0.08), 0 4px 6px -2px rgba(0,0,0,0.05)'
      }
    },
  },
  plugins: [],
}
