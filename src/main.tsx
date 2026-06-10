import { StrictMode } from 'react';
import { createRoot } from 'react-dom/client';
import App from './App';
import { useGameStore } from './store/gameStore';
import { useProgressStore } from './store/progressStore';
import { matchesMeaning, matchesPinyin } from './utils/text';
import './index.css';

if (import.meta.env.DEV) {
  // helpers para inspeccionar el estado desde la consola en desarrollo
  (window as unknown as Record<string, unknown>).__hq = {
    game: useGameStore,
    progress: useProgressStore,
    matchesMeaning,
    matchesPinyin,
  };
}

createRoot(document.getElementById('root')!).render(
  <StrictMode>
    <App />
  </StrictMode>,
);
