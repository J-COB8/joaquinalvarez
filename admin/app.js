'use strict';
const URL_ = 'https://xtemuqwxntimijeorafe.supabase.co', LLAVE = 'sb_publishable_6_ycHFXGN_kfSRhzaqD-rg_xwCmebZY';
const enPrueba = location.hostname === 'localhost' && new URLSearchParams(location.search).has('prueba');
const sb = supabase.createClient(URL_, LLAVE, { db: { schema: 'negocio' }, auth: { persistSession: true, autoRefreshToken: true, detectSessionInUrl: false } });
const $ = s => document.querySelector(s);
const h = (t, a = {}, ...k) => { const e = document.createElement(t); for (const [n, v] of Object.entries(a)) { if (v == null || v === false) continue; n.startsWith('on') ? e.addEventListener(n.slice(2), v) : e.setAttribute(n, v === true ? '' : v); } e.append(...k.flat(Infinity).filter(x => x != null && x !== false)); return e; };
const ops = o => Object.entries(o);
const T = {
  metas: { n: 'Metas', uno: 'meta', campos: [['titulo', 'Meta'], ['detalle', 'Detalle', 'area'], ['responsable', 'Responsable'], ['fecha_limite', 'Fecha límite', 'date'], ['estado', 'Estado', { abierta: 'Abierta', cumplida: 'Cumplida', no_cumplida: 'No cumplida', cancelada: 'Cancelada' }]] },
  detenidos: { n: 'Detenido', uno: 'cosa detenida', campos: [['titulo', 'Qué está detenido'], ['detalle', 'Detalle', 'area'], ['esperamos_a', 'A quién esperamos'], ['desde', 'Desde', 'date'], ['revisar_el', 'Revisar el', 'date'], ['estado', 'Estado', { detenido: 'Detenido', resuelto: 'Resuelto' }]] },
  decisiones: { n: 'Decisiones', uno: 'decisión', campos: [['titulo', 'Decisión'], ['porque', 'Por qué', 'area'], ['estado', 'Estado', { por_decidir: 'Por decidir', tomada: 'Tomada', cambiada: 'Cambiada' }], ['fecha', 'Fecha', 'date'], ['revisar_el', 'Revisar el', 'date']] },
  conversaciones: { n: 'Conversaciones', uno: 'conversación', campos: [['titulo', 'Tema'], ['con_quien', 'Con quién'], ['canal', 'Por dónde', { llamada: 'Llamada', mensaje: 'Mensaje', correo: 'Correo', reunion: 'Reunión' }], ['fecha', 'Fecha', 'date'], ['acordado', 'Qué se acordó', 'area'], ['resumen', 'Resumen', 'area'], ['enlace', 'Enlace']] },
  dinero: { n: 'Dinero', uno: 'dato de dinero', campos: [['concepto', 'Qué es'], ['tipo', 'Tipo', { costo: 'Costo', precio: 'Precio', venta: 'Venta', ingreso: 'Ingreso', inversion: 'Inversión', gasto: 'Gasto', por_cobrar: 'Por cobrar', por_pagar: 'Por pagar', comision: 'Comisión', presupuesto: 'Presupuesto', indicador: 'Indicador' }], ['alcance', 'Es', { total: 'Un total', por_unidad: 'Por unidad', porcentaje: 'Un porcentaje' }], ['monto', 'Cantidad (solo número)', 'number'], ['monto_max', 'Hasta (si es un rango)', 'number'], ['moneda', 'Moneda: MXN, USD…'], ['unidad', 'Por qué unidad'], ['contraparte', 'Con quién'], ['certeza', 'Qué tan seguro', { estimado: 'Estimado', cotizado: 'Cotizado', confirmado: 'Confirmado' }], ['detalle', 'Detalle', 'area'], ['fecha', 'Fecha', 'date']] },
  contactos_proyectos: { n: 'Contactos', uno: 'contacto', campos: [['papel', 'Qué hace en este negocio'], ['estado', 'Cómo va', { activo: 'Activo', esperando_respuesta: 'Esperando respuesta', sin_respuesta: 'No respondió', por_contactar: 'Por contactar', cerrado: 'Cerrado' }], ['siguiente', 'Qué sigue', 'area'], ['ultimo_contacto', 'Último contacto', 'date']] },
  contactos: { n: 'Contactos', uno: 'contacto', campos: [['nombre', 'Nombre'], ['empresa', 'Empresa'], ['puesto', 'Puesto'], ['telefono', 'Teléfono'], ['correo', 'Correo'], ['redes', 'Redes'], ['ubicacion', 'Dónde está'], ['ayuda_con', 'En qué ayuda', 'area'], ['detalle', 'Detalle', 'area']] },
  documentos: { n: 'Documentos', uno: 'documento', campos: [['titulo', 'Nombre'], ['enlace', 'Enlace'], ['ruta', 'Carpeta en la Mac'], ['para_que', 'Para qué sirve', 'area'], ['resumen', 'Resumen', 'area'], ['datos_clave', 'Datos clave', 'area'], ['tipo', 'Tipo', { documento: 'Documento', hoja: 'Hoja de cálculo', presentacion: 'Presentación', pdf: 'PDF', artefacto: 'Artefacto', pagina_web: 'Página web', repositorio: 'Código', grabacion: 'Grabación', transcripcion: 'Transcripción', video: 'Video', imagen: 'Imagen', carpeta: 'Carpeta', chat: 'Chat', base_de_datos: 'Base de datos', otro: 'Otro' }], ['donde', 'Dónde está', { drive: 'Drive', claude: 'Claude', mac: 'Mac', gmail: 'Gmail', archivos_claude: 'Archivos de Claude', github: 'GitHub', vercel: 'Vercel', fathom: 'Fathom', zoom: 'Zoom', supabase: 'Supabase', web: 'Web', otro: 'Otro' }], ['estado', 'Estado', { vigente: 'Vigente', anterior: 'Versión anterior', borrador: 'Borrador', roto: 'No abre', por_leer: 'Por leer' }]] },
  faltantes: { n: 'Preguntas y datos que faltan', uno: 'pregunta', campos: [['titulo', 'Qué falta saber'], ['detalle', 'Detalle', 'area'], ['respuesta', 'Respuesta', 'area'], ['estado', 'Estado', { abierto: 'Abierto', resuelto: 'Resuelto' }], ['resuelve', 'Quién lo resuelve', { joaquin: 'Tú', claude: 'Claude', whatsapp: 'Está en WhatsApp', mac: 'Está en la Mac', tercero: 'Otra persona' }], ['tipo', 'Tipo', { pregunta: 'Pregunta', falta: 'Falta un dato', conflicto: 'Dos datos no coinciden', por_leer: 'Por leer' }]] },
  contexto: { n: 'Mercado y contexto', uno: 'dato de contexto', campos: [['titulo', 'Título'], ['texto', 'Texto', 'area'], ['tema', 'Tema', { mercado: 'Mercado', reglas: 'Reglas y permisos', competencia: 'Competencia', precios: 'Precios', proveedores: 'Proveedores', clientes: 'Clientes', tecnologia: 'Tecnología', logistica: 'Logística', estrategia: 'Estrategia', leccion: 'Lección' }], ['certeza', 'Qué tan seguro', { sin_confirmar: 'Sin confirmar', estimado: 'Estimado', confirmado: 'Confirmado' }], ['enlace', 'Enlace'], ['revisar_el', 'Revisar el', 'date']] },
  notas: { n: 'Notas y riesgos', uno: 'nota', campos: [['titulo', 'Título'], ['texto', 'Texto', 'area'], ['tipo', 'Tipo', { nota: 'Nota', riesgo: 'Riesgo', dato: 'Dato', contacto: 'Contacto', dinero: 'Dinero' }], ['fecha', 'Fecha', 'date']] },
  proyectos: { n: 'Proyecto', campos: [['estado', 'Cómo va', 'area'], ['siguiente_paso', 'Siguiente paso', 'area'], ['siguiente_fecha', 'Fecha del siguiente paso', 'date'], ['salud', 'Color', { avanza: 'Verde: avanza', atento: 'Amarillo: necesita atención', detenido: 'Rojo: detenido', idea: 'Gris: idea' }], ['que_es', 'Qué es', 'area'], ['nombre', 'Nombre']] },
};
const REQ = { titulo: 1, con_quien: 1, nombre: 1, fecha: 1, concepto: 1, monto: 1 };
const TABLAS = ['proyectos', 'metas', 'detenidos', 'decisiones', 'conversaciones', 'notas', 'dinero', 'contactos', 'contactos_proyectos', 'documentos', 'faltantes', 'contexto'];
const GENERAL = '~general', REPASO = '~repaso';
let D = {}, menu = false, abiertos = new Set();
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
  if (k === 'metas') { if (x.estado !== 'abierta') e.push(et(T.metas.campos[4][2][x.estado], x.estado === 'cumplida' ? 've' : '')); else e.push(x.fecha_limite ? et(cuando(x.fecha_limite), color(x.fecha_limite)) : et('Sin fecha')); if (x.responsable) e.push(et(x.responsable)); }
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
const fila = (k, x, conPro) => h('button', { class: 'fila', onclick: () => editar(k, x) }, h('b', {}, titulo(k, x)),
  texto(k, x) && h('span', { class: 'd' }, texto(k, x)), h('span', { class: 'e' }, etiquetas(k, x, conPro)));
