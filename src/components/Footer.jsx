import { Link } from 'react-router-dom';
import appIcon from '../assets/app_icon.png';
import { CONTACT_EMAIL } from '../constants/app';

function Footer() {
  return (
    <footer className="bg-slate-950 text-slate-400 py-8 border-t border-white/10">
      <div className="max-w-6xl mx-auto px-4 space-y-6">
        <div className="flex flex-col md:flex-row justify-between items-center gap-6 text-center md:text-left">
          {/* Marca */}
          <div className="space-y-2 max-w-xs">
            <Link to="/" className="inline-flex items-center gap-2 hover:opacity-90 transition">
              <img src={appIcon} alt="MedLens Logo" className="w-7 h-7 object-contain rounded-md" />
              <span className="font-bold text-lg tracking-tight">
                <span className="text-white">Med</span>
                <span className="bg-gradient-to-r from-blue-400 to-teal-300 bg-clip-text text-transparent">
                  Lens
                </span>
              </span>
            </Link>
            <p className="text-xs text-slate-400 leading-relaxed">
              Organizador personal de tratamientos y recordatorios de medicamentos para Android.
            </p>
          </div>

          {/* Enlaces */}
          <div className="flex flex-wrap justify-center items-center gap-x-7 gap-y-3 text-sm font-medium">
            <Link to="/#caracteristicas" className="hover:text-teal-300 transition">
              Características
            </Link>
            <Link to="/#como-funciona" className="hover:text-teal-300 transition">
              Cómo funciona
            </Link>
            <Link to="/politicas-de-privacidad" className="hover:text-teal-300 transition">
              Políticas de Privacidad
            </Link>
            <Link to="/terminos-y-condiciones" className="hover:text-teal-300 transition">
              Términos y Condiciones
            </Link>
            <a
              href={`mailto:${CONTACT_EMAIL}`}
              className="hover:text-teal-300 transition"
            >
              Contacto
            </a>
          </div>
        </div>

        <div className="pt-5 border-t border-white/10 flex flex-col sm:flex-row justify-between items-center gap-3 text-xs">
          <p className="text-slate-400">
            © {new Date().getFullYear()} MedLens. Todos los derechos reservados.
          </p>
          <p className="text-slate-400">
            Desarrollado por <span className="text-white font-semibold">Pwala Tech</span> • Colombia
          </p>
        </div>
      </div>
    </footer>
  );
}

export default Footer;
