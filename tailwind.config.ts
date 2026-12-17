import type { Config } from 'tailwindcss'
import plugin from 'tailwindcss/plugin'

export default {
  content: ['./index.html', './src/**/*.{ts,tsx}'],
  theme: {
    extend: {
      colors: {
        // Tło strony. Kolor jest w index.css (--color-page), żeby zmieniać go w jednym miejscu.
        canvas: 'var(--color-page)',
        surface: '#fbfaf8',
        sunken: '#e4e2db',
        line: { DEFAULT: '#d5d2c8', strong: '#8f8c80' },
        ink: { DEFAULT: '#23281f', muted: '#5b6154' },
        // Akcent: przygaszona zieleń igliwia.
        leaf: {
          50: '#eaf0ea',
          100: '#d5e2d7',
          200: '#b3cbb8',
          400: '#6f9a7c',
          600: '#3f6b4f',
          700: '#325641',
          900: '#1e3528',
        },
        // Statusy: jasne tło + ciemny tekst, kontrast co najmniej 4,5:1.
        low: { DEFAULT: '#b7791f', soft: '#f6e7c4', ink: '#7a4b06' },
        out: { DEFAULT: '#a63d2f', soft: '#f3d9d2', ink: '#8a2e20' },
        info: { DEFAULT: '#4a6a85', soft: '#dce6ec', ink: '#2f5169' },
      },
      fontFamily: {
        sans: ['"Source Sans 3 Variable"', 'Segoe UI', 'system-ui', 'sans-serif'],
        display: ['"Sofia Sans Semi Condensed Variable"', 'Arial Narrow', 'system-ui', 'sans-serif'],
      },
      fontSize: {
        xs: ['0.8125rem', { lineHeight: '1.125rem' }],
        sm: ['0.9375rem', { lineHeight: '1.375rem' }],
        base: ['1rem', { lineHeight: '1.5rem' }],
        lg: ['1.1875rem', { lineHeight: '1.625rem' }],
        xl: ['1.5rem', { lineHeight: '1.875rem' }],
        '2xl': ['2rem', { lineHeight: '2.25rem' }],
        '3xl': ['2.75rem', { lineHeight: '2.875rem' }],
      },
      spacing: {
        sidebar: '15rem',
        'sidebar-collapsed': '4.5rem',
        topbar: '3.75rem',
      },
      borderRadius: {
        control: '0.375rem',
        card: '0.625rem',
      },
      boxShadow: {
        overlay: '0 1.25rem 3rem -0.75rem rgb(30 53 40 / 0.35)',
      },
      maxWidth: {
        page: '90rem',
      },
      keyframes: {
        'loading-bar': {
          '0%': { transform: 'translateX(-100%)' },
          '100%': { transform: 'translateX(300%)' },
        },
      },
      animation: {
        'loading-bar': 'loading-bar 1.1s ease-in-out infinite',
      },
    },
  },
  plugins: [
    plugin(({ addUtilities }) => {
      addUtilities({
        // Sylwetka etykiety szkółkarskiej: ścięte rogi od strony dziurki.
        '.clip-tag': {
          clipPath:
            'polygon(0 0, calc(100% - 0.625rem) 0, 100% 0.625rem, 100% calc(100% - 0.625rem), calc(100% - 0.625rem) 100%, 0 100%)',
        },
      })
    }),
  ],
} satisfies Config
