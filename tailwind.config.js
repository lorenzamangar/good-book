const { fontFamily } = require('tailwindcss/defaultTheme')

/** @type {import('tailwindcss').Config} */
module.exports = {
  content: [
    './*.{js,jsx,ts,tsx}',
    './pages/**/*.{js,ts,jsx,tsx,mdx}',
    './components/**/*.{js,ts,jsx,tsx,mdx}',
    './app/**/*.{js,ts,jsx,tsx,mdx}',
    './src/**/*.{js,ts,jsx,tsx,mdx}',
    './context/**/*.{js,jsx,ts,tsx}',
    './hooks/**/*.{js,jsx,ts,tsx}',
    './lib/**/*.{js,jsx,ts,tsx}',
  ],
  theme: {
    extend: {
      colors: {
        'primary-green': '#3D7A5E',
        'light-green': '#E8F5EE',
        'itch-orange': '#F4845F',
        'redness-red': '#E05C5C',
        'dryness-tan': '#C9A87C',
        'good-gold': '#F5C842',
        'dark-text': '#1A1A2E',
        'mid-grey': '#6B7280',
        'light-grey': '#F3F4F6',
        'error-red': '#DC2626',
        'success-green': '#16A34A',
        border: 'hsl(var(--border))',
        input: 'hsl(var(--input))',
        background: 'hsl(var(--background))',
        foreground: 'hsl(var(--foreground))',
        card: 'hsl(var(--card))',
        muted: 'hsl(var(--muted))',
      },
      fontFamily: {
        sans: ['Inter', ...fontFamily.sans],
        serif: ['Playfair Display', ...fontFamily.serif],
      },
      borderRadius: {
        sm: '6px',
        md: '8px',
        lg: '12px',
        xl: '16px',
      },
      boxShadow: {
        card: '0 2px 8px rgba(0, 0, 0, 0.08)',
        modal: '0 8px 32px rgba(0, 0, 0, 0.16)',
      },
      maxWidth: {
        reading: '72rem',
      },
      fontSize: {
        'fluid-sm': 'clamp(0.875rem, 0.82rem + 0.2vw, 1rem)',
        'fluid-base': 'clamp(1rem, 0.92rem + 0.32vw, 1.125rem)',
        'fluid-lg': 'clamp(1.125rem, 1rem + 0.5vw, 1.25rem)',
        'fluid-xl': 'clamp(1.35rem, 1.05rem + 1vw, 1.75rem)',
        'fluid-2xl': 'clamp(1.75rem, 1.15rem + 2vw, 2.5rem)',
        'fluid-3xl': 'clamp(2.4rem, 1.4rem + 3vw, 4rem)',
      },
    },
  },
  plugins: [],
}
