import { useEffect, useRef, useState } from 'react';
import { BrowserRouter as Router, Routes, Route, useLocation } from 'react-router-dom';
import Navbar from './components/Navbar';
import Footer from './components/Footer';
import DownloadModal from './components/DownloadModal';
import Landing from './pages/Landing';
import Privacy from './pages/Privacy';
import Terms from './pages/Terms';
import NotFound from './pages/NotFound';

function ScrollManager() {
  const { pathname, hash, key } = useLocation();
  const prevPathnameRef = useRef(pathname);

  useEffect(() => {
    const isSamePath = prevPathnameRef.current === pathname;
    prevPathnameRef.current = pathname;

    if (hash) {
      const targetId = hash.slice(1);
      const timer = setTimeout(() => {
        const element = document.getElementById(targetId);
        if (element) {
          element.scrollIntoView({ behavior: 'smooth' });
        }
      }, 0);
      return () => clearTimeout(timer);
    }

    window.scrollTo({ top: 0, behavior: isSamePath ? 'smooth' : 'instant' });
  }, [pathname, hash, key]);

  return null;
}

function App() {
  const [isDownloadModalOpen, setIsDownloadModalOpen] = useState(false);

  const openDownloadModal = () => setIsDownloadModalOpen(true);
  const closeDownloadModal = () => setIsDownloadModalOpen(false);

  return (
    <Router basename={import.meta.env.BASE_URL}>
      <ScrollManager />
      <div className="flex flex-col min-h-screen bg-slate-50 text-slate-800 font-sans">
        <Navbar onOpenDownload={openDownloadModal} />

        <main className="flex-grow">
          <Routes>
            <Route path="/" element={<Landing onOpenDownload={openDownloadModal} />} />
            <Route path="/politicas-de-privacidad" element={<Privacy />} />
            <Route path="/terminos-y-condiciones" element={<Terms />} />
            <Route path="*" element={<NotFound />} />
          </Routes>
        </main>

        <Footer />

        {isDownloadModalOpen && <DownloadModal onClose={closeDownloadModal} />}
      </div>
    </Router>
  );
}

export default App;
