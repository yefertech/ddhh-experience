# Ellos también son familia

Experiencia de bienestar animal de NarrUX, disponible en /campanas/bienestar-animal/. Ocho escenas: bienvenida, tenencia responsable, alimentación, refugio, salud preventiva, adopción responsable, protección y postal. Sin cuestionarios ni evaluación.

Paleta: terracota #B66D50, beige #F2E5D1 y verde salvia #879C7D, con tonos de contraste para lectura. Seis WebP aprobados en public/assets/bienestar-animal; salud y adopción reutilizan composiciones generales, no representan procedimientos veterinarios ni una entrega de adopción específica. Los SVG se construyen por capas; la ilustración queda contenida en su área, con pausa y preferencia de movimiento reducido. Navegación manual, por teclado, gestos y rueda cuando no hay scroll natural. En alturas extremas o teclado virtual se permite desplazamiento para preservar accesibilidad.

La participación permite elegir de uno a tres compromisos, sortear tres, firmar opcionalmente y revelar diez postales PNG. La galería pública contiene ocho JPG de 1080 × 1350 y exportación ZIP, con uso de Web Share API cuando se admite compartir archivos; si no, descarga. No transmite datos personales: nombre, compromisos y estilo se guardan localmente con prefijo narrux:animal. La portada social se genera durante el build. Pruebas e2e en tests/e2e/animal.spec.ts.
