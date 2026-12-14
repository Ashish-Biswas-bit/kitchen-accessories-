module.exports = {
  darkMode: ['class'],
  content: ['./src/**/*.{js,ts,jsx,tsx}'],
  theme: {
    extend: {
      colors: {
        primary: '#112A24',
        cream: '#F4F2EA',
        grayLight: '#F7F7F7',
        primaryText: '#111827',
        secondaryText: '#6B7280',
        discount: '#D97706',
        discount2: '#EA580C',
      },
      fontFamily: {
        sans: ['var(--font-geist-sans)', 'system-ui', 'sans-serif'],
        geo: ['"Plus Jakarta Sans"', 'system-ui', 'sans-serif'],
      },
    },
  },
  plugins: [],
}
