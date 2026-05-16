import type { Config } from 'tailwindcss';

const config: Config = {
  darkMode: 'class',
  content: ['./app/**/*.{ts,tsx}', './components/**/*.{ts,tsx}', './lib/**/*.{ts,tsx}'],
  theme: {
    extend: {
      colors: {
        indigo: {
          950: '#17103f',
        },
        slate: {
          950: '#020617',
        },
        amber: {
          450: '#f4b43f',
        },
      },
      boxShadow: {
        glow: '0 24px 80px rgba(79, 70, 229, 0.22)',
        card: '0 20px 60px rgba(15, 23, 42, 0.10)',
      },
      backgroundImage: {
        'hero-grid': 'linear-gradient(rgba(99,102,241,.16) 1px, transparent 1px), linear-gradient(90deg, rgba(99,102,241,.16) 1px, transparent 1px)',
      },
    },
  },
  plugins: [],
};

export default config;
