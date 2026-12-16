/** @type {import('tailwindcss').Config} */
module.exports = {
  content: ['./src/**/*.{js,jsx}'],
  theme: {
    extend: {
      colors: {
        paper: 'var(--color-paper)',
        surface: 'var(--color-surface)',
        ink: 'var(--color-ink)',
        muted: 'var(--color-muted)',
        subtle: 'var(--color-subtle)',
        line: 'var(--color-line)',
        glass: 'var(--color-glass)',
        bronze: {
          DEFAULT: 'var(--color-bronze)',
          soft: 'var(--color-bronze-soft)',
        },
        night: {
          DEFAULT: 'var(--color-night)',
          surface: 'var(--color-night-surface)',
          muted: 'var(--color-night-muted)',
          line: 'var(--color-night-line)',
          glass: 'var(--color-night-glass)',
        },
      },
      fontFamily: {
        sans: ['Inter', 'system-ui', 'sans-serif'],
        display: ['Manrope', 'Inter', 'system-ui', 'sans-serif'],
      },
      letterSpacing: {
        tightest: '-0.045em',
      },
      spacing: {
        header: 'var(--header-height)',
      },
      boxShadow: {
        card: '0 30px 80px -30px rgb(0 0 0 / 0.25)',
      },
      keyframes: {
        'word-in': {
          from: { opacity: '0', filter: 'blur(10px)', transform: 'translateY(0.25em)' },
          to: { opacity: '1', filter: 'blur(0)', transform: 'none' },
        },
        drift: {
          '0%, 100%': { backgroundPosition: '0% 0%' },
          '50%': { backgroundPosition: '100% 60%' },
        },
      },
      animation: {
        'word-in': 'word-in 800ms ease-out both',
        drift: 'drift 18s ease-in-out infinite',
      },
    },
  },
  plugins: [],
};
