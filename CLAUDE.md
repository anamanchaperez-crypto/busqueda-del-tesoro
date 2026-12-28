# Búsqueda del tesoro

Web en español, pensada para el móvil, que genera búsquedas del tesoro para jugar en casa.
Uso previsto: 6 de enero de 2027.

## Reglas que no se rompen
- **Solo escondites seguros.** Nada de horno, medicinas, productos de limpieza, enchufes, ventanas ni sitios altos.
  La lista es cerrada (`js/datos/escondites.js`): no se añaden sitios con texto libre, tampoco para el premio.
- En la nevera y la lavadora, la pista va siempre **por fuera**, y no se usan para esconder el premio.
- **Los datos de los niños no salen del dispositivo.** Solo `localStorage`. Nada de peticiones, analíticas,
  fuentes ni recursos externos. No relajar la política `Content-Security-Policy` de `index.html`.
- **HTML, CSS y JavaScript sin framework ni servidor.** Sin dependencias ni paso de compilación.
- **Sin IA ni claves.** Los textos son propios y están en `js/datos/pistas.js`.
- **Ilustraciones SVG originales**, dibujadas en `js/ilustraciones.js`. Sin personajes conocidos.

## Cómo funciona el juego
- Entre 5 y 10 escondites. Con N escondites hay N + 1 tarjetas: la primera se da en mano,
  cada escondite guarda la siguiente y la última lleva al premio.
- Un solo recorrido por turnos: cada tarjeta es para un niño y va a su nivel.
- Niveles: 1 = dibujos (hasta 5 años), 2 = rimas (6-8), 3 = acertijos y códigos (9 o más).
- Varias pistas por escondite y nivel. Se pueden cambiar o editar a mano.
- Una pista no puede decir el nombre del sitio al que lleva. En los niveles 2 y 3 el dibujo es del tema,
  nunca del sitio. Como cualquier sitio puede ser el del premio, los textos no dicen «aquí está la pista».
- Se imprime en A4, 4 tarjetas por hoja.

## Al cambiar código
- Los scripts son clásicos (no módulos) y cuelgan de `globalThis.Tesoro`, para que la web abra también
  con doble clic (`file://`).
- Todo texto que escriba la persona pasa por `esc()` antes de ir al HTML.
- La lógica sin pantalla va en `js/logica.js`, con tests. Pasar `npm test` antes de cada commit (Node 22, sin instalar nada).
- Textos y explicaciones en español sencillo: quien mantiene esto no tiene por qué programar.
- Se trabaja en una rama y se pasa a `main` con los tests en verde.