// Lo que sigue abierto y que él todavía no confirma.
const ABIERTO = { metas: ['abierta', { estado: 'cumplida' }], detenidos: ['detenido', { estado: 'resuelto' }], decisiones: ['por_decidir'], faltantes: ['abierto', { estado: 'resuelto', respuesta: 'Ya no hace falta' }] };
const pendientes = () => Object.keys(ABIERTO).flatMap(k => vig(k).filter(x => x.estado === ABIERTO[k][0] && !x.revisado && (k !== 'faltantes' || x.resuelve === 'joaquin')).map(x => [k, x]));
async function marcar(k, x, cambios, texto, boton) {
  const grupo = boton?.closest('.rep'), antes = { revisado: x.revisado }; for (const c in cambios) antes[c] = x[c];
  grupo?.querySelectorAll('button').forEach(b => b.disabled = true);
  try {
    if (enPrueba) throw new Error('Modo de prueba: no se guarda.');
    const r = await sb.from(k).update({ revisado: true, ...cambios }).eq('id', x.id).eq('actualizado_en', x.actualizado_en).select();
    if (r.error) throw r.error;
    if (!r.data[0]) { await cargar(); pintar(); return aviso('Esto cambió en otro lado. Ya te muestro lo nuevo.'); }
    const l = D[k], i = l.findIndex(y => y.id === x.id); l[i] = r.data[0]; if (!$('#hoja').firstChild) pintar();
    aviso(texto, boton && (() => marcar(k, r.data[0], antes, 'Listo, lo regresé')));
  } catch (e) { grupo?.querySelectorAll('button').forEach(b => b.disabled = false); aviso(navigator.onLine ? e.message || 'No se pudo guardar.' : 'Sin internet. No se guardó.'); }
}
function repaso() {
  const todo = pendientes(), grupos = [...D.proyectos.filter(p => !p.archivado_en), { id: null, nombre: 'General' }];
  const item = ([k, x]) => h('div', { class: 'rep' }, fila(k, x), h('div', { class: 'acc' },
    k === 'decisiones' ? h('button', { onclick: () => editar(k, x, { estado: 'tomada' }) }, 'Ya decidí') : k === 'faltantes' ? h('button', { onclick: () => editar(k, x, { estado: 'resuelto' }) }, 'Contestar') : h('button', { onclick: e => marcar(k, x, ABIERTO[k][1], 'Marcado como terminado', e.currentTarget) }, 'Ya quedó'),
    h('button', { onclick: e => marcar(k, x, {}, 'Sigue pendiente', e.currentTarget) }, 'Sigue pendiente'),
    k === 'faltantes' && h('button', { onclick: e => marcar(k, x, ABIERTO[k][1], 'Quitado de tus preguntas', e.currentTarget) }, 'Ya no importa')));
  return [h('h1', {}, 'Repasar'), h('p', { class: 'sub' }, todo.length ? `${todo.length} cosas que no has confirmado. Dime cuáles siguen y cuáles ya no.` : 'Ya repasaste todo.'),
    grupos.map(g => { const l = todo.filter(([, x]) => (x.proyecto_id ?? null) === g.id); return l.length ? seccion(g.nombre, l.map(item), '') : null; })];
}
function seccion(titulo, filas, vacio, mas) {
  const clave = location.hash + titulo, tope = 6, corta = filas.length > tope + 2 && !abiertos.has(clave);
  return [h('div', { class: 'cab' }, h('h2', {}, titulo, filas.length ? h('small', {}, String(filas.length)) : null), mas && h('button', { class: 'mas', onclick: mas }, '+ Agregar')),
    h('div', { class: 'caja' }, filas.length ? (corta ? filas.slice(0, tope) : filas) : h('div', { class: 'vacio' }, vacio), corta && h('button', { class: 'fila todos', onclick: () => { abiertos.add(clave); pintar(); } }, `Ver los ${filas.length}`))];
}

