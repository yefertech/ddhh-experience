# Gachetá empieza por ti — recursos gráficos

Colección original de nueve ilustraciones de Don Cívico para la nueva campaña de cultura ciudadana. Paleta oliva, crema y terracota. WebP con canal alfa, proporciones originales, calidad 82–83; sin reutilizar los recursos de las campañas anteriores.

| Archivo | Uso previsto | Dimensiones |
| --- | --- | --- |
| `bienvenida.webp` | Bienvenida y guía del recorrido | 720 × 900 |
| `limpieza.webp` | Limpieza colaborativa | 720 × 900 |
| `residuos.webp` | Separación de residuos | 720 × 900 |
| `parque.webp` | Cuidado del mobiliario público | 720 × 900 |
| `convivencia.webp` | Diálogo y convivencia | 720 × 900 |
| `naturaleza.webp` | Protección ambiental | 720 × 900 |
| `movilidad.webp` | Movilidad segura | 720 × 900 |
| `decisiones.webp` | Ilustración original de decisiones (recurso conservado) | 720 × 900 |
| `municipio.webp` | Paisaje ilustrado del municipio y cierre | 1200 × 900 |

Total original: 22.955.041 bytes. Total optimizado: 1.832.330 bytes (reducción de 92,0 %). El manifiesto incluye dimensiones, peso y SHA-256.

Notas para la implementación: la plaza es una interpretación artesanal basada en la iglesia de dos torres, el monumento, las escalinatas, las palmeras y el árbol de la plaza real de Gachetá, con montañas y costuras de fieltro. No es una reproducción arquitectónica exacta. La ilustración de residuos usa recipientes de colores decorativos; para contenido educativo sobre separación en Colombia, usar pictogramas y colores normativos correctos, no tratar esa ilustración como guía de clasificación. Los recursos están disponibles en `/assets/ciudadania/`. La campaña se integra como entrada independiente y aparece primero en el tablero.

## Recorrido
Nueve escenas: Amanecer, El saludo, Nuestro parque, Nuestras calles (limpieza, clasificación y movilidad), Nuestros vecinos, Nuestra naturaleza, Pequeñas acciones, La transformación y Mi Gachetá. Tres gestos cotidianos se exploran libremente mediante botones con iconos, ilustraciones y mensajes de impacto comunitario. No hay preguntas, puntuaciones ni respuestas correctas o incorrectas; la navegación nunca exige explorar los tres gestos. La transformación presenta los tres elementos del paisaje SVG como una aspiración colectiva, no una medición de impacto real ni una réplica exacta del territorio. El cierre permite elegir entre uno y tres compromisos, firmar de forma opcional y generar diez postales. Los compromisos, firma y diseño se guardan exclusivamente en localStorage bajo el prefijo narrux:ciudadania. La navegación admite flechas, rueda, gestos, pausa y movimiento reducido; los gestos y el cierre mantienen sus controles específicos. El carrusel público tiene siete imágenes (omite pequeños gestos y transformación), numeración triangular, logos, QR directo en cierre, descarga JPG y ZIP. Referencia de separación: artículo 4 de la Resolución 2184 de 2019, https://www.minambiente.gov.co/preguntas-frecuentes/. Se prioriza el acceso al contenido en alturas extremas y con teclado abierto.

## Coreografía de las escenas
La apertura combina el paisaje SVG construido por capas con la plaza real reinterpretada en fieltro. Cada escena tiene su propia escenografía vectorial: amanecer, saludos, parque, calles con variantes, diálogo, naturaleza y pequeños gestos. Los trazados, recortes de papel, personaje y mensaje aparecen escalonados; la transformación y la postal tienen revelados propios. Los controles inferiores esperan las entradas finitas y conservan su espacio; la flecha de avance realiza una pequeña invitación periódica una vez disponible. La pausa y el movimiento reducido permiten avanzar de inmediato. No se agregan dependencias ni imágenes pesadas.

## Plaza vectorial y pistas de interacción
La apertura y la transformación usan un SVG original único, construido por capas (cielo, montañas, edificio de arcos, templo, torres, terrazas, árbol, palmeras, monumento, jardines y costura final). La escena final utiliza solo el WebP artesanal; no se superponen las dos iglesias. Referencias consultadas: https://commons.wikimedia.org/wiki/File:Iglesia_de_Gacheta.jpg y https://commons.wikimedia.org/wiki/File:Iglesia_de_Gacheta_Cundinamarca.jpg ; https://www.detour.cundinamarca.gov.co/cities/gacheta . La geometría, montañas y colores son una adaptación artística, no levantamiento arquitectónico. Las indicaciones de mano (tocar/deslizar) aparecen junto a opciones reales, y el ojo marca las escenas de observación. Las ilustraciones son decorativas, no botones. La pausa y el movimiento reducido conservan las indicaciones estáticas.
