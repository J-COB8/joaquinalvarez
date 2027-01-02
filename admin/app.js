'use strict';
const URL_ = 'https://xtemuqwxntimijeorafe.supabase.co', LLAVE = 'sb_publishable_6_ycHFXGN_kfSRhzaqD-rg_xwCmebZY';
const enPrueba = location.hostname === 'localhost' && new URLSearchParams(location.search).has('prueba');
const sb = supabase.createClient(URL_, LLAVE, { db: { schema: 'negocio' }, auth: { persistSession: true, autoRefreshToken: true, detectSessionInUrl: false } });
const $ = s => document.querySelector(s);
const h = (t, a = {}, ...k) => { const e = document.createElement(t); for (const [n, v] of Object.entries(a)) { if (v == null || v === false) continue; n.startsWith('on') ? e.addEventListener(n.slice(2), v) : e.setAttribute(n, v === true ? '' : v); } e.append(...k.flat(Infinity).filter(x => x != null && x !== false)); return e; };
const ops = o => Object.entries(o);
const T = {
  metas: { n: 'Metas', uno: 'meta', campos: [['titulo', 'Meta'], ['detalle', 'Detalle', 'area'], ['responsable', 'Quién lo hace'], ['hacer_el', 'Qué día hacerlo', 'date'], ['fecha_limite', 'Fecha límite', 'date'], ['estado', 'Estado', { abierta: 'Abierta', cumplida: 'Cumplida', no_cumplida: 'No cumplida', cancelada: 'Cancelada' }]] },
  detenidos: { n: 'Detenido', uno: 'cosa detenida', campos: [['titulo', 'Qué está detenido'], ['detalle', 'Detalle', 'area'], ['esperamos_a', 'A quién esperamos'], ['desde', 'Desde', 'date'], ['revisar_el', 'Revisar el', 'date'], ['estado', 'Estado', { detenido: 'Detenido', resuelto: 'Resuelto' }]] },
  decisiones: { n: 'Decisiones', uno: 'decisión', campos: [['titulo', 'Decisión'], ['porque', 'Por qué', 'area'], ['estado', 'Estado', { por_decidir: 'Por decidir', tomada: 'Tomada', cambiada: 'Cambiada' }], ['fecha', 'Fecha', 'date'], ['revisar_el', 'Revisar el', 'date']] },
  conversaciones: { n: 'Conversaciones', uno: 'conversación', campos: [['titulo', 'Tema'], ['con_quien', 'Con quién'], ['canal', 'Por dónde', { llamada: 'Llamada', mensaje: 'Mensaje', correo: 'Correo', reunion: 'Reunión' }], ['fecha', 'Fecha', 'date'], ['acordado', 'Qué se acordó', 'area'], ['resumen', 'Resumen', 'area'], ['enlace', 'Enlace']] },
  dinero: { n: 'Dinero', uno: 'dato de dinero', campos: [['concepto', 'Qué es'], ['tipo', 'Tipo', { costo: 'Costo', precio: 'Precio', venta: 'Venta', ingreso: 'Ingreso', inversion: 'Inversión', gasto: 'Gasto', por_cobrar: 'Por cobrar', por_pagar: 'Por pagar', comision: 'Comisión', presupuesto: 'Presupuesto', indicador: 'Indicador' }], ['alcance', 'Es', { total: 'Un total', por_unidad: 'Por unidad', porcentaje: 'Un porcentaje' }], ['monto', 'Cantidad (solo número)', 'number'], ['monto_max', 'Hasta (si es un rango)', 'number'], ['moneda', 'Moneda: MXN, USD…'], ['unidad', 'Por qué unidad'], ['contraparte', 'Con quién'], ['certeza', 'Qué tan seguro', { estimado: 'Estimado', cotizado: 'Cotizado', confirmado: 'Confirmado' }], ['detalle', 'Detalle', 'area'], ['fecha', 'Fecha', 'date']] },
  contactos_proyectos: { n: 'Contactos', uno: 'contacto', campos: [['papel', 'Qué hace en este negocio'], ['estado', 'Cómo va', { activo: 'Activo', esperando_respuesta: 'Esperando respuesta', sin_respuesta: 'No respondió', por_contactar: 'Por contactar', cerrado: 'Cerrado' }], ['siguiente', 'Qué sigue', 'area'], ['ultimo_contacto', 'Último contacto', 'date']] },
  contactos: { n: 'Contactos', uno: 'contacto', campos: [['nombre', 'Nombre'], ['empresa', 'Empresa'], ['puesto', 'Puesto'], ['telefono', 'Teléfono'], ['correo', 'Correo'], ['redes', 'Redes'], ['ubicacion', 'Dónde está'], ['ayuda_con', 'En qué ayuda', 'area'], ['conocido_en', 'Cómo lo conociste'], ['recordar', 'Para recordar', 'area'], ['detalle', 'Detalle', 'area']] },
  documentos: { n: 'Documentos', uno: 'documento', campos: [['titulo', 'Nombre'], ['enlace', 'Enlace'], ['ruta', 'Carpeta en la Mac'], ['para_que', 'Para qué sirve', 'area'], ['resumen', 'Resumen', 'area'], ['datos_clave', 'Datos clave', 'area'], ['tipo', 'Tipo', { documento: 'Documento', hoja: 'Hoja de cálculo', presentacion: 'Presentación', pdf: 'PDF', artefacto: 'Artefacto', pagina_web: 'Página web', repositorio: 'Código', grabacion: 'Grabación', transcripcion: 'Transcripción', video: 'Video', imagen: 'Imagen', carpeta: 'Carpeta', chat: 'Chat', base_de_datos: 'Base de datos', otro: 'Otro' }], ['donde', 'Dónde está', { drive: 'Drive', claude: 'Claude', mac: 'Mac', gmail: 'Gmail', archivos_claude: 'Archivos de Claude', github: 'GitHub', vercel: 'Vercel', fathom: 'Fathom', zoom: 'Zoom', supabase: 'Supabase', web: 'Web', otro: 'Otro' }], ['estado', 'Estado', { vigente: 'Vigente', anterior: 'Versión anterior', borrador: 'Borrador', roto: 'No abre', por_leer: 'Por leer' }]] },
  faltantes: { n: 'Preguntas y datos que faltan', uno: 'pregunta', campos: [['titulo', 'Qué falta saber'], ['detalle', 'Detalle', 'area'], ['respuesta', 'Respuesta', 'area'], ['estado', 'Estado', { abierto: 'Abierto', resuelto: 'Resuelto' }], ['resuelve', 'Quién lo resuelve', { joaquin: 'Tú', claude: 'Claude', whatsapp: 'Está en WhatsApp', mac: 'Está en la Mac', tercero: 'Otra persona' }], ['tipo', 'Tipo', { pregunta: 'Pregunta', falta: 'Falta un dato', conflicto: 'Dos datos no coinciden', por_leer: 'Por leer' }]] },
  contexto: { n: 'Mercado y contexto', uno: 'dato de contexto', campos: [['titulo', 'Título'], ['texto', 'Texto', 'area'], ['tema', 'Tema', { mercado: 'Mercado', reglas: 'Reglas y permisos', competencia: 'Competencia', precios: 'Precios', proveedores: 'Proveedores', clientes: 'Clientes', tecnologia: 'Tecnología', logistica: 'Logística', estrategia: 'Estrategia', leccion: 'Lección' }], ['certeza', 'Qué tan seguro', { sin_confirmar: 'Sin confirmar', estimado: 'Estimado', confirmado: 'Confirmado' }], ['enlace', 'Enlace'], ['revisar_el', 'Revisar el', 'date']] },
  notas: { n: 'Notas y riesgos', uno: 'nota', campos: [['titulo', 'Título'], ['texto', 'Texto', 'area'], ['tipo', 'Tipo', { nota: 'Nota', riesgo: 'Riesgo', dato: 'Dato', contacto: 'Contacto', dinero: 'Dinero' }], ['fecha', 'Fecha', 'date']] },
  proyectos: { n: 'Proyecto', campos: [['objetivo', 'Objetivo', 'area'], ['objetivo_fecha', 'Para cuándo', 'date'], ['estado', 'Cómo va', 'area'], ['siguiente_paso', 'Siguiente paso', 'area'], ['siguiente_fecha', 'Fecha del siguiente paso', 'date'], ['salud', 'Color', { avanza: 'Verde: avanza', atento: 'Amarillo: necesita atención', detenido: 'Rojo: detenido', idea: 'Gris: idea' }], ['que_es', 'Qué es', 'area'], ['nombre', 'Nombre']] },
};
const REQ = { titulo: 1, con_quien: 1, nombre: 1, fecha: 1, concepto: 1, monto: 1 };
const TABLAS = ['proyectos', 'metas', 'detenidos', 'decisiones', 'conversaciones', 'notas', 'dinero', 'contactos', 'contactos_proyectos', 'documentos', 'faltantes', 'contexto'];
let D = {}, menu = false, abiertos = new Set(), lapso = 'hoy', filtro = {}, busca = {}, charla = [], pensando = false;
const op = (k, c, v) => T[k].campos.find(x => x[0] === c)[2][v] ?? v;
const num = n => Number(n).toLocaleString('es-MX', { maximumFractionDigits: 4 });
const dinero = x => num(x.monto) + (x.monto_max != null && Number(x.monto_max) !== Number(x.monto) ? ' a ' + num(x.monto_max) : '') + (x.alcance === 'porcentaje' ? ' %' : ' ' + (x.moneda || '')) + (x.unidad ? ' · ' + x.unidad : '');
const persona = x => D.contactos.find(c => c.id === x.contacto_id);
const titulo = (k, x) => k === 'contactos_proyectos' ? persona(x)?.nombre ?? 'Contacto' : x.titulo ?? x.concepto ?? x.nombre;
const texto = (k, x) => k === 'contactos_proyectos' ? [persona(x)?.empresa, x.papel, x.siguiente && 'Sigue: ' + x.siguiente].filter(Boolean).join(' · ') : k === 'contactos' ? [x.empresa, x.ayuda_con].filter(Boolean).join(' · ') : x.respuesta || x.detalle || x.porque || x.acordado || x.resumen || x.para_que || x.texto;
const hoy = () => { const d = new Date(); return new Date(d - d.getTimezoneOffset() * 6e4).toISOString().slice(0, 10); };
const dias = f => Math.round((Date.parse(f) - Date.parse(hoy())) / 864e5);
const dia = f => new Date(f + 'T12:00').toLocaleDateString('es-MX', { day: 'numeric', month: 'short', ...(f.slice(0, 4) !== hoy().slice(0, 4) && { year: 'numeric' }) });
const cuando = f => { const n = dias(f); return n < 0 ? `Venció el ${dia(f)}` : n === 0 ? 'Hoy' : n === 1 ? 'Mañana' : dia(f); };
const color = f => { const n = dias(f); return n < 0 ? 'ro' : n <= 7 ? 'am' : ''; };
const vivos = t => D[t].filter(x => !x.archivado_en && x.aprobacion !== 'rechazado');
const vig = t => vivos(t).filter(x => x.aprobacion !== 'por_aprobar');
const nom = id => D.proyectos.find(p => p.id === id)?.nombre ?? id ?? 'General';
const et = (x, c = '') => h('span', { class: c }, x);
function aviso(m, deshacer) { const a = $('#aviso'); a.replaceChildren(m, deshacer ? h('button', { onclick: () => { a.className = ''; deshacer(); } }, 'Deshacer') : ''); a.className = 've'; clearTimeout(aviso.t); aviso.t = setTimeout(() => a.className = '', deshacer ? 7000 : 3200); }

