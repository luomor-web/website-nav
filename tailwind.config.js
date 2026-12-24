/** @type {import('tailwindcss').Config} */
module.exports = {
  content: ['./index.html', './src/**/*.{vue,js,ts}'],
  darkMode: 'class',
  theme: {
    extend: {
      colors: {
        canvas: '#f4f6fa',
        paper: '#ffffff',
        ink: '#17233b',
        brand: '#3157d5',
        'brand-deep': '#2445b5',
        sun: '#f2c94c',
        night: '#111a2e',
        'night-raised': '#19243b',
      },
      fontFamily: {
        sans: ['Noto Sans SC', 'PingFang SC', 'Microsoft YaHei', 'system-ui', 'sans-serif'],
      },
      boxShadow: {
        card: '0 12px 32px rgba(23, 35, 59, 0.06)',
        search: '0 18px 50px rgba(17, 31, 82, 0.22)',
      },
    },
  },
  plugins: [],
}
