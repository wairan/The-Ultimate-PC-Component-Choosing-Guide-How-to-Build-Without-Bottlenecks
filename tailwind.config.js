/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{ts,tsx}'],
  theme: {
    extend: {
      colors: {
        base: {
          900: '#0a0f1a',
          950: '#070b14',
        },
        neon: {
          cyan: '#2fffe7',
          green: '#41ff87',
          red: '#ff4f6d',
        },
      },
      fontFamily: {
        sans: ['Inter', 'system-ui', 'sans-serif'],
        display: ['Space Grotesk', 'system-ui', 'sans-serif'],
        mono: ['JetBrains Mono', 'ui-monospace', 'SFMono-Regular', 'monospace'],
      },
      boxShadow: {
        neon: '0 0 24px rgba(47, 255, 231, 0.35)',
        card: '0 18px 60px rgba(2, 6, 23, 0.6)',
      },
      backgroundImage: {
        'grid-glow': 'radial-gradient(circle at 1px 1px, rgba(47, 255, 231, 0.12) 1px, transparent 0)',
      },
    },
  },
  plugins: [],
}

