/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  darkMode: 'class',
  theme: {
    extend: {
      colors: {
        background: '#030303',
        foreground: '#ffffff',
        brand: {
          dark: '#080710',
          card: '#0a0a0f',
          glow: 'rgba(99, 102, 241, 0.15)',
          purple: '#8B5CF6',
          violet: '#7C3AED',
          indigo: '#6366F1',
          emerald: '#10B981',
          blue: '#3B82F6',
        },
        zinc: {
          950: '#09090b',
          900: '#18181b',
          800: '#27272a',
          700: '#3f3f46',
        }
      },
      fontFamily: {
        sans: ['Inter', 'Outfit', 'sans-serif'],
      },
      animation: {
        'pulse-slow': 'pulse 8s cubic-bezier(0.4, 0, 0.6, 1) infinite',
        'glow-spin': 'glow-spin 12s linear infinite',
        'fade-in-up': 'fadeInUp 0.6s ease-out forwards',
        'shimmer': 'shimmer 2.5s linear infinite',
      },
      keyframes: {
        'glow-spin': {
          '0%': { transform: 'rotate(0deg) scale(1)' },
          '50%': { transform: 'rotate(180deg) scale(1.1)' },
          '100%': { transform: 'rotate(360deg) scale(1)' },
        },
        fadeInUp: {
          '0%': { opacity: '0', transform: 'translateY(20px)' },
          '100%': { opacity: '1', transform: 'translateY(0)' },
        },
        shimmer: {
          '100%': { transform: 'translateX(100%)' },
        }
      },
      backgroundImage: {
        'grid-pattern': "radial-gradient(circle, rgba(255,255,255,0.05) 1px, transparent 1px)",
        'radial-gradient': 'radial-gradient(circle at center, var(--tw-gradient-stops))',
        'linear-gradient': 'linear-gradient(to bottom, var(--tw-gradient-stops))',
      },
      backgroundSize: {
        'grid-24': '24px 24px',
      }
    },
  },
  plugins: [],
}
