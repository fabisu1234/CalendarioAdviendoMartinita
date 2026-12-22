// Pruebas de integración del renderizador y localStorage, sin dependencias.
const test = require('node:test');
const assert = require('node:assert/strict');
const fs = require('node:fs');
const path = require('node:path');
const vm = require('node:vm');
const raiz = path.resolve(__dirname, '..');
const script = fs.readFileSync(path.join(raiz, 'script.js'), 'utf8');
const config = fs.readFileSync(path.join(raiz, 'config.js'), 'utf8').replace(/const MODO_PRUEBA = (?:true|false);/, 'const MODO_PRUEBA = true;');
const logica = script.split('// Inicio de la interfaz.')[0];
const estado = script.slice(script.indexOf('  const clave ='), script.indexOf('  let abriendo ='));
const crear = script.slice(script.indexOf('  function crear('), script.indexOf('  function icono('));
const renderizar = script.slice(script.indexOf('  function actualizarCupones('), script.indexOf('  function actualizar()'));
const eventos = script.slice(script.indexOf('  window.addEventListener("storage"'), script.indexOf('  if (!almacenamiento.leer("bienvenida"))'));
const clave = 'adviento:2026:Martinita';

function preparar(datos = new Map([[`${clave}:abiertos`, '[3,10,17]']]), sinAlmacenamiento = false) {
  const doc = { activeElement: null };
  class Elemento {
    constructor(tag) { this.tagName = tag; this.children = []; this.dataset = {}; this.atributos = {}; this.eventos = {}; this.id = ''; }
    append(...nodos) { this.children.push(...nodos); }
    replaceChildren(...nodos) { this.children = nodos; }
    setAttribute(nombre, valor) { this.atributos[nombre] = valor; }
    addEventListener(nombre, fn) { this.eventos[nombre] = fn; }
    contains(nodo) { return this === nodo || this.children.some(hijo => hijo.contains?.(nodo)); }
    focus() { doc.activeElement = this; }
  }
  const ids = {};
  for (const id of ['cupones', 'lista-cupones', 'resumen-cupones', 'cupones-vacios']) {
    ids[id] = new Elemento('div'); ids[id].id = id;
  }
  ids.cupones.append(ids['lista-cupones'], ids['resumen-cupones'], ids['cupones-vacios']);
  doc.createElement = tag => new Elemento(tag);
  doc.querySelector = selector => ids[selector.slice(1)];
  function buscar(nodo, id) {
    if (nodo.id === id) return nodo;
    for (const hijo of nodo.children) { const hallado = buscar(hijo, id); if (hallado) return hallado; }
    return null;
  }
  doc.getElementById = id => buscar(ids.cupones, id);
  const eventosVentana = {};
  const location = { search: '?fecha=2026-12-16' };
  const sandbox = {
    document: doc,
    window: { addEventListener(nombre, fn) { eventosVentana[nombre] = fn; } },
    localStorage: {
      getItem(k) { if (sinAlmacenamiento) throw Error('No disponible'); return datos.get(k) ?? null; },
      setItem(k, v) { if (sinAlmacenamiento) throw Error('No disponible'); datos.set(k, v); }
    },
    Date, URL, URLSearchParams, location
  };
  const contenido = [
    { dia: 1, tipo: 'mensaje', titulo: 'Carta' },
    { dia: 3, tipo: 'cupon', titulo: 'Cine', detalle: 'Una película juntos.' },
    { dia: 10, tipo: 'cupon', titulo: 'Pastel', condiciones: 'Cuando quieras.' },
    { dia: 17, tipo: 'cupon', titulo: 'Sorpresa futura' }
  ];
  const interfaz = vm.runInNewContext(config + logica + `\nconst CONTENIDO = ${JSON.stringify(contenido)};\nconst $ = selector => document.querySelector(selector);\n` + estado + crear + renderizar + '\nfunction actualizar() { actualizarCupones(); }\n' + eventos + '\n({ actualizarCupones, abrir(dia) { abiertos.add(dia); actualizarCupones(); } });', sandbox);
  interfaz.actualizarCupones();
  return { ...interfaz, datos, doc, ids, location, eventosVentana, casilla: dia => doc.getElementById(`cupon-canjeado-${dia}`) };
}

test('el panel muestra solo lo abierto y conserva el secreto de las fechas futuras', () => {
  const ui = preparar();
  assert.deepEqual(Array.from(ui.ids['lista-cupones'].children, x => x.dataset.cuponDia), [3, 10]);
  assert.equal(ui.casilla(17), null);
  assert.equal(ui.ids['resumen-cupones'].textContent, '2 disponibles · 0 canjeados');
});

test('tachar guarda el cupón, persiste tras recargar y se puede deshacer con teclado', () => {
  const ui = preparar();
  const casilla = ui.casilla(3);
  casilla.focus(); casilla.checked = true; casilla.eventos.change();
  assert.equal(ui.datos.get(`${clave}:canjeados`), '[3]');
  assert.equal(ui.ids['resumen-cupones'].textContent, '1 disponible · 1 canjeado');
  assert.ok(ui.ids['lista-cupones'].children[0].className.includes('is-redeemed'));
  assert.equal(ui.doc.activeElement, ui.casilla(3));
  const recargada = preparar(ui.datos);
  assert.equal(recargada.casilla(3).checked, true);
  const restaurar = recargada.casilla(3);
  restaurar.checked = false; restaurar.eventos.change();
  assert.equal(recargada.datos.get(`${clave}:canjeados`), '[]');
  assert.equal(recargada.datos.get(`${clave}:abiertos`), '[3,10,17]');
  assert.equal(recargada.ids['resumen-cupones'].textContent, '2 disponibles · 0 canjeados');
});

test('el canje sigue funcionando durante la sesión si localStorage está bloqueado', () => {
  const ui = preparar(new Map(), true);
  assert.equal(ui.ids['cupones-vacios'].hidden, false);
  ui.abrir(3);
  const casilla = ui.casilla(3);
  casilla.checked = true;
  assert.doesNotThrow(() => casilla.eventos.change());
  assert.equal(ui.casilla(3).checked, true);
  assert.equal(ui.ids['resumen-cupones'].textContent, '0 disponibles · 1 canjeado');
});

test('recibe los canjes y puertas abiertas desde otra pestaña', () => {
  const ui = preparar();
  ui.datos.set(`${clave}:canjeados`, '[10]');
  ui.eventosVentana.storage({ key: `${clave}:canjeados` });
  assert.equal(ui.casilla(10).checked, true);
  ui.datos.set(`${clave}:abiertos`, '[3]');
  ui.eventosVentana.storage({ key: `${clave}:abiertos` });
  assert.equal(ui.casilla(10), null);
  ui.datos.clear();
  ui.eventosVentana.storage({ key: null });
  assert.equal(ui.ids['lista-cupones'].hidden, true);
  assert.equal(ui.ids['cupones-vacios'].hidden, false);
});

test('si la fecha retrocede antes del canje, vuelve a bloquear el cupón', () => {
  const ui = preparar();
  const casilla = ui.casilla(3);
  ui.location.search = '?fecha=2026-12-02';
  casilla.checked = true; casilla.eventos.change();
  assert.equal(ui.datos.has(`${clave}:canjeados`), false);
  assert.equal(ui.casilla(3), null);
});
