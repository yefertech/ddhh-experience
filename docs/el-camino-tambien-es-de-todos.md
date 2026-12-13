# El camino también es de todos — recursos gráficos

Cuarta campaña de NarrUX: seguridad vial para peatones, ciclistas, motociclistas y conductores. Paleta prevista: azul petróleo, amarillo y gris asfalto.

Nueve ilustraciones independientes, generadas para esta campaña. WebP con canal alfa, calidad 83, máximo 1200 px por lado, proporciones originales. No se incorporan las versiones de la primera colección descartada.

| Recurso | Uso previsto | Dimensiones | Bytes |
| --- | --- | --- | ---: |
| `bienvenida.webp` | Don Cívico con chaleco reflectante y señal peatonal: bienvenida | 900 × 1200 | 215112 |
| `municipio.webp` | Diorama vial inspirado en Gachetá: apertura y postales | 1200 × 900 | 333994 |
| `peatones.webp` | Cruce peatonal con Don Cívico, niña o niño y persona mayor | 1200 × 900 | 383022 |
| `ciclistas.webp` | Ciclista con casco y elementos reflectantes | 1200 × 900 | 206940 |
| `motociclistas.webp` | Motociclista con casco integral y equipo protector | 1200 × 900 | 206142 |
| `conductores.webp` | Conductor con cinturón de seguridad (personaje secundario) | 1200 × 900 | 294206 |
| `proteccion.webp` | Elementos de protección y visibilidad | 1200 × 900 | 309374 |
| `senalizacion.webp` | Motivos decorativos de señalización | 1200 × 900 | 264100 |
| `decisiones.webp` | Recurso de reserva (no utilizado en el recorrido actual) | 1200 × 900 | 350162 |

Total PNG original: 21.872.141 bytes. Total WebP: 2.563.052 bytes (88,3 % de reducción). El manifiesto registra dimensiones, tamaños y SHA-256.

## Consideraciones para el desarrollo

- Usar `/assets/seguridad-vial/` para las nuevas escenas, postales y piezas de difusión. Las otras campañas permanecen independientes.
- El conductor con bigote es un personaje secundario, no Don Cívico.
- La plaza es una interpretación artística, no una representación exacta de la circulación real del municipio.
- Las señales de fieltro son decorativas: la señal octogonal con mano y el semáforo con tres luces visibles no constituyen una guía normativa. En las interacciones educativas, diseñar pictogramas SVG ajustados a la señalización colombiana vigente y mostrar una sola fase activa del semáforo.
- La ilustración de decisiones se conserva como recurso de archivo; no se muestra en la experiencia.
- La presentación se publica como cuarta experiencia, primera en el tablero.

## Experiencia
Ocho hitos, apertura con carretera trazada y vehículo animado, composiciones panorámicas y alternadas, laboratorio de tres señales con fases de semáforo seleccionables, recorrido libre sin preguntas ni evaluación, compromisos de uno a tres, firma opcional y diez tarjetas. Ocho piezas públicas, QR en la última, PNG/JPG/ZIP y catálogo modal. Datos exclusivamente locales. Los pictogramas son esquemas educativos, no sustituyen el Manual de Señalización Vial ni la formación en conducción.

## Revisión de las tarjetas y legibilidad
Las diez composiciones reservan cajas de texto independientes de los motivos de carretera. Se reconstruyeron especialmente Señal, Circuito, Pasaporte y Horizonte; Cebra utiliza la ilustración peatonal y Circuito la motocicleta. Los títulos, nombres, acciones y etiquetas de numeración se verifican mediante muestreo del fondo real en Canvas antes de pintar el texto (objetivo mínimo 4,5:1), además de la comprobación de límites de glifos. El mismo control se aplica a las ocho imágenes públicas, sin modificar los logos ni el QR. La auditoría de navegador cubre treinta PNG con firma vacía, larga y corta y uno a tres compromisos. No constituye una certificación integral de accesibilidad.

La escena de evaluación se retiró por completo. Desde el laboratorio de señales se puede avanzar al destino o acceder directamente desde los hitos, sin respuestas ni requisitos de evaluación. Los compromisos solo son necesarios para generar la tarjeta. Las antiguas respuestas locales, si existen, ya no se leen ni se escriben.

## Arrastre del mazo de postales
La postal superior sigue en tiempo real el desplazamiento horizontal del dedo o ratón; el diseño contiguo aparece debajo cuando está disponible. Al superar el umbral (40 px o el 18 % del ancho, el mayor de los dos) la postal sale en la dirección del gesto y se selecciona el diseño siguiente o anterior. Un gesto corto o cancelado devuelve la postal al centro. La pausa y la preferencia de movimiento reducido eliminan la inclinación y las transiciones automáticas, pero conservan el arrastre directo. Las flechas, teclado, catálogo, descargas y exportación no cambian. Las pruebas comprueban la posición antes de soltar tanto con ratón como con contacto táctil.
