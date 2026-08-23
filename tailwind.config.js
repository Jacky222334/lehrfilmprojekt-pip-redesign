/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,ts,jsx,tsx}'],
  theme: {
    extend: {
      colors: {
        gb: {
          shell: '#8eabca',
          shellDark: '#5d7fa3',
          shellLight: '#b4c9de',
          lcd: '#003057',
          lcdBg: '#b8d4ee',
          lcdBgDark: '#0054A6',
          lcdDim: '#7eb6e0',
          ink: '#003057',
          accent: '#e63946',
          gold: '#f4a261',
        },
      },
      fontFamily: {
        pixel: ['"Press Start 2P"', 'monospace'],
        mono: ['ui-monospace', 'SFMono-Regular', 'Menlo', 'monospace'],
      },
      boxShadow: {
        lcd: 'inset 0 0 0 4px #003057, inset 0 0 0 8px #b8d4ee',
        shell: '0 10px 30px rgba(0,0,0,0.35), 0 2px 0 #5a6570',
      },
      animation: {
        idle: 'idle 1.6s ease-in-out infinite',
        hop: 'hop 0.8s ease-in-out infinite',
        blink: 'blink 2s steps(2) infinite',
        float: 'float 3s ease-in-out infinite',
        pipBounce: 'pipBounce 1.2s ease-in-out infinite',
        bagSwing: 'bagSwing 1.2s ease-in-out infinite',
        stethSway: 'stethSway 1.2s ease-in-out infinite',
      },
      keyframes: {
        idle: {
          '0%, 100%': { transform: 'translateY(0) rotate(-1deg)' },
          '50%': { transform: 'translateY(-3px) rotate(1deg)' },
        },
        hop: {
          '0%, 100%': { transform: 'translateY(0)' },
          '50%': { transform: 'translateY(-6px)' },
        },
        blink: {
          '0%, 90%': { opacity: '1' },
          '95%': { opacity: '0' },
        },
        float: {
          '0%, 100%': { transform: 'translateY(0)' },
          '50%': { transform: 'translateY(-8px)' },
        },
        pipBounce: {
          '0%, 100%': { transform: 'translateY(0) scaleY(1)' },
          '40%': { transform: 'translateY(-8px) scaleY(1.05)' },
          '60%': { transform: 'translateY(-6px) scaleY(0.95)' },
          '80%': { transform: 'translateY(0) scaleY(1.02)' },
        },
        bagSwing: {
          '0%, 100%': { transform: 'rotate(0deg) translateY(0)' },
          '50%': { transform: 'rotate(8deg) translateY(2px)' },
        },
        stethSway: {
          '0%, 100%': { transform: 'rotate(0deg)' },
          '50%': { transform: 'rotate(-3deg)' },
        },
      },
    },
  },
  plugins: [],
};
