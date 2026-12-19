# /v2 — versión directa, tercera vuelta (blanca)

Joaquín (2026-12-19) rechazó la versión de hojas de color: quería fondo blanco ("le da profesionalismo"), máximo 4 colores, corta como la referencia, y volver a una estructura muy parecida a dennissnellenberg.com ("su estructura me encantaba"), cambiando solo los elementos de animación. Versiones anteriores en el historial: copia de Dennis `bd0c228`, hojas `3f8e048`.

## Qué tiene que lograr
Tomar posición: mostrar el trabajo que lleva hecho y que sigue en eso. Profesional, no vende ni pide nada.

## Estructura (la de la referencia; ~3.8 pantallas en escritorio, ~4.1 en teléfono)
1. **Inicio**: retrato al centro, de dónde es a la izquierda, qué es a la derecha, nombre grande abajo.
2. **Presentación**: frase de postura a la izquierda, párrafo y botón a la derecha.
3. **Trabajo**: lista de filas (nombre, cargo, año). Clic abre una línea, hasta tres datos y la imagen.
4. **Sobre mí**: "Con honor, México", dos párrafos, ruta México → India → Shanghái, figura.
5. **Contacto** (bloque oscuro): "Hablemos", correo, redes.

## Color: cuatro
`--blanco` #ffffff (fondo), `--tinta` #141a3a (azul muy oscuro, en lugar de negro), `--gris` #868a98, `--sol` #f5a81c (solo en formas: arco del retrato, puntos, relleno de botones; nunca como texto sobre blanco).

## Animación propia (en lugar de las de la referencia)
- Sin pantalla de entrada: el arco amarillo se descubre de abajo hacia arriba y el nombre se abre de ancho.
- El nombre no corre en cinta: está fijo y cambia de ancho (eje de ancho de Archivo) al bajar y, un poco, con el cursor.
- La frase se enciende palabra por palabra con el scroll.
- Filas: al pasar el cursor se abre una miniatura dentro de la fila y se traza la línea de arriba; las demás se apagan. Sin imagen flotante que siga al cursor.
- Botones: píldora con un punto amarillo que crece hasta llenarla. Sin imán.
- Encabezado que se esconde al bajar y vuelve al subir. Sin menú lateral.
- La ruta se traza; "Hablemos" se abre de ancho al entrar.
Con "reducir movimiento" todo queda quieto.

## Técnica
HTML y CSS en `v2/index.html`; `src/app.js` (Lenis + un bucle por cuadro) se empaqueta con `npm run build` a `v2/app.js`. Un idioma a la vez.

## Pendiente
- Foto buena de Joaquín para el inicio.
- Confirmar textos de postura.
