import type { Config } from 'tailwindcss'

const config: Config = {
  content: [
    './app/**/*.{js,ts,jsx,tsx,mdx}',
    './components/**/*.{js,ts,jsx,tsx,mdx}',
    './lib/**/*.{js,ts,jsx,tsx,mdx}',
  ],
  theme: {
    extend: {
      fontFamily: {
        serif: ['var(--font-serif)', 'Georgia', 'serif'],
        sans: ['var(--font-sans)', 'system-ui', 'sans-serif'],
      },
      colors: {
        // Warm linen palette — soft, editorial, not monochrome
        paper:  '#F0ECE5',  // main background
        sand:   '#E6DDD2',  // section block surface
        warm:   '#DDD3C6',  // deeper block for contrast
        ink:    '#1C1714',  // primary text
        mid:    '#6B6259',  // secondary text
        stone:  '#9B9089',  // labels, tertiary
        rule:   '#D5CEC4',  // borders
        accent: '#5C3215',  // brand dark brown — logo, active states, badges
      },
      letterSpacing: {
        editorial: '0.22em',
        label: '0.12em',
      },
      animation: {
        'fade-up': 'fadeUp 0.3s ease both',
      },
      keyframes: {
        fadeUp: {
          '0%':   { opacity: '0', transform: 'translateY(8px)' },
          '100%': { opacity: '1', transform: 'translateY(0)' },
        },
      },
    },
  },
  plugins: [],
}

export default config
