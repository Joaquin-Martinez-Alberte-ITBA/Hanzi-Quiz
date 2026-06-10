# 汉字 Hanzi Quiz

Juego educativo para aprender caracteres chinos (hanzi), pensado para
hispanohablantes que estudian mandarín. Inspirado en la mecánica de
*Flags of the World*.

## Características

- **600 caracteres** con pinyin y significado en español: HSK 1 (150),
  HSK 2 (150) y HSK 3 (300), combinables (HSK 1-2, HSK 1-3).
- **Niveles como pantallas**: en el inicio se elige el nivel (tarjetas
  con estado Completado / En curso) y adentro aparecen sus modos.
- **4 modos de juego**: elegir el carácter desde el pinyin, elegir el
  pinyin desde el carácter, escribir el significado (quiz fácil) y
  escribir el pinyin con tonos (quiz difícil). Contrarreloj y
  drag & drop tienen la estructura lista para implementarse.
- **3 vidas por ronda** con reintentos en la misma pregunta. Al quedarte
  sin vidas podés **salvarte**: ver un video con recompensa (+1 vida) o
  gastar 100 ⭐.
- **Puntos**: +10 por acierto limpio, +5 si costó; son la moneda para
  comprar vidas extra y persisten entre sesiones.
- **Progreso guardado**: la partida se persiste sola (localStorage);
  podés salir y retomarla desde la pantalla del nivel, incluso tras
  cerrar el navegador.
- **Nivel completado**: al terminar una ronda entera el nivel queda
  marcado ✓ y se puede seguir jugando para repasar.
- Pantalla de resultados con porcentaje, puntos ganados, mejor racha y
  lista de caracteres fallados para repasar.
- **Dirección de arte propia**: tema oscuro "tinta y laca" (rojo
  cinabrio, dorado imperial, jade), botones chunky con efecto 3D,
  vidas como corazones, la pregunta como ficha de papel y caligrafía
  china decorativa (Ma Shan Zheng). Diseño responsive (mobile-first).
- **Listo para publicidad sin refactorizar**: `AdSlot` (banners, vacío
  por ahora) y `services/ads.ts` (rewarded video, simulado por ahora)
  son los únicos puntos a completar al integrar AdSense/AdMob.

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
├── config.ts      # reglas: vidas, puntos, costo de rescate, modos
├── data/          # datasets HSK 1-3 hardcodeados + getPool()
├── components/
│   ├── ui/        # LivesDisplay, ProgressBar, HanziCard, AdSlot, PointsBadge
│   └── game/      # un componente por modo + bases + RescuePanel
├── services/      # ads.ts: rewarded video (único punto de integración)
├── store/         # gameStore (ronda, persistida) + progressStore (⭐/niveles)
├── hooks/         # useGameEngine: opciones, vidas, aciertos
├── pages/         # Home (niveles), Level (modos), Game, Results
├── types/         # HanziEntry, GameMode, LevelKey, GameState
└── utils/         # shuffle/distractores y normalización de texto
```
