/** @type {import('tailwindcss').Config} */
export default {
  darkMode: 'class',
  content: ['./index.html', './src/**/*.{js,ts,jsx,tsx}'],
  theme: {
    extend: {
      colors: {
        // Botanical Emerald-Night (used in dark mode & deep surfaces)
        charcoal: {
          DEFAULT: '#10201E',
          deep: '#0B1715',
          soft: '#172C29',
          card: '#142724',
          border: '#274540',
        },
        // Primary complement: Deep Botanical Emerald Teal
        maroon: {
          DEFAULT: '#1A4D46',
          deep: '#113530',
          rich: '#24635A',
          soft: '#337B70',
        },
        // Signature Lilac / Wisteria accent family
        gold: {
          DEFAULT: '#C8B4E6',
          light: '#DDD0F2',
          muted: '#7E64AB',
          dim: '#5D448A',
        },
        // Warm Rose-Champagne culinary micro-accent
        saffron: {
          DEFAULT: '#B87B6C',
          warm: '#D49E90',
          deep: '#94584A',
        },
        // Soft Pearl Lilac neutrals
        ivory: {
          DEFAULT: '#F8F5FC',
          warm: '#EEE8F7',
          muted: '#CFC6DD',
        },
        // High-contrast ink tokens
        ink: {
          DEFAULT: '#162624',
          muted: '#524962',
        },
      },
      fontFamily: {
        display: ['"Fraunces"', '"Noto Sans Devanagari"', '"Noto Sans Telugu"', 'Georgia', 'serif'],
        serif: ['"Newsreader"', '"Noto Sans Devanagari"', '"Noto Sans Telugu"', 'Georgia', 'serif'],
        sans: ['"Plus Jakarta Sans"', '"Noto Sans Devanagari"', '"Noto Sans Telugu"', 'system-ui', '-apple-system', 'sans-serif'],
      },
      boxShadow: {
        royal: '0 22px 54px -20px rgba(20, 52, 47, 0.22), 0 0 0 1px rgba(140, 114, 184, 0.2)',
        gold: '0 12px 30px -10px rgba(26, 77, 70, 0.34)',
        ivory: '0 18px 46px -22px rgba(22, 38, 36, 0.16)',
      },
      backgroundImage: {
        'royal-radial':
          'radial-gradient(ellipse at 72% 18%, rgba(200, 180, 230, 0.42) 0%, rgba(238, 232, 247, 0.96) 52%, #F6F2FB 100%)',
        'gold-sheen':
          'linear-gradient(120deg, #6C5296 0%, #9E83CB 32%, #E1D6F3 52%, #9E83CB 72%, #1A4D46 100%)',
      },
      animation: {
        'float-slow': 'floatSlow 7s ease-in-out infinite',
        'spin-ultra-slow': 'spin 68s linear infinite',
        'spin-thali': 'spin 48s linear infinite',
        'logo-shine': 'logoShine 4.8s ease-in-out infinite',
      },
      keyframes: {
        floatSlow: {
          '0%, 100%': { transform: 'translateY(0px)' },
          '50%': { transform: 'translateY(-10px)' },
        },
        logoShine: {
          '0%, 62%': { transform: 'translateX(-125%) skewX(-20deg)' },
          '100%': { transform: 'translateX(185%) skewX(-20deg)' },
        },
      },
    },
  },
  plugins: [],
};
