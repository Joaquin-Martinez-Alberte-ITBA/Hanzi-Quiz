# 汉字 Hanzi Quiz

Juego educativo para aprender caracteres chinos (hanzi), pensado para
hispanohablantes que estudian mandarín. Inspirado en la mecánica de
*Flags of the World*.

## Características

- **600 caracteres** con pinyin y significado en español: HSK 1 (150),
  HSK 2 (150) y HSK 3 (300), combinables (HSK 1-2, HSK 1-3).
- **4 modos de juego**: elegir el carácter desde el pinyin, elegir el
  pinyin desde el carácter, escribir el significado (quiz fácil) y
  escribir el pinyin con tonos (quiz difícil). Contrarreloj y
  drag & drop tienen la estructura lista para implementarse.
- **3 vidas por ronda**: cada error descuenta una vida y se puede
  reintentar la misma pregunta; al agotarse las vidas se revela la
  respuesta y termina la ronda.
- Pantalla de resultados con porcentaje, mejor racha y lista de
  caracteres fallados para repasar.
- Modo claro/oscuro automático (`prefers-color-scheme`) y diseño
  responsive (mobile-first).
- Componente `AdSlot` vacío, listo para activar Google AdSense sin
  refactorizar.

## Stack

React 18 + Vite + TypeScript · Tailwind CSS · React Router v6 · Zustand

## Desarrollo

```bash
npm install
npm run dev      # servidor de desarrollo
npm run build    # type-check (tsc) + build de producción
npm run preview  # previsualizar el build
```

## Deploy en Vercel

1. Crear el repo en GitHub y pushear `main`.
2. En Vercel: **New Project** → importar el repo. Framework: *Vite*
   (detectado automáticamente; build `vite build`, output `dist`).
3. Cada push a `main` despliega automáticamente. Dominio custom opcional
   desde el dashboard de Vercel.

Como la app usa React Router, agregar un rewrite para SPA si se accede a
rutas directas: Vercel lo maneja con `vercel.json` (ya incluido).

## Estructura

```
src/
├── data/          # datasets HSK 1-3 hardcodeados + getPool()
├── components/
│   ├── ui/        # LivesDisplay, ProgressBar, HanziCard, AdSlot
│   └── game/      # un componente por modo + bases compartidas
├── store/         # gameStore (Zustand): estado global de la ronda
├── hooks/         # useGameEngine: opciones, vidas, aciertos
├── pages/         # Home, Game, Results
├── types/         # HanziEntry, GameMode, LevelKey, GameState
└── utils/         # shuffle/distractores y normalización de texto
```
