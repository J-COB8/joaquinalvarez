# /v2 — versión directa, segunda vuelta ("hojas")

Joaquín (2026-12-19): le gusta el estilo de dennissnellenberg.com, pero la primera versión directa era una copia 1:1. Pidió reimaginarlo con ese nivel de acabado, con más creatividad, sin negro con amarillo ("me recuerda a las abejas") y con recortes de foto más precisos. La copia quedó en el historial (commit `bd0c228`).

## Qué tiene que lograr
Tomar posición: mostrar el trabajo que lleva hecho y que sigue en eso. No vende nada ni pide nada.

## La idea propia
**La letra se estira.** Archivo tiene eje de ancho (62–125). El nombre ocupa la pantalla en tres renglones y cada renglón cambia de ancho con el cursor y con el scroll, cada uno con su retraso. Los títulos de cada proyecto se ensanchan al entrar. En teléfono, donde no hay cursor, el nombre "respira" solo.

## Estructura: hojas de color que se apilan (8 hojas, ~8 pantallas)
1. **Inicio** (añil): nombre gigante, figura con los brazos arriba metida entre las letras.
2. **Postura** (papel): la frase se enciende palabra por palabra al bajar.
3–6. **Trabajo**: una hoja por proyecto, mismo molde (año, cargo, título gigante, una línea, hasta tres datos, enlace). Cada una con su color: Berri frambuesa, Videos cempasúchil, Acuña verde, Consejo añil.
7. **Sobre mí** (papel): "Con honor, México", retrato en marco amarillo, ruta México → India → Shanghái.
8. **Contacto** (azul noche): "Hablemos" y el correo en grande.

Cada hoja entra por abajo con esquinas redondas y tapa a la anterior, que se encoge un poco y se oscurece.

## Color
Sin negro. `--anil` #1c2b6e, `--noche` #0f1742, `--fosa` #080d2b (fondo entre hojas), `--cempa` #f6a81c, `--papel` #f3f2ed. El amarillo va con azul, nunca con negro.

## Navegación
Barra flotante abajo al centro (pulgar en teléfono): Inicio, Trabajo, Sobre mí, Contacto, EN/ES. Una pastilla clara se desliza a la sección actual. Sin menú lateral ni botón de hamburguesa.

## Qué NO tiene (era de Dennis)
Entrada con saludos y cortina, nombre corriendo en cinta, botones redondos con imán, lista con imagen que sigue al cursor, curvas entre secciones, menú lateral.

## Técnica
HTML y CSS en `v2/index.html`; `src/app.js` (Lenis + un bucle por cuadro, sin lecturas de layout dentro del bucle) se empaqueta con `npm run build` a `v2/app.js`. Las hojas usan `position: sticky`. Con "reducir movimiento" todo queda quieto. Un idioma a la vez.

## Fotos
Recorte en dos pasos, todo local: máscara de sujeto de macOS (Vision) + matizado propio (`alfa guiado por color` y `color de primer plano sin halo`). Guion en `joaquinalvarez-v2-blender/estudio/recorte/`.

## Pendiente
- Foto buena de Joaquín (de preferencia cuerpo completo o medio cuerpo, con luz pareja).
- Confirmar textos de postura.
