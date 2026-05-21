import type { Config } from 'tailwindcss'

const config: Config = {
  content: ['./app/**/*.{js,ts,jsx,tsx,mdx}'],
  theme: {
    extend: {
      colors: {
        cream: '#FAF8F5',
        blush: '#EAD9CF',
        rose: '#C4907A',
        gold: '#A8865C',
        'gold-light': '#D4B896',
        charcoal: '#1C1918',
        muted: '#7C7268',
        border: '#E5DDD5',
      },
      fontFamily: {
        display: ['var(--font-cormorant)', 'Georgia', 'serif'],
        sans: ['var(--font-jost)', 'system-ui', 'sans-serif'],
      },
    },
  },
  plugins: [],
}
export default config
