const test = require('node:test');
const assert = require('node:assert/strict');
const { T, azarCon } = require('./cargar.js');
const L = T.logica;
const lugares = T.escondites.filter(e => e.premio);

function datosAlAzar(semilla) {
  const azar = azarCon(semilla);
  const lugarPremio = lugares[Math.floor(azar() * lugares.length)].id;
  const cuantos = L.MIN + semilla % (L.MAX - L.MIN + 1);
  const escondites = L.barajar(T.escondites.map(e => e.id).filter(id => id !== lugarPremio), azar).slice(0, cuantos);
  const ninos = Array.from({ length: 1 + semilla % 4 }, (_, i) => ({ nombre: `Niño ${i}`, edad: 2 + Math.floor(azar() * 11), nivel: '' }));
  return { datos: { ninos, tema: Object.keys(T.temas)[semilla % 3], premio: 'Un juego', lugarPremio, escondites }, azar };
}

test('5.000 juegos: se pasa por todos los escondites sin repetir y se acaba en el premio', () => {
  for (let s = 0; s < 5000; s++) {
    const { datos, azar } = datosAlAzar(s);
    const p = L.crearPartida(datos, azar);
    const camino = L.seguirPistas(p);
    assert.equal(camino.at(-1), datos.lugarPremio, 'termina en el premio');
    const antes = camino.slice(0, -1);
    assert.equal(new Set(antes).size, antes.length, 'no repite');
    assert.deepEqual([...antes].sort(), [...datos.escondites].sort(), 'pasa por todos');
    assert.equal(p.tarjetas.length, datos.escondites.length + 1);
    assert.equal(p.tarjetas.filter(t => t.lugar === null).length, 1, 'solo una se da en mano');
    assert.ok(L.partidaValida(p));
  }
});

test('el orden cambia de un juego a otro', () => {
  const { datos } = datosAlAzar(5);
  const ordenes = new Set(Array.from({ length: 30 }, (_, s) => L.seguirPistas(L.crearPartida(datos, azarCon(s))).join()));
  assert.ok(ordenes.size > 10);
});

test('cambiar o editar una pista no cambia el recorrido', () => {
  const { datos, azar } = datosAlAzar(9);
  const p = L.crearPartida(datos, azar);
  const antes = L.seguirPistas(p);
  p.tarjetas = p.tarjetas.map(t => ({ ...L.otraPista(t), textoPropio: 'Mi propia pista' }));
  assert.deepEqual(L.seguirPistas(p), antes);
});

test('«cambiar pista» recorre todas las opciones y vuelve a la primera', () => {
  for (const nivel of [1, 2, 3]) {
    let t = { destino: 'sofa', nivel, variante: 0, textoPropio: 'x' };
    const vistas = new Set();
    for (let i = 0; i < L.numVariantes('sofa', nivel); i++) { t = L.otraPista(t); vistas.add(JSON.stringify(L.contenido(t))); }
    assert.equal(t.variante, 0);
    assert.equal(vistas.size, L.numVariantes('sofa', nivel));
  }
});

test('no deja crear juegos mal hechos', () => {
  const { datos } = datosAlAzar(0);
  const mal = cambios => assert.throws(() => L.crearPartida({ ...datos, ...cambios }));
  mal({ escondites: datos.escondites.slice(0, 4) });
  mal({ escondites: T.escondites.map(e => e.id).filter(i => i !== datos.lugarPremio).slice(0, 11) });
  mal({ escondites: [...datos.escondites, datos.escondites[0]] });
  mal({ escondites: [...datos.escondites.slice(1), datos.lugarPremio] });
  mal({ escondites: [...datos.escondites.slice(1), 'horno'] });
  mal({ lugarPremio: 'lavadora' });
  mal({ ninos: [] });
  mal({ premio: ' ' });
});

test('cada tarjeta va al nivel de su niño y los turnos se reparten', () => {
  assert.deepEqual([3, 5, 6, 8, 9, 12, 14].map(L.nivelPorEdad), [1, 1, 2, 2, 3, 3, 3]);
  const { datos } = datosAlAzar(1);
  datos.ninos = [{ nombre: 'A', edad: 4 }, { nombre: 'B', edad: 7 }, { nombre: 'C', edad: 7, nivel: '3' }];
  const p = L.crearPartida(datos);
  assert.deepEqual(p.tarjetas.slice(0, 4).map(t => t.nino + t.nivel), ['A1', 'B2', 'C3', 'A1']);
});

test('la chuleta dice dónde va cada tarjeta y a dónde lleva', () => {
  const { datos, azar } = datosAlAzar(3);
  const p = L.crearPartida(datos, azar), ch = L.chuleta(p);
  assert.equal(ch[0].sitio, 'En mano');
  p.tarjetas.forEach((t, i) => { if (i) assert.equal(ch[i].sitio, L.escondite(p.tarjetas[i - 1].destino).nombre); });
  assert.match(ch.at(-1).lleva, /^al premio/);
});

test('se reparten 4 tarjetas por hoja', () => {
  assert.deepEqual(L.enHojas(Array(6).fill(0)).map(h => h.length), [4, 2]);
  assert.deepEqual(L.enHojas(Array(11).fill(0)).map(h => h.length), [4, 4, 3]);
});

test('una partida guardada rota se descarta', () => {
  const { datos } = datosAlAzar(2);
  const p = L.crearPartida(datos);
  for (const malo of [null, {}, { ...p, tema: 'otro' }, { ...p, tarjetas: p.tarjetas.slice(1) }]) assert.equal(L.partidaValida(malo), false);
});
