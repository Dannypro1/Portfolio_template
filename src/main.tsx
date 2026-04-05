import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import { BrowserRouter, Route, Routes } from 'react-router-dom'
import './index.css'
import App from './App.tsx'
import GraphicDesignPage from './pages/GraphicDesignPage.tsx'
if ('serviceWorker' in navigator) {
  window.addEventListener('load', () => {
    navigator.serviceWorker
      .register('/service-worker.js')
      .then(reg => console.log('SW registered', reg))
      .catch(err => console.error('SW error', err));
  });
}
createRoot(document.getElementById('root')!).render(
  <StrictMode>
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<App />} />
        <Route path="/graphic-design" element={<GraphicDesignPage />} />
      </Routes>
    </BrowserRouter>
  </StrictMode>,
)
