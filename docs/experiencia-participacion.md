# Escena 07 · Participación

«El cambio también empieza contigo.» Selector horizontal de los once derechos de las pancartas, con pictogramas SVG originales y paletas temáticas. La selección es voluntaria, parte vacía, no requiere datos personales ni envía información a servidores.

Cada derecho tiene seis sugerencias de una o dos palabras. Al tocarlas se incorporan o retiran frases de acción breves de la vista «Mi compromiso». Cambiar de derecho borra los compromisos anteriores para evitar combinaciones incongruentes. Aleatorio escoge un derecho distinto del actual y dos acciones sin repetición de ese mismo derecho. Se pueden editar las sugerencias (hasta tres acciones) o borrar todo después.

El catálogo tipado en src/content/commitments.ts separa etiquetas y textos de la presentación; App mantiene el estado Commitment durante la navegación y getCommitmentSuggestions resuelve las frases para que la escena 08 pueda generar la tarjeta. No se persiste ni se comunica fuera de la sesión React. La escena 08 utiliza ese estado para componer la tarjeta.

La composición usa sellos orgánicos, mano SVG que explica deslizar y tocar (tres ciclos, desaparece tras interacción), símbolos de sugerencia dibujados, dado que gira, y Don Cívico original del derecho elegido. Se mantienen teclado, rueda, gestos y preferencia de movimiento reducido. No se bloquea la navegación por no elegir un compromiso. Con un derecho y al menos una acción, la flecha se convierte en «Crea tu tarjeta»; sin selección, permite continuar al cierre general. Sin dependencias nuevas.
