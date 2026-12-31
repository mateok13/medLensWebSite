import { useState } from 'react';
import { Link } from 'react-router-dom';
import appIcon from '../assets/app_icon.png';

function Navbar({ onOpenDownload }) {
  const [isOpen, setIsOpen] = useState(false);

  const closeMenu = () => setIsOpen(false);

  return (
    <header className="bg-slate-950/90 backdrop-blur-md text-white sticky top-0 z-40 border-b border-white/10 shadow-lg">
      <div className="max-w-6xl mx-auto px-4 h-16 flex items-center justify-between">
        {/* Logo */}
        <Link to="/" onClick={closeMenu} className="flex items-center gap-2.5 hover:opacity-90 transition">
          <img src={appIcon} alt="MedLens Logo" className="w-9 h-9 object-contain rounded-lg" />
          <span className="font-bold text-xl tracking-tight">
            <span className="text-white">Med</span>
            <span className="bg-gradient-to-r from-blue-400 to-teal-300 bg-clip-text text-transparent">
              Lens
            </span>
          </span>
        </Link>

        {/* Navegación desktop */}
        <nav className="hidden md:flex items-center gap-7 text-sm font-medium">
          <Link to="/" className="text-slate-200 hover:text-white transition">
            Inicio
          </Link>

          <Link to="/#caracteristicas" className="text-slate-300 hover:text-teal-300 transition">
            Características
          </Link>

          <Link to="/#como-funciona" className="text-slate-300 hover:text-teal-300 transition">
            Cómo funciona
          </Link>

          <Link to="/#preguntas" className="text-slate-300 hover:text-teal-300 transition">
            Preguntas
          </Link>

          <button
            type="button"
            onClick={onOpenDownload}
            className="inline-flex items-center gap-2 bg-gradient-to-r from-blue-500 to-teal-400 hover:from-blue-400 hover:to-teal-300 text-slate-950 font-semibold px-5 py-2 rounded-full transition shadow-md shadow-blue-950/40 cursor-pointer"
          >
            Descargar
          </button>
        </nav>

        {/* Botón menú móvil */}
        <button
          type="button"
          onClick={() => setIsOpen(!isOpen)}
          className="md:hidden p-2 rounded-lg text-slate-300 hover:text-white hover:bg-white/10 focus:outline-none transition"
          aria-label="Abrir o cerrar menú de navegación"
          aria-expanded={isOpen}
          aria-controls="mobile-menu"
        >
          <svg className="w-6 h-6" fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24">
            {isOpen ? (
              <path strokeLinecap="round" strokeLinejoin="round" d="M6 18L18 6M6 6l12 12" />
            ) : (
              <path strokeLinecap="round" strokeLinejoin="round" d="M4 6h16M4 12h16M4 18h16" />
            )}
          </svg>
        </button>
      </div>

      {/* Menú desplegable móvil */}
      {isOpen && (
        <div
          id="mobile-menu"
          className="md:hidden bg-slate-950 border-t border-white/10 px-4 pt-3 pb-5 space-y-2"
        >
          <Link
            to="/"
            onClick={closeMenu}
            className="block text-slate-200 hover:text-teal-300 py-2 text-base font-medium transition"
          >
            Inicio
          </Link>
          <Link
            to="/#caracteristicas"
            onClick={closeMenu}
            className="block text-slate-300 hover:text-teal-300 py-2 text-base font-medium transition"
          >
            Características
          </Link>
          <Link
            to="/#como-funciona"
            onClick={closeMenu}
            className="block text-slate-300 hover:text-teal-300 py-2 text-base font-medium transition"
          >
            Cómo funciona
          </Link>
          <Link
            to="/#preguntas"
            onClick={closeMenu}
            className="block text-slate-300 hover:text-teal-300 py-2 text-base font-medium transition"
          >
            Preguntas
          </Link>
          <div className="pt-2">
            <button
              type="button"
              onClick={() => {
                closeMenu();
                onOpenDownload();
              }}
              className="w-full text-center bg-gradient-to-r from-blue-500 to-teal-400 hover:from-blue-400 hover:to-teal-300 text-slate-950 px-5 py-2.5 rounded-full font-semibold transition cursor-pointer"
            >
              Descargar APK
            </button>
          </div>
        </div>
      )}
    </header>
  );
}

export default Navbar;
