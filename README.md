# GeoYoga · Sitio web

Sitio web bilingüe (español / francés) del método **GeoYoga**, una propuesta de yoga y geometría sagrada en movimiento. Diseñado, desarrollado y publicado por Néstor Briceño Estepa.

🔗 **Web en producción:** https://nestbric.github.io/geoyoga/

## Qué incluye

- **Web de una sola página** con secciones: método, galería, instructor, servicios y reserva de clases.
- **Contenido bilingüe ES / FR** con selector de idioma.
- **Formulario de reserva** conectado a un servicio externo de formularios (Web3Forms), sin servidor propio.
- **Páginas legales:** aviso legal, política de privacidad y política de cookies, con configuración de cookies.
- **Información de privacidad básica** junto al formulario (RGPD) y casilla de consentimiento.
- **SEO técnico:** URL canónica, meta descripción, etiquetas Open Graph y Twitter Card para compartir en redes, verificación de Google Search Console.
- **Diseño adaptable** (meta viewport) para móvil y escritorio.

## Tecnologías

- HTML, CSS y JavaScript, sin frameworks
- Alojamiento: **GitHub Pages** (gratuito, con HTTPS)
- Formularios: Web3Forms

## Estructura del proyecto

```
├── index.html      # Página principal
├── legal.html      # Aviso legal, privacidad y cookies
├── *.jpg / *.png   # Imágenes de la galería e instructor
└── README.md
```

## Despliegue

1. Repositorio público en GitHub.
2. En **Settings → Pages**, origen: rama `main`, carpeta `/ (root)`.
3. Cada cambio subido a `main` se publica automáticamente.

## Decisiones de diseño

- **Sin dependencias ni backend:** reduce el mantenimiento y el coste a cero.
- **Privacidad por diseño:** el formulario avisa de no incluir datos de salud y enlaza la política de privacidad antes del envío.
- **Bilingüe desde el principio**, porque el público y las clases son en español y francés.

## Posibles mejoras

- Auditoría Lighthouse (rendimiento, accesibilidad y SEO)
- Imágenes optimizadas (WebP y tamaños responsive)
- Mapa del sitio (`sitemap.xml`) y `robots.txt`

## Autor

**Néstor Briceño Estepa**
- Portafolio: https://nestbric.github.io/github.com-new/
- GitHub: [@nestbric](https://github.com/nestbric)
- LinkedIn: https://www.linkedin.com/in/nestbric/
