// Ilustraciones originales, en un lienzo de 200 x 160.
// escondites: el sitio entero, la zona del detalle (x y ancho alto) y algo que se relaciona con él.
// escenas: dibujos de cada tema. Nunca muestran el escondite.
(function () {
  const T = globalThis.Tesoro = globalThis.Tesoro || {};
  // Piezas básicas. K = línea oscura.
  const K = '#2b2a3a';
  const r = (x, y, w, h, f, rx = 4) => `<rect x="${x}" y="${y}" width="${w}" height="${h}" rx="${rx}" fill="${f}"/>`;
  const c = (x, y, radio, f) => `<circle cx="${x}" cy="${y}" r="${radio}" fill="${f}"/>`;
  const e = (x, y, a, b, f) => `<ellipse cx="${x}" cy="${y}" rx="${a}" ry="${b}" fill="${f}"/>`;
  const p = (d, f = 'none') => `<path d="${d}" fill="${f}"/>`;
  const punto = (x, y, radio = 3, f = K) => `<circle cx="${x}" cy="${y}" r="${radio}" fill="${f}" stroke="none"/>`;
  const giro = (g, x, y, s) => `<g transform="rotate(${g} ${x} ${y})">${s}</g>`;
  const mueve = (x, y, s, esc = 1) => `<g transform="translate(${x} ${y}) scale(${esc})">${s}</g>`;
  const suelo = `<path d="M14 148H186" fill="none" opacity=".35"/>`;
  const estrella = (x, y, t, f = '#f2b632') => p(`M${x} ${y - t}l${t * .3} ${t * .7}l${t * .7} ${t * .3}l${-t * .7} ${t * .3}l${-t * .3} ${t * .7}l${-t * .3} ${-t * .7}l${-t * .7} ${-t * .3}l${t * .7} ${-t * .3}z`, f);
  const ROJO = '#e2614a', AZUL = '#4a8fc7', CIELO = '#a9d5ea', VERDE = '#5fa777', AMAR = '#f2b632', MAD = '#c98f5a', MADO = '#a56f40', CREMA = '#fbf1dc', LILA = '#9a86c9', ROSA = '#f0a5a0', GRIS = '#cfd5dc', BLANCO = '#ffffff';

  const osito = (f = MAD) => c(-15, -27, 8, f) + c(15, -27, 8, f) + e(0, 22, 21, 20, f) + e(-20, 36, 9, 7, f) + e(20, 36, 9, 7, f) + e(-22, 13, 7, 11, f) + e(22, 13, 7, 11, f)
    + c(0, -12, 21, f) + e(0, -5, 9, 7, CREMA) + punto(-8, -16) + punto(8, -16) + e(0, -8, 3, 2, K);
  const zapato = f => p('M0 0V-26H24C26 -14 40 -14 50 -8C55 -5 55 0 55 0Z', f) + p('M-1 0H56V7H-1Z', BLANCO) + p('M26 -18l7 -5M33 -13l6 -6');
  const camiseta = (f, extra = '') => p('M-16 -30L-42 -16L-33 4L-24 0V38H24V0L33 4L42 -16L16 -30C10 -20 -10 -20 -16 -30Z', f) + extra;
  const calcetin = f => p('M0 0H20V28L40 42C48 50 38 62 28 56L4 42C0 40 0 36 0 32Z', f) + p('M0 9H20');
  const patoGoma = p('M-30 10C-36 34 -14 38 6 38C32 38 40 20 38 4C28 12 20 10 14 8Z', AMAR) + c(-8, -8, 19, AMAR) + p('M-26 -8L-42 -3L-26 3Z', ROJO) + punto(-13, -12) + p('M8 18C14 28 24 26 28 18');

  const escondites = {
    nevera: {
      sitio: suelo + r(58, 10, 84, 134, CIELO, 10) + p('M58 58H142') + r(68, 26, 6, 22, BLANCO, 3) + r(68, 68, 6, 34, BLANCO, 3) + p('M68 144v6M132 144v6')
        + r(98, 72, 26, 30, CREMA, 2) + p('M104 82h14M104 90h9') + c(111, 71, 4, ROJO) + c(118, 32, 6, AMAR) + p('M98 34l5 -9l5 9z', VERDE),
      detalle: '56 12 92 74',
      objeto: p('M34 60L48 36H80L94 60V140H34Z', BLANCO) + p('M34 60H94M48 36V24H80V36') + r(34, 82, 60, 32, AZUL, 0) + p('M64 88C56 98 56 108 64 108S72 98 64 88Z', BLANCO)
        + p('M108 140V108L176 88V140Z', AMAR) + p('M108 108H176') + c(126, 124, 6, CREMA) + c(156, 118, 5, CREMA) + c(148, 133, 4, CREMA) + p('M130 30v26M119 36l22 14M141 36l-22 14')
    },
    lavadora: {
      sitio: suelo + r(48, 14, 104, 132, BLANCO, 8) + p('M48 42H152') + r(58, 22, 32, 12, GRIS, 3) + c(112, 28, 7, AZUL) + punto(130, 28, 4, ROJO) + punto(142, 28, 4, VERDE)
        + c(100, 92, 40, GRIS) + c(100, 92, 30, CIELO) + p('M72 98C82 88 92 106 102 96S120 92 129 98C126 114 114 122 100 122S76 114 72 98Z', AZUL) + p('M86 76C90 70 98 68 104 70') + c(112, 84, 4, BLANCO),
      detalle: '52 44 96 77',
      objeto: mueve(100, 84, giro(-14, 0, 0, camiseta(ROJO, p('M-24 12H24') + p('M-24 22H24')))) + p('M30 112C22 70 40 32 76 20M70 12l8 8l-10 7') + p('M170 48C180 90 160 128 122 142M130 134l-9 8l10 6')
        + c(36, 34, 9, CIELO) + c(166, 26, 12, CIELO) + c(148, 14, 5, CIELO) + c(40, 136, 11, CIELO) + c(20, 122, 5, CIELO)
    },
    sofa: {
      sitio: suelo + p('M38 134v12M162 134v12') + r(34, 40, 132, 70, ROJO, 16) + p('M100 42V88') + r(34, 86, 132, 44, ROJO, 8) + p('M100 88V128') + r(16, 68, 30, 68, ROJO, 14) + r(154, 68, 30, 68, ROJO, 14) + giro(-12, 66, 78, r(50, 62, 32, 32, AMAR, 6)),
      detalle: '10 52 82 66',
      objeto: giro(-10, 66, 84, r(26, 46, 78, 74, AMAR, 14) + p('M44 60l42 46M86 60l-42 46') + c(65, 83, 5, ROJO)) + giro(14, 146, 84, r(126, 34, 38, 102, K, 10) + punto(145, 50, 6, ROJO) + [70, 86, 102].map(y => punto(136, y, 4, BLANCO) + punto(154, y, 4, BLANCO)).join('') + r(138, 114, 14, 10, GRIS, 3))
    },
    cama: {
      sitio: suelo + r(16, 34, 14, 112, MAD, 5) + r(170, 74, 14, 72, MAD, 5) + r(30, 96, 140, 34, CREMA, 4) + e(56, 86, 27, 14, BLANCO) + p('M78 84C104 72 140 76 170 88V124H78Z', AZUL) + p('M78 84V124') + [[102, 96], [128, 92], [152, 100], [114, 114], [140, 114]].map(q => punto(...q, 4, CREMA)).join(''),
      detalle: '14 52 86 69',
      objeto: p('M92 14C56 18 42 66 78 84C96 92 116 84 124 70C92 74 76 42 92 14Z', AMAR) + e(108, 122, 66, 25, BLANCO) + p('M48 112C56 116 58 126 52 134M168 112C160 116 158 126 164 134') + p('M136 28H156L136 50H156M164 58H178L164 74H178') + estrella(34, 40, 12) + estrella(30, 88, 8)
    },
    zapatero: {
      sitio: suelo + r(30, 24, 140, 122, MAD, 6) + [34, 72, 110].map(y => r(40, y, 120, 30, MADO, 2)).join('') + [[48, 60, ROJO], [104, 60, AZUL], [48, 98, VERDE], [104, 98, AMAR], [48, 136, LILA], [104, 136, ROJO]].map(([x, y, f]) => mueve(x, y, zapato(f), .72)).join(''),
      detalle: '34 66 90 72',
      objeto: mueve(18, 76, zapato(ROJO), 1.5) + mueve(84, 136, zapato(ROJO), 1.5)
    },
    mesa: {
      sitio: suelo + p('M46 72L38 146M154 72L162 146') + r(40, 66, 12, 80, MADO, 3) + r(148, 66, 12, 80, MADO, 3) + r(14, 54, 172, 16, MAD, 5) + p('M56 54H144V84L130 76L115 84L100 76L85 84L70 76L56 84Z', CREMA) + e(100, 50, 26, 6, BLANCO) + p('M134 52L130 30H148L144 52Z', CIELO) + p('M60 52V30M55 30v8c0 4 10 4 10 0v-8'),
      detalle: '44 22 112 90',
      objeto: c(100, 82, 48, BLANCO) + c(100, 82, 32, CIELO) + p('M28 140V80M18 34V62C18 80 38 80 38 62V34M28 34V70') + p('M170 140V34C186 46 186 80 170 92', GRIS) + p('M84 78C86 70 94 70 96 78M106 78C108 70 116 70 118 78M84 92C92 104 110 104 116 92')
    },
    silla: {
      sitio: suelo + r(62, 14, 10, 132, MAD, 4) + r(128, 14, 10, 132, MAD, 4) + r(62, 20, 76, 16, MAD, 5) + r(66, 46, 68, 12, MAD, 5) + p('M54 86H146L138 72H62Z', ROJO) + r(54, 86, 92, 12, MADO, 3) + r(54, 98, 10, 48, MAD, 3) + r(136, 98, 10, 48, MAD, 3) + p('M64 122H136'),
      detalle: '46 50 108 86',
      objeto: suelo + r(38, 8, 12, 138, MAD, 4) + r(38, 78, 86, 12, MADO, 4) + r(112, 88, 11, 58, MAD, 3) + r(44, 16, 8, 60, ROJO, 4) + mueve(88, 38, osito('#d9a066')) + p('M158 40C168 40 172 48 172 56M158 40V72') + e(152, 73, 8, 6, K)
    },
    alfombra: {
      sitio: p('M44 48H156L188 126H12Z', ROJO) + p('M54 60H146L166 114H34Z', AMAR) + p('M66 70H134L148 104H52Z', AZUL) + p('M100 74L122 87L100 100L78 87Z', CREMA) + p('M12 126l-3 12M32 126l-3 12M54 126l-2 12M77 126l-1 12M100 126v12M123 126l1 12M146 126l2 12M168 126l3 12M188 126l3 12'),
      detalle: '6 88 78 62',
      objeto: [[62, -8], [138, 8]].map(([x, g]) => giro(g, x, 90, p(`M${x - 22} 74C${x - 28} 40 ${x + 26} 40 ${x + 24} 74C${x + 22} 98 ${x + 18} 104 ${x + 18} 122C${x + 18} 146 ${x - 18} 146 ${x - 18} 122C${x - 18} 102 ${x - 20} 96 ${x - 22} 74Z`, ROSA) + [18, 5, -5, -14, -22].map((d, i) => c(x + (x < 100 ? d : -d), 36 + i * i, 7.5 - i, ROSA)).join(''))).join('')
    },
    mochila: {
      sitio: suelo + p('M82 26C82 6 118 6 118 26') + p('M50 146V66C50 34 74 24 100 24S150 34 150 66V146Z', VERDE) + p('M54 60H146') + r(62, 86, 76, 48, AMAR, 10) + p('M62 100H138') + r(94, 96, 12, 16, BLANCO, 3) + r(36, 92, 16, 44, VERDE, 7) + r(148, 92, 16, 44, VERDE, 7) + c(100, 72, 7, CREMA),
      detalle: '54 76 92 74',
      objeto: giro(-8, 70, 84, r(28, 30, 76, 100, AZUL, 5) + r(42, 46, 48, 24, CREMA, 3) + p('M50 54h32M50 62h20') + p('M36 30V130')) + giro(16, 136, 80, r(126, 34, 20, 84, AMAR, 0) + p('M126 118H146L136 142Z', CREMA) + p('M133 135l3 7l3 -7Z', K) + r(126, 22, 20, 14, ROSA, 4)) + giro(26, 172, 84, r(160, 50, 14, 74, ROJO, 0) + p('M160 124H174L167 142Z', CREMA))
    },
    cesto: {
      sitio: suelo + mueve(76, 48, giro(-16, 0, 0, camiseta(AZUL)), .8) + mueve(110, 14, calcetin(ROJO)) + p('M42 64H158L146 146H54Z', MAD) + p('M46 86H154M50 108H150M53 128H147') + p('M72 66l5 78M100 66V144M128 66l-5 78') + r(36, 56, 128, 14, MADO, 7),
      detalle: '40 6 100 80',
      objeto: mueve(68, 92, giro(-8, 0, 0, camiseta(BLANCO, p('M-14 -2C-4 -10 4 0 12 -4S16 14 4 14S-18 10 -14 -2Z', MADO) + punto(-12, 25, 4, MADO) + punto(14, 26, 3, MADO)))) + mueve(126, 54, calcetin(AMAR) + punto(12, 34, 5, MADO)) + p('M50 38C44 30 56 26 50 16M74 34C68 26 80 22 74 12M146 38C140 30 152 26 146 16')
    },
    juguetes: {
      sitio: suelo + c(66, 52, 19, ROJO) + p('M48 48C60 56 74 56 84 48') + mueve(110, 56, osito('#d9a066')) + giro(14, 146, 52, r(134, 36, 26, 32, VERDE, 3)) + r(28, 70, 144, 76, AMAR, 6) + p('M28 92H172') + mueve(62, 120, estrella(0, 0, 15, ROJO)) + c(100, 120, 12, AZUL) + p('M126 132L138 108L150 132Z', VERDE),
      detalle: '42 16 124 99',
      objeto: mueve(54, 98, osito(), 1.1) + c(142, 48, 28, AZUL) + p('M116 40C132 54 152 54 168 40M142 20V76', 'none') + r(98, 108, 34, 34, ROJO, 4) + r(132, 108, 34, 34, VERDE, 4) + c(115, 125, 8, CREMA) + p('M141 132l8 -15l8 15z', CREMA)
    },
    estanteria: {
      sitio: suelo + r(24, 36, 152, 110, MAD, 5) + r(34, 46, 132, 40, MADO, 2) + r(34, 96, 132, 42, MADO, 2)
        + [[40, 14, 34, ROJO], [54, 12, 30, AZUL], [66, 16, 36, AMAR], [82, 11, 32, VERDE], [130, 14, 34, LILA], [144, 14, 30, ROJO]].map(([x, w, h, f]) => r(x, 86 - h, w, h, f, 1)).join('')
        + [[40, 16, 36, VERDE], [56, 12, 32, CREMA], [104, 14, 36, AZUL], [118, 16, 32, ROJO], [134, 12, 36, AMAR], [146, 14, 30, LILA]].map(([x, w, h, f]) => r(x, 138 - h, w, h, f, 1)).join('') + giro(-18, 86, 138, r(76, 104, 12, 34, ROSA, 1)) + c(112, 77, 9, CIELO),
      detalle: '30 92 78 52',
      objeto: r(38, 118, 124, 24, ROJO, 4) + p('M46 124H160V136H46', CREMA) + r(50, 94, 108, 24, VERDE, 4) + p('M58 100H156V112H58', CREMA) + p('M100 84C82 68 52 68 34 76V26C54 16 84 18 100 34C116 18 146 16 166 26V76C148 68 118 68 100 84Z', BLANCO) + p('M100 34V84') + p('M46 38C60 32 76 34 88 42M46 52C60 46 76 48 88 56') + mueve(134, 46, estrella(0, 0, 15))
    },
    perchero: {
      sitio: suelo + p('M100 126L66 148M100 126L134 148') + r(94, 10, 12, 134, MAD, 5) + p('M60 26C64 40 82 40 98 38M140 26C136 40 118 40 102 38M74 52C80 60 90 60 98 58') + p('M44 46L62 34L82 46L88 108H38Z', AZUL) + p('M62 36V106') + p('M118 46L138 34L156 46L162 100H112Z', ROJO) + p('M138 36V98') + e(100, 12, 20, 6, AMAR) + p('M88 12C88 -4 112 -4 112 12Z', AMAR),
      detalle: '34 2 96 77',
      objeto: p('M100 26C100 14 114 16 110 24C108 28 100 28 100 34') + p('M78 36L122 36L156 58L166 122L146 126L138 88V146H62V88L54 126L34 122L44 58Z', AZUL) + p('M78 36L100 62L122 36') + p('M100 62V146') + [82, 102, 122].map(y => c(108, y, 4, AMAR)).join('') + r(70, 108, 22, 20, CIELO, 3) + r(112, 128 - 20, 20, 20, CIELO, 3)
    },
    paraguero: {
      sitio: suelo + giro(-10, 84, 90, p('M80 22V120') + p('M80 40L68 110H92Z', ROJO) + p('M80 22C80 8 62 8 62 20')) + giro(12, 118, 90, p('M118 22V120') + p('M118 40L106 110H130Z', AMAR) + p('M118 22C118 8 136 8 136 20')) + p('M62 82H138L130 146H70Z', AZUL) + r(56, 76, 88, 12, AZUL, 6) + p('M86 110C80 118 82 126 87 126S94 118 86 110ZM112 104C106 112 108 120 113 120S120 112 112 104Z', CIELO),
      detalle: '42 22 116 93',
      objeto: p('M100 72V126C100 144 76 144 76 128') + p('M28 78C32 14 168 14 172 78C160 66 146 66 136 78C126 66 112 66 100 78C88 66 74 66 64 78C54 66 40 66 28 78Z', ROJO) + p('M100 30C82 38 66 56 64 78M100 30C118 38 134 56 136 78M100 30V20') + p('M24 100l-6 14M48 96l-6 14M130 100l-6 14M156 96l-6 14M180 102l-6 14M30 130l-6 14M144 128l-6 14M168 130l-6 14')
    },
    pijama: {
      sitio: suelo + r(34, 20, 132, 122, MAD, 6) + r(44, 30, 112, 26, CREMA, 4) + c(100, 43, 5, MADO) + r(44, 64, 112, 26, CREMA, 4) + c(100, 77, 5, MADO) + p('M40 98H160V112H40Z', MADO) + p('M56 108C60 88 86 90 96 100C108 86 140 88 146 108Z', LILA) + mueve(76, 101, estrella(0, 0, 6)) + mueve(124, 100, estrella(0, 0, 6)) + r(30, 108, 140, 34, CREMA, 4) + c(100, 125, 6, MADO) + p('M44 142v6M156 142v6'),
      detalle: '26 82 90 66',
      objeto: mueve(62, 62, camiseta(LILA, p('M0 -22V38') + estrella(-13, 4, 6) + estrella(13, 18, 6)), 1.15) + p('M106 64H172L178 142H150L140 92L128 142H100Z', LILA) + p('M106 74H172') + mueve(118, 100, estrella(0, 0, 7)) + mueve(160, 116, estrella(0, 0, 7)) + p('M150 12C134 16 132 38 148 44C156 46 164 42 168 36C154 38 146 26 150 12Z', AMAR)
    },
    toallas: {
      sitio: suelo + [[118, ROSA], [92, BLANCO], [66, AZUL], [40, AMAR]].map(([y, f]) => r(40, y, 120, 26, f, 12) + p(`M62 ${y + 13}H158`) + p(`M130 ${y}V${y + 26}M138 ${y}V${y + 26}`)).join(''),
      detalle: '98 34 74 59',
      objeto: mueve(66, 102, patoGoma) + p('M184 14H146C130 14 128 24 128 34') + p('M106 48C106 28 150 28 150 48Z', GRIS) + p('M112 60l-3 12M128 60v12M144 60l3 12M120 80v12M137 80l1 12M146 96l2 12M126 100v12') + p('M16 142H184')
    }
  };

  const mar = p('M10 128C24 118 36 118 50 128S76 138 90 128S116 118 130 128S156 138 170 128S186 122 190 124V150H10Z', AZUL);
  const fondoCielo = '<circle cx="100" cy="80" r="74" fill="#373a6b" stroke="none"/>' + [[52, 46], [140, 34], [160, 96], [40, 104], [84, 22], [120, 138]].map(q => punto(...q, 2.5, CREMA)).join('');
  const escenas = {
    barco: p('M100 20V104') + p('M106 28C140 34 146 66 140 84H106Z', CREMA) + p('M106 46H142M106 64H143') + p('M94 38C66 46 58 70 56 84H94Z', ROJO) + p('M100 20H76L82 27L76 34H100Z', AMAR) + p('M40 98H168L148 136H60Z', MAD) + p('M46 110H162') + c(80, 121, 5, CREMA) + c(104, 121, 5, CREMA) + c(128, 121, 5, CREMA) + mar,
    mapa: p('M24 36L64 24L104 36L144 24L178 36V126L144 138L104 126L64 138L24 126Z', '#f0d9a4') + p('M64 24V138M104 36V126M144 24V138', 'none') + `<path d="M42 108C54 88 70 112 84 92S110 62 128 78" fill="none" stroke="${ROJO}" stroke-dasharray="8 8"/><path d="M138 64l18 20M156 64l-18 20" stroke="${ROJO}" stroke-width="6"/>` + p('M38 60l10 -14l10 14z', VERDE) + p('M76 60l8 -12l8 12z', VERDE) + c(122, 110, 8, CIELO),
    loro: p('M92 118L78 154L106 150L112 116Z', AZUL) + p('M24 124H176', 'none') + p('M84 124C50 104 60 22 104 22C138 22 146 58 138 84C132 108 116 124 84 124Z', VERDE) + p('M94 62C68 74 72 104 90 118C112 106 116 78 94 62Z', AMAR) + c(116, 48, 14, BLANCO) + punto(119, 48, 5) + p('M136 44C160 44 162 66 150 76C148 66 142 64 136 66Z', ROJO) + p('M96 24C86 8 98 6 104 18C106 4 120 8 114 24') + p('M96 124v10M112 122v11') + r(20, 126, 160, 9, MAD, 4),
    brujula: c(100, 84, 58, AMAR) + c(100, 84, 44, CREMA) + r(92, 8, 16, 18, AMAR, 5) + p('M100 48v8M100 112v8M64 84h8M128 84h8') + giro(32, 100, 84, p('M100 50L110 84H90Z', ROJO) + p('M100 118L110 84H90Z', AZUL)) + punto(100, 84, 4),
    lupa: giro(-45, 82, 70, r(74, 116, 17, 52, MADO, 7)) + c(82, 70, 48, AMAR) + c(82, 70, 37, CIELO) + p('M62 82C58 58 72 48 84 50C100 52 106 66 102 86M72 88C68 68 76 60 84 60C92 62 94 74 92 92M82 94C82 86 80 76 83 72') + mueve(156, 34, estrella(0, 0, 12)),
    sombrero: e(100, 98, 80, 18, MAD) + p('M48 94C48 40 62 26 82 34C94 40 106 40 118 34C138 26 152 40 152 94C130 108 70 108 48 94Z', MAD) + p('M48 78C74 90 126 90 152 78V94C130 108 70 108 48 94Z', ROJO) + c(74, 134, 15, CIELO) + c(126, 134, 15, CIELO) + p('M89 132C94 126 106 126 111 132'),
    cuaderno: giro(-6, 90, 80, r(42, 20, 96, 122, CREMA, 6) + p('M42 44H138') + [54, 74, 94, 114, 130].map(x => p(`M${x} 12v16`)).join('') + p('M56 62h40M56 78h56M56 94h32') + c(112, 112, 16, ROSA) + p('M106 104c4 -4 8 2 5 5s-5 3 -5 7M106 122v1')) + giro(28, 158, 84, r(150, 30, 15, 82, AMAR, 0) + p('M150 112H165L157 134Z', CREMA) + r(150, 20, 15, 12, ROSA, 4)),
    huellas: [[36, 118, 60], [74, 78, 50], [112, 92, 62], [146, 46, 48]].map(([x, y, g], i) => giro(g, x, y, e(x, y - 9, 12, 17, [ROJO, AZUL][i % 2]) + e(x, y + 21, 9, 8, [ROJO, AZUL][i % 2]))).join('') + p('M22 40C30 26 46 26 48 38C50 48 36 48 36 58M36 68v1') + p('M160 104C168 90 184 90 186 102C188 112 174 112 174 122M174 132v1'),
    cohete: fondoCielo + giro(28, 100, 80, p('M86 116C84 134 94 138 100 154C106 138 116 134 114 116Z', AMAR) + p('M76 78L56 104V120L78 108ZM124 78L144 104V120L122 108Z', ROJO) + p('M100 10C128 34 130 80 120 116H80C70 80 72 34 100 10Z', BLANCO) + p('M84 36H116C112 24 106 16 100 10C94 16 88 24 84 36Z', ROJO) + c(100, 64, 13, CIELO) + p('M78 100H122')),
    planeta: fondoCielo + c(100, 80, 38, ROJO) + p('M66 64C84 72 112 72 134 62M62 84C84 94 116 94 138 82') + `<path d="M66 92C30 112 40 122 84 106C130 92 176 58 160 50C154 46 142 50 134 54" fill="none" stroke="${K}" stroke-width="13"/><path d="M66 92C30 112 40 122 84 106C130 92 176 58 160 50C154 46 142 50 134 54" fill="none" stroke="${AMAR}" stroke-width="6"/>` + c(42, 52, 9, CIELO),
    marciano: fondoCielo + p('M82 34L72 16M118 34L128 16') + c(70, 13, 6, AMAR) + c(130, 13, 6, AMAR) + p('M78 100C66 132 66 146 70 150H130C134 146 134 132 122 100Z', LILA) + e(100, 68, 46, 40, VERDE) + c(82, 62, 13, BLANCO) + c(118, 62, 13, BLANCO) + punto(84, 64, 5) + punto(116, 64, 5) + p('M84 86C92 96 108 96 116 86') + p('M126 114C142 116 150 104 152 92M74 114C60 118 52 128 50 136') + c(100, 126, 8, AMAR),
    satelite: fondoCielo + giro(-24, 100, 80, r(20, 62, 48, 36, AZUL, 3) + r(132, 62, 48, 36, AZUL, 3) + p('M36 62V98M52 62V98M20 80H68M148 62V98M164 62V98M132 80H180M68 80H80M120 80H132') + r(80, 54, 40, 52, GRIS, 5) + c(100, 74, 9, AMAR) + p('M100 54V42') + p('M80 30C82 46 118 46 120 30Z', CREMA) + p('M90 94H110')),
    premio: p('M34 76C34 34 166 34 166 76Z', MAD) + p('M62 48V76M138 48V76') + p('M44 76C54 58 70 70 82 58S108 54 118 64S146 62 156 76Z', AMAR) + r(30, 74, 140, 68, MAD, 5) + r(54, 74, 14, 68, AMAR, 0) + r(132, 74, 14, 68, AMAR, 0) + r(86, 80, 28, 30, AMAR, 5) + punto(100, 92, 4) + p('M100 94v8') + mueve(26, 34, estrella(0, 0, 13)) + mueve(176, 30, estrella(0, 0, 16)) + mueve(100, 18, estrella(0, 0, 12))
  };

  const svg = (dibujo, caja, titulo) => `<svg xmlns="http://www.w3.org/2000/svg" viewBox="${caja}" ${titulo ? `role="img" aria-label="${titulo}"` : 'aria-hidden="true"'}><g stroke="${K}" stroke-width="3.5" stroke-linecap="round" stroke-linejoin="round">${dibujo}</g></svg>`;
  T.dibujos = {
    escondite(id, vista = 'sitio', titulo = '') {
      const d = escondites[id];
      if (vista === 'detalle') return svg(d.sitio, d.detalle, titulo);
      return svg(vista === 'objeto' ? d.objeto : d.sitio, '0 0 200 160', titulo);
    },
    escena: (nombre, titulo = '') => svg(escenas[nombre], '0 0 200 160', titulo)
  };
})();
