/** @type {import('tailwindcss').Config} */
module.exports = {
  content: [
    "./src/pages/**/*.{js,ts,jsx,tsx,mdx}",
    "./src/components/**/*.{js,ts,jsx,tsx,mdx}",
    "./src/app/**/*.{js,ts,jsx,tsx,mdx}",
  ],
  theme: {
    extend: {
      colors: {
        navy: {
          DEFAULT: '#0B2A5B',
          dark: '#071B3B',
          light: '#143C7D',
        },
        maroon: {
          DEFAULT: '#5A0A0F',
          dark: '#3F060A',
          deep: '#8B1117',
          light: '#A81F24',
        },
        gold: {
          DEFAULT: '#F5B800',
          dark: '#D99B00',
          light: '#FFD033',
        },
        kssem: {
          navy: '#0B2A5B',
          maroon: '#5A0A0F',
          maroonDeep: '#8B1117',
          cardRed: '#A81F24',
          gold: '#F5B800',
          bg: '#F8FAFC',
          card: '#FFFFFF',
          text: '#1E293B',
          muted: '#64748B',
        }
      },
      fontFamily: {
        serif: ['"Playfair Display"', 'Georgia', 'serif'],
        cinzel: ['"Cinzel"', 'serif'],
        sans: ['"Plus Jakarta Sans"', '"Inter"', 'system-ui', 'sans-serif'],
      }
    },
  },
  plugins: [],
};
