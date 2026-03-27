/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{vue,js,ts,jsx,tsx}'],
  theme: {
    extend: {
      colors: {
        // Mentimeter-style dark palette
        menti: {
          dark:    '#12121f',   // slide canvas background
          darker:  '#0d0d1a',   // deepest background
          panel:   '#1a1a2e',   // sidebar / panels
          card:    '#21213a',   // elevated card on dark
          border:  '#2d2d4e',   // subtle borders on dark
          purple:  '#6750a4',   // Mentimeter purple
          violet:  '#7c3aed',   // stronger purple accent
          accent:  '#9333ea',   // bright accent
        },
        primary: {
          50:  '#f5f3ff',
          100: '#ede9fe',
          200: '#ddd6fe',
          300: '#c4b5fd',
          400: '#a78bfa',
          500: '#8b5cf6',
          600: '#7c3aed',
          700: '#6d28d9',
          800: '#5b21b6',
          900: '#4c1d95',
          950: '#2e1065',
        },
      },
      fontFamily: {
        sans: ['Inter', 'system-ui', 'sans-serif'],
      },
      backgroundImage: {
        // Mentimeter-like very dark gradient
        'gradient-primary':  'linear-gradient(135deg, #6d28d9 0%, #4c1d95 100%)',
        'gradient-hero':     'linear-gradient(160deg, #0d0d1a 0%, #1a1033 50%, #12121f 100%)',
        'gradient-slide':    'linear-gradient(160deg, #1a1033 0%, #0d0d1a 100%)',
        'gradient-card':     'linear-gradient(135deg, #21213a 0%, #1a1a2e 100%)',
      },
      boxShadow: {
        card:     '0 4px 6px -1px rgba(0,0,0,.25), 0 2px 4px -1px rgba(0,0,0,.15)',
        'card-dark': '0 8px 32px rgba(0,0,0,.5)',
        glow:     '0 0 20px rgba(124,58,237,.35)',
        'glow-lg':'0 0 40px rgba(124,58,237,.5)',
        'glow-sm':'0 0 10px rgba(124,58,237,.25)',
      },
      animation: {
        'fade-in':    'fadeIn 0.5s ease-in-out',
        'slide-up':   'slideUp 0.4s ease-out',
        'slide-down': 'slideDown 0.4s ease-out',
        'scale-in':   'scaleIn 0.3s ease-out',
        'pulse-slow': 'pulse 3s infinite',
        'spin-slow':  'spin 3s linear infinite',
      },
      keyframes: {
        fadeIn:   { '0%': { opacity: '0' }, '100%': { opacity: '1' } },
        slideUp:  { '0%': { transform: 'translateY(20px)', opacity: '0' }, '100%': { transform: 'translateY(0)', opacity: '1' } },
        slideDown:{ '0%': { transform: 'translateY(-16px)', opacity: '0' }, '100%': { transform: 'translateY(0)', opacity: '1' } },
        scaleIn:  { '0%': { transform: 'scale(0.9)', opacity: '0' }, '100%': { transform: 'scale(1)', opacity: '1' } },
      },
    },
  },
  plugins: [],
};
