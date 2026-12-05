# Recursos Don Cívico · DDHH Gachetá

12 ilustraciones vectoriales originales, reinterpretadas a partir de los personajes textiles suministrados. No son trazados automáticos ni fotografías embebidas. Cada SVG tiene fondo transparente, viewBox 360 × 360 y grupos semánticos (character, head, eyes, torso, arm, prop y grupos específicos). Los grupos pueden utilizarse para animaciones si se importan como SVG inline; el componente img permite animar la composición completa.

## Orden de las pancartas

1. Conmemoración de los Derechos Humanos — `bienvenida`
2. Derecho a la recreación y el deporte — `recreacion-deporte`
3. Derecho a la vida digna — `vida-digna`
4. Derecho a una vejez digna — `vejez-digna`
5. Derecho a la participación — `participacion`
6. Derecho a la cultura — `cultura`
7. Derecho a la libre expresión — `libre-expresion`
8. Derecho a la paz — `paz`
9. Derecho a la libertad de cultos y religión — `libertad-cultos-religion`
10. Derecho a la vida — `vida`
11. Derecho a la seguridad — `seguridad`
12. Derecho a la educación — `educacion`

## Formato fotográfico

Se prepararon externamente 24 WebP con transparencia, a 480 y 800 px, en el paquete ZIP entregado por chat. Copiar la carpeta `public/assets/don-civico/webp/` a la raíz del proyecto para habilitar las imágenes originales optimizadas. No están incluidas en este commit; el componente emplea SVG por defecto y vuelve a SVG si falla una carga fotográfica. No se incorporó la captura de las pancartas como recurso de producción.

## React

```tsx
import { DonCivico } from './components/DonCivico';
<DonCivico id="paz" variant="vector" priority className="is-entering" />
<DonCivico id="educacion" variant="photo" />
```

Los colores del catálogo son sugerencias para las escenas, no una modificación de la identidad oficial. La UI inicial de Vite queda intacta. Se requiere prueba de compilación local y revisión visual antes de publicar.