async function cargar() {
  if (enPrueba) { D = await (await fetch('/prueba/datos.json')).json(); return; }
  const r = await Promise.all(TABLAS.map(t => sb.from(t).select('*').order(t === 'proyectos' ? 'orden' : 'fecha', { ascending: t === 'proyectos' }).limit(1000)));
  const mal = r.find(x => x.error); if (mal) throw mal.error;
  D = Object.fromEntries(TABLAS.map((t, i) => [t, r[i].data]));
}

function etiquetas(k, x, conPro) {
  const e = [];
  if (conPro) e.push(et(nom(x.proyecto_id)));
  if (k === 'metas') { if (x.estado !== 'abierta') e.push(et(op(k, 'estado', x.estado), x.estado === 'cumplida' ? 've' : '')); else e.push(x.fecha_limite ? et(cuando(x.fecha_limite), color(x.fecha_limite)) : et('Sin fecha')); if (x.responsable) e.push(et(x.responsable)); }
  if (k === 'detenidos') { if (x.estado === 'resuelto') e.push(et('Resuelto', 've')); else { if (x.esperamos_a) e.push(et('Esperamos a ' + x.esperamos_a, 'ro')); if (x.desde) e.push(et('Desde ' + dia(x.desde))); if (x.revisar_el) e.push(et('Revisar ' + cuando(x.revisar_el), color(x.revisar_el))); } }
  if (k === 'decisiones') { e.push(x.estado === 'por_decidir' ? et('Por decidir', 'am') : et(dia(x.fecha))); if (x.revisar_el) e.push(et('Revisar ' + cuando(x.revisar_el), color(x.revisar_el))); }
  if (k === 'conversaciones') e.push(et(T.conversaciones.campos[2][2][x.canal]), et(x.con_quien), et(dia(x.fecha)));
  if (k === 'dinero') e.push(et(dinero(x), 'az'), et(op(k, 'tipo', x.tipo)), et(op(k, 'certeza', x.certeza), x.certeza === 'confirmado' ? 've' : ''), et(dia(x.fecha)));
  if (k === 'contactos_proyectos') { e.push(et(op(k, 'estado', x.estado), { activo: 've', esperando_respuesta: 'am', sin_respuesta: 'ro' }[x.estado])); if (x.ultimo_contacto) e.push(et('Último contacto ' + dia(x.ultimo_contacto))); }
  if (k === 'documentos') e.push(et(op(k, 'tipo', x.tipo)), et(op(k, 'donde', x.donde)), x.estado !== 'vigente' ? et(op(k, 'estado', x.estado), x.estado === 'roto' ? 'ro' : '') : '');
  if (k === 'faltantes') e.push(x.estado === 'resuelto' ? et('Resuelto', 've') : et(x.resuelve === 'joaquin' ? 'Te toca a ti' : op(k, 'resuelve', x.resuelve), x.resuelve === 'joaquin' ? 'am' : ''), et(op(k, 'tipo', x.tipo)));
  if (k === 'contexto') e.push(et(op(k, 'tema', x.tema)), et(op(k, 'certeza', x.certeza), x.certeza === 'confirmado' ? 've' : ''));
  if (k === 'notas') e.push(et(op(k, 'tipo', x.tipo), x.tipo === 'riesgo' ? 'ro' : ''));
  return e;
}
const fila = (k, x, conPro) => h('button', { class: 'fila', onclick: () => ver(k, x) }, h('b', {}, titulo(k, x)),
  texto(k, x) && h('span', { class: 'd' }, texto(k, x)), h('span', { class: 'e' }, etiquetas(k, x, conPro)));
