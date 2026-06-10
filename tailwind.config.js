/** @type {import('tailwindcss').Config} */

export default {
  darkMode: "class",
  content: ["./index.html", "./src/**/*.{js,ts,jsx,tsx}"],
  theme: {
    container: {
      center: true,
    },
    extend: {
      colors: {
        soil: {
          surface: '#8B7355',
          light: '#A0826D',
          dark: '#6B5344',
        },
        sand: {
          DEFAULT: '#C4A35A',
          light: '#D4B87A',
          dark: '#B08B3D',
        },
        fossil: {
          ivory: '#FFFFF0',
          bone: '#F5F5DC',
        },
        bronze: {
          DEFAULT: '#4A7C59',
          light: '#6BA178',
          dark: '#3A6249',
        },
        parchment: {
          DEFAULT: '#F4E4BC',
          dark: '#D4C49C',
        },
      },
      fontFamily: {
        display: ['"Cinzel"', 'serif'],
        body: ['"EB Garamond"', 'serif'],
      },
      animation: {
        'dig-particle': 'digParticle 0.6s ease-out forwards',
        'float-up': 'floatUp 0.8s ease-out forwards',
        'pulse-glow': 'pulseGlow 2s ease-in-out infinite',
        'shake': 'shake 0.4s ease-in-out',
        'scroll-unfold': 'scrollUnfold 0.8s ease-out forwards',
        'dust': 'dust 0.5s ease-out forwards',
        'success-burst': 'successBurst 0.6s ease-out forwards',
      },
      keyframes: {
        digParticle: {
          '0%': { opacity: '1', transform: 'translate(0, 0) scale(1)' },
          '100%': { opacity: '0', transform: 'translate(var(--tx, 20px), var(--ty, -30px)) scale(0.3)' },
        },
        floatUp: {
          '0%': { opacity: '0', transform: 'translateY(20px)' },
          '100%': { opacity: '1', transform: 'translateY(0)' },
        },
        pulseGlow: {
          '0%, 100%': { boxShadow: '0 0 5px rgba(255, 255, 240, 0.3)' },
          '50%': { boxShadow: '0 0 20px rgba(255, 255, 240, 0.8)' },
        },
        shake: {
          '0%, 100%': { transform: 'translateX(0)' },
          '25%': { transform: 'translateX(-5px)' },
          '75%': { transform: 'translateX(5px)' },
        },
        scrollUnfold: {
          '0%': { transform: 'scaleY(0)', opacity: '0' },
          '100%': { transform: 'scaleY(1)', opacity: '1' },
        },
        dust: {
          '0%': { opacity: '0.8', transform: 'translate(0, 0) scale(1)' },
          '100%': { opacity: '0', transform: 'translate(var(--dx, 10px), var(--dy, -20px)) scale(0.2)' },
        },
        successBurst: {
          '0%': { transform: 'scale(1)', opacity: '1' },
          '50%': { transform: 'scale(1.3)', opacity: '0.8' },
          '100%': { transform: 'scale(1)', opacity: '1' },
        },
      },
    },
  },
  plugins: [],
};
