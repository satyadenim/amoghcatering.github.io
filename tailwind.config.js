/** @type {import('tailwindcss').Config} */
export default {
  darkMode: 'class',
  content: ['./index.html', './src/**/*.{js,ts,jsx,tsx}'],
  theme: {
    extend: {
      colors: {
        // Obsidian Charcoal (#141414)
        charcoal: {
          DEFAULT: '#141414',
          deep: '#0E0D0F',
          soft: '#1D1A1E',
          card: '#19161A',
          border: '#32282C',
        },
        // Velvet Wine / Burgundy (#722F37)
        maroon: {
          DEFAULT: '#722F37',
          deep: '#4D1D23',
          rich: '#8A3B45',
          soft: '#A24B56',
        },
        // Antique Metallic Gold (#D4AF37)
        gold: {
          DEFAULT: '#D4AF37',
          light: '#EDD47F',
          muted: '#A38123',
          dim: '#7A5E12',
        },
        // Warm Spiced Amber accent
        saffron: {
          DEFAULT: '#C78A32',
          warm: '#E4AF5A',
          deep: '#946119',
        },
        // Light Lilac Base Neutrals
        ivory: {
          DEFAULT: '#F5EFFB',
          warm: '#EBE2F6',
          muted: '#D5CAE2',
        },
        // High-contrast ink tokens
        ink: {
          DEFAULT: '#141414',
          muted: '#4B4154',
        },
      },
      fontFamily: {
        display: ['"Fraunces"', '"Noto Sans Devanagari"', '"Noto Sans Telugu"', 'Georgia', 'serif'],
        serif: ['"Newsreader"', '"Noto Sans Devanagari"', '"Noto Sans Telugu"', 'Georgia', 'serif'],
        sans: ['"Plus Jakarta Sans"', '"Noto Sans Devanagari"', '"Noto Sans Telugu"', 'system-ui', '-apple-system', 'sans-serif'],
      },
      boxShadow: {
        royal: '0 24px 58px -20px rgba(20, 20, 20, 0.28), 0 0 0 1px rgba(212, 175, 55, 0.28)',
        gold: '0 12px 30px -10px rgba(114, 47, 55, 0.36), 0 0 0 1px rgba(212, 175, 55, 0.28)',
        ivory: '0 18px 44px -22px rgba(20, 20, 20, 0.2)',
      },
      backgroundImage: {
        'royal-radial':
          'radial-gradient(ellipse at 25% 30%, rgba(212, 175, 55, 0.16) 0%, transparent 52%), radial-gradient(ellipse at 78% 18%, rgba(114, 47, 55, 0.08) 0%, transparent 48%), linear-gradient(158deg, #FAF6FE 0%, #EFE6F9 52%, #E8DCF5 100%)',
        'gold-sheen':
          'linear-gradient(120deg, #9A781F 0%, #D4AF37 35%, #F5E199 52%, #D4AF37 70%, #722F37 100%)',
      },
      animation: {
        'float-slow': 'floatSlow 7s ease-in-out infinite',
        'spin-ultra-slow': 'spin 68s linear infinite',
        'spin-thali': 'spin 48s linear infinite',
        'logo-shine': 'logoShine 4.2s ease-in-out infinite',
      },
      keyframes: {
        floatSlow: {
          '0%, 100%': { transform: 'translateY(0px)' },
          '50%': { transform: 'translateY(-10px)' },
        },
        logoShine: {
          '0%, 58%': { transform: 'translateX(-130%) skewX(-22deg)' },
          '100%': { transform: 'translateX(190%) skewX(-22deg)' },
        },
      },
    },
  },
  plugins: [],
};
