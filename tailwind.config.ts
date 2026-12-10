import type { Config } from 'tailwindcss';

const config: Config = {
  content: ['./app/**/*.{ts,tsx}', './components/**/*.{ts,tsx}', './lib/**/*.{ts,tsx}'],
  theme: {
    extend: {
      colors: {
        base: '#0A0E1D',
        surface: '#10152A',
        raised: '#161C36',
        line: 'rgba(255,255,255,0.10)',
        muted: '#A7AEC6',
        dim: '#7A829D',
        accent: { DEFAULT: '#E11D48', hover: '#F0325C', soft: '#FF5C7A' },
      },
      fontFamily: {
        sans: ['var(--font-sans)', 'system-ui', 'sans-serif'],
      },
      fontSize: {
        'display-xl': ['clamp(2.75rem, 6.2vw, 5.25rem)', { lineHeight: '1.02', letterSpacing: '-0.045em' }],
        'display-lg': ['clamp(2.25rem, 4.8vw, 4rem)', { lineHeight: '1.05', letterSpacing: '-0.04em' }],
        'display-md': ['clamp(1.75rem, 3.2vw, 2.75rem)', { lineHeight: '1.1', letterSpacing: '-0.03em' }],
      },
      maxWidth: { site: '1240px' },
      borderRadius: { panel: '2rem' },
      keyframes: {
        marquee: { from: { transform: 'translateX(0)' }, to: { transform: 'translateX(-50%)' } },
      },
      animation: { marquee: 'marquee 48s linear infinite' },
    },
  },
  plugins: [],
};

export default config;