// Lo que sigue abierto y que él todavía no confirma.
const ABIERTO = { metas: ['abierta', { estado: 'cumplida' }], detenidos: ['detenido', { estado: 'resuelto' }], decisiones: ['por_decidir'], faltantes: ['abierto', { estado: 'resuelto', respuesta: 'Ya no hace falta' }] };
const pendientes = () => Object.keys(ABIERTO).flatMap(k => vig(k).filter(x => x.estado === ABIERTO[k][0] && !x.revisado && (k !== 'faltantes' || x.resuelve === 'joaquin')).map(x => [k, x]));
async function marcar(k, x, cambios, texto, boton) {
  const grupo = boton?.closest('.rep, .panel, .tarea'), antes = { revisado: x.revisado }; for (const c in cambios) antes[c] = x[c];
  grupo?.querySelectorAll('button').forEach(b => b.disabled = true);
  try {
    if (enPrueba) throw new Error('Modo de prueba: no se guarda.');
    const r = await sb.from(k).update({ revisado: true, ...cambios }).eq('id', x.id).eq('actualizado_en', x.actualizado_en).select();
    if (r.error) throw r.error;
    if (!r.data[0]) { await cargar(); pintar(); return aviso('Esto cambió en otro lado. Ya te muestro lo nuevo.'); }
    const l = D[k], i = l.findIndex(y => y.id === x.id); l[i] = r.data[0]; cerrar(); pintar();
    aviso(texto, boton && (() => marcar(k, r.data[0], antes, 'Listo, lo regresé')));
  } catch (e) { grupo?.querySelectorAll('button').forEach(b => b.disabled = false); aviso(navigator.onLine ? e.message || 'No se pudo guardar.' : 'Sin internet. No se guardó.'); }
}
// ---------- Lo que se hace y cuándo ----------
const SVG = { inicio: 'M4 11l8-7 8 7v9h-5v-6H9v6H4z', asistente: 'M4 5h16v11H9l-5 4z', buscar: 'M10.5 4a6.5 6.5 0 1 0 0 13 6.5 6.5 0 0 0 0-13zM15.5 15.5L21 21', calendario: 'M4 6h16v14H4zM4 10h16M8 3v4M16 3v4', personas: 'M12 4a4 4 0 1 0 0 8 4 4 0 0 0 0-8zM4 21c0-4 3.5-6 8-6s8 2 8 6', dinero: 'M12 3v18M17 7c-1-1.500-3-2-5-2-2.500 0-4.500 1.200-4.500 3.300 0 4.700 9.500 2.200 9.500 7 0 2.300-2.200 3.700-5 3.700-2.300 0-4.300-.8-5.300-2.500', documentos: 'M6 3h8l4 4v14H6zM14 3v4h4', preguntas: 'M9 9a3 3 0 1 1 4 2.800c-.8.400-1 .9-1 2.200M12 17.500v.5M12 3a9 9 0 1 0 0 18 9 9 0 0 0 0-18z' };
const icono = n => { const N = 'http://www.w3.org/2000/svg', s = document.createElementNS(N, 'svg'), p = document.createElementNS(N, 'path'); s.setAttribute('viewBox', '0 0 24 24'); s.setAttribute('aria-hidden', 'true'); p.setAttribute('d', SVG[n]); s.append(p); return s; };
const activos = () => D.proyectos.filter(p => !p.archivado_en);
const masDias = (f, n) => { const d = new Date(f + 'T12:00Z'); d.setUTCDate(d.getUTCDate() + n); return d.toISOString().slice(0, 10); };
const mio = x => !x.responsable || /joaqu|todo el equipo|cuatro socios/i.test(x.responsable);
const diaDe = x => x.hacer_el || x.fecha_limite;
const sp = id => h('span', { class: 'np' }, h('i', { class: 'p ' + (D.proyectos.find(p => p.id === id)?.salud || '') }), nom(id));
const tareas = () => vig('metas').filter(x => x.estado === 'abierta' && mio(x)).sort((a, b) => (diaDe(a) || '9') < (diaDe(b) || '9') ? -1 : 1);
const LAPSOS = [['hoy', 'Hoy'], ['manana', 'Mañana'], ['semana', 'Esta semana'], ['despues', 'Después']];
const lapsoDe = x => { const f = diaDe(x); if (!f) return 'despues'; const n = dias(f); return n <= 0 ? 'hoy' : n === 1 ? 'manana' : n <= 7 ? 'semana' : 'despues'; };
const tarea = x => { const tarde = x.fecha_limite && dias(x.fecha_limite) < 0, l = lapsoDe(x);
  return h('div', { class: 'tarea' }, h('button', { class: 'ok', 'aria-label': 'Ya quedó: ' + x.titulo, onclick: e => marcar('metas', x, { estado: 'cumplida' }, 'Listo, una menos', e.currentTarget) }),
    h('button', { class: 'tx', onclick: () => ver('metas', x) }, h('b', {}, x.titulo), h('span', {}, sp(x.proyecto_id), tarde ? et('Venció el ' + dia(x.fecha_limite), 'tarde') : l === 'hoy' || l === 'manana' ? (x.fecha_limite ? et('Vence ' + cuando(x.fecha_limite).toLowerCase()) : '') : et(diaDe(x) ? cuando(diaDe(x)) : 'Sin fecha'))),
    l === 'hoy' ? h('button', { class: 'pasa', onclick: e => marcar('metas', x, { hacer_el: masDias(hoy(), 1) }, 'Pasado a mañana', e.currentTarget) }, 'Mañana') : h('button', { class: 'pasa', onclick: e => marcar('metas', x, { hacer_el: hoy() }, 'Pasado a hoy', e.currentTarget) }, 'Hoy')); };
// El siguiente paso de un proyecto también sale en el día, salvo que ya haya una tarea suya en esa fecha.
const pasosDe = t => activos().filter(p => p.siguiente_paso && p.siguiente_fecha && !t.some(x => x.proyecto_id === p.id && (diaDe(x) === p.siguiente_fecha || x.fecha_limite === p.siguiente_fecha))).map(p => ({ paso: p, fecha_limite: p.siguiente_fecha }));
const filaPaso = ({ paso: p }) => h('div', { class: 'tarea' }, h('span', { class: 'sigue', 'aria-hidden': 'true' }, '→'), h('button', { class: 'tx', onclick: () => ir(p.id) }, h('b', { class: 'dos' }, p.siguiente_paso), h('span', {}, sp(p.id), et(cuando(p.siguiente_fecha)))));
function plan() {
  const m = tareas(), t = [...m, ...pasosDe(m)], de = l => t.filter(x => lapsoDe(x) === l).sort((a, b) => (diaDe(a) || '9') < (diaDe(b) || '9') ? -1 : 1), l = de(lapso);
  return [h('div', { class: 'cab' }, h('h2', {}, 'Qué hacer')),
    h('div', { class: 'seg', role: 'tablist' }, LAPSOS.map(([c, n]) => h('button', { role: 'tab', 'aria-selected': String(c === lapso), class: c === lapso ? 'si' : '', onclick: () => { lapso = c; pintar(); } }, n, h('small', {}, String(de(c).length))))),
    h('div', { class: 'caja' }, l.length ? corta('plan' + lapso, l.map(x => x.paso ? filaPaso(x) : tarea(x)), 5) : h('div', { class: 'vacio' }, lapso === 'hoy' ? 'Nada para hoy. Puedes adelantar algo de mañana.' : 'Nada aquí.'))];
}
// Lista que enseña pocas y deja abrir el resto.
const corta = (clave, l, tope = 6) => l.length > tope + 1 && !abiertos.has(clave) ? [l.slice(0, tope), h('button', { class: 'fila todos', onclick: () => { abiertos.add(clave); pintar(); } }, `Ver los ${l.length}`)] : l;
function seccion(t, filas, vacio, mas) {
  return [h('div', { class: 'cab' }, h('h2', {}, t, filas.length ? h('small', {}, String(filas.length)) : null), mas && h('button', { class: 'mas', onclick: mas }, '+ Agregar')),
    h('div', { class: 'caja' }, filas.length ? corta(location.hash + t, filas) : h('div', { class: 'vacio' }, vacio))];
}
const avance = p => { const m = vig('metas').filter(x => x.proyecto_id === p.id && ['abierta', 'cumplida'].includes(x.estado)), ab = m.filter(x => x.estado === 'abierta' && x.fecha_limite).sort((a, b) => a.fecha_limite < b.fecha_limite ? -1 : 1);
  return { total: m.length, hechas: m.filter(x => x.estado === 'cumplida').length, tarde: ab.filter(x => dias(x.fecha_limite) < 0).length, sig: ab.find(x => dias(x.fecha_limite) >= 0) }; };
const falta = f => { const n = dias(f); return n < 0 ? `venció hace ${-n} ${n === -1 ? 'día' : 'días'}` : n === 0 ? 'es hoy' : n === 1 ? 'falta 1 día' : n < 60 ? `faltan ${n} días` : `faltan ${Math.round(n / 30)} meses`; };
const tarjeta = p => { const a = avance(p), s = p.siguiente_fecha && (!a.sig || p.siguiente_fecha <= a.sig.fecha_limite) ? [p.siguiente_paso, p.siguiente_fecha] : a.sig ? [a.sig.titulo, a.sig.fecha_limite] : [p.siguiente_paso, null];
  return h('button', { class: 'pro', onclick: () => ir(p.id) }, h('b', {}, h('i', { class: 'p ' + p.salud }), p.nombre), h('span', { class: 'ob' }, p.objetivo || 'Sin objetivo todavía'),
    p.objetivo_fecha && h('span', { class: 'd' }, `${dia(p.objetivo_fecha)} · ${falta(p.objetivo_fecha)}`),
    h('span', { class: 'sg' }, h('em', {}, 'Sigue'), h('span', {}, s[0] || '—'), s[1] && h('small', { class: color(s[1]) }, cuando(s[1]))), a.tarde ? h('span', { class: 'tarde' }, a.tarde === 1 ? '1 cosa atrasada' : `${a.tarde} cosas atrasadas`) : null); };
const porAprobar = () => TABLAS.slice(1).flatMap(t => vivos(t).filter(x => x.aprobacion === 'por_aprobar').map(x => [t, x]));
const preguntasMias = () => vig('faltantes').filter(x => x.estado === 'abierto' && x.resuelve === 'joaquin');
const porDecidir = () => vig('decisiones').filter(x => x.estado === 'por_decidir');
const linea = (t, n, ira, d) => n ? h('button', { class: 'fila lin', onclick: ira }, h('b', {}, t), d && h('span', { class: 'd' }, d), h('small', {}, String(n))) : null;

