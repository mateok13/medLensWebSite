import { useEffect } from 'react';
import { Link } from 'react-router-dom';
import {
  APP_VERSION,
  CONTACT_EMAIL,
  LEGAL_LAST_UPDATED as LAST_UPDATED,
} from '../constants/app';

function Terms() {
  useEffect(() => {
    window.scrollTo({ top: 0, behavior: 'instant' });
  }, []);

  return (
    <div className="bg-slate-50 min-h-full">
      {/* Encabezado */}
      <section className="bg-gradient-to-r from-slate-950 via-blue-900 to-slate-950 text-white py-12 border-b border-white/10">
        <div className="max-w-4xl mx-auto px-4 space-y-4">
          <Link
            to="/"
            className="inline-flex items-center gap-2 text-sm text-blue-300 hover:text-white transition"
          >
            <svg className="w-4 h-4" fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" d="M15 19l-7-7 7-7" />
            </svg>
            Volver al inicio
          </Link>

          <h1 className="text-3xl sm:text-4xl font-extrabold tracking-tight">
            Términos y Condiciones
          </h1>

          <p className="text-slate-300 max-w-2xl text-base sm:text-lg">
            Lee con atención las condiciones que regulan el uso de la aplicación Android MedLens y de este sitio web oficial.
          </p>

          <div className="flex flex-wrap gap-2 pt-2 text-xs sm:text-sm">
            <span className="px-3 py-1 rounded-full bg-white/10 border border-white/15 text-slate-200">
              Versión de la app: {APP_VERSION}
            </span>
            <span className="px-3 py-1 rounded-full bg-white/10 border border-white/15 text-slate-200">
              Última actualización: {LAST_UPDATED}
            </span>
            <span className="px-3 py-1 rounded-full bg-white/10 border border-white/15 text-slate-200">
              Jurisdicción: Colombia
            </span>
          </div>
        </div>
      </section>

      {/* Contenido */}
      <div className="max-w-4xl mx-auto px-4 py-10 sm:py-12 space-y-8">
        {/* Aviso médico */}
        <div className="bg-amber-50 border border-amber-200 rounded-2xl p-6 space-y-2">
          <h2 className="text-lg font-bold text-amber-900">Aviso médico importante</h2>
          <p className="text-sm sm:text-base text-amber-950/90 leading-relaxed">
            MedLens es únicamente una herramienta personal de organización y recordatorios. <strong>No ofrece diagnósticos, recetas ni recomendaciones médicas</strong>, y no sustituye el criterio de un médico, farmacéutico u otro profesional de la salud. Revisa siempre tus recetas originales antes de tomar cualquier medicamento.
          </p>
        </div>

        {/* Documento principal */}
        <div className="bg-white border border-slate-200 rounded-2xl shadow-sm p-6 sm:p-8 space-y-8 text-slate-700 leading-relaxed">
          <section className="space-y-3">
            <h2 className="text-xl font-bold text-blue-950">1. Aceptación de los términos</h2>
            <p>
              Al descargar, instalar o utilizar la aplicación Android <strong>MedLens</strong> ({APP_VERSION}) o acceder a este sitio web, aceptas estos Términos y Condiciones junto con nuestras{' '}
              <Link
                to="/politicas-de-privacidad"
                className="text-blue-600 hover:text-blue-800 underline underline-offset-2 font-medium"
              >
                Políticas de Privacidad
              </Link>
              . Si no estás de acuerdo con alguna de estas condiciones, no debes utilizar la aplicación ni el sitio web.
            </p>
          </section>

          <section className="space-y-3">
            <h2 className="text-xl font-bold text-blue-950">2. Descripción del servicio</h2>
            <p>
              MedLens es una aplicación desarrollada por <strong>Pwala Tech</strong> que permite:
            </p>
            <ul className="list-disc pl-5 space-y-1.5">
              <li>Capturar fotografías de recetas médicas con la cámara o seleccionarlas desde la galería del dispositivo.</li>
              <li>Analizar la imagen mediante la <strong>API de Google Gemini (Gemini 2.5 Flash)</strong> para extraer fechas del tratamiento y listado de medicamentos.</li>
              <li>Revisar y confirmar manualmente los datos extraídos antes de guardarlos.</li>
              <li>Visualizar y organizar la información localmente en el dispositivo, agrupada por tratamiento.</li>
              <li>Recibir notificaciones locales de recordatorio para las tomas de medicamentos programadas.</li>
            </ul>
          </section>

          <section className="space-y-3">
            <h2 className="text-xl font-bold text-blue-950">3. Uso de inteligencia artificial y deber de verificación</h2>
            <p>
              El reconocimiento automático de recetas mediante inteligencia artificial está sujeto a errores, omisiones o lecturas imprecisas (por ejemplo, debido a letra manuscrita, baja iluminación, imágenes borrosas o formatos poco habituales).
            </p>
            <p>
              <strong>Es responsabilidad exclusiva del usuario</strong> revisar, corregir y confirmar que cada nombre de medicamento, dosis, frecuencia y fecha extraída coincida exactamente con la receta original emitida por su profesional de la salud antes de guardarla o confiar en un recordatorio.
            </p>
          </section>

          <section className="space-y-3">
            <h2 className="text-xl font-bold text-blue-950">4. Deslinde de responsabilidad médica</h2>
            <p>
              MedLens no es un dispositivo médico ni una herramienta de diagnóstico o prescripción. Pwala Tech no se hace responsable de decisiones clínicas, cambios de dosis, automedicación ni omisiones de tratamiento derivadas del uso de la aplicación. Ante cualquier duda, síntoma o efecto adverso, consulta siempre a un profesional de la salud calificado o acude a un servicio de urgencias.
            </p>
          </section>

          <section className="space-y-3">
            <h2 className="text-xl font-bold text-blue-950">5. Recordatorios y notificaciones</h2>
            <p>
              El correcto funcionamiento del escaneo y de los recordatorios depende de factores externos al control de Pwala Tech, tales como:
            </p>
            <ul className="list-disc pl-5 space-y-1.5">
              <li>Permisos otorgados por el usuario en Android (cámara, galería, notificaciones y alarmas exactas del sistema cuando aplique).</li>
              <li>Conexión a internet estable al momento de escanear recetas con la API de IA.</li>
              <li>Estado de la batería, modo No Molestar, reinicios, restricciones en segundo plano u optimizaciones energéticas del fabricante del dispositivo.</li>
            </ul>
            <p>
              Por ello, Pwala Tech no garantiza que las notificaciones se entreguen de forma puntual o ininterrumpida en todos los dispositivos o escenarios. El usuario sigue siendo responsable de cumplir su tratamiento.
            </p>
          </section>

          <section className="space-y-3">
            <h2 className="text-xl font-bold text-blue-950">6. Almacenamiento local y pérdida de datos</h2>
            <p>
              Los tratamientos confirmados se guardan únicamente en el almacenamiento local del dispositivo. Pwala Tech no mantiene copias de respaldo en servidores propios.
            </p>
            <p>
              La desinstalación de la app, el borrado de sus datos desde los ajustes de Android, el restablecimiento de fábrica, daño o pérdida del dispositivo ocasionarán la pérdida definitiva de la información registrada.
            </p>
          </section>

          <section className="space-y-3">
            <h2 className="text-xl font-bold text-blue-950">7. Uso permitido</h2>
            <p>Te comprometes a utilizar MedLens de manera lícita, personal y responsable, absteniéndote de:</p>
            <ul className="list-disc pl-5 space-y-1.5">
              <li>Usar la aplicación para fines ilegales, fraudulentos o que vulneren derechos de terceros.</li>
              <li>Intentar realizar ingeniería inversa, descompilar, alterar o eludir medidas de seguridad de la app.</li>
              <li>Abusar o interferir con el funcionamiento de los servicios de terceros integrados (Google Gemini y Google AdMob).</li>
            </ul>
          </section>

          <section className="space-y-3">
            <h2 className="text-xl font-bold text-blue-950">8. Publicidad y servicios de terceros</h2>
            <p>
              La versión actual de MedLens muestra anuncios tipo banner mediante <strong>Google AdMob</strong> en la parte inferior de las pantallas de <strong>Inicio</strong> e <strong>Historial</strong>, y utiliza la <strong>API de Google Gemini</strong> para procesar las imágenes de recetas.
            </p>
            <p>
              El uso de estos servicios se rige también por los términos y políticas de Google. Pwala Tech no controla ni se hace responsable del contenido, disponibilidad, productos o sitios web externos vinculados a los anuncios mostrados por terceros.
            </p>
          </section>

          <section className="space-y-3">
            <h2 className="text-xl font-bold text-blue-950">9. Propiedad intelectual</h2>
            <p>
              El nombre <strong>MedLens</strong>, su logotipo, diseño visual, textos, gráficos e interfaz son propiedad de <strong>Pwala Tech</strong> y están protegidos por la normativa aplicable de propiedad intelectual. No está permitida su reproducción, distribución o uso comercial sin autorización previa.
            </p>
            <p className="text-sm text-slate-600">
              Android, Google AdMob y Google Gemini son marcas comerciales de sus respectivos propietarios.
            </p>
          </section>

          <section className="space-y-3">
            <h2 className="text-xl font-bold text-blue-950">10. Limitación de responsabilidad</h2>
            <p>
              MedLens se ofrece <em>&ldquo;tal cual&rdquo;</em> y <em>&ldquo;según disponibilidad&rdquo;</em>. En la máxima medida permitida por la ley aplicable, Pwala Tech no será responsable por daños directos o indirectos derivados de errores de extracción de la IA no verificados por el usuario, retrasos o fallos en notificaciones, pérdida de datos locales, interrupciones de servicios de terceros o decisiones de salud adoptadas con base en la información de la aplicación.
            </p>
          </section>

          <section className="space-y-3">
            <h2 className="text-xl font-bold text-blue-950">11. Actualizaciones y cambios futuros</h2>
            <p>
              Pwala Tech podrá actualizar, modificar o discontinuar funciones de la aplicación, así como incorporar nuevas características o formatos publicitarios en futuras versiones de MedLens. Cuando estos términos se modifiquen, publicaremos la versión actualizada en esta página indicando su nueva fecha de vigencia. El uso continuado de la aplicación tras dichos cambios implica su aceptación.
            </p>
          </section>

          <section className="space-y-3 pt-4 border-t border-slate-200">
            <h2 className="text-xl font-bold text-blue-950">12. Legislación aplicable y contacto</h2>
            <p>
              Aunque MedLens está disponible para usuarios de distintos países, estos Términos y Condiciones se rigen por las leyes de la <strong>República de Colombia</strong>, sin perjuicio de las normas imperativas de protección al consumidor que resulten aplicables en el país de residencia del usuario.
            </p>
            <div className="bg-slate-50 border border-slate-200 rounded-xl p-4 text-sm space-y-1">
              <p><strong>Desarrollador:</strong> Pwala Tech</p>
              <p>
                <strong>Correo electrónico:</strong>{' '}
                <a
                  href={`mailto:${CONTACT_EMAIL}`}
                  className="text-blue-600 hover:text-blue-800 underline underline-offset-2"
                >
                  {CONTACT_EMAIL}
                </a>
              </p>
              <p><strong>País:</strong> Colombia</p>
            </div>
            <p className="text-sm text-slate-600 pt-2">
              Consulta también nuestras{' '}
              <Link
                to="/politicas-de-privacidad"
                className="text-blue-600 hover:text-blue-800 underline underline-offset-2 font-medium"
              >
                Políticas de Privacidad
              </Link>
              .
            </p>
          </section>
        </div>
      </div>
    </div>
  );
}

export default Terms;
