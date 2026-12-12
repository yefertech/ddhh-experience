# NarrUX · Plataforma de campañas y presentaciones

El portal es independiente de las campañas. La raíz `/` muestra exclusivamente experiencias publicadas. La primera es `/campanas/derechos-humanos/`, que mantiene su aplicación completa, controles y recursos. Se utiliza una arquitectura multipágina de Vite: cada entrada tiene HTML estático y un módulo propio, sin requerir backend ni un router adicional. Así los rastreadores sociales reciben los metadatos adecuados sin JavaScript y cada campaña carga solo su entrada y dependencias.

## Añadir una experiencia

1. Crear el contenido React de la campaña en un módulo propio, con sus recursos y estilos aislados.
2. Crear su entrada `campanas/<slug>/index.html`, con metadatos y script de entrada propios.
3. Usar un slug de letras minúsculas, números y guiones en la carpeta y en `data-campaign="<slug>"` del elemento `html`. Vite detecta las entradas automáticamente; el plugin de metadatos toma la ruta del slug y la portada del `og:image` declarado como `/assets/social/<archivo>`.
4. Agregar una entrada en `src/portal/catalog.ts`: slug, enlace, título, fecha, categoría, portada, descripción y paleta. El catálogo renderiza automáticamente sus tarjetas; no es necesario alterar el JSX.
5. Añadir regreso al catálogo, pruebas y revisar enlaces de recursos y QR de la campaña.

La creación se hace por código, no hay todavía un editor visual, gestión de borradores ni publicación desde el navegador. El catálogo solo contiene campañas reales; las futuras se agregan cuando estén listas. La marca es NarrUX; el dominio histórico se conserva hasta una migración controlada. Los recursos existentes, la firma de sesión y las exportaciones de DDHH conservan sus nombres.

## Diseño

El portal reutiliza AmbientField y las fuentes locales Space Grotesk y Manrope. Las tarjetas tienen disco, órbitas, motivos y paleta propia; cada registro puede usar una portada diferente. El motion respeta la pausa, el movimiento reducido y la visibilidad de la pestaña. Los enlaces son nativos, compatibles con recarga, historial y acceso directo. La navegación de escenas de DDHH se mantiene dentro de la campaña.

## Compatibilidad

El dominio actual se mantiene. Los enlaces antiguos a la raíz llevan al catálogo; la tarjeta de DDHH abre el recorrido en un clic. Los QR nuevos de DDHH enlazan directamente a la campaña, no al catálogo. La dirección manual del QR sigue siendo configurable. Los enlaces sin ruta ya distribuidos no se pueden modificar retrospectivamente. Netlify conserva su configuración de publicación de dist.

El catálogo usa fotografías sobre papel crema, cintas semitransparentes e inclinaciones alternadas; una tarjeta centrada cuando hay una experiencia y una cuadrícula de hasta tres columnas cuando crece. En móvil conserva una columna. El revelado de exposición y contraste es finito; el balanceo es de 0,65 grados en nueve segundos y se pausa al enfocar o pasar el cursor. La pausa global y movimiento reducido muestran directamente el estado final. No se crean tarjetas vacías.

## Tablero fotográfico
El catálogo no muestra un título de sección ni un contador visible. Las fotografías están fijadas a un tablero de corcho de textura SVG repetible, marco de madera biselado, uniones en inglete y sombras de contacto. El tablero se adapta al número de campañas publicadas y al ancho de pantalla, sin tarjetas ficticias. La región conserva su nombre accesible «Tablero de experiencias». Se mantienen el revelado, el movimiento sutil, la pausa y las rutas existentes.
