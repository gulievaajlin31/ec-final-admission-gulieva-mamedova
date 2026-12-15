// src/App.jsx
// Маршрутизация сайта приёмной комиссии.
// Header и Footer стоят вне <Routes>, поэтому видны на всех страницах,
// а между ними React Router подставляет страницу по текущему адресу.
import { BrowserRouter, Routes, Route } from 'react-router-dom';
import Header from './components/Header';
import Footer from './components/Footer';
import PageTransition from './components/PageTransition';
import ScrollManager from './components/ScrollManager';
import Home from './pages/Home';
import HowToApply from './pages/HowToApply';
import Apply from './pages/Apply';
import Teachers from './pages/Teachers';
import NotFound from './pages/NotFound';

function App() {
  return (
    // basename — та же папка, что и base в vite.config.js (на GitHub Pages сайт лежит не в корне)
    <BrowserRouter basename={import.meta.env.BASE_URL.replace(/\/$/, '')}>
      <ScrollManager />
      <Header />

      <PageTransition>
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/how-to-apply" element={<HowToApply />} />
          <Route path="/apply" element={<Apply />} />
          <Route path="/teachers" element={<Teachers />} />
          {/* "*" — любой адрес, который не совпал с маршрутами выше */}
          <Route path="*" element={<NotFound />} />
        </Routes>
      </PageTransition>

      <Footer />
    </BrowserRouter>
  );
}

export default App;
