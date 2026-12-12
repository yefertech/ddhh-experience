# Identidad para compartir el sitio

La portada social no es una nueva escena ni una tarjeta personalizada. Es una imagen JPEG de 1200 × 630 px para la previsualización del enlace en WhatsApp, Facebook y otras plataformas. Usa los recursos originales de la familia de Don Cívico, los logos institucionales, rotulación fija en Space Grotesk Bold convertida en trazados SVG y la paleta de bienvenida.

## Preparación
- `pnpm preparar:identidad` genera la portada, un favicon PNG de 32 px y un icono Apple de 180 px en public/assets/social.
- El mismo paso se ejecuta en dev y build. La dependencia de Canvas es exclusiva de desarrollo/compilación; no entra en el bundle React.
- El favicon SVG está versionado en public/favicon.svg. Las imágenes rasterizadas se generan automáticamente y no necesitan mantenerse como copias manuales.

## URL pública
El plugin de Vite escribe los metadatos directamente en index.html antes de publicar, incluyendo Open Graph, Twitter Card, dimensiones, descripción accesible, URL canónica y HTTPS. Para el dominio definitivo se prefiere VITE_PUBLIC_SITE_URL y luego URL de Netlify, que identifica producción incluso desde deploy previews. No se inventa un dominio ni se usa localhost. En local sin una URL HTTPS pública los metadatos de imagen mantienen su ruta relativa y se omite canonical/og:url. Para otro proveedor, configurar VITE_PUBLIC_SITE_URL antes de compilar.

## Validación
Comprobar la portada en /assets/social/ddhh-gacheta-2026-v2.jpg y el HTML servido. Una vez publicado, revisar la vista previa en Facebook Sharing Debugger y WhatsApp; las redes pueden guardar en caché una vista anterior. Las diez tarjetas sociales personales conservan su exportación y descripción sin enlaces. No se han añadido cookies, scripts de terceros ni servicios de rastreo.

## Corrección de portada social v2
La rotulación fija se conserva en `resources/social/portada-texto.svg` como trazados (Space Grotesk Bold, OFL), evitando discrepancias de tamaño y glifos del renderizado de fuentes variables en Canvas durante el build. El lema, la fecha, la familia y los logos se centran dentro del área segura de un recorte cuadrado; los elementos laterales son decorativos. Los metadatos apuntan a un nombre de imagen nuevo para reducir problemas de caché. Se conserva el recurso anterior como alias de la imagen nueva. No se modifica la generación de tarjetas personales. Los clientes pueden conservar el HTML o la vista previa del enlace previamente compartido; comprobar también un enlace con un parámetro de versión y la herramienta de depuración de Facebook.

## Portal y campañas
El catálogo raíz tiene metadatos y portada social propios. Derechos Humanos conserva su imagen original y sus metadatos en `/campanas/derechos-humanos/`, servidos en HTML independiente. Los enlaces nuevos de QR y pacto apuntan a esa ruta. Los QR ya impresos con la raíz siguen llegando al portal, desde donde se abre la campaña.

## NarrUX · Revelado fotográfico
El portal usa `narrux-v1.jpg`, la marca trazada en `resources/social/narrux-wordmark.svg`, icono SVG propio y favicon/Apple PNG específicos. Derechos Humanos utiliza `ddhh-gacheta-2026-v3.jpg`: la familia sobre papel fotográfico, rotulación original y logos originales. Los JPEG anteriores se conservan para enlaces en caché. Ambos documentos HTML declaran título, descripción, sitio, imagen, dimensiones, texto alternativo, Twitter Card, URL canónica y URL de la imagen HTTPS. Se usa el dominio público configurado, el de producción de Netlify o el dominio histórico conocido como alternativa. No se modifica el nombre de archivos ni contenido de las tarjetas personales. Las portadas se generan durante dev/build sin fuentes del sistema ni dependencias nuevas.
