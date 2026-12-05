# Don Cívico · DDHH Gachetá

## Recursos aprobados
- 12 originales WebP, en 480 y 800 px, con transparencia. Se muestran por defecto y se cargan de forma diferida.
- 11 SVG de Adobe optimizados conservando los trazados originales y redondeando coordenadas a una décima de píxel. Se recortó el fondo negro con una silueta vectorial derivada del canal alfa de cada original. No se reutilizan las ilustraciones interpretativas anteriores.
- Bienvenida: solo WebP, porque no se recibió el SVG de Adobe de la familia.
- Los SVG de Adobe tienen miles de rutas, no capas anatómicas ni articulaciones separadas. Se recomienda animar la composición completa y utilizar SVG propios ligeros para elementos decorativos y transiciones.

## Peso
SVG originales: 36.12 MB; SVG optimizados: 17.82 MB; fuentes comprimidas SVGZ: 6.25 MB. WebP 480 px: 480 KB; WebP 800 px: 1.19 MB. Valores decimales aproximados.

## Preparación automática
Los archivos SVGZ de `resources/don-civico/` son SVG reales comprimidos con gzip. `pnpm dev` y `pnpm build` los descomprimen a `public/assets/don-civico/svg/` sin dependencias adicionales. La carpeta generada se excluye de Git. También puede ejecutarse `pnpm preparar:svg` de forma independiente. El alojamiento puede comprimir los SVG servidos por HTTP.

## React
```tsx
<DonCivico id="paz" priority className="is-entering" />
<DonCivico id="educacion" variant="vector" />
```
El primer ejemplo carga WebP. El segundo solicita el vector. Si no existe vector (bienvenida) o falla su carga, se utiliza WebP. La galería permite comparar de forma individual, sin descargar todos los SVG de entrada.

Galería: `/assets/don-civico/index.html`. Las composiciones de bienvenida y los demás diseños institucionales siguen pendientes de desarrollo.
