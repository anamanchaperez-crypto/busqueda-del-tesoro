// Lo que cambia con cada tema: frases de ambiente y dibujos. Los colores están en css/estilos.css.
globalThis.Tesoro = globalThis.Tesoro || {};
Tesoro.temas = {
  piratas: {
    nombre: 'Piratas', dibujos: ['barco', 'mapa', 'loro', 'brujula'],
    saludos: ['¡Al abordaje!', '¡Tierra a la vista!', '¡Rumbo al tesoro!', '¡Izad las velas!'],
    ultima: '¡El cofre está cerca!', codigo: 'Mensaje en una botella', final: '¡Tesoro a bordo!'
  },
  detectives: {
    nombre: 'Detectives', dibujos: ['lupa', 'sombrero', 'cuaderno', 'huellas'],
    saludos: ['¡Caso abierto!', '¡Una nueva prueba!', '¡Ojo al detalle!', '¡Sigue el rastro!'],
    ultima: '¡La prueba definitiva!', codigo: 'Mensaje secreto', final: '¡Caso resuelto!'
  },
  espacio: {
    nombre: 'Espacio', dibujos: ['cohete', 'planeta', 'marciano', 'satelite'],
    saludos: ['¡Tres, dos, uno!', '¡Señal recibida!', '¡Rumbo a las estrellas!', '¡Motores en marcha!'],
    ultima: '¡Último planeta!', codigo: 'Transmisión cifrada', final: '¡Misión cumplida!'
  }
};
