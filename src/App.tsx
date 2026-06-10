import { BrowserRouter, Route, Routes } from 'react-router-dom';
import { Home } from './pages/Home';
import { Level } from './pages/Level';
import { Game } from './pages/Game';
import { Results } from './pages/Results';

export default function App() {
  return (
    <BrowserRouter>
      <div className="min-h-dvh">
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/level/:levelKey" element={<Level />} />
          <Route path="/game" element={<Game />} />
          <Route path="/results" element={<Results />} />
        </Routes>
      </div>
    </BrowserRouter>
  );
}
