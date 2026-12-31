import { Link } from 'react-router-dom';
import appIcon from '../assets/app_icon.png';
import heroPhone from '../assets/hero_phone.png';
import { APP_VERSION } from '../constants/app';

const FEATURES = [
  {
    title: 'Escanea tus recetas',
    description:
      'Extrae fechas del tratamiento y listado de medicamentos desde una foto con IA (Google Gemini 2.5 Flash).',
    icon: (
      <svg className="w-6 h-6" fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24">
        <path
          strokeLinecap="round"
          strokeLinejoin="round"
          d="M3 9a2 2 0 012-2h.93a2 2 0 001.664-.89l.812-1.22A2 2 0 0110.07 4h3.86a2 2 0 011.664.89l.812 1.22A2 2 0 0018.07 7H19a2 2 0 012 2v9a2 2 0 01-2 2H5a2 2 0 01-2-2V9z"
        />
        <path strokeLinecap="round" strokeLinejoin="round" d="M15 13a3 3 0 11-6 0 3 3 0 016 0z" />
      </svg>
    ),
  },
  {
    title: 'Recordatorios puntuales',
    description:
      'Recibe notificaciones cuando corresponde cada toma para llevar un mejor control de tus horarios.',
    icon: (
      <svg className="w-6 h-6" fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24">
        <path
          strokeLinecap="round"
          strokeLinejoin="round"
          d="M15 17h5l-1.405-1.405A2.032 2.032 0 0118 14.158V11a6.002 6.002 0 00-4-5.659V5a2 2 0 10-4 0v.341C7.67 6.165 6 8.388 6 11v3.159c0 .538-.214 1.055-.595 1.436L4 17h5m6 0v1a3 3 0 11-6 0v-1m6 0H9"
        />
      </svg>
    ),
  },
  {
    title: 'Tratamientos en tu dispositivo',
    description:
      'Los datos confirmados se guardan localmente en tu teléfono, agrupados por tratamiento y sin crear cuentas.',
    icon: (
      <svg className="w-6 h-6" fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24">
        <path
          strokeLinecap="round"
          strokeLinejoin="round"
          d="M12 18h.01M8 21h8a2 2 0 002-2V5a2 2 0 00-2-2H8a2 2 0 00-2 2v14a2 2 0 002 2z"
        />
      </svg>
    ),
  },
  {
    title: 'Vista clara y ordenada',
    description:
      'Consulta tus medicamentos vigentes e historial desde una interfaz limpia, pensada para el uso diario.',
    icon: (
      <svg className="w-6 h-6" fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24">
        <path
          strokeLinecap="round"
          strokeLinejoin="round"
          d="M4 5a1 1 0 011-1h14a1 1 0 011 1v2a1 1 0 01-1 1H5a1 1 0 01-1-1V5zM4 13a1 1 0 011-1h6a1 1 0 011 1v6a1 1 0 01-1 1H5a1 1 0 01-1-1v-6zM16 13a1 1 0 011-1h2a1 1 0 011 1v6a1 1 0 01-1 1h-2a1 1 0 01-1-1v-6z"
        />
      </svg>
    ),
  },
];

const STEPS = [
  {
    number: '01',
    title: 'Escanea o elige tu receta',
    description:
      'Toma una foto con la cámara o selecciona una imagen de tu galería para iniciar el análisis.',
  },
  {
    number: '02',
    title: 'Revisa y confirma los datos',
    description:
      'La IA extrae la fecha del tratamiento y los medicamentos. Tú verificas que todo coincida con tu receta original.',
  },
  {
    number: '03',
    title: 'Organiza y recibe avisos',
    description:
      'Al confirmar, todo queda agrupado por tratamiento en tu pantalla principal con recordatorios de cada dosis.',
  },
];

const FAQS = [
  {
    question: '¿MedLens tiene algún costo?',
    answer:
      'No, la aplicación es gratuita. Para sostener el proyecto, muestra un anuncio tipo banner discreto en la parte inferior de las pantallas de Inicio e Historial mediante Google AdMob.',
  },
  {
    question: '¿Qué ocurre con la foto de mi receta?',
    answer:
      'Cuando escaneas una receta, la imagen se envía mediante conexión cifrada a la API de Google Gemini (2.5 Flash) únicamente para extraer la información del tratamiento. Una vez confirmas los datos, se guardan localmente en tu teléfono; Pwala Tech no almacena tus recetas ni posee cuentas en la nube.',
  },
  {
    question: '¿Está disponible para iPhone (iOS)?',
    answer:
      'Por el momento MedLens está disponible únicamente para dispositivos Android mediante archivo instalador (.apk).',
  },
  {
    question: '¿MedLens recomienda medicamentos o hace diagnósticos?',
    answer:
      'No. MedLens funciona exclusivamente como un calendario y organizador personal de recordatorios. No diagnostica, no receta medicamentos ni sustituye la orientación de un profesional de la salud.',
  },
];

