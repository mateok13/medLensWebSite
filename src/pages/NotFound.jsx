import { Link } from 'react-router-dom';

function NotFound() {
  return (
    <section className="flex items-center justify-center py-24 px-4 bg-slate-50">
      <div className="max-w-md w-full bg-white border border-slate-200 rounded-2xl shadow-sm p-8 text-center space-y-5">
        <span className="inline-block px-3 py-1 rounded-full bg-blue-50 border border-blue-100 text-blue-700 text-xs font-semibold uppercase tracking-wider">
          Error 404
        </span>
        <h1 className="text-3xl font-extrabold text-blue-950 tracking-tight">
          Página no encontrada
        </h1>
        <p className="text-slate-600 text-sm sm:text-base leading-relaxed">
          La dirección que buscas no existe o fue movida. Puedes volver al inicio para conocer MedLens y descargar la aplicación.
        </p>
        <div className="pt-2">
          <Link
            to="/"
            className="inline-flex items-center justify-center gap-2 bg-blue-600 hover:bg-blue-700 text-white font-semibold px-6 py-2.5 rounded-full transition shadow-sm"
          >
            <svg className="w-4 h-4" fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" d="M15 19l-7-7 7-7" />
            </svg>
            Volver al inicio
          </Link>
        </div>
      </div>
    </section>
  );
}

export default NotFound;
