import type { Config } from 'tailwindcss';

const config: Config = {
  content: [
    './app/**/*.{js,ts,jsx,tsx,mdx}',
    './components/**/*.{js,ts,jsx,tsx,mdx}'
  ],
  theme: {
    extend: {
      colors: {
        primary: {
          50: '#edf9ff',
          100: '#d6f1ff',
          200: '#ade4ff',
          300: '#75d0ff',
          400: '#34b4ff',
          500: '#0d8fff',
          600: '#0071ff',
          700: '#0059da',
          800: '#0047ad',
          900: '#003d8b',
          950: '#002454'
        }
      }
    }
  },
  plugins: []
};

export default config;
