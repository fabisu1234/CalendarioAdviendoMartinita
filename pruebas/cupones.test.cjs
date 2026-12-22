const test = require('node:test');
const assert = require('node:assert/strict');
const fs = require('node:fs');
const path = require('node:path');
const vm = require('node:vm');
const raiz = path.resolve(__dirname, '..');
const config = fs.readFileSync(path.join(raiz, 'config.js'), 'utf8');
const codigo = fs.readFileSync(path.join(raiz, 'script.js'), 'utf8').split('// Inicio de la interfaz.')[0];
const c = vm.runInNewContext(config + codigo + '\nCalendario;', { Date, URL, URLSearchParams });
const fecha = (mes, dia, anio = 2026) => new Date(anio, mes - 1, dia, 12);
const contenido = [
  { dia: 28, tipo: 'cupon', titulo: 'Una película' },
  { dia: 3, tipo: 'cupon', titulo: 'Cine' },
  { dia: 10, tipo: 'cupon', titulo: 'Un pastelito' },
  { dia: 1, tipo: 'mensaje', titulo: 'Carta' },
  { dia: 13, tipo: 'cupon', titulo: 'Descanso' },
  { dia: 17, tipo: 'cupon', titulo: 'Un juego' }
];
const dias = lista => Array.from(lista, item => item.dia);

test('solo aparecen cupones abiertos, sin revelar los disponibles aún sin abrir', () => {
  assert.deepEqual(dias(c.cuponesAbiertos(contenido, new Set([1, 3, 13]), fecha(12, 16))), [3, 13]);
});

test('un día guardado en modo de prueba no revela un cupón futuro', () => {
  const todos = new Set([3, 10, 13, 17, 28]);
  assert.deepEqual(dias(c.cuponesAbiertos(contenido, todos, fecha(12, 16))), [3, 10, 13]);
  assert.deepEqual(dias(c.cuponesAbiertos(contenido, todos, fecha(11, 30))), []);
});

test('abrir la puerta de un cupón lo agrega el mismo día y después de diciembre', () => {
  const abiertos = new Set([3]);
  abiertos.add(17);
  assert.deepEqual(dias(c.cuponesAbiertos(contenido, abiertos, fecha(12, 17))), [3, 17]);
  assert.deepEqual(dias(c.cuponesAbiertos(contenido, abiertos, fecha(1, 1, 2027))), [3, 17]);
});

test('reutiliza los días abiertos guardados antes de la actualización', () => {
  const abiertos = c.leerAbiertos('[3,10,13]');
  assert.deepEqual(dias(c.cuponesAbiertos(contenido, abiertos, fecha(12, 16))), [3, 10, 13]);
  assert.equal(c.leerAbiertos('datos corruptos').size, 0);
});

test('recordar o deshacer un canje no borra sus puertas abiertas', () => {
  const abiertos = c.leerAbiertos('[3,10,13]');
  const canjeados = c.leerAbiertos('[3]');
  canjeados.add(10);
  const recuperados = c.leerAbiertos(JSON.stringify([...canjeados]));
  assert.deepEqual([...recuperados], [3, 10]);
  recuperados.delete(3);
  assert.deepEqual([...recuperados], [10]);
  assert.deepEqual([...abiertos], [3, 10, 13]);
  assert.deepEqual(dias(c.cuponesAbiertos(contenido, abiertos, fecha(12, 16))), [3, 10, 13]);
});

test('no modifica el orden ni los datos editables del contenido', () => {
  const original = JSON.stringify(contenido);
  assert.deepEqual(dias(c.cuponesAbiertos(contenido, new Set([28, 3, 10]), fecha(12, 31))), [3, 10, 28]);
  assert.equal(JSON.stringify(contenido), original);
});