function inicio() {
  const det = vig('detenidos').filter(x => x.estado === 'detenido'), otros = vig('metas').filter(x => x.estado === 'abierta' && !mio(x));
  return [h('h1', {}, 'Cómo va todo'), h('p', { class: 'sub' }, new Date().toLocaleDateString('es-MX', { weekday: 'long', day: 'numeric', month: 'long' })),
    h('form', { class: 'pide', onsubmit: e => { e.preventDefault(); const v = e.target.elements.q.value.trim(); ir('~asistente'); if (v) preguntar(v); } }, h('input', { name: 'q', placeholder: 'Pregunta o cuenta algo…', 'aria-label': 'Pregúntale al asistente', autocomplete: 'off' }), h('button', { class: 'b f' }, 'Preguntar')),
    plan(), h('div', { class: 'cab' }, h('h2', {}, 'Proyectos')), h('div', { class: 'rejas' }, activos().map(tarjeta)),
    h('div', { class: 'cab' }, h('h2', {}, 'Lo demás')),
    h('div', { class: 'caja' }, linea('Te toca decidir', porDecidir().length, () => ir('~preguntas')), linea('Preguntas para ti', preguntasMias().length, () => ir('~preguntas')),
      linea('Esperando respuesta', det.length, () => ir('~esperando'), [...new Set(det.map(x => x.esperamos_a).filter(Boolean))].slice(0, 3).join(', ')), linea('Lo hacen otros', otros.length, () => ir('~esperando')))];
}

// ---------- Un proyecto ----------
const PARTES = [['plan', 'Plan'], ['personas', 'Personas'], ['dinero', 'Dinero'], ['conversaciones', 'Pláticas'], ['detenidos', 'Detenido'], ['decisiones', 'Decisiones'], ['faltantes', 'Preguntas'], ['documentos', 'Documentos'], ['contexto', 'Mercado'], ['notas', 'Notas']];
const preguntas = l => l.sort((a, b) => (a.estado === 'abierto' ? 0 : 2) + (a.resuelve === 'joaquin' ? 0 : 1) - (b.estado === 'abierto' ? 0 : 2) - (b.resuelve === 'joaquin' ? 0 : 1));
const alFinal = (l, e) => l.sort((a, b) => (a.estado === e ? 0 : 1) - (b.estado === e ? 0 : 1));
const gente = id => vig('contactos_proyectos').filter(x => x.proyecto_id === id).map(persona).filter((c, i, l) => c && !c.archivado_en && c.aprobacion !== 'rechazado' && l.indexOf(c) === i);
function partesDe(p, k) {
  const de = t => vig(t).filter(x => x.proyecto_id === p.id);
  return k === 'personas' ? gente(p.id) : k === 'faltantes' ? preguntas(de(k)) : k === 'documentos' ? alFinal(de(k), 'vigente') : k === 'detenidos' ? alFinal(de(k), 'detenido') : k === 'decisiones' ? alFinal(de(k), 'por_decidir') : de(k);
}
function proyecto(p, parte) {
  const pasos = vivos('metas').filter(x => x.proyecto_id === p.id && x.estado !== 'cancelada').sort((a, b) => (a.fecha_limite || '9') < (b.fecha_limite || '9') ? -1 : 1), prop = pasos.filter(x => x.aprobacion === 'por_aprobar');
  const paso = x => h('button', { class: 'paso ' + (x.aprobacion === 'por_aprobar' ? 'prop' : x.estado === 'cumplida' ? 'hecho' : x.estado === 'no_cumplida' || (x.fecha_limite && dias(x.fecha_limite) < 0) ? 'mal_' : ''), onclick: () => ver('metas', x) }, h('i'), h('small', {}, x.fecha_limite ? dia(x.fecha_limite) : 'Sin fecha'), h('b', {}, x.titulo), h('span', {}, [x.estado === 'cumplida' ? 'Hecho' : x.estado === 'no_cumplida' ? 'No se cumplió' : x.fecha_limite && dias(x.fecha_limite) < 0 ? 'Atrasado' : null, x.responsable, x.aprobacion === 'por_aprobar' ? 'Propuesta' : null].filter(Boolean).join(' · ')));
  const corte = p.objetivo_fecha ? pasos.filter(x => x.fecha_limite && x.fecha_limite <= p.objetivo_fecha).length : pasos.length, linea_ = pasos.map(paso);
  if (p.objetivo) linea_.splice(corte, 0, h('div', { class: 'paso fin_' }, h('i'), h('small', {}, p.objetivo_fecha ? dia(p.objetivo_fecha) + ' · Objetivo' : 'Objetivo'), h('b', {}, p.objetivo)));
  const quePlan = () => [h('div', { class: 'caja pad' }, h('p', { class: 'nom' }, 'Cómo va'), h('p', {}, p.estado || '—'), h('p', { class: 'nom' }, 'Sigue'), h('p', {}, p.siguiente_paso || '—', p.siguiente_fecha ? ` (${cuando(p.siguiente_fecha).toLowerCase()})` : '')),
    h('div', { class: 'cab' }, h('h2', {}, 'Línea de tiempo'), h('button', { class: 'mas', onclick: () => editar('metas', { proyecto_id: p.id }) }, '+ Agregar')),
    prop.length ? h('div', { class: 'aviso2' }, h('span', {}, prop.length === 1 ? 'Hay 1 paso propuesto (con línea punteada).' : `Hay ${prop.length} pasos propuestos (con línea punteada).`), h('button', { class: 'b', onclick: e => aceptarPasos(prop, e.currentTarget) }, 'Me sirven todos')) : null,
    h('div', { class: 'tiempo' }, corta('t' + p.id, linea_, 9))];
  const agrega = { personas: () => editar('contactos', { proyecto_id: p.id }) }[parte] || (() => editar(parte, { proyecto_id: p.id })), l = parte === 'plan' ? null : partesDe(p, parte), n = PARTES.find(x => x[0] === parte)[1];
  return [h('button', { class: 'atras', onclick: () => ir('') }, '‹ Cómo va todo'), h('h1', {}, p.nombre),
    h('div', { class: 'meta1' }, h('small', {}, 'Objetivo'), h('b', {}, p.objetivo || 'Sin objetivo todavía'), p.objetivo_fecha && h('span', {}, `${dia(p.objetivo_fecha)} · ${falta(p.objetivo_fecha)}`),
      h('div', { class: 'pie' }, p.objetivo && !p.objetivo_aprobado ? h('button', { class: 'b f', onclick: e => marcar('proyectos', p, { objetivo_aprobado: true }, 'Objetivo confirmado', e.currentTarget) }, 'Sí, ese es') : null, h('button', { class: 'b', onclick: () => editar('proyectos', p) }, p.objetivo && !p.objetivo_aprobado ? 'No, cambiarlo' : 'Editar'))),
    h('div', { class: 'partes' }, PARTES.map(([k, t]) => { const c = k === 'plan' ? 0 : partesDe(p, k).length; return h('button', { class: k === parte ? 'si' : '', onclick: () => ir(p.id + (k === 'plan' ? '' : '/' + k)) }, t, c ? h('small', {}, String(c)) : null); })),
    l ? seccion(n, l.map(x => parte === 'personas' ? cara(x) : fila(parte, x)), 'Nada todavía.', agrega) : quePlan()];
}
async function aceptarPasos(l, b) {
  b.disabled = true;
  try { if (enPrueba) throw new Error('Modo de prueba: no se guarda.');
    const r = await sb.from('metas').update({ aprobacion: 'vigente', revisado: true }).in('id', l.map(x => x.id)).eq('aprobacion', 'por_aprobar').select(); if (r.error) throw r.error;
    for (const x of r.data) D.metas[D.metas.findIndex(y => y.id === x.id)] = x; pintar(); aviso('Listo, ya son parte del plan');
  } catch (e) { b.disabled = false; aviso(e.message || 'No se pudo guardar.'); }
}

