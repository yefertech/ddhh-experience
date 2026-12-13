# Celebra sin pólvora · segunda edición visual

Nueve escenas independientes: entrada nocturna con farol y luces trazadas, advertencia construida en SVG sin personaje, con tres pictogramas, hogar, refugio animal, ondas de tranquilidad, lista de emergencia, verbena, compromiso y cierre. Se reutiliza AmbientField, respetando movimiento reducido, pausa y visibilidad. Sin destellos bruscos ni audio obligatorio.

Las ocho imágenes antiguas fueron reemplazadas y se añade farol.webp. Nueve WebP transparentes de 800 × 800, 1.302.274 bytes en total; el navegador carga la escena actual y precarga la siguiente. La portada del tablero usa una composición nocturna distinta a DDHH; Open Graph v2 se genera en build y conserva los logos originales.

## Tarjetas
Farol, Postal, Mosaico, Manifiesto, Recuerdos, Refugio, Boleto, Verbena, Luces y Cuidado. Canvas compartido para vista previa y exportación PNG 1080 × 1350; ambos logos institucionales provienen de los recursos existentes. Selector rápido, flechas, deslizamiento horizontal y sorpresa; compartir archivo nativo cuando esté soportado, si no descarga y copia el mensaje. No se envían los datos personales al servidor.

Se mantienen los compromisos, anonimato, navegación y ruta. Validar orientaciones de emergencia con las autoridades locales antes de difusión institucional.

## Participación y persistencia
El mural interactivo usa seis símbolos SVG y visualiza los compromisos elegidos. El nombre se solicita en el cierre y permite anonimato o edición posterior. Los nombres, compromisos y estilos de cada campaña se conservan localmente en el navegador, con claves independientes y migración de los datos anteriores de sesión. El recorrido empieza en la bienvenida y no activa audio automáticamente. No se guardan los PNG ni datos en un servidor.

La colección se reconstruye mediante diez composiciones independientes: noche lateral, postal asimétrica, mosaico, póster tipográfico, álbum, refugio, entrada con talón, verbena, arcos de luz y pacto cosido. Cada una reserva sus propias zonas para firma, acciones y personaje. La galería genera miniaturas reales al abrirse; el pie institucional conserva los dos logos. El nombre ya no aparece en participación y la bienvenida no contiene escudos.

## Navegación y revisión de tarjetas
La rueda y el teclado avanzan y retroceden en el recorrido cuando cabe en el viewport. La escena final conserva scroll nativo. El mazo permite arrastrar con ratón, deslizar con tacto o usar flechas de teclado. El catálogo utiliza un diálogo nativo con miniaturas, cierre por Escape y retorno de foco. Los textos centrados se calculan respecto a sus cajas, con ajuste de tamaño y comprobación de límites de glifos. Las composiciones incorporan detalles vectoriales propios de diciembre.

## Escenas de pantalla completa
La campaña usa una cuadrícula con cabecera, contenido y navegación. Las ilustraciones y el mazo se dimensionan según el espacio real restante (unidades de contenedor), sin escalar los textos ni recortar el pie. En móviles bajos, el mural de compromisos se convierte en tres sellos horizontales y el cierre evita duplicar la lista ya visible en la tarjeta. Hay tratamiento para orientación horizontal, safe areas y teclado móvil. Se permite desplazamiento natural en alturas extremas o al editar el nombre para conservar accesibilidad. Las pruebas recorren todas las escenas en ocho tamaños de viewport.

## Carrusel social
El botón Compartir campaña abre un modal desde cualquier escena. Genera ocho JPEG 1080 × 1350 con paleta, mensajes, ilustraciones y motivos de las escenas informativas y de cierre; ambos logos se mantienen en el pie blanco. La selección de compromisos queda excluida del carrusel, pero permanece en el recorrido interactivo. Si se comparte desde esa escena, el modal abre la última imagen con QR (08/08). Las piezas son públicas, sin nombre ni elecciones guardadas. Se generan bajo demanda y se reutilizan durante la visita. Se puede compartir una imagen o las ocho mediante Web Share API, descargar JPG individual o colección ZIP sin dependencias. No se publica directamente en redes ni se altera el progreso de la experiencia.

## Apertura y piezas de difusión
La campaña de pólvora aparece primero en el tablero. La entrada presenta un farol SVG que se traza y enciende progresivamente, guirnaldas y el mensaje «Celebra sin pólvora», antes de revelar la bienvenida. Se puede omitir y respeta movimiento reducido. El carrusel elimina el encabezado y la línea: conserva únicamente el número en una esquina triangular. La última imagen integra un QR de alto contraste hacia la URL pública específica de prevención de pólvora, no al portal ni al servidor de desarrollo. Las pruebas contrastan los módulos del QR en el JPG exportado.

## Acabado de las tarjetas personalizadas
Las diez variantes prescinden de barras verticales junto a compromisos y de listas genéricas con checks. Los pictogramas SVG de participación se comparten con la exportación mediante Path2D; cada diseño emplea un tratamiento propio: símbolos de luz, sellos postales, papel plegado, cartel tipográfico, notas de álbum, rosetas, entrada perforada, banderines, pequeños faroles o sellos de cuidado. Las composiciones horizontales se centran y ajustan con una, dos o tres acciones. Boleto mantiene su talón sin una franja de color sólida. Las pruebas verifican 30 combinaciones de diseño y cantidad, con nombres largos y anonimato; adjuntan los PNG reales de las diez variantes con tres compromisos.

## Construcción del botón de avance
Al finalizar las animaciones finitas de entrada de cada escena, el botón de avance traza su flecha SVG, dibuja la cápsula y revela el texto. En participación conserva su icono de tarjeta y la validación de compromisos. El espacio se reserva desde el inicio, sin modificar el viewport. El botón se habilita tras la construcción; con pausa o movimiento reducido aparece de inmediato. Los gestos y el teclado siguen funcionando y no se espera a las animaciones ambientales infinitas.

Los controles inferiores de regreso y avance comparten la misma fase de entrada y construcción. El regreso conserva su círculo y traza la flecha hacia la izquierda; no se muestra en bienvenida. En el cierre, «Volver al inicio» utiliza la misma construcción SVG. La salida superior al tablero sigue disponible sin esperar la animación.
