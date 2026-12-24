import type { Config } from 'tailwindcss'

const config: Config = {
  content: [
    './app/**/*.{js,ts,jsx,tsx,mdx}',
    './components/**/*.{js,ts,jsx,tsx,mdx}',
  ],
  theme: {
    extend: {
      colors: {
        'cream': '#FFFFFF', // page background
        'light-accent': '#F5EEE6', // cards and tags
        'coffee': '#5F5348', // buttons, links, company names
        'coffee-dark': '#453B32', // button hover
        'gold': '#D4AF37', // decoration only: too light for text
        'silver': '#B9BDC1', // borders and dividers
        'stone': '#5C5C5C', // secondary text
        'charcoal': '#1C1C1E', // main text
      },
      fontFamily: {
        'sans': ['var(--font-sans)', 'sans-serif'],
        'serif': ['var(--font-serif)', 'Georgia', 'serif'],
      },
    },
  },
  plugins: [],
}
export default config
