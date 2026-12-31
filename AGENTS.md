# AGENTS.md — MedLens WebSite

Contexto técnico, arquitectura y reglas de trabajo para agentes que operen en este repositorio.

## 1. Resumen del proyecto

- **Nombre del paquete:** `com.pwalatech.medlens` (`version: 0.0.0`, `private: true`, `"type": "module"`).
- **Producto:** Sitio web promocional (landing page) de **MedLens**, una aplicación Android desarrollada por **Pwala Tech** para escanear recetas médicas, organizar medicamentos y gestionar recordatorios locales.
- **Repositorio:** `https://github.com/mateok13/medLensWebSite.git` (rama principal: `main`).
- **Idioma de la interfaz y copy:** Español.
- **Distribución de la app:** Enlace directo a APK alojado en GitHub Releases:
  `https://github.com/mateok13/medLensWebSite/releases/download/v1.0.0/MedLens-v1.0.0.apk`

## 2. Stack tecnológico

- **UI:** React `^19.2.8` + React DOM `^19.2.8` (JavaScript / JSX, **sin TypeScript**; `@types/react` y `@types/react-dom` provienen de la plantilla de Vite).
- **Bundler / Dev server:** Vite `^8.3.0` (`8.4.6` instalado) con `@vitejs/plugin-react` `^6.1.1`.
- **Estilos:** Tailwind CSS `^4.3.3` mediante `@tailwindcss/vite` `^4.3.3` (configuración CSS-first con `@import "tailwindcss";` en `src/index.css`; **no existe `tailwind.config.js`**).
- **Enrutamiento:** `react-router-dom` `^7.18.3` (`BrowserRouter`, `Routes`, `Route`, `Link`).
- **Linting:** ESLint `^10.10.0` (flat config en `eslint.config.js`) con `@eslint/js`, `eslint-plugin-react-hooks`, `eslint-plugin-react-refresh` y `globals`.
- **Entorno verificado:** Node `v26.15.1`, npm `10.5.0`.
- **Sin configurar actualmente:** tests automatizados, formatter dedicado (Prettier), CI/CD ni configuración de hosting/SPA fallback (`vercel.json`, `netlify.toml`, `_redirects`).

## 3. Scripts y verificación

Definidos en `package.json`:

| Comando | Descripción | Estado verificado |
| --- | --- | --- |
| `npm run dev` | Inicia el servidor de desarrollo de Vite. | — |
| `npm run build` | Genera el build de producción en `dist/`. | OK (`310ms`) |
| `npm run lint` | Ejecuta `eslint .` sobre `**/*.{js,jsx}` (ignora `dist`). | OK (0 errores) |
| `npm run preview` | Sirve localmente el contenido de `dist/`. | — |

Tras cambios en código o estilos, ejecutar al menos `npm run lint` y `npm run build`.

## 4. Estructura del proyecto

```text
medLensWebSite/
├── index.html                  # Entrada HTML (monta #root y /src/main.jsx)
├── vite.config.js              # Plugins: react() y tailwindcss()
├── eslint.config.js            # ESLint flat config para JS/JSX
├── package.json                # Dependencias y scripts
├── package-lock.json           # Lockfile de npm (con cambios sin commitear)
├── README.md                   # Descripción breve del proyecto
├── public/
│   ├── favicon.svg             # Referenciado en index.html (icono por defecto de plantilla)
│   └── icons.svg               # Remanente de plantilla Vite (sin uso)
└── src/
    ├── main.jsx                # Renderiza <App /> con StrictMode e importa index.css
    ├── index.css               # @import "tailwindcss"; + scroll-behavior: smooth
    ├── App.jsx                 # Layout global (Navbar + main + Footer) y rutas
    ├── App.css                 # Remanente de plantilla Vite (NO se importa)
    ├── components/
    │   ├── Navbar.jsx          # Header sticky, menú desktop y menú hamburguesa móvil
    │   └── Footer.jsx          # Footer con logo, copyright dinámico, links legales y Pwala Tech
    ├── pages/
    │   ├── Landing.jsx         # Hero + sección #caracteristicas con 4 tarjetas
    │   ├── Privacy.jsx         # Página legal: Políticas de Privacidad (versión inicial)
    │   └── Terms.jsx           # Página legal: Términos y Condiciones (versión inicial)
    └── assets/
        ├── app_icon.png        # Logo MedLens (~1.2 MB; usado en Navbar, Footer y Landing)
        ├── hero_phone.png      # Mockup de app (~200 KB; usado en Landing)
        ├── hero.png            # Remanente de plantilla Vite (sin uso)
        ├── react.svg           # Remanente de plantilla Vite (sin uso)
        └── vite.svg            # Remanente de plantilla Vite (sin uso)
```

## 5. Arquitectura y convenciones actuales

### Layout y rutas (`src/App.jsx`)
- Envuelto en `<BrowserRouter>` con un contenedor `flex flex-col min-h-screen bg-slate-50 text-slate-800 font-sans`.
- `<Navbar />` fijo arriba (`sticky top-0 z-50`), `<main className="flex-grow">` para las rutas y `<Footer />` al pie.
- Rutas declaradas:
  - `/` → `Landing`
  - `/politicas-de-privacidad` → `Privacy`
  - `/terminos-y-condiciones` → `Terms`
