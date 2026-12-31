import { useEffect } from 'react';
import { Link } from 'react-router-dom';
import {
  APP_VERSION,
  CONTACT_EMAIL,
  LEGAL_LAST_UPDATED as LAST_UPDATED,
} from '../constants/app';

function Privacy() {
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
            Políticas de Privacidad
          </h1>

          <p className="text-slate-300 max-w-2xl text-base sm:text-lg">
            En MedLens valoramos tu privacidad. Aquí explicamos de forma clara qué datos se procesan al escanear recetas, qué permisos solicita la aplicación y cómo funcionan los anuncios de terceros.
          </p>

          <div className="flex flex-wrap gap-2 pt-2 text-xs sm:text-sm">
            <span className="px-3 py-1 rounded-full bg-white/10 border border-white/15 text-slate-200">
              Versión de la app: {APP_VERSION}
            </span>
            <span className="px-3 py-1 rounded-full bg-white/10 border border-white/15 text-slate-200">
              Última actualización: {LAST_UPDATED}
            </span>
            <span className="px-3 py-1 rounded-full bg-white/10 border border-white/15 text-slate-200">
              Responsable: Pwala Tech (Colombia)
            </span>
          </div>
        </div>
      </section>

      {/* Contenido */}
      <div className="max-w-4xl mx-auto px-4 py-10 sm:py-12 space-y-8">
        {/* Resumen rápido */}
        <div className="bg-blue-50 border border-blue-200 rounded-2xl p-6 space-y-3">
          <h2 className="text-lg font-bold text-blue-950">Resumen rápido</h2>
          <ul className="space-y-2 text-sm sm:text-base text-slate-700 list-disc pl-5">
            <li>
              <strong>Almacenamiento local:</strong> tus tratamientos y listados de medicamentos se guardan únicamente en tu dispositivo. Pwala Tech no tiene cuentas de usuario ni servidores propios en la nube.
            </li>
            <li>
              <strong>Escaneo con IA externa:</strong> al escanear una receta, la imagen se envía a la <strong>API de Google Gemini (Gemini 2.5 Flash)</strong> únicamente para extraer fechas y medicamentos.
            </li>
            <li>
              <strong>Publicidad:</strong> la app muestra un banner inferior mediante <strong>Google AdMob</strong> en las pantallas de Inicio e Historial.
            </li>
          </ul>
        </div>

        {/* Documento principal */}
        <div className="bg-white border border-slate-200 rounded-2xl shadow-sm p-6 sm:p-8 space-y-8 text-slate-700 leading-relaxed">
          <section className="space-y-3">
            <h2 className="text-xl font-bold text-blue-950">1. Responsable y alcance</h2>
            <p>
              Esta Política de Privacidad aplica a la aplicación móvil Android <strong>MedLens</strong> ({APP_VERSION}) y a este sitio web oficial, desarrollados y operados por <strong>Pwala Tech</strong> desde la <strong>República de Colombia</strong>. La aplicación está disponible para usuarios de cualquier país.
            </p>
            <p>
              Si tienes dudas sobre el tratamiento de tu información, puedes contactarnos en{' '}
              <a
                href={`mailto:${CONTACT_EMAIL}`}
                className="text-blue-600 hover:text-blue-800 underline underline-offset-2 font-medium"
              >
                {CONTACT_EMAIL}
              </a>
              .
            </p>
          </section>

          <section className="space-y-3">
            <h2 className="text-xl font-bold text-blue-950">2. Información que gestiona la aplicación</h2>
            <p>MedLens no solicita registro ni creación de cuentas. Dependiendo de cómo uses la app, se manejan las siguientes categorías de información:</p>
            <ul className="list-disc pl-5 space-y-2">
              <li>
                <strong>Tratamientos y medicamentos:</strong> una vez que revisas y confirmas los datos extraídos de una receta, la fecha del tratamiento y la lista de medicamentos se guardan exclusivamente en el almacenamiento local de tu teléfono, agrupados por tratamiento.
              </li>
              <li>
                <strong>Imágenes de recetas médicas:</strong> las fotografías que tomas con la cámara o seleccionas de tu galería se utilizan únicamente para realizar la extracción de texto mediante inteligencia artificial.
              </li>
              <li>
                <strong>Datos técnicos y publicitarios de terceros:</strong> el servicio de anuncios integrado (Google AdMob) puede recopilar información técnica y de uso del dispositivo según sus propias políticas.
              </li>
            </ul>
          </section>

          <section className="space-y-3">
            <h2 className="text-xl font-bold text-blue-950">3. Escaneo de recetas mediante IA (Google Gemini API)</h2>
            <p>
              Para extraer automáticamente las fechas del tratamiento y los medicamentos de tus recetas, MedLens envía la imagen seleccionada a través de una conexión cifrada (HTTPS) a la <strong>API de Google Gemini (modelo Gemini 2.5 Flash)</strong>, provista por Google.
            </p>
            <ul className="list-disc pl-5 space-y-2">
              <li>
                Pwala Tech <strong>no almacena copias</strong> de tus imágenes ni de tus tratamientos en servidores propios ni en bases de datos en la nube.
              </li>
              <li>
                La respuesta generada por la IA se presenta en pantalla para que <strong>revises y confirmes</strong> que los datos son correctos antes de guardarlos localmente.
              </li>
              <li>
                El procesamiento que realiza Google sobre las solicitudes enviadas a su API se rige por las{' '}
                <a
                  href="https://policies.google.com/privacy"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-blue-600 hover:text-blue-800 underline underline-offset-2"
                >
                  Políticas de Privacidad de Google
                </a>{' '}
                y los{' '}
                <a
                  href="https://ai.google.dev/gemini-api/terms"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-blue-600 hover:text-blue-800 underline underline-offset-2"
                >
                  Términos de la API de Gemini
                </a>
                .
              </li>
            </ul>
            <p className="text-sm text-slate-600 bg-slate-50 border border-slate-200 rounded-xl p-4">
              <strong>Recomendación:</strong> el escaneo de recetas requiere conexión a internet. Antes de enviar una foto, verifica que sea legible y, si lo prefieres, evita incluir información personal sensible que no sea necesaria para identificar el tratamiento y los medicamentos.
            </p>
          </section>

          <section className="space-y-3">
            <h2 className="text-xl font-bold text-blue-950">4. Permisos del dispositivo</h2>
            <p>MedLens solicita únicamente los permisos necesarios para ofrecer sus funciones principales:</p>
            <div className="overflow-x-auto border border-slate-200 rounded-xl">
              <table className="w-full text-left text-sm border-collapse">
                <thead className="bg-slate-100 text-slate-800">
                  <tr>
                    <th className="py-3 px-4 font-semibold border-b border-slate-200">Permiso</th>
                    <th className="py-3 px-4 font-semibold border-b border-slate-200">Finalidad</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-slate-200">
                  <tr>
                    <td className="py-3 px-4 font-medium text-slate-900 whitespace-nowrap">Cámara</td>
                    <td className="py-3 px-4">Tomar fotografías de recetas médicas para escanearlas.</td>
                  </tr>
                  <tr>
                    <td className="py-3 px-4 font-medium text-slate-900 whitespace-nowrap">Galería / archivos multimedia</td>
                    <td className="py-3 px-4">Seleccionar imágenes de recetas ya guardadas en el dispositivo.</td>
                  </tr>
                  <tr>
                    <td className="py-3 px-4 font-medium text-slate-900 whitespace-nowrap">Notificaciones</td>
                    <td className="py-3 px-4">Mostrar recordatorios cuando corresponda tomar una dosis.</td>
                  </tr>
                  <tr>
                    <td className="py-3 px-4 font-medium text-slate-900 whitespace-nowrap">Alarmas exactas del sistema</td>
                    <td className="py-3 px-4">
                      Si está declarado en tu versión de Android, se utiliza únicamente para programar la entrega puntual de las notificaciones de recordatorio (no reproduce una alarma sonora independiente del sistema de notificaciones).
                    </td>
                  </tr>
                </tbody>
              </table>
            </div>
            <p className="text-sm text-slate-600">
              Puedes otorgar o revocar estos permisos en cualquier momento desde la configuración de Android. Ten en cuenta que revocarlos puede limitar funciones como el escaneo o la llegada de recordatorios.
            </p>
          </section>

          <section className="space-y-3">
            <h2 className="text-xl font-bold text-blue-950">5. Almacenamiento local y eliminación de datos</h2>
            <p>
              Todos los tratamientos y medicamentos confirmados se almacenan únicamente en la memoria interna de tu dispositivo. Pwala Tech no sincroniza ni respalda esta información en servidores propios.
            </p>
            <p>Puedes eliminar tu información en cualquier momento de cualquiera de estas formas:</p>
            <ul className="list-disc pl-5 space-y-1.5">
              <li>Eliminando los tratamientos directamente dentro de la aplicación.</li>
              <li>Borrando los datos o caché de MedLens desde los ajustes de Android.</li>
              <li>Desinstalando la aplicación del dispositivo (esto elimina los datos locales y recordatorios programados).</li>
            </ul>
          </section>

          <section className="space-y-3">
            <h2 className="text-xl font-bold text-blue-950">6. Publicidad de terceros (Google AdMob)</h2>
            <p>
              Para mantener la aplicación gratuita, MedLens integra <strong>Google AdMob</strong> y muestra un anuncio en formato banner en la parte inferior de las pantallas de <strong>Inicio</strong> e <strong>Historial</strong>.
            </p>
            <p>
              Al cargar o mostrar anuncios, Google AdMob puede recopilar y procesar datos técnicos como el identificador de publicidad de Android, dirección IP aproximada, información básica del dispositivo, datos de rendimiento o diagnóstico e interacciones con los anuncios, con fines de entrega, medición y prevención de fraude.
            </p>
            <p>
              Pwala Tech <strong>no vende ni comparte</strong> tus recetas médicas ni tus registros locales de medicamentos con Google AdMob ni con otros anunciantes.
            </p>
            <p className="text-sm text-slate-600">
              Más información sobre cómo Google gestiona los datos:{' '}
              <a
                href="https://policies.google.com/technologies/partner-sites"
                target="_blank"
                rel="noopener noreferrer"
                className="text-blue-600 hover:text-blue-800 underline underline-offset-2"
              >
                Cómo usa Google la información de sitios o apps
              </a>{' '}
              y{' '}
              <a
                href="https://policies.google.com/privacy"
                target="_blank"
                rel="noopener noreferrer"
                className="text-blue-600 hover:text-blue-800 underline underline-offset-2"
              >
                Política de Privacidad de Google
              </a>
              . Puedes restablecer o limitar el identificador de publicidad desde los ajustes de privacidad/Google en tu dispositivo Android.
            </p>
          </section>

          <section className="space-y-3">
            <h2 className="text-xl font-bold text-blue-950">7. Seguridad de la información</h2>
            <p>
              Las comunicaciones entre MedLens y los servicios externos (como la API de Google Gemini y Google AdMob) se realizan mediante protocolos cifrados (HTTPS/TLS). Dado que tus tratamientos se guardan localmente en tu teléfono, te recomendamos proteger el acceso a tu dispositivo mediante contraseña, patrón o biometría.
            </p>
          </section>

          <section className="space-y-3">
            <h2 className="text-xl font-bold text-blue-950">8. Menores de edad</h2>
            <p>
              MedLens no está diseñada para que menores de edad gestionen tratamientos médicos de forma autónoma. El uso de la aplicación en relación con menores debe realizarse bajo la supervisión y responsabilidad de su madre, padre o representante legal, conforme a la normativa aplicable de protección de datos de niños, niñas y adolescentes.
            </p>
          </section>

          <section className="space-y-3">
            <h2 className="text-xl font-bold text-blue-950">9. Derechos del usuario</h2>
            <p>
              Conforme a la normativa colombiana de protección de datos personales (Ley 1581 de 2012 y Decreto 1377 de 2013) y a las normas que resulten aplicables en tu país de residencia, tienes derecho a conocer, actualizar, rectificar y suprimir tu información.
            </p>
            <p>
              Dado que Pwala Tech no almacena tus tratamientos ni recetas en servidores propios, puedes ejercer directamente el control, edición y eliminación de esos datos dentro de la aplicación o en los ajustes de Android. Para cualquier solicitud o consulta adicional sobre privacidad, escríbenos a{' '}
              <a
                href={`mailto:${CONTACT_EMAIL}`}
                className="text-blue-600 hover:text-blue-800 underline underline-offset-2 font-medium"
              >
                {CONTACT_EMAIL}
              </a>
              .
            </p>
          </section>

          <section className="space-y-3">
            <h2 className="text-xl font-bold text-blue-950">10. Cambios a esta política</h2>
            <p>
              Podemos actualizar estas Políticas de Privacidad en el futuro cuando incorporemos nuevas funcionalidades, cambios en permisos, formatos publicitarios o actualizaciones legales. Cualquier modificación se publicará en esta misma página junto con la nueva fecha de actualización y versión correspondiente.
            </p>
          </section>

          <section className="space-y-3 pt-4 border-t border-slate-200">
            <h2 className="text-xl font-bold text-blue-950">11. Contacto</h2>
            <p>
              Si tienes preguntas, inquietudes o comentarios sobre estas Políticas de Privacidad, puedes comunicarte con nosotros:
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
              También puedes revisar nuestros{' '}
              <Link
                to="/terminos-y-condiciones"
                className="text-blue-600 hover:text-blue-800 underline underline-offset-2 font-medium"
              >
                Términos y Condiciones
              </Link>
              .
            </p>
          </section>
        </div>
      </div>
    </div>
  );
}

export default Privacy;
