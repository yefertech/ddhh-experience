# Bienvenida · DDHH Gachetá

Primera composición de la campaña, inspirada en la narrativa visual de experiencias tipo Wrapped, sin replicar marcas ni gráficos de Spotify. Dos escenas: bienvenida con la familia original de Don Cívico y prólogo del artículo 1. No incluye todavía el recorrido completo por los derechos.

## Diseño y movimiento
- Una escena ocupa el viewport dinámico (100dvh); encabezado, contenido y navegación pertenecen a la misma cuadrícula. En móviles se dispone verticalmente, en escritorio se usan dos columnas.
- La entrada está coreografiada con máscaras de palabras, contornos SVG dibujados progresivamente, aparición del disco, entrada del personaje y señales orbitales. El arte está separado del texto. La animación ambiental se detiene en pestañas ocultas, y puede desactivarse o repetirse.
- Los contornos son abstractos, no un mapa geográfico oficial. El icono de corazón es un recurso de campaña provisional, no un escudo municipal.
- Se mantiene el WebP original como protagonista. Los 11 SVG complejos de Adobe siguen disponibles bajo demanda, no se precargan.
- Navegación mediante botones, flechas del teclado cuando no hay controles enfocados y gestos horizontales. La escena activa se anuncia mediante foco de encabezado.
- Las pantallas de altura extrema o el zoom que impida leer el contenido admiten desplazamiento por accesibilidad. No se fuerza el bloqueo del zoom.
- Sin música, sin reproducción automática de escenas y sin almacenamiento de datos personales.

## Validación
`pnpm build`, `pnpm lint`, `pnpm exec playwright install chromium`, `pnpm exec playwright test`. Se incluyen pruebas de viewport, carga del personaje, navegación, foco y preferencia de movimiento reducido. Revisar visualmente en dispositivos físicos antes de publicar.

El texto institucional se usa sin logos oficiales adjuntos. La paleta de campaña es una propuesta gráfica; no se afirma que las franjas decorativas sean la bandera del municipio. La vista de galería independiente anterior se retira.
