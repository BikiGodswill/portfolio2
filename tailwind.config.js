/** @type {import('tailwindcss').Config} */
module.exports = {
  content: [
    "./app/**/*.{js,jsx}",
    "./components/**/*.{js,jsx}",
  ],
  theme: {
    extend: {
      fontFamily: {
        sans: ['Plus Jakarta Sans', 'sans-serif'],
        display: ['Clash Display', 'Plus Jakarta Sans', 'sans-serif'],
        mono: ['JetBrains Mono', 'monospace'],
      },
      colors: {
        'ink': '#0A0A0F',
        'ink-soft': '#12121A',
        'ink-muted': '#1C1C28',
        'surface': '#1E1E2E',
        'surface-soft': '#252535',
        'border': '#2A2A3E',
        'accent': '#6EE7B7',
        'accent-dim': '#34D399',
        'accent-glow': '#10B981',
        'text-primary': '#F0F0FF',
        'text-secondary': '#9898B8',
        'text-muted': '#5C5C7A',
      },
      backgroundImage: {
        'gradient-radial': 'radial-gradient(var(--tw-gradient-stops))',
        'gradient-mesh': 'radial-gradient(at 40% 20%, hsla(159, 75%, 50%, 0.08) 0px, transparent 50%), radial-gradient(at 80% 0%, hsla(220, 75%, 60%, 0.06) 0px, transparent 50%), radial-gradient(at 0% 50%, hsla(159, 75%, 40%, 0.06) 0px, transparent 50%)',
      },
      animation: {
        'float': 'float 6s ease-in-out infinite',
        'pulse-slow': 'pulse 4s cubic-bezier(0.4, 0, 0.6, 1) infinite',
        'spin-slow': 'spin 20s linear infinite',
      },
      keyframes: {
        float: {
          '0%, 100%': { transform: 'translateY(0px)' },
          '50%': { transform: 'translateY(-20px)' },
        },
      },
      boxShadow: {
        'glow': '0 0 40px rgba(110, 231, 183, 0.15)',
        'glow-sm': '0 0 20px rgba(110, 231, 183, 0.1)',
        'card': '0 4px 32px rgba(0, 0, 0, 0.4)',
        'card-hover': '0 8px 48px rgba(0, 0, 0, 0.5)',
      },
    },
  },
  plugins: [],
}