// ---------- Herramientas ----------
const limpio = t => String(t ?? '').normalize('NFD').replace(/[\u0300-\u036f]/g, '').toLowerCase();
const tiene = (x, q) => { const t = limpio(Object.entries(x).filter(([c, v]) => typeof v === 'string' && !/_en$|_por$|^autor$/.test(c)).map(e => e[1]).join(' ')); return limpio(q).split(/\s+/).filter(Boolean).every(p => t.includes(p)); };
// Campo de búsqueda que no pierde el cursor: solo se repinta la lista.
function lista(clave, sitio, hacer, conPro = true) {
  const caja = h('div'), pon = () => caja.replaceChildren(...[hacer(busca[clave] || '', filtro[clave] || '')].flat(Infinity).filter(Boolean));
  const campo = h('input', { type: 'search', placeholder: sitio, 'aria-label': sitio, autocomplete: 'off', oninput: e => { busca[clave] = e.target.value; pon(); } }); campo.value = busca[clave] || '';
  const sel = conPro && h('select', { 'aria-label': 'Proyecto', onchange: e => { filtro[clave] = e.target.value; pon(); } }, h('option', { value: '' }, 'Todos los proyectos'), activos().map(p => h('option', { value: p.id }, p.nombre)), h('option', { value: '-' }, 'Sin proyecto')); if (sel) sel.value = filtro[clave] || '';
  pon(); return [h('div', { class: 'filtros' }, campo, sel), caja];
}
const enPro = (x, f) => !f || (f === '-' ? !x.proyecto_id : x.proyecto_id === f);
const ini = n => n.split(/\s+/).slice(0, 2).map(p => p[0]).join('').toUpperCase();
const lazos = c => vig('contactos_proyectos').filter(x => x.contacto_id === c.id);
const cara = c => h('button', { class: 'fila cara', onclick: () => ver('contactos', c) }, h('i', { class: 'av' }, ini(c.nombre)), h('span', {}, h('b', {}, c.nombre), h('span', { class: 'd' }, [c.puesto, c.empresa].filter(Boolean).join(', ') || c.ayuda_con || c.detalle || ''), h('span', { class: 'e' }, lazos(c).map(x => et(nom(x.proyecto_id))), c.telefono && et('Teléfono', 've'), c.correo && et('Correo', 've'))));
function personas() {
  return [h('h1', {}, 'Personas'), lista('personas', 'Busca por nombre, empresa o en qué ayuda', (q, f) => {
    const l = vig('contactos').filter(c => { const z = lazos(c); return (!f || (f === '-' ? !z.length : z.some(x => x.proyecto_id === f))) && (tiene(c, q) || (q && z.some(x => tiene(x, q) || limpio(nom(x.proyecto_id)).includes(limpio(q))))); }).sort((a, b) => a.nombre.localeCompare(b.nombre, 'es'));
    return [h('p', { class: 'sub cuenta' }, l.length === 1 ? '1 persona' : `${l.length} personas`), l.length ? h('div', { class: 'caja' }, l.map(cara)) : null]; }),
    h('button', { class: 'mas', onclick: () => editar('contactos', { proyecto_id: null }) }, '+ Agregar persona')];
}
const simple = (k, tit, sitio, grupo) => [h('h1', {}, tit), lista(k, sitio, (q, f) => {
  const l = vig(k).filter(x => enPro(x, f) && tiene(x, q)), g = Object.entries(Object.groupBy ? Object.groupBy(l, x => op(k, grupo, x[grupo])) : l.reduce((o, x) => ((o[op(k, grupo, x[grupo])] ||= []).push(x), o), {})).sort((a, b) => b[1].length - a[1].length);
  return l.length ? g.map(([t, y]) => h('details', { class: 'grupo', open: !!q || g.length < 3 }, h('summary', {}, t, h('small', {}, String(y.length))), h('div', { class: 'caja' }, y.map(x => fila(k, x, !f))))) : h('p', { class: 'sub cuenta' }, 'No encontré nada.'); })];
const buscador = () => [h('h1', {}, 'Buscar'), lista('todo', 'Una persona, una fábrica, un precio…', (q, f) => {
  if (limpio(q).trim().length < 2) return h('p', { class: 'sub cuenta' }, 'Escribe y busco en todo: personas, dinero, documentos, pláticas y notas.');
  const g = ['contactos', 'metas', 'detenidos', 'decisiones', 'dinero', 'conversaciones', 'documentos', 'faltantes', 'contexto', 'notas'].map(k => [k, vig(k).filter(x => tiene(x, q) && (k === 'contactos' ? !f || lazos(x).some(z => z.proyecto_id === f) : enPro(x, f)))]).filter(x => x[1].length);
  return g.length ? g.map(([k, l]) => [h('div', { class: 'cab' }, h('h2', {}, T[k].n, h('small', {}, String(l.length)))), h('div', { class: 'caja' }, l.slice(0, 8).map(x => k === 'contactos' ? cara(x) : fila(k, x, true))), l.length > 8 && h('p', { class: 'sub cuenta' }, `Hay ${l.length - 8} más. Escribe otra palabra para afinar.`)]) : h('p', { class: 'sub cuenta' }, 'No encontré nada con esas palabras.'); })];
function calendario() {
  return [h('h1', {}, 'Calendario'), lista('calendario', 'Busca una fecha o tarea', (q, f) => {
    const l = [...vig('metas').filter(x => x.estado === 'abierta' && diaDe(x)).map(x => [diaDe(x), 'metas', x, mio(x) ? null : x.responsable]),
      ...activos().filter(p => p.siguiente_fecha).map(p => [p.siguiente_fecha, 'proyectos', p, 'Siguiente paso']), ...activos().filter(p => p.objetivo_fecha).map(p => [p.objetivo_fecha, 'proyectos', p, 'Objetivo']),
      ...vig('detenidos').filter(x => x.estado === 'detenido' && x.revisar_el).map(x => [x.revisar_el, 'detenidos', x, 'Preguntar a ' + (x.esperamos_a || 'quien toque')]),
      ...vig('decisiones').filter(x => x.estado === 'por_decidir' && x.revisar_el).map(x => [x.revisar_el, 'decisiones', x, 'Decidir'])]
      .filter(([, k, x]) => (k === 'proyectos' ? !f || x.id === f : enPro(x, f)) && tiene(x, q)).sort((a, b) => a[0] < b[0] ? -1 : 1);
    const g = new Map(); for (const e of l) { const d = dias(e[0]) < 0 ? 'Atrasado' : e[0]; g.set(d, [...(g.get(d) || []), e]); }
    return l.length ? [...g].map(([d, es]) => h('div', { class: 'dia' + (d === 'Atrasado' ? ' tarde_' : '') }, h('h3', {}, d === 'Atrasado' ? d : dias(d) < 2 ? cuando(d) : new Date(d + 'T12:00').toLocaleDateString('es-MX', { weekday: 'short', day: 'numeric', month: 'short' })), h('div', { class: 'caja' }, es.map(([, k, x, n]) => h('button', { class: 'fila', onclick: () => k === 'proyectos' ? ir(x.id) : ver(k, x) }, h('b', {}, k === 'proyectos' ? (n === 'Objetivo' ? x.objetivo : x.siguiente_paso) : x.titulo), h('span', { class: 'qn' }, sp(k === 'proyectos' ? x.id : x.proyecto_id), n && et(n))))))) : h('p', { class: 'sub cuenta' }, 'Nada con fecha.'); })];
}
function esperando() {
  const o = vig('metas').filter(x => x.estado === 'abierta' && !mio(x)).sort((a, b) => (a.fecha_limite || '9') < (b.fecha_limite || '9') ? -1 : 1);
  return [h('button', { class: 'atras', onclick: () => ir('') }, '‹ Cómo va todo'), h('h1', {}, 'Esperando a otros'), seccion('Esperando respuesta', vig('detenidos').filter(x => x.estado === 'detenido').map(x => fila('detenidos', x, true)), 'Nada detenido.'), seccion('Lo hacen otros', o.map(x => fila('metas', x, true)), 'Nada.')];
}
function paraTi() {
  const orden = x => D.proyectos.findIndex(p => p.id === x.proyecto_id), por = l => l.sort((a, b) => orden(a) - orden(b));
  const obj = activos().filter(p => p.objetivo && !p.objetivo_aprobado), prop = porAprobar(), viejos = pendientes().filter(([k]) => k === 'metas' || k === 'detenidos');
  return [h('h1', {}, 'Preguntas para ti'), h('p', { class: 'sub' }, 'Contesta las que puedas. Con eso el sistema se mantiene al día.'),
    obj.length ? seccion('¿Estos son tus objetivos?', obj.map(p => h('div', { class: 'rep' }, h('button', { class: 'fila', onclick: () => ir(p.id) }, h('b', {}, p.objetivo), h('span', { class: 'd' }, p.nombre + (p.objetivo_fecha ? ' · ' + dia(p.objetivo_fecha) : ''))), h('div', { class: 'acc' }, h('button', { onclick: e => marcar('proyectos', p, { objetivo_aprobado: true }, 'Objetivo confirmado', e.currentTarget) }, 'Sí, ese es'), h('button', { onclick: () => editar('proyectos', p) }, 'Cambiarlo')))), '') : null,
    seccion('Te toca decidir', por(porDecidir()).map(x => fila('decisiones', x, true)), 'Nada por decidir.'), seccion('Preguntas', por(preguntasMias()).map(x => fila('faltantes', x, true)), 'Nada por contestar.'),
    prop.length ? seccion('Propuestas por aprobar', prop.map(([k, x]) => fila(k, x, true)), '') : null,
    viejos.length ? seccion('¿Siguen pendientes?', viejos.map(([k, x]) => h('div', { class: 'rep' }, fila(k, x, true), h('div', { class: 'acc' }, h('button', { onclick: e => marcar(k, x, ABIERTO[k][1], 'Marcado como terminado', e.currentTarget) }, 'Ya quedó'), h('button', { onclick: e => marcar(k, x, {}, 'Sigue pendiente', e.currentTarget) }, 'Sigue pendiente')))), '') : null];
}

