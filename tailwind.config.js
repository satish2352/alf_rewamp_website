/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,jsx}'],
  theme: {
    container: {
      center: true,
      padding: { DEFAULT: '1.5rem', lg: '2rem' },
      screens: { '2xl': '1280px' },
    },
    extend: {
      colors: {
        // ALF Red — sampled from logo (confirm exact hex with brand file)
        alf: {
          DEFAULT: '#D72A28',
          600: '#B91F1D',
          50: '#FBEAE9',
        },
        charcoal: '#15171C',
        steel: {
          800: '#272A31',
          500: '#5B616E',
          200: '#D6D9DF',
        },
        amber: { brand: '#F5A300' },
        bg: { DEFAULT: '#FFFFFF', muted: '#F5F6F8' },
        ink: '#15171C',
      },
      fontFamily: {
        display: ['"Space Grotesk"', 'Sora', 'system-ui', 'sans-serif'],
        sans: ['Inter', 'system-ui', 'sans-serif'],
      },
      fontSize: {
        hero: ['clamp(2.25rem, 5vw, 3.75rem)', { lineHeight: '1.05', fontWeight: '700' }],
        h2: ['clamp(1.75rem, 3.5vw, 2.5rem)', { lineHeight: '1.15', fontWeight: '700' }],
        h3: ['clamp(1.375rem, 2.5vw, 1.75rem)', { lineHeight: '1.2', fontWeight: '600' }],
      },
      maxWidth: { content: '1280px', bleed: '1440px' },
      boxShadow: {
        card: '0 1px 2px rgba(0,0,0,.06)',
        hover: '0 8px 24px rgba(0,0,0,.10)',
      },
      borderRadius: { md: '12px', lg: '20px' },
      keyframes: {
        'fade-rise': {
          '0%': { opacity: '0', transform: 'translateY(16px)' },
          '100%': { opacity: '1', transform: 'translateY(0)' },
        },
      },
      animation: { 'fade-rise': 'fade-rise .5s ease-out both' },
    },
  },
  plugins: [],
}
