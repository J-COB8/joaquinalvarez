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

## Avances (2026-12-19, segunda ronda)
A Joaquín le encantó el globo. Pidió tres cosas, hechas sin tocar la estructura:
- **Paletas a prueba (temporal)**: amarillo con negro ya no lo convence. Hay 10 paletas (amarillo + un oscuro que no es negro) y un botón fijo para cambiarlas en vivo (abajo a la izquierda; en teléfono, a la derecha). La lista vive en un script corto del `<head>` de `v2/index.html`; `?p=N` abre una directa y la 0 es la de antes. Todos los colores salen de variables (`--mar`, `--tinta`, `--papel`, `--gris` y sus versiones `-rgb`), también los del globo. Cuando elija una: fijarla en `:root` y quitar el script y el botón.
- **Inicio**: se quitó la pestaña negra pegada a la izquierda (delataba la referencia) y la flecha. En su lugar, junto al rol, un globo chico de puntos que gira con el tramo México → India.
- **Ruta en "Sobre mí"**: se quitó la fila de pastillas con la línea que se cruzaba. Ahora las etiquetas van pegadas a su lugar en el globo (México · el inicio, India · ahora, Shanghái · sigue), la ruta corre a su ritmo cuando el globo entra en pantalla y el globo se puede girar arrastrándolo; al soltarlo regresa.

## Avances (2026-12-19, tercera ronda)
- **Cobalto elegido** como color oscuro (`--tinta:#1a33b0`, papel `#f5f4ee`, gris `#5667c1`); ya está fijo en `:root`.
- **A prueba (temporal), dos botones abajo a la izquierda** (en teléfono, a la derecha):
  - *Color*: 10 opciones para el color que acompaña al cobalto en vez del amarillo (`?p=N`; la 0 es el amarillo de ahora). Lista en el script del `<head>` de `v2/index.html`.
  - *Borde*: 6 opciones para el borde entre secciones, contra la curva de siempre (`?b=N`; la 0 es la curva): Horizonte (la sección de abajo asoma como un planeta de puntos que gira), Puntos (trama que se deshace), Onda, Diagonal, Columnas y Recto. Se dibujan en `v2-src/src/bordes.js`.
  - Al elegir: fijar el color en `:root`, dejar un solo borde y quitar el script del `<head>`, los botones y lo que sobre de `bordes.js`.
- **Globo chico del inicio**: la línea blanca se cortaba porque el arco se salía del recuadro del dibujo. Ahora el recuadro tiene aire alrededor (el globo se ve del mismo tamaño) y el tramo que pasa por detrás se ve tenue en vez de desaparecer.

## Decisiones fijas (2026-12-19, cuarta ronda)
Joaquín eligió y se quitaron los botones de prueba (y su script del `<head>`):
- **Colores**: cobalto `--tinta:#1a33b0`, mandarina `--mar:#ff9a52`, papel `#f5f4ee`, gris `#5667c1`. Todo sale de `:root`; el canvas los lee de ahí.
- **Bordes entre secciones** (`v2-src/src/bordes.js`, un canvas por franja `.curva`):
  - Inicio → trabajo: **onda** que sube (`data-sube`). Con la página quieta arriba no se ve; se levanta al empezar a bajar y se calma.
  - Trabajo → "Sobre mí": **horizonte**, la sección azul asoma como un planeta de puntos que gira con el scroll.
  - "Sobre mí" → contacto: **onda**.
- Las otras opciones que se probaron (curva, puntos, diagonal, columnas, recto) y los otros colores quedaron en el historial de git (`a6dedb6`).

## Quinta ronda (2026-12-20)
Fijo:
- Textos: "Student, Entrepreneur & Creator"; "From Mexico. Studying around the world."; arriba a la izquierda el nombre completo.
- El globo chico del inicio y su texto son un enlace a la ruta de "Sobre mí" (`#ruta`).
- **Onda antes del contacto**: ahora va encima del final de "Sobre mí" y es calada (`data-calada`, `bordes.js`): la ola corta la foto. Antes la foto quedaba cortada en recto arriba de la ola.
- **Ficha de proyecto**: al abrir un proyecto ya no se despliega un acordeón; la vista previa vuela y se vuelve la imagen de la página del proyecto (`#ficha`, dirección `#/berri`, `#/videos`, `#/acuna`, `#/consejo`), con más fotos y "siguiente proyecto". El texto sale de la misma lista (`.det`), no está duplicado.
A prueba (temporal), botón "Opciones" (abajo a la izquierda; en teléfono, arriba). Cada grupo pone un atributo en `<html>` y se puede abrir directo con `?a=&h=&s=&r=`:
- `data-area` — forma del área de proyectos: lista (actual), ruta, mosaico (bloques), carrusel.
- `data-hover` — al poner el mouse en un proyecto (solo en lista): actual (cuadro), iris (círculo), ventana, ola, tira, capsula.
- `data-sobre` — botón "Sobre mí": actual, izq, pastilla, sello, texto.
- `data-rol` — cómo se describe en el inicio: actual, izq, cambia, pastillas, cinta.
- `data-foto` (`?f=`) — foto del inicio: actual (selfie de polo), saco (recorte de `foto-ancha.jpg`, la misma de la página principal; `v2/img/hero-saco.webp`). Recorte: `estudio/recorte/mascara.swift` + `mate.py` con el Python de Blender (tiene numpy).
Al elegir: dejar una de cada grupo, y quitar el bloque "A PRUEBA" del CSS, el de `app.js` y las piezas extra del HTML (`.rol-c`, `.rol-p`, `.marq-t i`, `.cara`, `.sello`).

## Sexta ronda (2026-12-20, tarde)

