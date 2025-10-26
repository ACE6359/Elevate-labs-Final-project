/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,jsx,ts,tsx}"
  ],
  theme: {
    extend: {
      colors: {
        'primary-grad': '#4f46e5',
        'secondary-grad': '#ec4899',
        'accent-neon': '#00fff7',
        'bg-dark': '#0f0f15',
      },
      boxShadow: {
        'glow': '0 0 20px rgba(79, 70, 229, 0.6), 0 0 40px rgba(236, 72, 153, 0.4)',
        'neon-pulse': '0 0 8px #00fff7, 0 0 20px #00fff7, 0 0 40px #00fff7',
      },
      backdropBlur: {
        xs: '2px',
        sm: '4px',
        md: '8px',
        lg: '12px',
        xl: '20px',
      },
      animation: {
        fadeIn: "fadeIn 1s ease-in forwards",
        spinSlow: "spin 40s linear infinite",
        pulseGlow: "pulseGlow 2s ease-in-out infinite",
        gradientShift: "gradientShift 5s ease infinite",
      },
      keyframes: {
        fadeIn: {
          "0%": { opacity: 0 },
          "100%": { opacity: 1 },
        },
        pulseGlow: {
          "0%, 100%": { boxShadow: '0 0 8px #00fff7, 0 0 20px #00fff7, 0 0 40px #00fff7' },
          "50%": { boxShadow: '0 0 16px #00fff7, 0 0 40px #00fff7, 0 0 80px #00fff7' },
        },
        gradientShift: {
          "0%, 100%": { backgroundPosition: '0% 50%' },
          "50%": { backgroundPosition: '100% 50%' },
        },
      },
      backgroundSize: {
        'gradient-200': '200% 200%',
      },
    },
  },
  plugins: [],
};
