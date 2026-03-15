const { fontFamily } = require('tailwindcss/defaultTheme')

/** @type {import('tailwindcss').Config} */
module.exports = {
  content: [
    './pages/**/*.{js,ts,jsx,tsx,mdx}',
    './components/**/*.{js,ts,jsx,tsx,mdx}',
    './app/**/*.{js,ts,jsx,tsx,mdx}',
    './src/**/*.{js,ts,jsx,tsx,mdx}',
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
    },
  },
  plugins: [],
}