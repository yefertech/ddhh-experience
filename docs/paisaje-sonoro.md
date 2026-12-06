# Paisaje sonoro · DDHH Gachetá

Identidad original sintetizada, instrumental y sin música continua. El silencio es el estado inicial de cada carga, sin almacenamiento de preferencias. El botón de altavoz junto al QR y al de pausa activa o silencia la experiencia; la apertura cinematográfica inicial es silenciosa porque aún no existe un gesto de autorización. Al activar en Bienvenida se escucha una breve textura de telón y motivo cálido, sin repetir la animación.

| Momento | Sonido |
| --- | --- |
| Bienvenida | Brisa suave y tres notas cálidas, 2,8 s |
| Historia | Cuatro hitos espaciados y resolución, 4,3 s |
| Universalidad | Cinco notas breves y acorde de conexión, 4,3 s |
| Cotidianidad / Derechos | Silencio intencional |
| Gachetá | Brisa con gorjeos sintetizados dispersos, 13,5 s sin bucle |
| Participación | Seleccionar, sumar o retirar: 0,38–0,52 s, límite de frecuencia |
| Tarjeta | Firma de celebración al revelar o entrar con firma previa, 2,1 s |

Se usa Howler, ya presente en las dependencias. Un único sprite WAV mono PCM 16 kHz se genera localmente por `pnpm preparar:sonido`, también en dev/build. No hay descargas de audio antes del opt-in, ni archivos de terceros. Las aves son estilizadas, no grabaciones ni afirmaciones de especies locales. El pico digital previo a reproducción no supera 0,22 y el volumen de Howler es 0,42; esto no garantiza un nivel físico de presión sonora, que depende del dispositivo. No se normalizan los fragmentos hacia arriba.

Solo suena un fragmento a la vez, sin bucles ni reproducción por hover, scroll o cambio de diseño. El audio se interrumpe al salir de escena, ocultar la pestaña, abrir QR, pausar animaciones o silenciar. Regresar a la pestaña o cerrar el QR no repite una secuencia ya iniciada. Movimiento reducido y consentimiento son independientes: se puede activar audio incluso con movimiento reducido. Los errores de carga/reproducción no impiden navegar y se puede reintentar. No se incorporan datos personales, seguimiento ni servicios externos. Validar percepción de volumen y timbre en dispositivos reales, especialmente Safari iOS y altavoces de teléfono.
