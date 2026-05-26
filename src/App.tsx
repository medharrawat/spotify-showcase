import { BrowserRouter, Routes, Route, Navigate } from 'react-router-dom';
import NowPlaying from './pages/NowPlaying';
import Top from './pages/Top';

export default function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<NowPlaying />} />
        <Route path="/top" element={<Top />} />
        <Route path="*" element={<Navigate to="/" replace />} />
      </Routes>
    </BrowserRouter>
  );
}
