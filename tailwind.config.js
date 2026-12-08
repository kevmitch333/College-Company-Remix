/** @type {import('tailwindcss').Config} */
export default {
  content: [
    './index.html',
    './index.tsx',
    './App.tsx',
    './components/**/*.{ts,tsx}',
    './src/**/*.{ts,tsx}',
  ],
  theme: {
    extend: {
      fontFamily: {
        sans: ['"Inter"', '"Helvetica Neue"', 'Arial', 'sans-serif'],
        display: ['"Inter"', '"Helvetica Neue"', 'Arial', 'sans-serif'],
        serif: ['"Tinos"', '"Times New Roman"', 'Times', 'serif'],
        mono: ['"Inter"', '"Helvetica Neue"', 'Arial', 'sans-serif'],
      },
      colors: {
        brand: {
          ink: '#090A0C',
          'ink-2': '#14161B',
          chalk: '#F3EFE6',
          'chalk-2': '#E6E0D3',
          cobalt: '#2B3BFF',
          'cobalt-2': '#1E2BD6',
          tangerine: '#FF5A2C',
          mute: '#9DA0A8',
        },
        surface: 'var(--surface)',
        'surface-raised': 'var(--surface-raised)',
        ink: 'var(--text)',
        'ink-muted': 'var(--text-muted)',
        accent: 'var(--accent)',
        dot: 'var(--dot)',
        rule: 'var(--rule)',
        line: 'var(--line)',
        'line-strong': 'var(--line-strong)',
        field: 'var(--field)',
        'on-signal': 'var(--on-signal)',
        'focus-ring': 'var(--focus-ring)',
      },
      borderRadius: {
        none: '0px',
        pill: '99px',
        panel: '14px',
      },
      transitionTimingFunction: {
        brand: 'cubic-bezier(.2,.7,.1,1)',
      },
    },
  },
  plugins: [],
};
