import { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { APK_FILENAME, APK_URL, APP_VERSION } from '../constants/app';

function detectIsIOS() {
  if (typeof navigator === 'undefined') return false;
  const userAgent = navigator.userAgent || '';
  const isIOSDevice = /iPad|iPhone|iPod/.test(userAgent);
  const isIPadOS = navigator.platform === 'MacIntel' && navigator.maxTouchPoints > 1;
  return isIOSDevice || isIPadOS;
}

function DownloadModal({ onClose }) {
  const [accepted, setAccepted] = useState(false);
  const [downloadStarted, setDownloadStarted] = useState(false);
  const isIOS = detectIsIOS();

  useEffect(() => {
    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';

    function handleKeyDown(event) {
      if (event.key === 'Escape') {
        onClose();
      }
    }

    document.addEventListener('keydown', handleKeyDown);
    return () => {
      document.body.style.overflow = previousOverflow;
      document.removeEventListener('keydown', handleKeyDown);
    };
  }, [onClose]);

  const canDownload = accepted && !isIOS;

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-950/75 backdrop-blur-sm"
      role="dialog"
      aria-modal="true"
      aria-labelledby="download-modal-title"
      onClick={onClose}
    >
      <div
        className="w-full max-w-lg bg-white rounded-2xl shadow-2xl border border-slate-200 overflow-hidden max-h-[92vh] flex flex-col"
        onClick={(event) => event.stopPropagation()}
      >
        {/* Encabezado */}
        <div className="bg-gradient-to-r from-slate-950 via-blue-900 to-slate-950 text-white px-6 py-5 flex items-start justify-between gap-4">
          <div className="space-y-1">
            <div className="flex flex-wrap items-center gap-2">
              <h2 id="download-modal-title" className="text-xl font-bold tracking-tight">
                Antes de descargar MedLens
              </h2>
              <span className="text-xs font-medium px-2.5 py-0.5 rounded-full bg-white/10 border border-white/15 text-blue-200">
                Android (.apk) • {APP_VERSION}
              </span>
            </div>
            <p className="text-sm text-slate-300">
              Revisa este resumen breve sobre el uso, privacidad y alcance de la app.
            </p>
          </div>

          <button
            type="button"
            onClick={onClose}
            aria-label="Cerrar ventana de descarga"
            className="p-1.5 rounded-lg text-slate-300 hover:text-white hover:bg-white/10 transition flex-shrink-0 cursor-pointer"
          >
            <svg className="w-5 h-5" fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" d="M6 18L18 6M6 6l12 12" />
            </svg>
          </button>
        </div>

        {/* Cuerpo */}
        <div className="p-6 space-y-5 overflow-y-auto text-sm text-slate-700 leading-relaxed">
          {isIOS && (
            <div className="bg-amber-50 border border-amber-200 rounded-xl p-4 flex gap-3 text-amber-950">
              <svg className="w-5 h-5 text-amber-600 flex-shrink-0 mt-0.5" fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" d="M12 9v3.75m9-.75a9 9 0 11-18 0 9 9 0 0118 0zm-9 3.75h.008v.008H12v-.008z" />
              </svg>
              <div className="space-y-1">
                <p className="font-semibold">Disponible solo para Android</p>
                <p className="text-xs sm:text-sm text-amber-900">
                  Parece que nos visitas desde iPhone o iPad. El instalador <span className="font-mono">{APK_FILENAME}</span> no es compatible con iOS; ábrelo desde un dispositivo Android para instalarla.
                </p>
              </div>
            </div>
          )}

          {/* Resumen de condiciones */}
          <ul className="space-y-3">
            <li className="flex gap-3">
              <span className="w-8 h-8 rounded-lg bg-blue-50 border border-blue-100 text-blue-600 flex items-center justify-center flex-shrink-0 mt-0.5">
                <svg className="w-4 h-4" fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" d="M8 7V3m8 4V3m-9 8h10M5 21h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v12a2 2 0 002 2z" />
                </svg>
              </span>
              <div>
                <p className="font-semibold text-slate-900">Herramienta de organización, no consejo médico</p>
                <p className="text-slate-600">
                  MedLens funciona como un calendario/organizador personal que automatiza la extracción de medicamentos y crea recordatorios. No diagnostica, no recomienda medicamentos ni sustituye a un profesional de la salud.
                </p>
              </div>
            </li>

            <li className="flex gap-3">
              <span className="w-8 h-8 rounded-lg bg-blue-50 border border-blue-100 text-blue-600 flex items-center justify-center flex-shrink-0 mt-0.5">
                <svg className="w-4 h-4" fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z" />
                </svg>
              </span>
              <div>
                <p className="font-semibold text-slate-900">Verifica siempre los datos escaneados</p>
                <p className="text-slate-600">
                  La lectura automática mediante IA puede cometer errores. Debes revisar y confirmar cada medicamento, dosis y fecha frente a la receta original.
                </p>
              </div>
            </li>

            <li className="flex gap-3">
              <span className="w-8 h-8 rounded-lg bg-blue-50 border border-blue-100 text-blue-600 flex items-center justify-center flex-shrink-0 mt-0.5">
                <svg className="w-4 h-4" fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" d="M12 15v2m-6 4h12a2 2 0 002-2v-6a2 2 0 00-2-2H6a2 2 0 00-2 2v6a2 2 0 002 2zm10-10V7a4 4 0 00-8 0v4h8z" />
                </svg>
              </span>
              <div>
                <p className="font-semibold text-slate-900">Datos locales, IA y anuncios</p>
                <p className="text-slate-600">
                  Tus tratamientos se guardan en tu dispositivo; las fotos de recetas se envían a la API de Google Gemini (2.5 Flash) solo para extraer texto; y la app muestra anuncios banner (Google AdMob).
                </p>
              </div>
            </li>
          </ul>

          {/* Checkbox de aceptación */}
          <label
            className={`flex items-start gap-3 p-3.5 rounded-xl border transition select-none ${
              isIOS
                ? 'bg-slate-50 border-slate-200 opacity-60 cursor-not-allowed'
                : accepted
                  ? 'bg-emerald-50 border-emerald-300 cursor-pointer'
                  : 'bg-slate-50 border-slate-200 hover:border-blue-300 cursor-pointer'
            }`}
          >
            <input
              type="checkbox"
              checked={accepted}
              disabled={isIOS}
              onChange={(event) => setAccepted(event.target.checked)}
              className="mt-1 h-4 w-4 rounded border-slate-300 text-emerald-600 focus:ring-emerald-500 flex-shrink-0"
            />
            <span className="text-xs sm:text-sm text-slate-700">
              Entiendo que MedLens es solo una herramienta de organización, que debo verificar los datos escaneados y acepto las{' '}
              <Link
                to="/politicas-de-privacidad"
                onClick={onClose}
                className="text-blue-600 hover:text-blue-800 underline underline-offset-2 font-medium"
              >
                Políticas de Privacidad
              </Link>{' '}
              y los{' '}
              <Link
                to="/terminos-y-condiciones"
                onClick={onClose}
                className="text-blue-600 hover:text-blue-800 underline underline-offset-2 font-medium"
              >
                Términos y Condiciones
              </Link>
              .
            </span>
          </label>

          {/* Confirmación tras iniciar descarga */}
          {downloadStarted && (
            <div className="bg-emerald-50 border border-emerald-200 rounded-xl p-3.5 text-xs sm:text-sm text-emerald-900 space-y-1">
              <p className="font-semibold">Tu descarga ha comenzado ({APK_FILENAME}).</p>
              <p>
                Si no inició automáticamente,{' '}
                <a
                  href={APK_URL}
                  download={APK_FILENAME}
                  className="text-emerald-700 hover:text-emerald-900 underline underline-offset-2 font-medium"
                >
                  haz clic aquí para descargar el APK
                </a>
                . Al instalarlo, Android puede pedirte habilitar &ldquo;instalar apps desconocidas&rdquo;.
              </p>
            </div>
          )}

          {/* Nota de instalación */}
          {!isIOS && !downloadStarted && (
            <p className="text-xs text-slate-500">
              Al tratarse de una descarga directa (.apk), Android podría pedirte permiso para instalar aplicaciones de fuentes desconocidas.
            </p>
          )}
        </div>

        {/* Acciones */}
        <div className="px-6 py-4 bg-slate-50 border-t border-slate-200 flex flex-col-reverse sm:flex-row sm:justify-end gap-3">
          <button
            type="button"
            onClick={onClose}
            className="px-4 py-2.5 rounded-full text-sm font-medium text-slate-700 hover:bg-slate-200 transition cursor-pointer"
          >
            Cancelar
          </button>

          {canDownload ? (
            <a
              href={APK_URL}
              download={APK_FILENAME}
              onClick={() => setDownloadStarted(true)}
              className="inline-flex items-center justify-center gap-2 px-6 py-2.5 rounded-full text-sm font-semibold bg-emerald-600 hover:bg-emerald-700 text-white shadow-md hover:shadow-lg transition"
            >
              <svg className="w-4 h-4" fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" d="M3 16.5v2.25A2.25 2.25 0 005.25 21h13.5A2.25 2.25 0 0021 18.75V16.5M16.5 12L12 16.5m0 0L7.5 12m4.5 4.5V3" />
              </svg>
              Descargar APK ({APP_VERSION})
            </a>
          ) : (
            <button
              type="button"
              disabled
              className="inline-flex items-center justify-center gap-2 px-6 py-2.5 rounded-full text-sm font-semibold bg-slate-300 text-slate-500 cursor-not-allowed"
            >
              <svg className="w-4 h-4" fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" d="M3 16.5v2.25A2.25 2.25 0 005.25 21h13.5A2.25 2.25 0 0021 18.75V16.5M16.5 12L12 16.5m0 0L7.5 12m4.5 4.5V3" />
              </svg>
              Descargar APK ({APP_VERSION})
            </button>
          )}
        </div>
      </div>
    </div>
  );
}

export default DownloadModal;
