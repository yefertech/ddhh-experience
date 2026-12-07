# Bienvenida · DDHH Gachetá

Primera composición de la campaña, inspirada en la narrativa visual de experiencias tipo Wrapped, sin replicar marcas ni gráficos de Spotify. Cuatro escenas: bienvenida con la familia original de Don Cívico, historia de la Declaración Universal, universalidad a partir del artículo 1 y cotidianidad. No incluye todavía el recorrido completo por los derechos.

## Diseño y movimiento
- La fecha se integra en la apertura y el arte de bienvenida, sin etiquetas o badges repetidos sobre el título. Las fechas históricas se tratarán como parte de la narrativa visual, no como rótulos de interfaz.
- Apertura de 1,78 s en cada carga de la aplicación: contornos trazados, disco expansivo y fecha cinética; dos hojas de telón con borde ondulado salen hacia arriba en sucesión. El contenido principal permanece montado pero oculto, sin iniciar sus animaciones, hasta que termina la segunda hoja. No se repite al regresar entre escenas. Se puede omitir pulsando el telón o Escape; se omite automáticamente con movimiento reducido. Un respaldo de 2,3 s evita bloqueos si no se recibe el evento de fin de animación.
- La bienvenida saluda explícitamente: «Te damos la bienvenida al Día de los Derechos Humanos». Se conserva «Diferentes historias. Los mismos derechos.» como lema secundario.
- Cuatro luces orgánicas ambientales se desplazan y deforman mediante transformaciones CSS, con gradientes radiales superpuestos que alternan su opacidad en ondas de color. La paleta se adapta a cada escena y un velo protege la legibilidad. No se añaden dependencias, filtros pesados ni bucles JavaScript. Respeta pausa, pestaña oculta y movimiento reducido.
- Una escena ocupa el viewport dinámico (100dvh); control de movimiento discreto, contenido y navegación pertenecen a la misma cuadrícula. En móviles se dispone verticalmente, en escritorio se usan dos columnas.
- La entrada está coreografiada con máscaras de palabras, contornos SVG dibujados progresivamente, aparición del disco, entrada del personaje y señales orbitales. El arte está separado del texto. La animación ambiental se detiene en pestañas ocultas, y puede desactivarse.
- Los contornos son abstractos, no un mapa geográfico oficial. El icono de corazón es un recurso de campaña provisional, no un escudo municipal.
- Se mantiene el WebP original como protagonista. Los 11 SVG complejos de Adobe siguen disponibles bajo demanda, no se precargan.
- Navegación mediante una flecha vertical animada, líneas de progreso sin numeración, rueda del ratón, flechas del teclado cuando no hay controles enfocados y deslizamientos verticales. La escena activa se anuncia mediante foco de encabezado.
- Las pantallas de altura extrema o el zoom que impida leer el contenido admiten desplazamiento por accesibilidad. No se fuerza el bloqueo del zoom.
- Sin música, sin reproducción automática de escenas y sin almacenamiento de datos personales.

## Validación
`pnpm build`, `pnpm lint`, `pnpm exec playwright install chromium`, `pnpm exec playwright test`. Se incluyen pruebas de viewport, carga del personaje, navegación, foco y preferencia de movimiento reducido. Revisar visualmente en dispositivos físicos antes de publicar.

La interfaz de bienvenida no incluye encabezados institucionales, eslóganes, contador de escenas ni control de repetición. Se conserva la identificación institucional en los metadatos y el mensaje territorial en la composición. La paleta de campaña es una propuesta gráfica. La vista de galería independiente anterior se retira.

El paisaje sonoro opcional se documenta en [paisaje sonoro](paisaje-sonoro.md). La apertura inicial sigue siendo silenciosa: el sonido solo puede empezar con una interacción voluntaria.

## Acciones de bienvenida
La acción principal «Continuar recorrido» utiliza una mano SVG con flecha ascendente y tres gestos suaves para indicar deslizar hacia arriba; al tocarla avanza a Historia. El acceso directo «Crea tu tarjeta» se mantiene como botón secundario de solo icono, con nombre accesible, título y ayuda temporal. La pausa y la preferencia de movimiento reducido conservan una guía estática.
