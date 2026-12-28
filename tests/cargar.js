// Carga los mismos archivos que usa la web, en el mismo orden.
for (const f of ['datos/escondites', 'datos/pistas', 'datos/temas', 'ilustraciones', 'logica']) require(`../js/${f}.js`);
// Azar repetible: con la misma semilla sale siempre el mismo juego.
const azarCon = semilla => () => {
  semilla = (semilla + 0x6D2B79F5) | 0;
  let t = Math.imul(semilla ^ (semilla >>> 15), 1 | semilla);
  t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
  return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
};
module.exports = { T: globalThis.Tesoro, azarCon };