function DownloadIcon({ className = 'w-5 h-5' }) {
  return (
    <svg className={className} fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24">
      <path
        strokeLinecap="round"
        strokeLinejoin="round"
        d="M3 16.5v2.25A2.25 2.25 0 005.25 21h13.5A2.25 2.25 0 0021 18.75V16.5M16.5 12L12 16.5m0 0L7.5 12m4.5 4.5V3"
      />
    </svg>
  );
}

function Landing({ onOpenDownload }) {
  return (
    <div>
      {/* Hero */}
      <section className="relative overflow-hidden bg-gradient-to-br from-slate-950 via-blue-950 to-slate-950 text-white py-10 sm:py-12">
        {/* Glow decorativo */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute -top-24 -right-24 w-96 h-96 rounded-full bg-teal-400/15 blur-3xl"
        />
        <div
          aria-hidden="true"
          className="pointer-events-none absolute -bottom-32 -left-20 w-96 h-96 rounded-full bg-blue-500/20 blur-3xl"
        />

        <div className="relative max-w-6xl mx-auto px-4 grid grid-cols-1 md:grid-cols-2 gap-12 items-center">
          <div className="space-y-6 flex flex-col items-center text-center md:items-start md:text-left">
            <span className="inline-flex items-center gap-2 px-3.5 py-1 rounded-full bg-white/10 border border-white/15 text-xs sm:text-sm text-teal-200 font-medium">
              <span className="w-2 h-2 rounded-full bg-teal-400" />
              Android • Versión {APP_VERSION} • Gratis
            </span>

            <div className="flex items-center gap-3.5">
              <img
                src={appIcon}
                alt="MedLens Logo"
                className="w-14 h-14 sm:w-16 sm:h-16 object-contain rounded-2xl shadow-lg shadow-blue-950/60"
              />
              <span className="font-bold text-4xl sm:text-5xl tracking-tight">
                <span className="text-white">Med</span>
                <span className="bg-gradient-to-r from-blue-400 to-teal-300 bg-clip-text text-transparent">
                  Lens
                </span>
              </span>
            </div>

            <h1 className="text-4xl sm:text-5xl lg:text-6xl font-extrabold tracking-tight leading-tight">
              Tu salud, mejor{' '}
              <span className="bg-gradient-to-r from-blue-400 to-teal-300 bg-clip-text text-transparent">
                organizada.
              </span>
            </h1>

            <p className="text-base sm:text-xl text-slate-300 max-w-xl leading-relaxed">
              Escanea tus recetas médicas, confirma tus medicamentos y recibe recordatorios puntuales. Un calendario inteligente para tus tratamientos.
            </p>

            {/* CTAs principales */}
            <div className="pt-2 flex flex-col sm:flex-row items-stretch sm:items-center gap-3 w-full sm:w-auto">
              <button
                type="button"
                onClick={onOpenDownload}
                className="inline-flex items-center justify-center gap-2 bg-gradient-to-r from-blue-500 to-teal-400 hover:from-blue-400 hover:to-teal-300 text-slate-950 font-bold px-7 py-3.5 rounded-full transition shadow-lg shadow-blue-950/50 cursor-pointer"
              >
                <DownloadIcon />
                Descargar APK
              </button>

              <Link
                to="/#como-funciona"
                className="inline-flex items-center justify-center gap-2 border border-white/25 hover:border-teal-300/70 hover:bg-white/5 text-white font-semibold px-7 py-3.5 rounded-full transition"
              >
                Ver cómo funciona
              </Link>
            </div>

            {/* Puntos clave */}
            <div className="pt-3 flex flex-wrap justify-center md:justify-start gap-x-6 gap-y-3 text-xs sm:text-sm text-slate-300">
              <div className="flex items-center gap-2">
                <svg className="w-4 h-4 text-teal-300 flex-shrink-0" fill="none" stroke="currentColor" strokeWidth="2.5" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" d="M5 13l4 4L19 7" />
                </svg>
                <span>Sin cuentas ni registro</span>
              </div>
              <div className="flex items-center gap-2">
                <svg className="w-4 h-4 text-teal-300 flex-shrink-0" fill="none" stroke="currentColor" strokeWidth="2.5" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" d="M5 13l4 4L19 7" />
                </svg>
                <span>Datos locales en tu móvil</span>
              </div>
              <div className="flex items-center gap-2">
                <svg className="w-4 h-4 text-teal-300 flex-shrink-0" fill="none" stroke="currentColor" strokeWidth="2.5" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" d="M5 13l4 4L19 7" />
                </svg>
                <span>Solo Android (.apk)</span>
              </div>
            </div>
          </div>

          {/* Mockup */}
          <div className="relative flex justify-center items-center w-full">
            <div
              aria-hidden="true"
              className="pointer-events-none absolute w-72 h-72 sm:w-80 sm:h-80 rounded-full bg-gradient-to-tr from-blue-600/35 to-teal-400/25 blur-3xl"
            />
            <img
              src={heroPhone}
              alt="Vista previa de la aplicación MedLens en un teléfono"
              className="relative w-full max-w-[260px] sm:max-w-[340px] object-contain drop-shadow-2xl hover:scale-[1.03] transition duration-500"
            />
          </div>
        </div>
      </section>

      {/* Características */}
      <section id="caracteristicas" className="bg-white py-10 sm:py-12 text-slate-800">
        <div className="max-w-6xl mx-auto px-4 grid grid-cols-1 lg:grid-cols-2 gap-8 lg:gap-10 items-center">
          <div className="space-y-6 flex flex-col items-center text-center lg:items-start lg:text-left">
            <span className="inline-flex items-center px-3 py-1 rounded-full bg-blue-50 border border-blue-100 text-blue-700 font-bold uppercase tracking-wider text-xs">
              Características principales
            </span>
            <h2 className="text-3xl sm:text-4xl lg:text-5xl font-extrabold text-blue-950 tracking-tight leading-tight">
              Todo lo que necesitas para{' '}
              <span className="text-blue-600">tu tratamiento</span>
            </h2>
            <p className="text-base sm:text-lg text-slate-600 max-w-lg leading-relaxed">
              MedLens combina lectura inteligente de recetas con una interfaz clara y sencilla para que tengas tus dosis y horarios siempre a la mano.
            </p>

            <div className="pt-2">
              <button
                type="button"
                onClick={onOpenDownload}
                className="inline-flex items-center gap-2 bg-blue-600 hover:bg-blue-700 text-white font-semibold px-6 py-3 rounded-full transition shadow-md hover:shadow-lg cursor-pointer"
              >
                <DownloadIcon />
                Descargar ahora
              </button>
            </div>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
            {FEATURES.map((feature) => (
              <div
                key={feature.title}
                className="p-6 bg-slate-50 hover:bg-blue-50/70 rounded-2xl border border-slate-200 hover:border-blue-200 shadow-sm hover:shadow-md transition flex flex-col items-center text-center sm:items-start sm:text-left"
              >
                <div className="w-12 h-12 bg-gradient-to-br from-blue-100 to-teal-100 rounded-xl flex items-center justify-center text-blue-700 mb-4">
                  {feature.icon}
                </div>
                <h3 className="font-bold text-lg text-slate-900 mb-1.5">{feature.title}</h3>
                <p className="text-sm text-slate-600 leading-relaxed">{feature.description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Cómo funciona */}
      <section id="como-funciona" className="bg-slate-50 py-10 sm:py-12 border-y border-slate-200">
        <div className="max-w-6xl mx-auto px-4 space-y-8">
          <div className="text-center max-w-2xl mx-auto space-y-3">
            <span className="inline-flex items-center px-3 py-1 rounded-full bg-teal-50 border border-teal-200 text-teal-800 font-bold uppercase tracking-wider text-xs">
              Así de sencillo
            </span>
            <h2 className="text-3xl sm:text-4xl font-extrabold text-blue-950 tracking-tight">
              ¿Cómo funciona MedLens?
            </h2>
            <p className="text-slate-600 text-base sm:text-lg">
              En tres pasos conviertes una receta impresa o digital en recordatorios organizados dentro de tu teléfono.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {STEPS.map((step) => (
              <div
                key={step.number}
                className="relative bg-white rounded-2xl border border-slate-200 p-7 shadow-sm hover:shadow-md transition space-y-4"
              >
                <span className="inline-flex items-center justify-center w-12 h-12 rounded-xl bg-gradient-to-br from-blue-600 to-teal-500 text-white font-extrabold text-lg shadow-sm">
                  {step.number}
                </span>
                <h3 className="text-xl font-bold text-slate-900">{step.title}</h3>
                <p className="text-sm sm:text-base text-slate-600 leading-relaxed">
                  {step.description}
                </p>
              </div>
            ))}
          </div>

          <div className="max-w-3xl mx-auto bg-amber-50 border border-amber-200 rounded-2xl p-4 sm:p-5 flex items-start gap-3 text-amber-950">
            <svg
              className="w-5 h-5 text-amber-600 flex-shrink-0 mt-0.5"
              fill="none"
              stroke="currentColor"
              strokeWidth="2"
              viewBox="0 0 24 24"
            >
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                d="M12 9v3.75m9-.75a9 9 0 11-18 0 9 9 0 0118 0zm-9 3.75h.008v.008H12v-.008z"
              />
            </svg>
            <p className="text-xs sm:text-sm leading-relaxed">
              <strong>Importante:</strong> MedLens funciona únicamente como un organizador personal de recordatorios. No diagnostica ni recomienda medicamentos; verifica siempre la información escaneada frente a tu receta médica.
            </p>
          </div>
        </div>
      </section>

      {/* Preguntas frecuentes */}
      <section id="preguntas" className="bg-white py-10 sm:py-12">
        <div className="max-w-3xl mx-auto px-4 space-y-6">
          <div className="text-center space-y-3">
            <span className="inline-flex items-center px-3 py-1 rounded-full bg-blue-50 border border-blue-100 text-blue-700 font-bold uppercase tracking-wider text-xs">
              Transparencia
            </span>
            <h2 className="text-3xl sm:text-4xl font-extrabold text-blue-950 tracking-tight">
              Preguntas frecuentes
            </h2>
          </div>

          <div className="space-y-3">
            {FAQS.map((faq) => (
              <details
                key={faq.question}
                className="group bg-slate-50 border border-slate-200 rounded-2xl p-5 open:bg-blue-50/40 open:border-blue-200 transition"
              >
                <summary className="flex items-center justify-between gap-4 cursor-pointer list-none font-semibold text-slate-900 text-base">
                  <span>{faq.question}</span>
                  <svg
                    className="w-5 h-5 text-blue-600 flex-shrink-0 transition-transform duration-200 group-open:rotate-180"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="2"
                    viewBox="0 0 24 24"
                  >
                    <path strokeLinecap="round" strokeLinejoin="round" d="M19 9l-7 7-7-7" />
                  </svg>
                </summary>
                <p className="mt-3 text-sm sm:text-base text-slate-600 leading-relaxed">
                  {faq.answer}
                </p>
              </details>
            ))}
          </div>
        </div>
      </section>

      {/* CTA final */}
      <section className="bg-slate-50 py-8 sm:py-10 px-4">
        <div className="max-w-5xl mx-auto relative overflow-hidden rounded-3xl bg-gradient-to-r from-slate-950 via-blue-900 to-slate-950 text-white px-6 py-8 sm:px-10 sm:py-10 text-center space-y-5 shadow-xl">
          <div
            aria-hidden="true"
            className="pointer-events-none absolute -top-20 -right-20 w-72 h-72 rounded-full bg-teal-400/20 blur-3xl"
          />
          <div
            aria-hidden="true"
            className="pointer-events-none absolute -bottom-20 -left-20 w-72 h-72 rounded-full bg-blue-500/20 blur-3xl"
          />

          <div className="relative space-y-3 max-w-2xl mx-auto">
            <h2 className="text-3xl sm:text-4xl font-extrabold tracking-tight">
              Empieza a organizar tus tratamientos hoy
            </h2>
            <p className="text-slate-300 text-base sm:text-lg">
              Descarga gratis la versión {APP_VERSION} para Android y ten tus recordatorios en un solo lugar.
            </p>
          </div>

          <div className="relative flex flex-col items-center gap-3 pt-1">
            <button
              type="button"
              onClick={onOpenDownload}
              className="inline-flex items-center justify-center gap-2 bg-gradient-to-r from-blue-500 to-teal-400 hover:from-blue-400 hover:to-teal-300 text-slate-950 font-bold px-8 py-3.5 rounded-full transition shadow-lg cursor-pointer"
            >
              <DownloadIcon />
              Descargar MedLens {APP_VERSION}
            </button>
            <p className="text-xs text-slate-300">
              Al descargar podrás revisar las{' '}
              <Link to="/politicas-de-privacidad" className="underline hover:text-teal-300">
                Políticas de Privacidad
              </Link>{' '}
              y los{' '}
              <Link to="/terminos-y-condiciones" className="underline hover:text-teal-300">
                Términos y Condiciones
              </Link>
              .
            </p>
          </div>
        </div>
      </section>
    </div>
  );
}

export default Landing;