// ---------- Asistente ----------
const rico = t => t.split('\n').map(l => { const p = /^\s*([-•*]|\d+\.)\s+/.exec(l), c = (p ? l.slice(p[0].length) : l).split(/\*\*(.+?)\*\*/).map((x, i) => i % 2 ? h('b', {}, x) : x); return p ? h('p', { class: 'pt' }, c) : l.trim() ? h('p', {}, c) : null; });
const tipoDe = (k, c) => T[k].campos.find(x => x[0] === c);
const bonito = (k, c, v) => v == null || v === '' ? 'vacío' : typeof tipoDe(k, c)[2] === 'object' ? op(k, c, v) : tipoDe(k, c)[2] === 'date' && /^\d{4}-\d\d-\d\d$/.test(v) ? dia(v) : String(v);
function propuesta(p) {
  const x = p.id != null ? D[p.tabla]?.find(y => String(y.id) === String(p.id)) : null, cs = ops(p.cambios).filter(([c]) => tipoDe(p.tabla, c));
  return h('div', { class: 'propu' }, h('b', {}, x ? titulo(p.tabla, x) : 'Agregar ' + T[p.tabla].uno), x ? sp(p.tabla === 'proyectos' ? x.id : x.proyecto_id) : p.proyecto && sp(p.proyecto), h('ul', {}, cs.map(([c, v]) => h('li', {}, tipoDe(p.tabla, c)[1] + ': ', x && x[c] ? [h('s', {}, bonito(p.tabla, c, x[c])), ' → '] : '', h('b', {}, bonito(p.tabla, c, v))))),
    p.hecho ? h('p', { class: 'sub' }, p.hecho) : p.id != null && !x ? h('p', { class: 'sub' }, 'Esa fila ya no está.') : h('div', { class: 'pie' }, h('button', { class: 'b f', onclick: e => aplicar(p, x, cs, e.currentTarget) }, 'Sí, guardarlo'), h('button', { class: 'b', onclick: () => { p.hecho = 'No se guardó.'; pintar(); } }, 'No')));
}
async function aplicar(p, x, cs, b) {
  b.disabled = true;
  try { if (enPrueba) throw new Error('Modo de prueba: no se guarda.');
    const c = Object.fromEntries(cs); let r;
    if (x) r = await sb.from(p.tabla).update({ ...c, revisado: true }).eq('id', x.id).eq('actualizado_en', x.actualizado_en).select();
    else { const extra = p.tabla === 'contactos' ? {} : { proyecto_id: p.proyecto }; if ('fecha' in D[p.tabla][0] && !c.fecha) extra.fecha = hoy(); r = await sb.from(p.tabla).insert({ ...c, ...extra, fuente: 'Asistente, aceptado por Joaquín', revisado: true }).select(); }
    if (r.error) throw r.error; const n = r.data[0];
    if (!n) { await cargar(); pintar(); return aviso('Eso cambió en otro lado. Revisa y acepta otra vez.'); }
    if (!x && p.tabla === 'contactos' && p.proyecto) { const u = await sb.from('contactos_proyectos').insert({ contacto_id: n.id, proyecto_id: p.proyecto, estado: 'activo', fuente: 'Asistente, aceptado por Joaquín', revisado: true }).select(); if (!u.error) D.contactos_proyectos.unshift(u.data[0]); }
    const i = D[p.tabla].findIndex(y => y.id === n.id); i < 0 ? D[p.tabla].unshift(n) : D[p.tabla][i] = n; p.hecho = '✓ Guardado'; pintar();
  } catch (e) { b.disabled = false; aviso(e.message || 'No se pudo guardar.'); }
}
async function preguntar(t) {
  if (pensando) return; charla.push({ de: 'yo', texto: t }); pensando = true; pintar(); alFondo();
  let m; try {
    if (enPrueba) { m = { de: 'ia', falta: true }; } else {
      const { data, error } = await sb.functions.invoke('asistente', { body: { mensajes: charla.filter(c => c.texto && !c.mal).map(c => ({ de: c.de, texto: c.texto })), zona: Intl.DateTimeFormat().resolvedOptions().timeZone } });
      if (error) { let d; try { d = await error.context.json(); } catch {} throw new Error(d?.error || (navigator.onLine ? 'No pude contestar. Intenta otra vez.' : 'Sin internet.')); }
      m = data.falta_llave ? { de: 'ia', falta: true } : data.error ? { de: 'ia', mal: true, texto: data.error } : { de: 'ia', texto: data.texto, propuestas: (data.propuestas || []).filter(p => T[p.tabla] && D[p.tabla]), gasto: data.gastado, tope: data.tope };
    }
  } catch (e) { m = { de: 'ia', mal: true, texto: e.message }; }
  pensando = false; if (!D.proyectos) return; charla.push(m); if (location.hash === '#~asistente') { pintar(); alFondo(); }
}
const alFondo = () => requestAnimationFrame(() => scrollTo(0, document.body.scrollHeight));
const LUGAR = 'https://supabase.com/dashboard/project/xtemuqwxntimijeorafe/functions/secrets';
function asistente() {
  const g = charla.findLast(c => c.gasto != null);
  const manda = e => { e.preventDefault(); const v = e.target.elements.q.value.trim(); if (v) preguntar(v); };
  return [h('h1', {}, 'Asistente'), h('p', { class: 'sub' }, 'Lee tu base de datos. Antes de cambiar algo, te pregunta.'),
    charla.length ? null : h('div', { class: 'ideas' }, ['¿Qué hago hoy?', '¿Qué está atrasado?', 'Organiza mi semana', '¿A quién le debo escribir?'].map(t => h('button', { onclick: () => preguntar(t) }, t))),
    h('div', { class: 'charla', 'aria-live': 'polite' }, charla.map(c => c.de === 'yo' ? h('div', { class: 'yo' }, c.texto) : h('div', { class: 'ia' + (c.mal ? ' mal2' : '') },
      c.falta ? [h('p', {}, h('b', {}, 'Me falta la clave de Claude.')), h('p', { class: 'pt' }, 'Crea la clave en ', h('a', { href: 'https://platform.claude.com/settings/keys', target: '_blank', rel: 'noopener noreferrer' }, 'Claude Console'), '.'), h('p', { class: 'pt' }, 'Pégala en ', h('a', { href: LUGAR, target: '_blank', rel: 'noopener noreferrer' }, 'los secretos de Supabase'), ' con el nombre ', h('b', {}, 'ANTHROPIC_API_KEY'), '.'), h('p', {}, 'No la escribas aquí.')] : rico(c.texto), c.propuestas?.map(propuesta))), pensando && h('div', { class: 'ia sub' }, 'Revisando tu base…')),
    h('form', { class: 'pide abajo', onsubmit: manda }, h('input', { name: 'q', placeholder: 'Escribe o dicta…', 'aria-label': 'Mensaje', autocomplete: 'off' }), h('button', { class: 'b f', disabled: pensando }, 'Enviar')),
    g ? h('p', { class: 'meta' }, `Este mes: ${g.gasto.toFixed(2)} de ${g.tope} dólares.`) : null];
}

