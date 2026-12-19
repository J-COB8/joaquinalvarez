# /v2 — versión directa

Decisión de Joaquín (2026-12-18): el portafolio va directo y profesional. Referencias: dennissnellenberg.com (estructura y movimiento) y nickvelten.nl (color por bloques, contenido fácil de consumir). La versión de "mundos" quedó en el historial de git (commit `8504770`).

## Qué tiene que lograr
Tomar posición: mostrar el trabajo que lleva hecho y que sigue en eso. No vende nada ni pide nada.

## Estructura (unas 5 pantallas en escritorio)
1. **Inicio** (amarillo cempasúchil): retrato recortado, nombre gigante que corre, de dónde es y qué es.
2. **Presentación** (papel): una frase de postura + un párrafo + botón "Sobre mí".
3. **Trabajo** (papel): cuatro filas en el mismo molde (nombre, cargo, año). Al abrir: una línea y hasta tres datos.
4. **Sobre mí** (tinta): "Con honor, México", dos párrafos y la ruta México → India → Shanghái.
5. **Contacto** (amarillo): "Hablemos", botón de correo y redes.

## Color
Tres colores, uno por escena: `--mar` #f2b01e, `--papel` #f4f3ef, `--tinta` #15130f. Cada proyecto trae su propio color en la vista previa. Las escenas se separan con una curva que se aplana al subir.

## Movimiento
- Entrada: saludos por su ruta (Hola, Hello, नमस्ते, 你好) y cortina con borde curvo.
- Nombre que corre y cambia de sentido con el scroll; el inicio baja más lento que la página.
- Texto que sube palabra por palabra al entrar en pantalla.
- Botones redondos con imán y relleno que sube.
- Filas de trabajo: vista previa que sigue al cursor y cambia de imagen deslizando; clic abre los datos.
- Botón de menú que aparece al bajar; panel lateral con borde curvo.
- El contacto aparece desde atrás.
Con "reducir movimiento" todo queda quieto y sin entrada.

## Técnica
HTML y CSS en `v2/index.html`; `src/app.js` (Lenis + un bucle por cuadro) se empaqueta con `npm run build` a `v2/app.js`. Sin 3D, sin GSAP. Un idioma a la vez (inglés por defecto, español si el navegador lo pide o con el botón).

## Pendiente
- Foto buena para el inicio (la actual es una selfie recortada, provisional).
- Confirmar textos de postura con Joaquín.

## Avances sobre esta base (2026-12-19)
Joaquín pidió volver a esta versión y avanzar desde aquí con piezas propias, sin rediseñar. Estructura, colores y tamaños no cambian.
- **Fotos**: recortes afinados (máscara de macOS + matizado propio; guion en `joaquinalvarez-v2-blender/estudio/recorte/`).
- **Curva entre escenas**: el arco siempre cruza todo el ancho y solo pierde altura (`scaleY`), como un círculo enorme que se aplana. Antes el círculo se deslizaba hacia arriba y dejaba hombros planos.
- **Globo en código** (`src/globo.js`, canvas 2D, sin librerías ni imágenes): la tierra son puntos generados desde contornos trazados a mano (`scripts/tierra.mjs` → `src/tierra.js`). Es el recurso propio de la página y aparece en tres lugares:
  1. icono del inicio (retícula que gira en 3D),
  2. entrada: el globo gira México → India → Shanghái, un saludo por parada, y la página se abre con un círculo desde el centro (sustituye la cortina curva),
  3. "Sobre mí": globo grande detrás de la figura; con el scroll gira por la ruta, el tramo recorrido va en línea continua y el que sigue en punteada; las pastillas de la ruta se encienden al llegar y, al pasar el cursor por una, el globo voltea a ese lugar.
- **Botones**: el relleno entra por abajo con borde curvo y sale por arriba.
