/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        bg: 'hsl(225 8% 12%)',
        text: 'hsl(225 10% 95%)',
        accent: 'hsl(280 90% 60%)',
        primary: 'hsl(220 88% 52%)',
        surface: 'hsl(225 7% 16%)',
        'text-secondary': 'hsl(225 5% 70%)',
      },
      borderRadius: {
        'lg': '16px',
        'md': '10px',
        'sm': '6px',
        'xl': '24px',
      },
      boxShadow: {
        'card': '0 4px 12px hsla(0, 0%, 0%, 0.25)',
        'overlay': '0 0 24px hsla(0, 0%, 0%, 0.3)',
      },
      spacing: {
        'lg': '20px',
        'md': '12px',
        'sm': '8px',
        'xl': '32px',
      },
      animation: {
        'fade-in': 'fadeIn 250ms cubic-bezier(0.22, 0.8, 0.36, 1)',
        'slide-up': 'slideUp 400ms cubic-bezier(0.22, 0.8, 0.36, 1)',
      },
      keyframes: {
        fadeIn: {
          '0%': { opacity: '0' },
          '100%': { opacity: '1' },
        },
        slideUp: {
          '0%': { transform: 'translateY(100%)' },
          '100%': { transform: 'translateY(0)' },
        },
      },
    },
  },
  plugins: [],
}