function inicio() {
  const porAprobar = TABLAS.slice(1).flatMap(t => vivos(t).filter(x => x.aprobacion === 'por_aprobar').map(x => [t, x]));
  const orden = x => D.proyectos.findIndex(p => p.id === x.proyecto_id);
  const porPro = l => l.sort((a, b) => orden(a) - orden(b));
  const dec = porPro(vig('decisiones').filter(x => x.estado === 'por_decidir'));
  const vence = vig('metas').filter(x => x.estado === 'abierta' && x.fecha_limite && dias(x.fecha_limite) <= 14).map(x => [x.fecha_limite, fila('metas', x, true)])
    .concat(D.proyectos.filter(p => !p.archivado_en && p.siguiente_fecha && dias(p.siguiente_fecha) <= 14).map(p => [p.siguiente_fecha, h('button', { class: 'fila', onclick: () => editar('proyectos', p) }, h('b', {}, p.siguiente_paso), h('span', { class: 'e' }, et(p.nombre), et(cuando(p.siguiente_fecha), color(p.siguiente_fecha))))]))
    .sort((a, b) => a[0] < b[0] ? -1 : 1).map(x => x[1]);
  const det = porPro(vig('detenidos').filter(x => x.estado === 'detenido'));
  const preg = porPro(vig('faltantes').filter(x => x.estado === 'abierto' && x.resuelve === 'joaquin'));
  const faltan = pendientes().length;
  return [h('h1', {}, 'Cómo va todo'), h('p', { class: 'sub' }, new Date().toLocaleDateString('es-MX', { weekday: 'long', day: 'numeric', month: 'long' })),
    faltan ? h('button', { class: 'pro repasar', onclick: () => ir(REPASO) }, h('b', {}, `Repasar ${faltan} pendientes`), h('span', { class: 'd' }, 'Marca qué sigue y qué ya quedó, para que el sistema esté al día.')) : null,
    porAprobar.length ? seccion('Por aprobar', porAprobar.map(([k, x]) => fila(k, x, true)), '') : null,
    seccion('Te toca decidir', dec.map(x => fila('decisiones', x, true)), 'Nada por decidir.'),
    seccion('Se acerca', vence, 'Nada en los próximos 14 días.'),
    h('div', { class: 'cab' }, h('h2', {}, 'Proyectos')),
    h('div', { class: 'rejas' }, D.proyectos.filter(p => !p.archivado_en).map(p => h('button', { class: 'pro', onclick: () => ir(p.id) }, h('b', {}, h('i', { class: 'p ' + p.salud }), p.nombre), h('span', { class: 'd' }, p.estado || '—'), h('span', { class: 'sg' }, 'Sigue: ' + (p.siguiente_paso || '—'))))),
    seccion('Detenido', det.map(x => fila('detenidos', x, true)), 'Nada detenido.'),
    seccion('Preguntas para ti', preg.map(x => fila('faltantes', x, true)), 'Nada por contestar.')];
}
function proyecto(p) {
  const de = (t, f = () => true) => vig(t).filter(x => x.proyecto_id === p.id && f(x));
  const alFinal = (l, e) => l.sort((a, b) => (a.estado === e ? 0 : 1) - (b.estado === e ? 0 : 1));
  const s = (k, l) => seccion(T[k].n, l.map(x => fila(k, x)), '—', () => editar(k, { proyecto_id: p.id }));
  return [h('h1', {}, p.nombre), h('p', { class: 'sub' }, p.que_es || ''),
    h('div', { class: 'resumen' }, h('button', { onclick: () => editar('proyectos', p) }, h('i', {}, 'Cómo va'), p.estado || '—'),
      h('button', { onclick: () => editar('proyectos', p) }, h('i', {}, 'Siguiente paso'), p.siguiente_paso || '—', p.siguiente_fecha && h('span', { class: 'e', style: 'display:flex;margin-top:8px' }, et(cuando(p.siguiente_fecha), color(p.siguiente_fecha))))),
    s('detenidos', alFinal(de('detenidos'), 'detenido')), s('metas', alFinal(de('metas').sort((a, b) => (a.fecha_limite || '9') < (b.fecha_limite || '9') ? -1 : 1), 'abierta')),
    s('decisiones', alFinal(de('decisiones'), 'por_decidir')), s('conversaciones', de('conversaciones')), s('dinero', de('dinero')),
    seccion('Contactos', de('contactos_proyectos', x => { const c = persona(x); return c && !c.archivado_en && c.aprobacion !== 'rechazado'; }).map(x => fila('contactos_proyectos', x)), '—', () => editar('contactos', { proyecto_id: p.id })),
    s('faltantes', preguntas(de('faltantes'))), s('documentos', alFinal(de('documentos'), 'vigente')), s('contexto', de('contexto')), s('notas', de('notas'))];
}
const preguntas = l => l.sort((a, b) => (a.estado === 'abierto' ? 0 : 2) + (a.resuelve === 'joaquin' ? 0 : 1) - (b.estado === 'abierto' ? 0 : 2) - (b.resuelve === 'joaquin' ? 0 : 1));
function general() {
  const de = t => vig(t).filter(x => !x.proyecto_id), con = new Set(vivos('contactos_proyectos').map(x => x.contacto_id));
  const s = (k, l) => seccion(T[k].n, l.map(x => fila(k, x)), '—', () => editar(k, { proyecto_id: null }));
  return [h('h1', {}, 'General'), h('p', { class: 'sub' }, 'Lo que no es de un solo negocio.'), s('faltantes', preguntas(de('faltantes'))), s('contactos', vig('contactos').filter(x => !con.has(x.id))), s('documentos', de('documentos')), s('contexto', de('contexto'))];
}
const ir = id => { location.hash = id || ''; };
function pintar() {
  const id = decodeURIComponent(location.hash.slice(1)), p = D.proyectos.find(x => x.id === id), aqui = id === GENERAL || id === REPASO ? id : p?.id || '';
  const b = (t, d, c) => h('button', { class: (d === aqui) ? 'si' : '', onclick: () => { menu = false; d === aqui ? pintar() : ir(d); } }, h('i', { class: 'p ' + c }), t);
  $('#app').replaceChildren(h('div', { class: 'marco' },
    h('nav', { class: menu ? 'ab' : '', 'aria-label': 'Proyectos' }, b('Cómo va todo', '', ''), b('Repasar', REPASO, ''), D.proyectos.filter(x => !x.archivado_en).map(x => b(x.nombre, x.id, x.salud)), b('General', GENERAL, ''), h('button', { class: 'fin', onclick: salir }, 'Salir')),
    h('main', { onclick: () => { if (menu) { menu = false; pintar(); } } }, h('button', { class: 'abre', 'aria-label': 'Abrir menú', onclick: e => { e.stopPropagation(); menu = true; pintar(); } }, h('i'), h('i'), h('i')), aqui === GENERAL ? general() : aqui === REPASO ? repaso() : p ? proyecto(p) : inicio())));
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
  $('#hoja').replaceChildren(h('div', { class: 'velo', onclick: e => { if (e.target.className === 'velo') cerrar(); } },
    h('form', { class: 'panel', role: 'dialog', 'aria-modal': 'true', 'aria-label': def.n, onsubmit: e => { e.preventDefault(); guardar(porAprobar ? { aprobacion: 'vigente' } : {}, porAprobar ? 'Aprobado' : 'Guardado'); } },
      h('h2', {}, nuevo ? 'Agregar ' + def.uno : titulo(k, x)), !nuevo && k === 'contactos_proyectos' && persona(x) && h('p', { class: 'sub' }, [persona(x).telefono, persona(x).correo].filter(Boolean).join(' · ')), campos, h('p', { class: 'mal', role: 'alert' }),
      h('div', { class: 'pie' }, h('button', { class: 'b f' }, porAprobar ? 'Sí, aprobar' : !nuevo && !x.revisado ? 'Guardar y marcar revisado' : 'Guardar'),
        porAprobar && h('button', { class: 'b', type: 'button', onclick: () => guardar({ aprobacion: 'rechazado' }, 'Rechazado') }, 'No'),
        h('button', { class: 'b', type: 'button', onclick: cerrar }, 'Cancelar'),
        !nuevo && k === 'contactos_proyectos' && persona(x) && h('button', { class: 'b', type: 'button', onclick: () => editar('contactos', persona(x)) }, 'Editar teléfono y datos'),
        !nuevo && !porAprobar && k !== 'proyectos' && h('button', { class: 'b', type: 'button', onclick: () => guardar({ archivado_en: new Date().toISOString() }, 'Archivado') }, 'Archivar')),
      !nuevo && h('p', { class: 'meta' }, `Lo anotó ${x.autor}${x.fuente ? ' · ' + x.fuente : ''} · último cambio: ${x.actualizado_por}, ${new Date(x.actualizado_en).toLocaleDateString('es-MX', { day: 'numeric', month: 'short' })}${x.revisado ? '' : ' · sin revisar'} `, enlace))));
  document.body.style.overflow = 'hidden';
}

async function salir() { if (!enPrueba) await sb.auth.signOut({ scope: 'local' }); D = {}; menu = false; entrar(); }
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
document.addEventListener('visibilitychange', () => { if (!document.hidden && D.proyectos && !$('#hoja').firstChild && Date.now() - ultima > 6e4) arrancar(); });
if (top === self) arrancar(); // Nunca dentro de otra página.