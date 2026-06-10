import { StrictMode } from 'react';
import { createRoot } from 'react-dom/client';
import App from './App';
import { useGameStore } from './store/gameStore';
import { useProgressStore } from './store/progressStore';
import './index.css';

if (import.meta.env.DEV) {
  // helpers para inspeccionar el estado desde la consola en desarrollo
  (window as unknown as Record<string, unknown>).__hq = {
    game: useGameStore,
    progress: useProgressStore,
  };
}

createRoot(document.getElementById('root')!).render(
  <StrictMode>
    <App />
  </StrictMode>,
);
