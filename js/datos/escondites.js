// Lista cerrada de escondites seguros. Ver las reglas en CLAUDE.md antes de tocarla.
// nombre: cómo se muestra · destino: «lleva a…» · codigo: lo que se descifra en el nivel 3
// colocar: dónde pone el adulto la tarjeta · premio: consejo para esconder el premio (null = no se permite)
// claves: palabras que una pista no puede decir porque la destripan
globalThis.Tesoro = globalThis.Tesoro || {};
Tesoro.escondites = [
  { id: 'nevera', nombre: 'Nevera', destino: 'la nevera', codigo: 'LA NEVERA', claves: ['nevera', 'frigorífico'],
    colocar: 'Pegada por fuera, en la puerta y a la altura de los niños. Nunca dentro.', premio: null },
  { id: 'lavadora', nombre: 'Lavadora', destino: 'la lavadora', codigo: 'LA LAVADORA', claves: ['lavadora'],
    colocar: 'Pegada por fuera, en la puerta. Nunca dentro del tambor.', premio: null },
  { id: 'sofa', nombre: 'Sofá', destino: 'el sofá', codigo: 'EL SOFA', claves: ['sofá'],
    colocar: 'Debajo de un cojín.', premio: 'Detrás de los cojines.' },
  { id: 'cama', nombre: 'Cama', destino: 'la cama', codigo: 'LA CAMA', claves: ['cama'],
    colocar: 'Debajo de la almohada. Si es una litera, en la cama de abajo.', premio: 'Debajo de la cama. Si es una litera, en la de abajo.' },
  { id: 'zapatero', nombre: 'Zapatero', destino: 'el zapatero', codigo: 'EL ZAPATERO', claves: ['zapatero', 'zapatos'],
    colocar: 'Dentro de un zapato de la parte de abajo.', premio: 'En la parte de abajo, entre los zapatos.' },
  { id: 'mesa', nombre: 'Mesa del comedor', destino: 'la mesa del comedor', codigo: 'LA MESA', claves: ['mesa'],
    colocar: 'Pegada con cinta por debajo del tablero, cerca del borde.', premio: 'En el suelo, debajo de la mesa.' },
  { id: 'silla', nombre: 'Silla', destino: 'una silla', codigo: 'UNA SILLA', claves: ['silla', 'sillas'],
    colocar: 'Pegada con cinta por debajo del asiento.', premio: 'En el suelo, debajo de la silla.' },
  { id: 'alfombra', nombre: 'Alfombra', destino: 'la alfombra', codigo: 'LA ALFOMBRA', claves: ['alfombra'],
    colocar: 'Debajo de una esquina. Comprueba que la alfombra no resbala.', premio: 'Debajo de una esquina, si el premio es plano. Si no, encima y tapado con una manta.' },
  { id: 'mochila', nombre: 'Mochila', destino: 'una mochila', codigo: 'UNA MOCHILA', claves: ['mochila'],
    colocar: 'En el bolsillo de fuera, con la mochila en el suelo.', premio: 'Dentro, con la mochila en el suelo.' },
  { id: 'cesto', nombre: 'Cesto de la ropa', destino: 'el cesto de la ropa', codigo: 'EL CESTO', claves: ['cesto', 'cesta'],
    colocar: 'Encima de la ropa.', premio: 'Dentro, tapado con ropa.' },
  { id: 'juguetes', nombre: 'Caja de juguetes', destino: 'la caja de juguetes', codigo: 'LOS JUGUETES', claves: ['caja', 'juguetes', 'juguete'],
    colocar: 'Entre los juguetes de arriba.', premio: 'Dentro, debajo de unos juguetes.' },
  { id: 'estanteria', nombre: 'Estantería baja', destino: 'la estantería baja', codigo: 'LA ESTANTERIA', claves: ['estantería', 'estante'],
    colocar: 'Entre dos cuentos de la balda de abajo. Que nadie tenga que trepar.', premio: 'En la balda de abajo, detrás de los cuentos.' },
  { id: 'perchero', nombre: 'Perchero', destino: 'el perchero', codigo: 'EL PERCHERO', claves: ['perchero', 'percha'],
    colocar: 'En el bolsillo de un abrigo que cuelgue a la altura de los niños.', premio: 'En el suelo, detrás de los abrigos.' },
  { id: 'paraguero', nombre: 'Paragüero', destino: 'el paragüero', codigo: 'EL PARAGÜERO', claves: ['paragüero', 'paraguas'],
    colocar: 'Pegada por fuera del paragüero.', premio: null },
  { id: 'pijama', nombre: 'Cajón del pijama', destino: 'el cajón del pijama', codigo: 'EL PIJAMA', claves: ['pijama', 'cajón'],
    colocar: 'Encima del pijama. Solo si es un cajón de los de abajo.', premio: 'Debajo del pijama. Solo si es un cajón de los de abajo.' },
  { id: 'toallas', nombre: 'Toallas', destino: 'las toallas', codigo: 'LAS TOALLAS', claves: ['toallas', 'toalla'],
    colocar: 'Entre dos toallas a la altura de los niños, lejos de medicinas y productos de limpieza.', premio: 'Detrás de las toallas, en un sitio bajo y sin medicinas ni productos de limpieza cerca.' }
];
