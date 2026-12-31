<div align="center">
  <img src="src/assets/app_icon.png" alt="Logo de MedLens" width="96" />

  # MedLens — Sitio Web Oficial

  **Landing page promocional, flujo de descarga controlada y páginas legales de MedLens**, una aplicación Android desarrollada por **Pwala Tech** para escanear recetas médicas, organizar medicamentos por tratamiento y recibir recordatorios.

  [![Demo en vivo](https://img.shields.io/badge/Demo-GitHub%20Pages-0ea5e9?style=for-the-badge&logo=githubpages&logoColor=white)](https://mateok13.github.io/medLensWebSite/)
  [![Release v1.0.0](https://img.shields.io/badge/APK-v1.0.0-10b981?style=for-the-badge&logo=android&logoColor=white)](https://github.com/mateok13/medLensWebSite/releases/download/v1.0.0/MedLens-v1.0.0.apk)
  [![React 19](https://img.shields.io/badge/React-19-20232a?style=for-the-badge&logo=react&logoColor=61dafb)](https://react.dev/)
  [![Vite 8](https://img.shields.io/badge/Vite-8-646cff?style=for-the-badge&logo=vite&logoColor=white)](https://vite.dev/)
  [![Tailwind CSS 4](https://img.shields.io/badge/Tailwind%20CSS-4-0f172a?style=for-the-badge&logo=tailwindcss&logoColor=38bdf8)](https://tailwindcss.com/)
  [![React Router 7](https://img.shields.io/badge/React%20Router-7-ca4245?style=for-the-badge&logo=reactrouter&logoColor=white)](https://reactrouter.com/)

  [**Ver sitio en vivo**](https://mateok13.github.io/medLensWebSite/) · [**Políticas de Privacidad**](https://mateok13.github.io/medLensWebSite/politicas-de-privacidad) · [**Términos y Condiciones**](https://mateok13.github.io/medLensWebSite/terminos-y-condiciones)
</div>

---

## Sobre el proyecto

Este repositorio aloja el sitio web oficial de **MedLens** (`com.pwalatech.medlens`). Fue diseñado y construido con foco en **claridad, transparencia y confianza**, ya que se trata de una aplicación vinculada al cuidado de la salud y distribuida de forma independiente mediante archivo `.apk`.

Además de presentar la app, el sitio resuelve necesidades reales de producto:
- Informar con precisión el alcance de la herramienta (organizador personal tipo calendario, **no** consejo médico).
- Condicionar la descarga del APK a una lectura y aceptación explícita de términos y privacidad.
- Alojar URLs limpias y accesibles para las páginas legales en GitHub Pages.

> **Nota:** Este repositorio corresponde únicamente al **sitio web promocional** de MedLens.

---

## Características destacadas del sitio

- **Identidad visual cohesionada:** Paleta azul y teal derivada del icono oficial de MedLens, cabecera translúcida (`backdrop-blur`), resplandores ambientales sutiles y diseño *mobile-first*.
- **Landing page estructurada y escaneable:**
  - **Hero** con badge de versión, CTA principal de descarga y mockup de la app.
  - **Características** clave alineadas con el funcionamiento real de la versión `v1.0.0`.
  - **¿Cómo funciona?** explicado en 3 pasos claros con aviso médico destacado.
  - **Preguntas frecuentes** implementadas con acordeón nativo HTML (`<details>`), sin librerías extra.
  - **CTA final** y footer con enlaces rápidos, legales y contacto directo.
- **Modal inteligente previo a la descarga (`DownloadModal`):**
  - Resumen breve de alcance, verificación de datos extraídos por IA y privacidad/anuncios.
  - **Consentimiento explícito:** botón deshabilitado (`<button disabled>`) hasta marcar el checkbox de aceptación (desmarcado por defecto en cada apertura).
  - **Detección suave de iOS (iPhone/iPad):** muestra aviso de incompatibilidad y deshabilita la descarga del `.apk`, mientras permite descargar desde Android o PC.
  - **UX accesible:** cierre con `Escape`, clic fuera o botón `X`, bloqueo de scroll del fondo, confirmación tras iniciar descarga y enlace directo de respaldo.
- **Páginas legales completas y honestas:**
  - **Políticas de Privacidad:** almacenamiento local sin cuentas propias, envío cifrado de imágenes a la **API de Google Gemini (Gemini 2.5 Flash)**, tabla real de permisos, integración de **Google AdMob** (banner en Inicio e Historial), derechos del usuario (referencia a Ley 1581 de 2012 en Colombia) y eliminación de datos.
  - **Términos y Condiciones:** aviso médico, limitaciones de la IA y deber de verificación, dependencia técnica de notificaciones, propiedad intelectual y legislación aplicable.
- **Routing SPA en GitHub Pages con URLs limpias:**
  - `BrowserRouter` configurado con `basename={import.meta.env.BASE_URL}`.
  - Redirección SPA mediante `public/404.html` + script restaurador en `index.html` para evitar errores 404 al recargar o abrir directamente `/politicas-de-privacidad` o `/terminos-y-condiciones`.
  - `ScrollManager` personalizado que hace scroll arriba al cambiar de ruta y scroll suave a `#anclas` incluso al hacer clic repetido en el mismo enlace del navbar.
  - Página **404** personalizada en español (`NotFound.jsx`).
- **Configuración centralizada:** Constantes compartidas en `src/constants/app.js` (`APP_VERSION`, `APK_FILENAME`, `APK_URL`, `CONTACT_EMAIL`, `LEGAL_LAST_UPDATED`) para evitar duplicación y desalineación de versiones.
- **CI/CD automático:** Workflow en GitHub Actions que ejecuta instalación limpia, lint, build y despliegue a GitHub Pages en cada push a `main`.

---

## Stack tecnológico

| Capa | Tecnología |
| --- | --- |
| UI | React `19` (JavaScript / JSX) |
| Build & Dev Server | Vite `8` (`@vitejs/plugin-react`) |
| Estilos | Tailwind CSS `4` (`@tailwindcss/vite`, configuración CSS-first) |
| Enrutamiento | React Router DOM `7` |
| Linting | ESLint `10` (flat config + `react-hooks` + `react-refresh`) |
| Hosting & CI/CD | GitHub Pages + GitHub Actions (Node `22`) |

---

## Estructura del proyecto

```text
medLensWebSite/
├── .github/workflows/
│   └── deploy.yml              # Build, lint y despliegue automático a GitHub Pages
├── public/
│   ├── 404.html                # Fallback SPA para rutas directas en GitHub Pages
│   └── medlens-favicon.svg     # Favicon vectorial propio (azul/teal)
├── src/
│   ├── assets/
│   │   ├── app_icon.png        # Logo oficial de MedLens
│   │   └── hero_phone.png      # Mockup de la aplicación en móvil
│   ├── components/
│   │   ├── Navbar.jsx          # Header sticky con menú responsive y acceso al modal
│   │   ├── Footer.jsx          # Footer con marca, enlaces, legales y contacto
│   │   └── DownloadModal.jsx   # Modal de condiciones previas + detección iOS
│   ├── constants/
│   │   └── app.js              # Versión, URL del APK, correo y fecha legal
│   ├── pages/
│   │   ├── Landing.jsx         # Hero, características, pasos, FAQ y CTA final
│   │   ├── Privacy.jsx         # Políticas de Privacidad
│   │   ├── Terms.jsx           # Términos y Condiciones
│   │   └── NotFound.jsx        # Página de error 404
│   ├── App.jsx                 # Layout global, rutas, ScrollManager y estado del modal
│   ├── index.css               # Tailwind CSS v4 y utilidades base (scroll-padding)
│   └── main.jsx                # Punto de entrada de React
├── eslint.config.js
├── index.html
├── package.json
└── vite.config.js              # base: '/medLensWebSite/'
```

---

## Desarrollo local

**Requisitos previos:** Node.js `>= 20.19` o `>= 22.12` (recomendado Node `22 LTS`) y npm.

```bash
# 1. Clonar el repositorio
git clone https://github.com/mateok13/medLensWebSite.git
cd medLensWebSite

# 2. Instalar dependencias
npm install

# 3. Iniciar el servidor de desarrollo
npm run dev
```

Debido a la configuración de subruta para GitHub Pages (`base: '/medLensWebSite/'`), el servidor local quedará disponible en:

```text
http://localhost:5173/medLensWebSite/
```

### Scripts disponibles

| Comando | Descripción |
| --- | --- |
| `npm run dev` | Inicia el servidor de desarrollo con HMR. |
| `npm run lint` | Ejecuta ESLint sobre todos los archivos `.js` y `.jsx`. |
| `npm run build` | Genera la compilación de producción en `dist/`. |
| `npm run preview` | Sirve localmente el contenido compilado de `dist/`. |

---

## Despliegue en GitHub Pages

El proyecto incluye el workflow [`.github/workflows/deploy.yml`](.github/workflows/deploy.yml), que en cada push a `main`:

1. Instala dependencias con `npm ci`.
2. Valida el código con `npm run lint`.
3. Compila con `npm run build`.
4. Publica `./dist` en **GitHub Pages**.

> **¿Dominio personalizado en el futuro?** Solo cambia `base: '/'` en `vite.config.js` y `pathSegmentsToKeep = 0` en `public/404.html`.

---

## Autor

Desarrollado por **Mateo ([mateok13](https://github.com/mateok13))** · **Pwala Tech** — Colombia  
Contacto: [`mateoroserok13@gmail.com`](mailto:mateoroserok13@gmail.com)