- No existe ruta fallback (`*` / 404) ni manejo automático de scroll al cambiar de ruta.

### Componentes e iconos
- Componentes funcionales con export default (`function Nombre() { ... } export default Nombre;`), en archivos `.jsx` con PascalCase.
- Iconos implementados como **SVGs inline** (no hay librería de iconos instalada).
- Imágenes activas importadas como módulos ES desde `src/assets/` para que Vite las empaquete y haga hashing.

### Diseño y paleta de colores
- **Header / Hero:** Gradiente `bg-gradient-to-r from-slate-950 via-blue-900 to-slate-950`, texto blanco/slate-300 y acentos `blue-400`.
- **Sección `#caracteristicas`:** Fondo `bg-white`, títulos `blue-950`, acentos `blue-500`/`blue-600`, tarjetas `bg-blue-50 rounded-2xl`.
- **Footer:** Fondo `bg-slate-950`, actualmente usa acentos `teal-400` (inconsistente con el `blue-400` del resto del sitio).
- **Contenedor estándar:** `max-w-6xl mx-auto px-4` en `Navbar`, `Landing` y `Footer`; `max-w-3xl mx-auto px-4 py-12` en páginas legales.
- **Responsive:** Mobile-first con breakpoints `sm`, `md` y `lg`.

## 6. Estado actual y hallazgos conocidos

### Estado de Git
- Rama `main` alineada con `origin/main`.
- `package-lock.json` tiene cambios sin commitear (`559 insertions, 913 deletions`). No revertir ni commitear salvo indicación explícita del usuario.
- Historial reciente relevante:
  - `00f509c`: *"falta agregar la codicion al boton de descargar y mejorar las paginas de politicas y terminos"*
  - `2ae83c3`: *"base de la pagina web lista"*

### Pendientes explícitos del proyecto
1. **Condición en el botón de descarga:** Tanto `Navbar.jsx` como `Landing.jsx` tienen enlaces directos `<a href={APK_URL} download>` sin validación de dispositivo/SO, estado ni comportamiento condicional.
2. **Mejorar páginas legales (`Privacy.jsx` y `Terms.jsx`):** Actualmente son borradores de 2 secciones cada una. Conviene alinearlas con las capacidades reales mencionadas en `Landing.jsx` (p. ej., escaneo de recetas / cámara / IA vs. procesamiento puramente local y permisos solo de alarmas y notificaciones).

### Deuda técnica y detalles detectados
- **`APK_URL` duplicada** en `src/components/Navbar.jsx` y `src/pages/Landing.jsx` (candidata a centralizarse en `src/constants/` o similar).
- **`index.html`:** tiene `lang="en"` (debería ser `lang="es"`), `<title>com.pwalatech.medlens</title>` en vez de `MedLens`, y usa `/favicon.svg` genérico de la plantilla.
- **Navegación con hash en `Navbar.jsx`:** `<a href="/#caracteristicas">` provoca recarga completa al usarse fuera o dentro del flujo SPA.
- **Consistencia visual y móvil en `Footer.jsx`:** mezcla `teal-400` frente a `blue-400` y usa `gap-15` (`3.75rem`), lo que puede quedar demasiado ancho en móviles estrechos.
- **Consistencia de copy legal:** `Footer.jsx` dice *"Política de Privacidad"* (singular) mientras que `Privacy.jsx` y la ruta usan *"Políticas de Privacidad"* (plural).
- **Peso de `src/assets/app_icon.png`:** pesa `~1.2 MB` para un icono renderizado entre `24px` y `80px` (impacta el peso del build).
- **Rutas SPA:** Al usar `BrowserRouter`, el hosting estático necesitará rewrite a `index.html` para que `/politicas-de-privacidad` y `/terminos-y-condiciones` no devuelvan 404 al recargar.
- **Archivos sin usar de la plantilla Vite:** `src/App.css`, `src/assets/hero.png`, `src/assets/react.svg`, `src/assets/vite.svg`, `public/icons.svg`.

## 7. Reglas para agentes

1. **Idioma:** Todo texto visible al usuario, documentación interna y mensajes finales deben estar en español (manteniendo nombres técnicos de código en su forma existente).
2. **Respetar el stack:** Usar JavaScript/JSX (no migrar a TypeScript), Tailwind CSS v4 (no crear `tailwind.config.js`) y React Router DOM v7. No añadir librerías nuevas (iconos, estado, CSS) salvo que el usuario lo pida o esté claramente justificado.
3. **Convenciones de código:** Componentes funcionales en `src/components/` o `src/pages/` (PascalCase, `.jsx`, export default). Importar assets desde `src/assets/` vía ES imports.
4. **Configuración compartida:** Al tocar el flujo de descarga del APK, evitar seguir duplicando `APK_URL` entre `Navbar.jsx` y `Landing.jsx`; extraerla a un módulo compartido.
5. **Alcance controlado:** No eliminar archivos remanentes de la plantilla, no optimizar imágenes binarias ni modificar `package-lock.json` a menos que la tarea lo solicite. No inventar afirmaciones legales o de privacidad (permisos, tratamiento de datos o IA) sin confirmar con el usuario cómo opera realmente la app Android.
6. **Validación:** Antes de finalizar cualquier cambio de código, ejecutar `npm run lint` y `npm run build` y reportar el resultado.
