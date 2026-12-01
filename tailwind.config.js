/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,ts,jsx,tsx}'],
  theme: {
    extend: {
      colors: {
        navy: {
          950: '#040814',
          900: '#070d1f',
          850: '#0b142c',
          800: '#0f1b38',
          700: '#17274d'
        },
        cyan: {
          400: '#22d3ee',
          500: '#06b6d4'
        },
        amberOps: {
          400: '#facc15',
          500: '#eab308'
        }
      },
      fontFamily: {
        sans: ['Inter', 'system-ui', '-apple-system', 'BlinkMacSystemFont', 'Segoe UI', 'sans-serif'],
        mono: ['JetBrains Mono', 'Fira Code', 'ui-monospace', 'SFMono-Regular', 'monospace']
      },
      boxShadow: {
        'glow-cyan': '0 0 24px -4px rgba(34, 211, 238, 0.28)',
        'glow-yellow': '0 0 24px -4px rgba(250, 204, 21, 0.25)',
        'panel': '0 12px 40px -10px rgba(2, 6, 23, 0.75)'
      }
    }
  },
  plugins: []
};
