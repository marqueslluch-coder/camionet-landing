# Camionet — Landing page

Landing de una sola página para captar miembros del canal de WhatsApp de Camionet (empresarios y transportistas). Sitio estático, sin build ni dependencias — HTML, CSS y JS puro.

## Estructura del proyecto

```
camionet-project/
├── index.html          → página principal
├── css/
│   └── styles.css       → todos los estilos
├── js/
│   └── main.js           → interactividad (scroll, formulario, animaciones)
├── assets/
│   ├── logo.png / logo.webp     → logotipo (fondo transparente)
│   ├── og-image.png              → imagen para compartir en redes sociales
│   ├── favicon.svg / .ico        → iconos del sitio
│   ├── favicon-16.png / favicon-32.png
│   ├── apple-touch-icon.png
│   └── icon-512.png
├── site.webmanifest      → metadatos de icono/PWA
├── robots.txt
├── sitemap.xml
├── netlify.toml          → cabeceras de caché/seguridad para Netlify
├── vercel.json           → cabeceras de caché/seguridad para Vercel
└── README.md
```

No hay paso de compilación (build). Es HTML/CSS/JS puro: se sube tal cual y ya funciona.

## Desplegar gratis en Netlify

**Opción A — arrastrar y soltar (la más rápida):**
1. Ve a [app.netlify.com/drop](https://app.netlify.com/drop)
2. Arrastra la carpeta `camionet-project` completa
3. Netlify te da una URL pública al instante (tipo `https://algo-random.netlify.app`)

**Opción B — con Git:**
1. Sube esta carpeta a un repositorio de GitHub/GitLab
2. En Netlify: "Add new site" → "Import an existing project"
3. Build command: (déjalo vacío) — Publish directory: `.`
4. Deploy

## Desplegar gratis en Vercel

1. Sube la carpeta a un repositorio de GitHub/GitLab/Bitbucket
2. Ve a [vercel.com/new](https://vercel.com/new) e importa el repositorio
3. Framework Preset: **Other** — Vercel detectará que es un sitio estático automáticamente
4. Deploy

También puedes usar la CLI: `npx vercel` dentro de la carpeta del proyecto.

## Qué revisar antes o después de publicar

- **Dominio real**: el `index.html`, `robots.txt` y `sitemap.xml` usan `https://www.camionet.es/` como marcador de posición para las etiquetas SEO (canonical, Open Graph, sitemap). Sustitúyelo por tu dominio real cuando lo tengas — no es obligatorio para que el sitio funcione y se pueda desplegar, solo mejora el SEO.
- **Enlaces de WhatsApp**: están en `js/main.js`, al principio del archivo, como constantes `WHATSAPP_URL_EMPRESARIO` y `WHATSAPP_URL_TRANSPORTISTA`.
- **Redes sociales del footer**: los iconos de Instagram/WhatsApp/LinkedIn apuntan a `#` — añade tus URLs reales en `index.html` cuando las tengas.
- **Aviso legal / Política de privacidad**: actualmente muestran un `alert()` de ejemplo (buscar `legalLink` y `privacyLink` en `js/main.js`). Sustitúyelo por enlaces a páginas reales cuando las tengas redactadas.

## Optimizaciones ya incluidas

- **SEO**: meta description, Open Graph, Twitter Card, imagen de compartir (`og-image.png`), datos estructurados (JSON-LD), `sitemap.xml` y `robots.txt`.
- **Rendimiento**: logotipo servido en WebP con fallback a PNG, `preconnect`/`preload` a fuentes y logo, JS cargado con `defer`, cabeceras de caché de un año para CSS/JS/assets (Netlify y Vercel).
- **Accesibilidad**: enlace "saltar al contenido", roles ARIA en el selector de perfil, textos alternativos, anillos de foco visibles para navegación por teclado, `prefers-reduced-motion` respetado.
- **Responsive**: mobile-first, igual que en el diseño original — sin cambios visuales.

El diseño y el contenido son exactamente los mismos que en la versión de artefacto — solo se ha reorganizado en archivos y se han añadido las mejoras de SEO/rendimiento/accesibilidad descritas arriba.
