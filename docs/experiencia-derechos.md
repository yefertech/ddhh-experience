# Escena 05 · Conoce tus derechos

Once mundos horizontales, en el orden y con los nombres de las pancartas originales. No representan todos los derechos humanos. Los textos son síntesis pedagógicas basadas en la [Declaración Universal](https://www.un.org/es/about-us/universal-declaration-of-human-rights) y la [Constitución colombiana](https://www.secretariasenado.gov.co/senado/basedoc/constitucion_politica_1991.html); las referencias por temática están en src/content/rights.ts.

Cada mundo recupera el WebP original de Don Cívico con srcset de 480/800 px; las fuentes SVG de Adobe siguen disponibles, pero no se cargan en esta escena por su peso y falta de capas articuladas. El fondo, los contornos y símbolos se construyen con SVG originales ligeros y CSS. Cada derecho tiene su paleta, mensaje, símbolo y una firma de movimiento (rotación, pulso, apertura, desplazamiento o balanceo). La composición no es un conjunto de tarjetas: no tiene bordes, sombras de panel ni etiquetas numéricas.

## Navegación
Deslizamiento horizontal nativo con scroll snap, trackpad y flechas; rueda vertical dentro del carril mueve un derecho por gesto, fuera de él cambia de capítulo. Las flechas del teclado izquierda/derecha y Home/End funcionan dentro del recorrido; arriba/abajo conserva la navegación vertical. El fondo ambiental cambia al mundo más próximo al centro. El índice se conserva al regresar desde otra escena. No hay avance automático. Las once líneas discretas indican progreso temático; la navegación general sigue siendo independiente. La última flecha vertical regresa a Cotidianidad hasta implementar Identidad territorial.

## Accesibilidad y rendimiento
El texto es HTML, los SVG decorativos no interfieren con lectores de pantalla, se anuncia la temática activa y las demás se ocultan del árbol accesible mientras están fuera del centro. El estado sin movimiento conserva todos los textos e ilustraciones. Solo se animan los elementos del mundo activo; las fotografías cercanas se priorizan y las demás usan carga diferida. Sin dependencias nuevas.
