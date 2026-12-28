// Lógica del juego, sin nada de pantalla. Se prueba en tests/.
(function () {
  const T = globalThis.Tesoro = globalThis.Tesoro || {};
  const MIN = 5, MAX = 10, POR_HOJA = 4;
  const ALFABETO = 'ABCDEFGHIJKLMNÑOPQRSTUVWXYZ';
  const CODIGOS = ['numeros', 'reves', 'sinvocales'];
  const DIBUJOS = ['sitio', 'detalle', 'objeto'];
  const NIVELES = { 1: 'Dibujos', 2: 'Rimas fáciles', 3: 'Acertijos y códigos' };

  const escondite = id => T.escondites.find(e => e.id === id);
  const nivelPorEdad = edad => edad <= 5 ? 1 : edad <= 8 ? 2 : 3;
  const nivelDe = nino => Number(nino.nivel) || nivelPorEdad(Number(nino.edad));

  function barajar(lista, azar = Math.random) {
    const copia = [...lista];
    for (let i = copia.length - 1; i > 0; i--) {
      const j = Math.floor(azar() * (i + 1));
      [copia[i], copia[j]] = [copia[j], copia[i]];
    }
    return copia;
  }

  function erroresPaso1(d) {
    const errores = [];
    if (!d.ninos.length) errores.push('Añade al menos un niño o una niña.');
    if (d.ninos.some(n => !n.nombre.trim())) errores.push('Falta algún nombre.');
    if (d.ninos.some(n => !(Number(n.edad) >= 1))) errores.push('Falta alguna edad.');
    if (!T.temas[d.tema]) errores.push('Elige un tema.');
    if (!d.premio.trim()) errores.push('Escribe cuál es el premio.');
    const lugar = escondite(d.lugarPremio);
    if (!lugar || !lugar.premio) errores.push('Elige dónde se esconde el premio.');
    return errores;
  }

  function erroresPaso2(d) {
    const ids = d.escondites, errores = [];
    if (ids.length < MIN || ids.length > MAX) errores.push(`Marca entre ${MIN} y ${MAX} escondites.`);
    if (new Set(ids).size !== ids.length) errores.push('Hay escondites repetidos.');
    if (ids.some(id => !escondite(id))) errores.push('Hay un escondite que no está en la lista segura.');
    if (ids.includes(d.lugarPremio)) errores.push('El sitio del premio no puede ser también un escondite.');
    return errores;
  }

  // Cuántas pistas distintas hay para un sitio y un nivel.
  function numVariantes(id, nivel) {
    if (nivel === 1) return DIBUJOS.length;
    if (nivel === 2) return T.pistas[id].rimas.length;
    return T.pistas[id].acertijos.length + CODIGOS.length;
  }

  // Con N escondites salen N + 1 tarjetas. La tarjeta i está en «lugar» y lleva a «destino».
  function crearPartida(datos, azar = Math.random) {
    const errores = [...erroresPaso1(datos), ...erroresPaso2(datos)];
    if (errores.length) throw new Error(errores.join(' '));
    const orden = barajar(datos.escondites, azar);
    const destinos = [...orden, datos.lugarPremio];
    const tarjetas = destinos.map((destino, i) => {
      const nino = datos.ninos[i % datos.ninos.length];
      const nivel = nivelDe(nino);
      return {
        lugar: i === 0 ? null : orden[i - 1], destino, nino: nino.nombre.trim(), nivel,
        variante: Math.floor(azar() * numVariantes(destino, nivel)), textoPropio: ''
      };
    });
    return { tema: datos.tema, premio: datos.premio.trim(), lugarPremio: datos.lugarPremio, tarjetas };
  }

  // Sigue las pistas como lo haría un niño y devuelve los sitios por los que pasa.
  function seguirPistas(partida) {
    const visitados = [];
    let tarjeta = partida.tarjetas.find(t => t.lugar === null);
    while (tarjeta && visitados.length <= partida.tarjetas.length) {
      const aqui = tarjeta.destino;
      visitados.push(aqui);
      tarjeta = partida.tarjetas.find(t => t.lugar === aqui);
    }
    return visitados;
  }

  function cifrar(frase, tipo) {
    const limpia = frase.replace(/Ü/g, 'U');
    if (tipo === 'numeros') return limpia.split(' ').map(p => [...p].map(l => ALFABETO.indexOf(l) + 1).join('-')).join('   ');
    if (tipo === 'reves') return [...limpia].reverse().join('');
    return limpia.replace(/[AEIOU]/g, '_');
  }

  const AYUDA_CODIGO = {
    numeros: 'Cada número es una letra.',
    reves: 'Léelo de derecha a izquierda.',
    sinvocales: 'Se han borrado las vocales. ¿Cuáles faltan?'
  };

  // Lo que se ve en la tarjeta: { tipo: 'dibujo' | 'texto' | 'codigo', ... }
  function contenido(t) {
    const propio = (t.textoPropio || '').trim();
    if (t.nivel === 1) return { tipo: 'dibujo', vista: DIBUJOS[t.variante], texto: propio };
    if (propio) return { tipo: 'texto', texto: propio };
    if (t.nivel === 2) return { tipo: 'texto', texto: T.pistas[t.destino].rimas[t.variante] };
    const { acertijos } = T.pistas[t.destino];
    if (t.variante < acertijos.length) return { tipo: 'texto', texto: acertijos[t.variante] };
    const codigo = CODIGOS[t.variante - acertijos.length];
    return { tipo: 'codigo', codigo, texto: cifrar(escondite(t.destino).codigo, codigo), ayuda: AYUDA_CODIGO[codigo] };
  }

  const otraPista = t => ({ ...t, textoPropio: '', variante: (t.variante + 1) % numVariantes(t.destino, t.nivel) });

  function enHojas(tarjetas) {
    const hojas = [];
    for (let i = 0; i < tarjetas.length; i += POR_HOJA) hojas.push(tarjetas.slice(i, i + POR_HOJA));
    return hojas;
  }

  // Dónde pone el adulto cada tarjeta y a dónde lleva.
  function chuleta(partida) {
    return partida.tarjetas.map((t, i) => ({
      numero: i + 1, nino: t.nino,
      sitio: t.lugar ? escondite(t.lugar).nombre : 'En mano',
      colocar: t.lugar ? escondite(t.lugar).colocar : `Dásela a ${t.nino} para empezar.`,
      lleva: t.destino === partida.lugarPremio ? `al premio (${escondite(t.destino).destino})` : `a ${escondite(t.destino).destino}`.replace(/^a el /, 'al ')
    }));
  }

  // Comprueba lo que se lee del navegador, por si está roto o es de una versión antigua.
  function partidaValida(p) {
    try {
      const ids = p.tarjetas.slice(0, -1).map(t => t.destino);
      return erroresPaso2({ escondites: ids, lugarPremio: p.lugarPremio }).length === 0 && !!T.temas[p.tema]
        && !!escondite(p.lugarPremio).premio && typeof p.premio === 'string'
        && seguirPistas(p).join() === [...ids, p.lugarPremio].join()
        && p.tarjetas.every(t => typeof t.nino === 'string' && typeof t.textoPropio === 'string'
          && NIVELES[t.nivel] && Number.isInteger(t.variante) && t.variante >= 0 && t.variante < numVariantes(t.destino, t.nivel));
    } catch { return false; }
  }

  T.logica = { MIN, MAX, ALFABETO, NIVELES, CODIGOS, DIBUJOS, escondite, nivelPorEdad, nivelDe, barajar, erroresPaso1, erroresPaso2,
    numVariantes, crearPartida, seguirPistas, cifrar, contenido, otraPista, enHojas, chuleta, partidaValida };
})();
