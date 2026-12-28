// Pantallas de la web. La lógica del juego está en js/logica.js.
(function () {
  const T = globalThis.Tesoro, L = T.logica;
  const CLAVE = 'busqueda-del-tesoro';
  const app = document.getElementById('app'), impresion = document.getElementById('impresion'), editor = document.getElementById('editor');
  const esc = s => String(s).replace(/[&<>"']/g, ch => `&#${ch.charCodeAt(0)};`);

  // ---------- Datos guardados (solo en este navegador) ----------
  const nuevo = () => ({
    pantalla: 'datos', pestana: 'tarjetas', turno: 0, fase: 'pista', colocadas: [], partida: null,
    datos: { ninos: [{ nombre: '', edad: '', nivel: '' }], tema: 'piratas', premio: '', lugarPremio: '', escondites: [] }
  });
  function cargar() {
    const base = nuevo();
    try {
      const g = JSON.parse(localStorage.getItem(CLAVE));
      if (!g || !Array.isArray(g.datos.ninos) || !Array.isArray(g.datos.escondites) || !T.temas[g.datos.tema]) return base;
      const e = { ...base, ...g, datos: { ...base.datos, ...g.datos } };
      if (!L.partidaValida(e.partida)) {
        e.partida = null;
        if (e.pantalla !== 'escondites') e.pantalla = 'datos';
      }
      return e;
    } catch { return base; }
  }
  let guardado = true;
  function guardar() {
    try { localStorage.setItem(CLAVE, JSON.stringify(E)); guardado = true; } catch { guardado = false; }
  }
  let E = cargar();
  let errores = [];

  // ---------- Tarjeta (la misma en pantalla, en papel y al jugar) ----------
  function cuerpoPista(t) {
    const k = L.contenido(t);
    if (k.tipo === 'dibujo') return k.texto ? `<p class="pista ${k.texto.length > 110 ? 'larga' : ''}">${esc(k.texto)}</p>` : '<p class="pista corta">¿Dónde hay que buscar?</p>';
    if (k.tipo === 'texto') return `<p class="pista ${k.texto.length > 160 ? 'larga' : ''}">${esc(k.texto)}</p>`;
    const clave = k.codigo === 'numeros'
      ? `<ol class="clave" aria-label="Clave">${[...L.ALFABETO].map((l, i) => `<li><b>${l}</b>${i + 1}</li>`).join('')}</ol>` : '';
    return `<p class="titulo-codigo">${esc(T.temas[E.partida.tema].codigo)}</p>
      <p class="codigo ${k.codigo}">${k.texto.split(/ +/).map(x => `<span>${esc(x)}</span>`).join(' ')}</p><p class="ayuda-codigo">${k.ayuda}</p>${clave}`;
  }
  function tarjeta(i) {
    const p = E.partida, t = p.tarjetas[i], tema = T.temas[p.tema], ultima = i === p.tarjetas.length - 1;
    const k = L.contenido(t);
    const dibujo = k.tipo === 'dibujo' ? T.dibujos.escondite(t.destino, k.vista, 'Dibujo de la pista') : T.dibujos.escena(tema.dibujos[i % tema.dibujos.length]);
    return `<article class="tarjeta">
      <header><span class="numero">${i + 1}</span><span class="saludo">${ultima ? tema.ultima : tema.saludos[i % tema.saludos.length]}</span></header>
      <div class="dibujo">${dibujo}</div>
      <div class="texto">${cuerpoPista(t)}</div>
      <footer>Le toca a <b>${esc(t.nino)}</b></footer>
    </article>`;
  }

  // ---------- Piezas comunes ----------
  const PASOS = ['datos', 'escondites', 'juego'];
  const cabecera = (titulo, texto) => {
    const n = PASOS.indexOf(E.pantalla) + 1;
    return `<header class="cabecera"><p class="paso">Paso ${n} de 3</p><progress max="3" value="${n}" aria-hidden="true"></progress><h1>${titulo}</h1><p>${texto}</p></header>`;
  };
  const avisos = () => `<div class="errores" role="alert">${errores.length ? `<ul>${errores.map(x => `<li>${x}</li>`).join('')}</ul>` : ''}</div>`;
  const avisoGuardado = () => guardado ? '' : '<p class="aviso">Este navegador no deja guardar el juego. No cierres ni recargues la página. Si estás en modo privado, prueba en una ventana normal.</p>';

  // ---------- Paso 1 ----------
  function pantallaDatos() {
    const d = E.datos;
    const edades = n => '<option value="">Edad</option>' + Array.from({ length: 15 }, (_, i) => i + 2).map(a => `<option ${String(n.edad) === String(a) ? 'selected' : ''} value="${a}">${a} años</option>`).join('');
    const niveles = n => `<option value="">Según la edad</option>` + Object.entries(L.NIVELES).map(([v, t]) => `<option value="${v}" ${String(n.nivel) === v ? 'selected' : ''}>${t}</option>`).join('');
    return `${cabecera('Búsqueda del tesoro en casa', 'Dinos quién juega y prepara las pistas en unos minutos.')}
    <form data-form="datos" novalidate>
      <fieldset><legend>¿Quién juega?</legend>
        ${d.ninos.map((n, i) => `<div class="nino">
          <label class="crece">Nombre<input data-nino="${i}" data-campo="nombre" value="${esc(n.nombre)}" maxlength="18" autocomplete="off" autocapitalize="words"></label>
          <label>Edad<select data-nino="${i}" data-campo="edad">${edades(n)}</select></label>
          <label class="crece">Tipo de pistas<select data-nino="${i}" data-campo="nivel">${niveles(n)}</select></label>
          ${d.ninos.length > 1 ? `<button type="button" class="quitar" data-accion="quitar-nino" data-i="${i}" aria-label="Quitar a ${esc(n.nombre || 'este jugador')}">Quitar</button>` : ''}
        </div>`).join('')}
        ${d.ninos.length < 6 ? '<button type="button" class="secundario" data-accion="mas-nino">Añadir a alguien más</button>' : ''}
        <p class="nota">Hasta 5 años, dibujos. De 6 a 8, rimas. Desde 9, acertijos y códigos. Se juega por turnos.</p>
      </fieldset>
      <fieldset><legend>Tema</legend><div class="temas">
        ${Object.entries(T.temas).map(([id, t]) => `<label class="opcion"><input type="radio" name="tema" value="${id}" ${d.tema === id ? 'checked' : ''}>${T.dibujos.escena(t.dibujos[0])}<span>${t.nombre}</span></label>`).join('')}
      </div></fieldset>
      <fieldset><legend>El premio</legend>
        <label>¿Qué es?<input data-dato="premio" value="${esc(d.premio)}" maxlength="60" autocomplete="off" placeholder="Por ejemplo, un juego de mesa"></label>
        <label>¿Dónde lo escondes?<select data-dato="lugarPremio"><option value="">Elige un sitio</option>
          ${T.escondites.filter(x => x.premio).map(x => `<option value="${x.id}" ${d.lugarPremio === x.id ? 'selected' : ''}>${x.nombre}</option>`).join('')}</select></label>
        <p class="nota" id="consejo">${consejoPremio()}</p>
      </fieldset>
      ${avisos()}${avisoGuardado()}
      <div class="barra"><button class="principal">Elegir escondites</button></div>
    </form>
    <p class="privacidad">Los nombres y las edades se quedan en este dispositivo. <button type="button" class="enlace" data-accion="borrar">Borrar todos los datos</button></p>`;
  }
  const consejoPremio = () => E.datos.lugarPremio ? esc(L.escondite(E.datos.lugarPremio).premio) : 'Solo salen sitios seguros para los niños.';

  // ---------- Paso 2 ----------
  const contador = () => {
    const n = E.datos.escondites.length;
    if (n < L.MIN) return `${n} marcados. ${L.MIN - n === 1 ? 'Falta 1' : `Faltan ${L.MIN - n}`} como mínimo.`;
    return `${n} marcados. Saldrán ${n + 1} tarjetas.`;
  };
  function pantallaEscondites() {
    const d = E.datos;
    return `${cabecera('¿Qué hay en casa?', `Marca entre ${L.MIN} y ${L.MAX} escondites. Todos son sitios bajos y seguros.`)}
    <form data-form="escondites" novalidate>
      <fieldset><legend class="oculto">Escondites</legend><div class="lugares">
        ${T.escondites.map(x => {
          const premio = x.id === d.lugarPremio;
          return `<label class="opcion ${premio ? 'premio' : ''}"><input type="checkbox" name="escondite" value="${x.id}" ${d.escondites.includes(x.id) ? 'checked' : ''} ${premio ? 'disabled' : ''}>
            ${T.dibujos.escondite(x.id)}<span>${x.nombre}</span>${premio ? '<small>Aquí va el premio</small>' : ''}</label>`;
        }).join('')}
      </div></fieldset>
      ${avisos()}${avisoGuardado()}
      <div class="barra"><p id="contador" aria-live="polite">${contador()}</p><div class="botones">
        <button type="button" class="secundario" data-accion="ir" data-a="datos">Atrás</button><button class="principal">Crear el juego</button></div></div>
    </form>`;
  }

  // ---------- Paso 3 ----------
  function pantallaJuego() {
    const p = E.partida, tarjetas = E.pestana === 'tarjetas';
    const hojas = L.enHojas(p.tarjetas).length;
    const empezado = E.turno > 0 || E.fase !== 'pista';
    return `${cabecera('Tu búsqueda está lista', `${p.tarjetas.length} tarjetas, ${hojas} hojas A4. Que no miren: aquí están las respuestas.`)}
    <div class="botones hacer">
      <button class="principal" data-accion="jugar">${empezado ? 'Seguir jugando en el móvil' : 'Jugar en el móvil'}</button>
      <button class="secundario" data-accion="imprimir" data-que="tarjetas">Imprimir tarjetas</button>
      <button class="secundario" data-accion="imprimir" data-que="chuleta">Imprimir chuleta</button>
    </div>
    ${avisoGuardado()}
    <div class="pestanas" role="group" aria-label="Qué quieres ver">
      <button data-accion="pestana" data-a="tarjetas" aria-pressed="${tarjetas}">Tarjetas</button>
      <button data-accion="pestana" data-a="chuleta" aria-pressed="${!tarjetas}">Chuleta del adulto</button>
    </div>
    ${tarjetas ? `<ol class="lista-tarjetas">${p.tarjetas.map((t, i) => `<li>${tarjeta(i)}
        <p class="lleva">Lleva ${esc(L.chuleta(p)[i].lleva)}</p>
        <div class="botones"><button class="secundario" data-accion="cambiar" data-i="${i}" aria-label="Cambiar la pista ${i + 1}">Cambiar pista</button>
        <button class="secundario" data-accion="editar" data-i="${i}" aria-label="Editar la pista ${i + 1}">Editar</button></div></li>`).join('')}</ol>` : chuletaPantalla()}
    <div class="botones pie"><button class="secundario" data-accion="ir" data-a="escondites">Cambiar escondites</button>
      <button class="secundario" data-accion="barajar">Crear otro recorrido</button></div>`;
  }
  function chuletaPantalla() {
    const p = E.partida;
    return `<section class="chuleta"><p>Marca cada tarjeta cuando la hayas colocado.</p><ol>
      ${L.chuleta(p).map((f, i) => `<li><label><input type="checkbox" data-colocada="${i}" ${E.colocadas.includes(i) ? 'checked' : ''}>
        <span class="numero">${f.numero}</span><span><b>${esc(f.sitio)}</b> ${esc(f.colocar)}<small>Le toca a ${esc(f.nino)}. Lleva ${esc(f.lleva)}.</small></span></label></li>`).join('')}
      <li><label><input type="checkbox" data-colocada="premio" ${E.colocadas.includes('premio') ? 'checked' : ''}><span class="numero">★</span>
        <span><b>Premio: ${esc(p.premio)}</b> ${esc(L.escondite(p.lugarPremio).nombre)}. ${esc(L.escondite(p.lugarPremio).premio)}</span></label></li></ol></section>`;
  }

  // ---------- Jugar en el móvil ----------
  function pantallaJugar() {
    const p = E.partida, t = p.tarjetas[E.turno], total = p.tarjetas.length;
    const salir = '<button class="enlace" data-accion="salir">Salir</button>';
    const arriba = `<div class="jugar-arriba"><span>Pista ${E.turno + 1} de ${total}</span>${salir}</div><progress max="${total}" value="${E.turno + (E.fase === 'pista' ? 0 : 1)}" aria-hidden="true"></progress>`;
    const sitio = esc(L.escondite(t.destino).destino);
    if (E.fase === 'fin') return `<section class="jugar fin">${T.dibujos.escena('premio')}<h1>${T.temas[p.tema].final}</h1>
      <p>Habéis encontrado el premio:</p><p class="premio-final">${esc(p.premio)}</p>
      <button class="principal" data-accion="otra-vez">Volver a empezar</button>${salir}</section>`;
    if (E.fase === 'encontrado') return `<section class="jugar">${arriba}<div class="hallazgo">${T.dibujos.escondite(t.destino)}<h1>Era ${sitio}</h1>
      <p>¿Habéis buscado aquí? Entonces, ¡a por la siguiente pista!</p></div>
      <button class="principal" data-accion="siguiente">Siguiente pista</button><button class="secundario" data-accion="volver-pista">Volver a la pista</button></section>`;
    const ultima = E.turno === total - 1;
    return `<section class="jugar"><h1 class="oculto">Pista ${E.turno + 1}</h1>${arriba}${tarjeta(E.turno)}
      <button class="principal" data-accion="encontrado">${ultima ? '¡Hemos encontrado el premio!' : '¡Encontrado!'}</button>
      <details><summary>Necesitamos ayuda</summary><div class="ayuda">${T.dibujos.escondite(t.destino, t.nivel === 1 ? 'sitio' : 'detalle', 'Dibujo de ayuda')}${t.nivel === 1 ? `<p>Es ${sitio}.</p>` : ''}</div></details></section>`;
  }

  // ---------- Papel ----------
  function prepararPapel() {
    const p = E.partida;
    if (!p) { impresion.innerHTML = ''; return; }
    const hojas = L.enHojas(p.tarjetas.map((_, i) => i));
    impresion.innerHTML = `<div class="papel-tarjetas">${hojas.map(h => `<section class="hoja">${h.map(i => `<div class="corte">${tarjeta(i)}</div>`).join('')}</section>`).join('')}</div>
      <section class="papel-chuleta"><h1>Chuleta del adulto</h1><p>Que no la vean los niños. Coloca las tarjetas en este orden.</p>
      <table><thead><tr><th>N.º</th><th>Dónde va</th><th>Turno</th><th>Lleva</th></tr></thead><tbody>
      ${L.chuleta(p).map(f => `<tr><td class="num">${f.numero}</td><td><b>${esc(f.sitio)}</b><br>${esc(f.colocar)}</td><td>${esc(f.nino)}</td><td>${esc(f.lleva)}</td></tr>`).join('')}
      <tr><td class="num">★</td><td><b>Premio: ${esc(p.premio)}</b><br>${esc(L.escondite(p.lugarPremio).nombre)}. ${esc(L.escondite(p.lugarPremio).premio)}</td><td></td><td></td></tr></tbody></table></section>`;
  }

  // ---------- Pintar ----------
  const PANTALLAS = { datos: pantallaDatos, escondites: pantallaEscondites, juego: pantallaJuego, jugar: pantallaJugar };
  function pintar({ arriba = false } = {}) {
    guardar();
    document.body.dataset.tema = E.partida && ['juego', 'jugar'].includes(E.pantalla) ? E.partida.tema : E.datos.tema;
    document.body.dataset.pantalla = E.pantalla;
    app.innerHTML = PANTALLAS[E.pantalla]();
    prepararPapel();
    if (arriba) { scrollTo(0, 0); app.focus({ preventScroll: true }); }
  }
  function ir(pantalla) { errores = []; E.pantalla = pantalla; pintar({ arriba: true }); }
  // Tras repintar, el foco vuelve al mismo botón.
  function repintarCon(selector) { pintar(); app.querySelector(selector)?.focus({ preventScroll: true }); }
  function mostrarErrores(lista) {
    errores = lista; pintar();
    app.querySelector('.errores').scrollIntoView({ block: 'center' });
  }
  function crear() {
    E.partida = L.crearPartida(E.datos);
    Object.assign(E, { turno: 0, fase: 'pista', colocadas: [], pestana: 'tarjetas' });
    ir('juego');
  }
  const hayEditadas = () => E.partida?.tarjetas.some(t => t.textoPropio);
  const seguro = () => !hayEditadas() || confirm('Has editado pistas a mano. Si creas otro recorrido, se pierden. ¿Seguir?');

  function editar(i) {
    const t = E.partida.tarjetas[i], k = L.contenido(t), campo = document.getElementById('editor-texto');
    document.getElementById('editor-destino').textContent = `Pista ${i + 1}. Tiene que llevar ${L.chuleta(E.partida)[i].lleva}.`;
    document.getElementById('editor-nota').textContent = t.nivel === 1
      ? 'El dibujo se queda y tu texto sale debajo.' : 'Si lo dejas vacío, vuelve la pista original.';
    campo.value = k.tipo === 'codigo' ? '' : k.texto;
    campo.placeholder = k.tipo === 'codigo' ? 'Escribe aquí para cambiar el código por un texto tuyo' : '';
    const original = campo.value;
    editor.returnValue = '';
    editor.onclose = () => {
      if (editor.returnValue === 'guardar' && campo.value !== original) t.textoPropio = campo.value.trim();
      repintarCon(`[data-accion="editar"][data-i="${i}"]`);
    };
    editor.showModal();
  }

  const acciones = {
    'mas-nino'() { errores = []; E.datos.ninos.push({ nombre: '', edad: '', nivel: '' }); repintarCon(`[data-nino="${E.datos.ninos.length - 1}"]`); },
    'quitar-nino'(b) { errores = []; E.datos.ninos.splice(b.dataset.i, 1); repintarCon('[data-nino="0"]'); },
    ir: b => ir(b.dataset.a),
    borrar() {
      if (!confirm('Se borrarán los nombres, las edades y el juego de este dispositivo. ¿Seguir?')) return;
      E = nuevo(); ir('datos');
      try { localStorage.removeItem(CLAVE); } catch { /* no había nada guardado */ }
    },
    barajar() { if (seguro()) crear(); },
    pestana(b) { E.pestana = b.dataset.a; repintarCon(`[data-accion="pestana"][data-a="${E.pestana}"]`); },
    cambiar(b) {
      const i = Number(b.dataset.i), t = E.partida.tarjetas[i];
      if (t.textoPropio && !confirm('Esta pista la has editado tú. ¿Cambiarla por otra?')) return;
      E.partida.tarjetas[i] = L.otraPista(t);
      repintarCon(`[data-accion="cambiar"][data-i="${i}"]`);
    },
    editar: b => editar(Number(b.dataset.i)),
    imprimir(b) { document.body.dataset.papel = b.dataset.que; print(); },
    jugar: () => ir('jugar'),
    salir() { if (confirm('Vas a la pantalla del adulto, donde están las respuestas. ¿Salir?')) ir('juego'); },
    encontrado() { E.fase = E.turno === E.partida.tarjetas.length - 1 ? 'fin' : 'encontrado'; pintar({ arriba: true }); },
    'volver-pista'() { E.fase = 'pista'; pintar({ arriba: true }); },
    siguiente() { E.turno++; E.fase = 'pista'; pintar({ arriba: true }); },
    'otra-vez'() { E.turno = 0; E.fase = 'pista'; pintar({ arriba: true }); }
  };

  app.addEventListener('click', ev => {
    const b = ev.target.closest('[data-accion]');
    if (b) acciones[b.dataset.accion](b);
  });
  app.addEventListener('input', ev => {
    const c = ev.target, d = E.datos;
    if (errores.length) { errores = []; app.querySelector('.errores').innerHTML = ''; }
    if (c.dataset.nino) d.ninos[c.dataset.nino][c.dataset.campo] = c.value;
    else if (c.dataset.dato) {
      d[c.dataset.dato] = c.value;
      if (c.dataset.dato === 'lugarPremio') {
        d.escondites = d.escondites.filter(id => id !== c.value);
        document.getElementById('consejo').textContent = c.value ? L.escondite(c.value).premio : 'Solo salen sitios seguros para los niños.';
      }
    } else if (c.name === 'tema') { d.tema = c.value; document.body.dataset.tema = c.value; }
    else if (c.name === 'escondite') {
      if (c.checked && d.escondites.length >= L.MAX) { c.checked = false; document.getElementById('contador').textContent = `Ya tienes ${L.MAX}, que es el máximo.`; return; }
      d.escondites = c.checked ? [...d.escondites, c.value] : d.escondites.filter(id => id !== c.value);
      document.getElementById('contador').textContent = contador();
    } else if (c.dataset.colocada) {
      const id = c.dataset.colocada === 'premio' ? 'premio' : Number(c.dataset.colocada);
      E.colocadas = c.checked ? [...E.colocadas, id] : E.colocadas.filter(x => x !== id);
    }
    guardar();
  });
  app.addEventListener('submit', ev => {
    ev.preventDefault();
    if (ev.target.dataset.form === 'datos') {
      const lista = L.erroresPaso1(E.datos);
      return lista.length ? mostrarErrores(lista) : ir('escondites');
    }
    const lista = [...L.erroresPaso1(E.datos), ...L.erroresPaso2(E.datos)];
    if (lista.length) mostrarErrores(lista); else if (seguro()) crear();
  });

  document.body.dataset.papel = 'tarjetas';
  pintar();
})();
