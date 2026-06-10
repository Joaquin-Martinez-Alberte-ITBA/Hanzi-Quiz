import type { Config } from 'tailwindcss';

export default {
  content: ['./index.html', './src/**/*.{ts,tsx}'],
  theme: {
    extend: {
      colors: {
        // tinta: fondos oscuros con tinte violáceo
        ink: {
          950: '#0F0B14',
          900: '#161021',
          800: '#1F172B',
          700: '#2A2038',
          600: '#382C49',
          500: '#4A3C5E',
        },
        // papel: la ficha del hanzi y textos claros
        paper: {
          DEFAULT: '#F3E8D3',
          dim: '#D8C9A8',
          soft: '#8A7A5C',
          ink: '#241B14',
        },
        // laca roja: acción principal y errores
        crimson: {
          DEFAULT: '#E2483D',
          dark: '#B22F26',
          deep: '#7E1F18',
        },
        // dorado imperial: puntos y progreso
        gold: {
          DEFAULT: '#EFBE52',
          dark: '#C29031',
          deep: '#8A6420',
          pale: '#F8E3AE',
        },
        // jade: aciertos
        jade: {
          DEFAULT: '#34B388',
          dark: '#1F8A66',
          deep: '#14604A',
        },
        azure: {
          DEFAULT: '#4FA3D9',
          deep: '#1F567A',
        },
        violet: {
          DEFAULT: '#9D6BD9',
          deep: '#52307C',
        },
        // alias usados por la lógica de juego
        correct: '#34B388',
        wrong: '#E2483D',
      },
      fontFamily: {
        display: ['Nunito', 'system-ui', 'sans-serif'],
        hanzi: ['"Noto Sans SC"', 'sans-serif'],
        brush: ['"Ma Shan Zheng"', '"Noto Sans SC"', 'cursive'],
      },
      boxShadow: {
        // "bordes" 3D de los botones chunky (no afectan el layout)
        'btn-ink': '0 5px 0 #0B0810',
        'btn-crimson': '0 5px 0 #8E251D',
        'btn-gold': '0 5px 0 #8A6420',
        'btn-jade': '0 5px 0 #14604A',
        'card-paper': '0 6px 0 #CBB793, 0 18px 36px rgba(0, 0, 0, 0.4)',
      },
    },
  },
  plugins: [],
} satisfies Config;
