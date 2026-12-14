/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,ts,jsx,tsx}'],
  theme: {
    extend: {
      colors: {
        gold: {
          DEFAULT: '#C39E6A',
          light: '#D7B98C',
          pale: '#EFE3CE',
          dark: '#A37E4D',
          deep: '#85653B',
        },
        linen: {
          DEFAULT: '#E8E4D9',
          light: '#F4F1EA',
          dark: '#DAD4C6',
        },
        ivory: {
          DEFAULT: '#FDF9F6',
          warm: '#FAF6F0',
        },
        espresso: {
          DEFAULT: '#2A2520',
          muted: '#5D554C',
          soft: '#7A7167',
        },
        taupe: '#B5A798',
      },
      fontFamily: {
        display: ['"Cormorant Garamond"', 'Georgia', 'serif'],
        brand: ['"Cinzel"', '"Cormorant Garamond"', 'serif'],
        sans: ['"Plus Jakarta Sans"', 'system-ui', 'sans-serif'],
      },
      boxShadow: {
        soft: '0 20px 50px -24px rgba(42, 37, 32, 0.14)',
        gold: '0 14px 32px -12px rgba(195, 158, 106, 0.45)',
        card: '0 10px 30px -15px rgba(42, 37, 32, 0.08)',
      },
    },
  },
  plugins: [],
}