// ---------- Ver el detalle completo ----------
const suelto = t => String(t).split(/(https:\/\/[^\s)]+)/).map((x, i) => i % 2 ? h('a', { href: x, target: '_blank', rel: 'noopener noreferrer' }, x) : x);
function ver(k, x) {
  if (k === 'contactos_proyectos') { const c = persona(x); if (c) return ver('contactos', c); }
  const pa = x.aprobacion === 'por_aprobar', gr = e => e.currentTarget;
  const dato = (n, v) => v != null && v !== '' ? h('div', { class: 'dato' }, h('small', {}, n), h('p', {}, v)) : null;
  const campos = T[k].campos.filter(([c]) => !REQT.includes(c) && !(k === 'dinero' && ['monto', 'monto_max', 'moneda', 'unidad', 'alcance'].includes(c)) && !(k === 'contactos' && ['telefono', 'correo'].includes(c))).map(([c, n, t]) => x[c] == null || x[c] === '' ? null : dato(n, t === 'date' ? dia(x[c]) : typeof t === 'object' ? op(k, c, x[c]) : suelto(x[c])));
  const tel = k === 'contactos' && x.telefono?.match(/\+?[\d\s().-]{8,}/)?.[0].replace(/[^\d+]/g, ''), mail = k === 'contactos' && x.correo?.match(/[^\s,;·<>()]+@[^\s,;·<>()]+/)?.[0];
  // WhatsApp necesita la clave del país; si el número no la trae y no es claro de dónde es, no se adivina.
  const pais = tel && !tel.startsWith('+') && tel.length === 10 ? (/m[eé]xico|cdmx|monterrey|\bmx\b/i.test(x.ubicacion || '') ? '52' : /india|delhi|gurgaon|gurugram|mumbai/i.test(x.ubicacion || '') ? '91' : null) : '', wa = tel && pais != null && pais + tel.replace('+', '');
  const extra = k === 'contactos' ? [dato('Teléfono', x.telefono || 'No lo tengo'), dato('Correo', x.correo || 'No lo tengo')] : k === 'dinero' ? [dato('Cantidad', dinero(x))] : [];
  const rel = k === 'contactos' ? [lazos(x).map(z => h('button', { class: 'dato lazo', onclick: () => editar('contactos_proyectos', z) }, h('small', {}, nom(z.proyecto_id) + ' · ' + op('contactos_proyectos', 'estado', z.estado)), h('p', {}, [z.papel, z.siguiente && 'Sigue: ' + z.siguiente, z.ultimo_contacto && 'Último contacto: ' + dia(z.ultimo_contacto)].filter(Boolean).join('. ') || 'Sin más datos'))),
    (l => l.length ? [h('h3', {}, 'Pláticas'), h('div', { class: 'caja' }, l.slice(0, 6).map(y => fila('conversaciones', y)))] : null)(vig('conversaciones').filter(y => { const n = limpio(x.nombre).split(/\s+/), q = limpio(y.con_quien); return n.length > 1 ? q.includes(n[0] + ' ' + n[1]) || q === n[0] : q.split(/[^a-z0-9]+/).includes(n[0]); }))] : null;
  const ab = ABIERTO[k] && x.estado === ABIERTO[k][0] && !pa;
  const botones = pa ? [h('button', { class: 'b f', onclick: e => marcar(k, x, { aprobacion: 'vigente' }, 'Aprobado', gr(e)) }, 'Sí, aprobar'), h('button', { class: 'b', onclick: e => marcar(k, x, { aprobacion: 'rechazado' }, 'Rechazado', gr(e)) }, 'No')]
    : ab ? [k === 'decisiones' ? h('button', { class: 'b f', onclick: () => editar(k, x, { estado: 'tomada' }) }, 'Ya decidí') : k === 'faltantes' ? h('button', { class: 'b f', onclick: () => editar(k, x, { estado: 'resuelto' }) }, 'Contestar') : h('button', { class: 'b f', onclick: e => marcar(k, x, ABIERTO[k][1], 'Listo, una menos', gr(e)) }, 'Ya quedó'),
      k === 'metas' && [['Hoy', 0], ['Mañana', 1], ['En una semana', 7]].filter(([, n]) => x.hacer_el !== masDias(hoy(), n)).map(([t, n]) => h('button', { class: 'b', onclick: e => marcar(k, x, { hacer_el: masDias(hoy(), n) }, 'Cambiado a ' + t.toLowerCase(), gr(e)) }, t)), k === 'faltantes' && h('button', { class: 'b', onclick: e => marcar(k, x, ABIERTO[k][1], 'Quitado de tus preguntas', gr(e)) }, 'Ya no importa')]
    : [wa && h('a', { class: 'b f', href: 'https://wa.me/' + wa, target: '_blank', rel: 'noopener noreferrer' }, 'WhatsApp'), tel && h('a', { class: 'b', href: 'tel:' + tel }, 'Llamar'), mail && h('a', { class: 'b', href: 'mailto:' + mail }, 'Correo'), /^https:\/\//.test(x.enlace || '') && h('a', { class: 'b f', href: x.enlace, target: '_blank', rel: 'noopener noreferrer' }, 'Abrir')];
  hoja(h('div', { class: 'panel', role: 'dialog', 'aria-modal': 'true', 'aria-label': titulo(k, x), tabindex: '-1' }, h('button', { class: 'x', 'aria-label': 'Cerrar', onclick: cerrar }, '×'), h('h2', {}, titulo(k, x)), 'proyecto_id' in x ? h('p', { class: 'sub' }, sp(x.proyecto_id)) : null,
    h('div', { class: 'pie' }, botones, h('button', { class: 'b', onclick: () => editar(k, x) }, 'Editar')), extra, campos, rel, h('p', { class: 'meta' }, `${x.fuente ? 'De: ' + x.fuente + ' · ' : ''}último cambio: ${x.actualizado_por}, ${new Date(x.actualizado_en).toLocaleDateString('es-MX', { day: 'numeric', month: 'short' })}`)));
}
const REQT = ['titulo', 'nombre', 'concepto'];
function hoja(c) { $('#hoja').replaceChildren(h('div', { class: 'velo', onclick: e => { if (e.target.className === 'velo') cerrar(); } }, c)); document.body.style.overflow = 'hidden'; c.focus({ preventScroll: true }); }

// ---------- Menú ----------
const MENU = [['', 'inicio', 'Cómo va todo'], ['~asistente', 'asistente', 'Asistente'], ['~buscar', 'buscar', 'Buscar'], ['~calendario', 'calendario', 'Calendario'], ['~personas', 'personas', 'Personas'], ['~dinero', 'dinero', 'Dinero'], ['~documentos', 'documentos', 'Documentos'], ['~preguntas', 'preguntas', 'Preguntas']];
const VISTAS = { '': inicio, '~asistente': asistente, '~buscar': buscador, '~calendario': calendario, '~personas': personas, '~dinero': () => simple('dinero', 'Dinero', 'Busca un precio, costo o venta', 'tipo'), '~documentos': () => simple('documentos', 'Documentos', 'Busca por nombre o para qué sirve', 'tipo'), '~preguntas': paraTi, '~esperando': esperando };
const ir = id => { const n = id ? '#' + id : ''; if (location.hash === n) pintar(); else location.hash = id || ''; };
function pintar() {
  const [id, parte] = decodeURIComponent(location.hash.slice(1)).split('/'), p = D.proyectos.find(x => x.id === id), aqui = VISTAS[id] ? id : '', n = preguntasMias().length + porDecidir().length;
  const b = ([d, i, t]) => h('button', { class: !p && d === aqui ? 'si' : '', 'aria-current': !p && d === aqui ? 'page' : null, onclick: () => { menu = false; ir(d); } }, icono(i), t, d === '~preguntas' && n ? h('small', {}, String(n)) : null);
  const q = document.activeElement?.closest?.('.abajo') ? document.activeElement.value : null;
  $('#app').replaceChildren(h('div', { class: 'marco' }, h('nav', { class: menu ? 'ab' : '', 'aria-label': 'Herramientas' }, MENU.map(b), h('button', { class: 'fin', onclick: salir }, 'Salir')),
    h('main', { onclick: () => { if (menu) { menu = false; pintar(); } } }, h('button', { class: 'abre', 'aria-label': 'Abrir menú', onclick: e => { e.stopPropagation(); menu = true; pintar(); } }, h('i'), h('i'), h('i')), ...[p ? proyecto(p, PARTES.some(x => x[0] === parte) ? parte : 'plan') : VISTAS[aqui]()].flat(Infinity).filter(Boolean))));
  if (q != null) { const c = $('.abajo input'); if (c) { c.value = pensando ? '' : q; c.focus({ preventScroll: true }); } }
}

function cerrar() { $('#hoja').replaceChildren(); document.body.style.overflow = ''; }
function editar(k, x, sugerido = {}) {
  const def = T[k], tabla = def.t || k, nuevo = !x.id, porAprobar = x.aprobacion === 'por_aprobar';
  const valor = (c, tipo) => x[c] ?? (nuevo ? (c === 'fecha' ? hoy() : c === 'moneda' ? 'MXN' : typeof tipo === 'object' ? Object.keys(tipo)[0] : '') : '');
  const campos = def.campos.map(([c, n, tipo]) => { const v = valor(c, tipo);
    const i = tipo === 'area' ? h('textarea', { name: c, required: k === 'contexto' && c === 'texto' }) : typeof tipo === 'object' ? h('select', { name: c }, (v === '' ? [h('option', { value: '' }, '—')] : []).concat(ops(tipo).map(([o, m]) => h('option', { value: o }, m)))) : h('input', { name: c, type: tipo || 'text', step: tipo === 'number' && 'any', required: !!REQ[c] || (k === 'contexto' && c === 'texto') });
    i.value = sugerido[c] ?? v;
    if (k === 'faltantes' && c === 'respuesta' && x.estado !== 'resuelto') i.addEventListener('input', () => { i.form.elements.estado.value = i.value.trim() ? 'resuelto' : 'abierto'; });
    return h('label', {}, n, i); });
  const leer = f => { const o = {}; for (const [c] of def.campos) { const v = f.elements[c].value.trim(); if (v !== String(valor(c) ?? '') || nuevo) o[c] = v || null; } return o; };
  const guardar = async (extra, texto) => {
    const f = $('#hoja form'); if (!f.reportValidity()) return;
    const cambios = { ...leer(f), ...extra };
    if (k === 'faltantes' && !nuevo && sugerido.estado && f.elements.estado.value === 'resuelto' && !f.elements.respuesta.value.trim()) { $('#hoja .mal').textContent = 'Escribe la respuesta.'; f.elements.respuesta.focus(); return; } if (cambios.moneda) cambios.moneda = cambios.moneda.toUpperCase();
    if (k === 'dinero' && f.elements.alcance.value !== 'porcentaje' && !/^[a-z]{3}$/i.test(f.elements.moneda.value.trim())) { $('#hoja .mal').textContent = 'Escribe la moneda con 3 letras, como MXN o USD.'; return; }
    f.querySelectorAll('button').forEach(b => b.disabled = true);
    try {
      if (enPrueba) throw new Error('Modo de prueba: no se guarda.');
      let r;
      if (nuevo && k === 'contactos') {
        // Se guarda la persona y luego su negocio. Si lo segundo falla, al reintentar no se duplica la persona.
        r = x.hecho ? await sb.from('contactos').update(cambios).eq('id', x.hecho).select() : await sb.from('contactos').insert({ ...cambios, fuente: 'Página', revisado: true }).select();
        if (!r.error && r.data[0] && x.proyecto_id) { x.hecho = r.data[0].id;
          const u = await sb.from('contactos_proyectos').insert({ contacto_id: x.hecho, proyecto_id: x.proyecto_id, estado: 'activo', fuente: 'Página', revisado: true }).select();
          if (u.error) throw u.error; D.contactos_proyectos.unshift(u.data[0]); }
      } else if (nuevo) r = await sb.from(tabla).insert({ ...cambios, proyecto_id: x.proyecto_id, fuente: 'Página', revisado: true }).select();
      else r = await sb.from(tabla).update({ ...cambios, revisado: true }).eq('id', x.id).eq('actualizado_en', x.actualizado_en).select();
      if (r.error) throw r.error;
      const fresco = r.data[0];
      if (!fresco) { await cargar(); pintar(); throw new Error('Esto cambió mientras lo editabas. Ciérralo y ábrelo otra vez.'); }
      const l = D[tabla], i = l.findIndex(y => y.id === fresco.id); i < 0 ? l.unshift(fresco) : l[i] = fresco;
      cerrar(); pintar(); aviso(texto);
    } catch (e) { f.querySelectorAll('button').forEach(b => b.disabled = false); $('#hoja .mal').textContent = navigator.onLine ? (e.message || 'No se pudo guardar.') : 'Sin internet. Tu texto sigue aquí.'; }
  };
  const enlace = /^https:\/\//.test(x.enlace || '') && h('a', { href: x.enlace, target: '_blank', rel: 'noopener noreferrer' }, 'Abrir enlace');
  hoja(h('form', { class: 'panel', tabindex: '-1', role: 'dialog', 'aria-modal': 'true', 'aria-label': def.n, onsubmit: e => { e.preventDefault(); guardar(porAprobar ? { aprobacion: 'vigente' } : {}, porAprobar ? 'Aprobado' : 'Guardado'); } },
      h('h2', {}, nuevo ? 'Agregar ' + def.uno : titulo(k, x)), !nuevo && k === 'contactos_proyectos' && persona(x) && h('p', { class: 'sub' }, [persona(x).telefono, persona(x).correo].filter(Boolean).join(' · ')), campos, h('p', { class: 'mal', role: 'alert' }),
      h('div', { class: 'pie' }, h('button', { class: 'b f' }, porAprobar ? 'Sí, aprobar' : 'Guardar'),
        porAprobar && h('button', { class: 'b', type: 'button', onclick: () => guardar({ aprobacion: 'rechazado' }, 'Rechazado') }, 'No'),
        h('button', { class: 'b', type: 'button', onclick: cerrar }, 'Cancelar'),
        !nuevo && k === 'contactos_proyectos' && persona(x) && h('button', { class: 'b', type: 'button', onclick: () => editar('contactos', persona(x)) }, 'Editar teléfono y datos'),
        !nuevo && !porAprobar && k !== 'proyectos' && h('button', { class: 'b', type: 'button', onclick: () => guardar({ archivado_en: new Date().toISOString() }, 'Archivado') }, 'Archivar')),
      !nuevo && h('p', { class: 'meta' }, `Lo anotó ${x.autor}${x.fuente ? ' · ' + x.fuente : ''} · último cambio: ${x.actualizado_por}, ${new Date(x.actualizado_en).toLocaleDateString('es-MX', { day: 'numeric', month: 'short' })}${x.revisado ? '' : ' · sin revisar'} `, enlace)));
}

async function salir() { if (!enPrueba) await sb.auth.signOut({ scope: 'local' }); D = {}; menu = false; charla = []; busca = {}; filtro = {}; entrar(); }
function entrar(m = '') {
  cerrar();
  $('#app').replaceChildren(h('div', { class: 'entra' }, h('h1', {}, 'Central'), h('p', { class: 'sub' }, 'Entras una vez y te quedas dentro.'),
    h('form', { onsubmit: async e => { e.preventDefault(); const f = e.target, b = f.querySelector('button'); b.disabled = true;
      const { error } = await sb.auth.signInWithPassword({ email: f.elements.correo.value.trim(), password: f.elements.clave.value });
      if (error) { b.disabled = false; f.querySelector('.mal').textContent = error.message === 'Invalid login credentials' ? 'El correo o la contraseña no coinciden.' : error.message; } else arrancar(); } },
      h('label', {}, 'Correo', h('input', { name: 'correo', type: 'email', autocomplete: 'username', required: true })), h('label', {}, 'Contraseña', h('input', { name: 'clave', type: 'password', autocomplete: 'current-password', required: true })),
      h('p', { class: 'mal', role: 'alert' }, m), h('button', { class: 'b f' }, 'Entrar'))));
}
let ultima = 0;
async function arrancar() {
  if (!enPrueba) { const { data } = await sb.auth.getSession(); if (!data.session) return entrar(); }
  try { await cargar(); ultima = Date.now(); } catch (e) {
    return $('#app').replaceChildren(h('div', { class: 'entra' }, h('h1', {}, 'Central'), h('p', {}, navigator.onLine ? 'Entraste bien, pero no pude leer tus datos. No es tu contraseña.' : 'No tienes internet.'), h('p', { class: 'mal' }, e.message || ''), h('button', { class: 'b f', onclick: arrancar }, 'Intentar otra vez'))); }
  if (!D.proyectos.length) { return $('#app').replaceChildren(h('div', { class: 'entra' }, h('h1', {}, 'Central'), h('p', {}, 'Esta cuenta no tiene permiso para ver los negocios.'), h('button', { class: 'b', onclick: salir }, 'Salir'))); }
  pintar();
}
addEventListener('hashchange', () => { if (D.proyectos) { cerrar(); pintar(); scrollTo(0, 0); } });
addEventListener('keydown', e => { if (e.key === 'Escape') { if ($('#hoja').firstChild) cerrar(); else if (menu) { menu = false; pintar(); } } });
document.addEventListener('visibilitychange', () => { if (!document.hidden && D.proyectos && !$('#hoja').firstChild && !pensando && !document.activeElement?.matches('input,textarea') && Date.now() - ultima > 6e4) arrancar(); });
if (top === self) arrancar(); // Nunca dentro de otra página.