/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,ts,jsx,tsx}'],
  theme: {
    extend: {
      colors: {
        background: '#FDFBF7',
        surface: '#F7F4EB',
        primary: '#2C1A11',
        'brand-pastel': '#FEF9E7',
        'brand-pastel-orange': '#FDF2E9',
        accent: '#C0632A',
        'accent-hover': '#A8521F',
        'accent-light': '#F5E6D3',
        border: '#E8E0D0',
      },
      fontFamily: {
        serif: ['"Playfair Display"', 'Georgia', 'serif'],
        sans: ['"Inter"', 'system-ui', 'sans-serif'],
      },
      boxShadow: {
        soft: '0 4px 24px rgba(44, 26, 17, 0.08)',
        modal: '0 -4px 32px rgba(44, 26, 17, 0.12)',
      },
      animation: {
        'bounce-in': 'bounceIn 0.3s ease-out',
        'slide-up': 'slideUp 0.35s ease-out',
        'fade-in': 'fadeIn 0.2s ease-out',
        'shine': 'shine 2.4s ease-in-out infinite',
      },
      keyframes: {
        bounceIn: {
          '0%': { transform: 'scale(0.95)', opacity: '0' },
          '60%': { transform: 'scale(1.02)' },
          '100%': { transform: 'scale(1)', opacity: '1' },
        },
        slideUp: {
          '0%': { transform: 'translateY(100%)', opacity: '0' },
          '100%': { transform: 'translateY(0)', opacity: '1' },
        },
        fadeIn: {
          '0%': { opacity: '0' },
          '100%': { opacity: '1' },
        },
        shine: {
          '0%': { transform: 'translateX(-120%) skewX(-20deg)' },
          '40%, 100%': { transform: 'translateX(220%) skewX(-20deg)' },
        },
      },
    },
  },
  plugins: [],
}
