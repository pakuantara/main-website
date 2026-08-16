import type { Config } from 'tailwindcss';

const config: Config = {
  content: ['./app/**/*.{ts,tsx}', './components/**/*.{ts,tsx}'],
  theme: {
    extend: {
      fontFamily: {
        sans: ['Arial', 'Helvetica', 'sans-serif'],
      },
      colors: {
        brand: '#0000db',
        ink: '#0a0a0a',
      },
      keyframes: {
        gridDrift: { to: { backgroundPosition: '72px 72px' } },
        heroScan: {
          from: { transform: 'translateY(-5vh)' },
          to: { transform: 'translateY(105vh)' },
        },
        marquee: { to: { transform: 'translateX(calc(-25% - 0.5625rem))' } },
        rotateLeft: {
          from: { transform: 'translate(-50%,-50%) rotate(45deg)' },
          to: { transform: 'translate(-50%,-50%) rotate(-315deg)' },
        },
        rotateRight: {
          from: { transform: 'translate(-50%,-50%) rotate(0deg)' },
          to: { transform: 'translate(-50%,-50%) rotate(360deg)' },
        },
      },
      animation: {
        'grid-drift': 'gridDrift 24s linear infinite',
        'hero-scan': 'heroScan 9s linear infinite',
        marquee: 'marquee 26s linear infinite',
        'rotate-left': 'rotateLeft 24s linear infinite',
        'rotate-right': 'rotateRight 18s linear infinite',
      },
    },
  },
  plugins: [],
};

export default config;
