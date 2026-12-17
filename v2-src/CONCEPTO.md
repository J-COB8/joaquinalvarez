# V2: "La caja"

## Qué hace que Lusion se sienta premium (visto en lusion.co y en Oryzo)
- **Un objeto, no veinte efectos.** Oryzo sostiene unas 62 pantallas de scroll con un posavasos de corcho.
- **El scroll mueve cámara y luz.** Las secciones no "aparecen": la toma continúa.
- **Una idea por pantalla.** Texto corto, mucho aire.
- **Materiales creíbles.** Textura, sombra, grano y brillo controlado.
- **La espera también está diseñada.** Cargadores propios; sonido opcional.

## La idea
Una caja de cartón cruza los 7 capítulos. Siempre es la misma caja, y cada corte ocurre con el cartón llenando la pantalla.

| Capítulo | Qué le pasa a la caja |
|---|---|
| Prólogo | Cae sobre "Hago cosas." |
| 1. La frontera | Flota por el río, México de un lado y Texas del otro |
| 2. Sin presupuesto | 1,400 botellas entran, salen 14 árboles |
| 3. El primer fracaso | Estamos adentro: un teléfono que se apaga en $0 |
| 4. Aprendí a vender | El mismo teléfono se prende y las vistas son luces |
| 5. Afuera | Banda de aeropuerto, un sello por país |
| 6. Ahora | Cuatro cajas, cada una armada según la etapa real del proyecto |
| 7. Lo que sigue | Una caja vacía: "Para: ¿tú?" |

Regla: no se inventan productos. Lo que no tiene foto o modelo real se muestra como caja cerrada, vacía o plana.

## Cómo trabajar aquí
- `npm install` y `npm run build` generan `../v2/app.js` (se sube al repo; Vercel no construye nada).
- `src/guion.js` es la línea de tiempo: 1 unidad = 1 pantalla de scroll.
- Los textos viven en `../v2/index.html` (`data-a` y `data-b` = entrada y salida dentro del capítulo; `data-en` = inglés).
- En consola, `__v2.ir(12.4)` salta a un momento exacto.
- `/v2?simple` muestra la versión sin 3D, la misma que reciben quienes piden movimiento reducido.
