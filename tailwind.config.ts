import type { Config } from 'tailwindcss';

export default {
  content: ['./index.html', './src/**/*.{ts,tsx}'],
  theme: {
    extend: {
      fontFamily: {
        sans: ['Geist', 'Inter', 'system-ui', 'sans-serif'],
      },
      colors: {
        ink: 'var(--color-ink)',
        panel: 'var(--color-panel)',
        primary: '#6366F1',
        secondary: '#8B5CF6',
        accent: 'var(--color-accent)',
        muted: 'var(--color-muted)',
        line: 'var(--color-line)',
      },
      borderRadius: {
        brand: '8px',
      },
      textColor: {
        white: 'var(--color-text-strong)',
        'zinc-50': 'var(--color-text-strong)',
        'zinc-200': 'var(--color-text-soft)',
        'zinc-300': 'var(--color-text-soft)',
        'zinc-400': 'var(--color-text-muted)',
        'zinc-950': 'var(--color-page-bg)',
      },
      backgroundColor: {
        white: 'rgb(var(--color-action-rgb) / <alpha-value>)',
        'zinc-50': 'rgb(var(--color-action-rgb) / <alpha-value>)',
        'zinc-200': 'rgb(var(--color-action-hover-rgb) / <alpha-value>)',
      },
      boxShadow: {
        glow: 'var(--shadow-glow)',
        card: 'var(--shadow-card)',
      },
      backgroundImage: {
        'radial-soft': 'radial-gradient(circle at 50% 0%, rgba(99,102,241,0.22), transparent 35%)',
        'brand-gradient': 'linear-gradient(135deg, #6366F1, #8B5CF6 48%, #06B6D4)',
      },
    },
  },
  plugins: [],
} satisfies Config;
