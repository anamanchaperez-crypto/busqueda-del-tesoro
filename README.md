# Búsqueda del tesoro en casa

Web para el móvil que prepara una búsqueda del tesoro con los escondites que hay en casa.

## Cómo se usa
1. Abre `index.html` en un navegador, o publica la carpeta tal cual en un alojamiento de páginas estáticas.
2. Escribe quién juega, el tema, el premio y dónde lo escondes.
3. Marca entre 5 y 10 escondites.
4. Revisa las pistas, imprime las tarjetas y la chuleta, o juega en el móvil.

El juego se guarda solo en el navegador donde lo creas. Para imprimir desde otro aparato, guarda las tarjetas como PDF.

## Dónde está cada cosa
- `js/datos/pistas.js`: rimas y acertijos. Es el archivo que hay que tocar para cambiar textos.
- `js/datos/escondites.js`: lista de sitios seguros y dónde se pone cada tarjeta.
- `js/datos/temas.js`: frases de piratas, detectives y espacio.
- `js/ilustraciones.js`: dibujos. `js/logica.js`: recorrido y códigos. `js/app.js`: pantallas.
- `CLAUDE.md`: reglas del proyecto.

## Comprobar que todo funciona
Con Node 22 o posterior, sin instalar nada: `npm test`