Quedó fijo (ya no son opciones; las versiones descartadas viven en el commit `9475a9d`):
- Área de trabajo: lista.
- Mouse sobre un proyecto: tira de fotos (falta sumar más fotos por proyecto; se hará con el contenido).
- Botón "Sobre mí": sello que gira, en el lugar donde estaba la bola.
- Descripción del inicio: una palabra que cambia (la frase completa queda para lectores de pantalla).

Al picar un proyecto se abre hacia abajo: la tira que se veía bajo el mouse baja y se vuelve la imagen del panel, con el texto y el enlace como botón. A prueba en "Opciones" (`data-abre`, `?o=`): fotos en fila, panel al lado, tarjeta al centro, página completa. Sigue a prueba la foto del inicio (`data-foto`, `?f=`).

"Con honor, México" se queda quieta con la pantalla toda azul mientras el scroll gira el mundo:
- `.sobre-pin` envuelve la sección; la sección es `position:sticky` con `top: 100vh − --azul`, donde `--azul` = alto de la sección sin la ola de abajo (lo pone `medir()`).
- El tramo quieto lo da `.sobre-pin::after` (120vh; 100vh en teléfono). Tiene que ser un elemento dentro de la caja: con `padding-bottom` lo pegajoso no se queda.
- `.sobre-in` mide al menos 117vh para que el cuadro detenido sea azul completo (100vh + los 17vh de la ola).
- La ruta avanza con lo que la página ha bajado durante la pausa; el último 14 % es un respiro con la ruta completa.
- Con movimiento reducido no hay pausa (la clase `pin` no se pone).

## Séptima ronda (2026-12-20, noche)

Se cerraron las últimas opciones: al picar un proyecto abre **hacia abajo** y la foto del inicio es **la actual** (habrá fotos nuevas después). Se quitó el botón "Opciones", la ficha (panel al lado, tarjeta, página completa), la fila de fotos y la foto de saco; todo eso vive en el commit `ac299a8`. En computadora, el título y el texto de "Con honor, México" suben 8vh durante la pausa (`.pin .sobre-t`).

## Octava ronda (2026-12-20, noche): dos detalles al pasar el mouse

- **Nombre del encabezado:** dice "© Joaquín"; con el mouse encima (o al enfocarlo con el teclado) se despliega a "© Joaquín Álvarez Mercado". Es un `inline-grid` que pasa de `0fr` a `1fr`, sin medir nada en JS. El texto completo sigue en el HTML (lo leen los lectores de pantalla). En pantallas táctiles se queda corto.
- **Rol que cambia:** con el mouse encima se ven las tres palabras a la vez, en su orden. La ventana (`.rol-c`) se abre de uno a tres renglones y la lista se mueve entera, así la palabra que se veía se desliza a su lugar y ninguna cruza a otra. Al salir vuelve a quedar solo esa y sigue el cambio. Si el mouse entra a medio cambio se parte de la posición real de cada palabra; la última, si iba saliendo, termina de salir y entra por abajo.
- En pantallas bajas el bloque sube lo justo (`--sube`) para que la lista abierta no toque el nombre que corre.
- Solo con mouse (`hover:hover` y puntero fino). En teléfono no cambia nada.

## Novena ronda (2026-12-31): la pantalla azul es Creador

- "Con honor, México" deja su lugar a **Creador digital**: qué videos hace, tres portadas que abren su reel (Trisol, Kavak, KidZania) y las redes. El mundo, la figura y las paradas siguen igual.
- La lista de trabajo es **solo para negocios**: salió "Videos de negocios". Acuña y Consejo siguen hasta que Joaquín elija qué negocios entran.
- El inicio dice la promesa: "Impulso mis negocios con IA, y te regalo cada herramienta que uso."
- Portadas en `v2/img/video-*.webp` (cuadros de sus propios videos). Para cambiar un video: la portada, el enlace y las vistas en `.cortos`.
- El arrastre del globo ignora los enlaces, para que se puedan picar.

## Décima ronda (2026-12-31): solo Berri al frente

- Trabajo enseña **solo Berri**. El botón "Ver todos los proyectos" abre el resto (`.resto`): En desarrollo, Paratu, Acuña Sin Huella y Consejo Universitario.
- **En desarrollo** no dice nombres ni giros, a propósito.
- Pasar un proyecto al frente = quitarle la clase `resto` y subirlo en la lista.
- El botón vive en un script corto en `v2/index.html`, antes de `app.js`, para que un enlace directo (`#/acuna`) abra la lista completa.
- Portada: foto de cerca con camisa azul (`v2/img/hero-portada.webp`, 864×888, cortada donde empieza el hombro para que no se vea el borde de la foto). Centrada en la cara; en ventanas de menos de 1200px se corre a la izquierda para que la cabeza quede arriba sin tocar el texto. En el historial de git están las anteriores.
- Creador: el mundo de los países va solo, sin foto encima, hasta tener la nueva (`v2/img/figura*.webp` es la anterior). La orilla azul de la entrada es un planeta de radio `max(2×ancho, 1500px)` (`bordes.js`).

## Teléfono (2026-12-31): versión tranquila

- Hasta 760 px de ancho el `<head>` pone la clase `.calmo`: sin saludo de entrada, sin scroll suave, sin pantalla fija, sin paralaje; el mundo y las olas se dibujan una vez. Solo se mueven el nombre que corre (animación CSS) y la palabra del inicio.
- La foto del inicio termina en una franja clara, donde van la palabra y el globo chico.
- **Solo modo claro**: `color-scheme: only light`, para que el teléfono no oscurezca los colores por su cuenta. El fondo del `body` es naranja, así las barras del navegador no salen azules.
