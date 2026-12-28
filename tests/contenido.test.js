const test = require('node:test');
const assert = require('node:assert/strict');
const fs = require('node:fs');
const path = require('node:path');
const { T } = require('./cargar.js');
const L = T.logica;
const raiz = path.join(__dirname, '..');
const leer = f => fs.readFileSync(path.join(raiz, f), 'utf8');
const palabras = s => s.toLowerCase().match(/\p{L}+/gu) || [];

test('solo hay escondites de la lista segura revisada', () => {
  // Si añades un sitio, revisa antes las reglas de seguridad de CLAUDE.md y apúntalo aquí.
  assert.deepEqual(T.escondites.map(e => e.id).sort(), ['alfombra', 'cama', 'cesto', 'estanteria', 'juguetes', 'lavadora', 'mesa', 'mochila',
    'nevera', 'paraguero', 'perchero', 'pijama', 'silla', 'sofa', 'toallas', 'zapatero']);
  const prohibido = /horno|microondas|medicin|botiqu|lej[ií]a|detergente|limpieza|enchufe|ventana|balc[oó]n|terraza|escalera|tejado|encima del armario/i;
  for (const e of T.escondites) {
    assert.doesNotMatch([e.nombre, e.destino, e.codigo].join(' '), prohibido);
    for (const txt of [...T.pistas[e.id].rimas, ...T.pistas[e.id].acertijos]) assert.doesNotMatch(txt, prohibido);
  }
});

test('en la nevera y la lavadora la pista va por fuera y no se esconde el premio', () => {
  for (const id of ['nevera', 'lavadora']) {
    assert.match(L.escondite(id).colocar, /por fuera/);
    assert.equal(L.escondite(id).premio, null);
  }
});

test('cada escondite tiene varias pistas distintas en los tres niveles', () => {
  const todas = [];
  for (const { id } of T.escondites) {
    assert.ok(T.pistas[id].rimas.length >= 3 && T.pistas[id].acertijos.length >= 3, id);
    todas.push(...T.pistas[id].rimas, ...T.pistas[id].acertijos);
    const vistas = L.DIBUJOS.map(v => T.dibujos.escondite(id, v));
    assert.equal(new Set(vistas).size, 3, id);
    for (const svg of vistas) assert.doesNotMatch(svg, /undefined|NaN/);
  }
  assert.equal(new Set(todas).size, todas.length, 'no hay textos repetidos');
});

test('ninguna pista dice el nombre del sitio al que lleva', () => {
  for (const e of T.escondites) for (const txt of [...T.pistas[e.id].rimas, ...T.pistas[e.id].acertijos])
    for (const clave of e.claves) assert.ok(!palabras(txt).includes(clave), `${e.id}: «${txt}»`);
});

test('los textos sirven también para el premio y caben en la tarjeta', () => {
  for (const { rimas, acertijos } of Object.values(T.pistas)) {
    for (const txt of [...rimas, ...acertijos]) { assert.ok(!palabras(txt).includes('pista'), txt); assert.ok(txt.length <= 160, txt); }
    for (const r of rimas) assert.equal(r.split('\n').length, 4);
  }
});

test('los códigos se pueden descifrar', () => {
  for (const e of T.escondites) {
    const frase = e.codigo.replace('Ü', 'U');
    const num = L.cifrar(e.codigo, 'numeros').split('   ').map(p => p.split('-').map(n => L.ALFABETO[n - 1]).join('')).join(' ');
    assert.equal(num, frase);
    assert.equal([...L.cifrar(e.codigo, 'reves')].reverse().join(''), frase);
    assert.match(frase, new RegExp('^' + L.cifrar(e.codigo, 'sinvocales').replace(/_/g, '[AEIOU]') + '$'));
  }
});

test('cada tema tiene sus dibujos', () => {
  for (const t of Object.values(T.temas)) for (const d of t.dibujos) assert.match(T.dibujos.escena(d), /<svg/);
});

test('la web no pide ni envía nada fuera del dispositivo', () => {
  const js = fs.readdirSync(path.join(raiz, 'js'), { recursive: true }).filter(f => f.endsWith('.js')).map(f => path.join('js', f));
  const css = fs.readdirSync(path.join(raiz, 'css')).map(f => path.join('css', f));
  for (const f of ['index.html', ...js, ...css]) {
    const txt = leer(f).replaceAll('http://www.w3.org/2000/svg', '');
    assert.doesNotMatch(txt, /https?:|["'(]\/\/\w|\bfetch\(|XMLHttpRequest|WebSocket|sendBeacon|EventSource|@import/, f);
  }
  const html = leer('index.html');
  for (const regla of ["default-src 'none'", "connect-src 'none'", "form-action 'none'"]) assert.ok(html.includes(regla), regla);
});
