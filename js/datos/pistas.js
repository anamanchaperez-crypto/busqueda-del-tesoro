// Textos propios. rimas = nivel 2 (6-8 años) · acertijos = nivel 3 (9 o más).
// Los dibujos del nivel 1 están en js/ilustraciones.js y los códigos se calculan en js/logica.js.
globalThis.Tesoro = globalThis.Tesoro || {};
Tesoro.pistas = {
  nevera: {
    rimas: [
      'En la cocina me encuentras,\nsiempre con frío invernal.\nGuardo la leche y la fruta\npara que no estén mal.',
      'Tengo una luz escondida\nque se enciende al abrir.\nGuardo yogures y queso.\n¡Uy, qué frío hace aquí!',
      'Soy el invierno en la cocina\naunque fuera haga calor.\nCuido el queso y la lechuga\ncon muchísimo amor.'],
    acertijos: [
      'Vivo en un invierno eterno. Cuando me abres, me ilumino. Cuando me cierras, nadie sabe si sigo encendida.',
      'Tengo puerta y no soy casa, tengo frío y no me abrigo. Cuanta más hambre tienes, más me visitas.',
      'Zumbo y no soy abeja. Guardo hielo y no soy el Polo Norte. En mi puerta viven los imanes.']
  },
  lavadora: {
    rimas: [
      'Doy vueltas y más vueltas\nsin marearme jamás.\nLa ropa entra muy sucia\ny limpia la sacarás.',
      'Tengo una puerta redonda\ny agua con mucho jabón.\nGiran dentro las camisetas,\nlos calcetines y el pantalón.',
      'Me trago los calcetines,\nlos remojo sin parar\ny después de muchas vueltas\nlos devuelvo sin manchar.'],
    acertijos: [
      'Tengo un ojo redondo de cristal y la barriga llena de ropa. Primero bebo, luego bailo y al final me quedo quieta.',
      'Soy un carrusel en el que no se sube nadie. Mis pasajeros de tela llegan manchados y se van mojados.',
      'Me acusan de robar calcetines, pero yo solo les doy un baño con muchas vueltas.']
  },
  sofa: {
    rimas: [
      'En el salón os espero,\nblandito y acogedor.\nCabéis bien apretaditos\npara ver televisión.',
      'Tengo brazos y no abrazo,\ntengo cojines también.\nSi te sientas a ver una peli,\n¡estarás requetebién!',
      'No soy cama, pero a veces\nalguien se duerme en mí.\nCabe toda la familia\nviendo una peli aquí.'],
    acertijos: [
      'Tengo brazos, pero no manos. Me trago monedas, migas y mandos a distancia.',
      'Vivo en el salón. Para ver una película soy de todos; a la hora de la siesta, de quien llega primero.',
      'Soy ancho y blando, y mis cojines guardan secretos. Cuando dices «cinco minutos más», casi siempre estás en mí viendo la tele.']
  },
  cama: {
    rimas: [
      'Cuando la luna se asoma\ny empiezas a bostezar,\ncon mi manta y mi almohada\nte ayudo a descansar.',
      'Tengo sábanas y manta,\ntengo almohada también.\nSi me visitas de noche,\ndormirás la mar de bien.',
      'Tengo patas y no ando,\ntengo colcha y no soy mesa.\nCuando sueñas con dragones,\napoyas en mí la cabeza.'],
    acertijos: [
      'Me usas con los ojos cerrados. Y por la mañana me haces, aunque ya estaba hecha.',
      'Tengo pies y cabecero, pero ni camino ni pienso. Pasas conmigo casi un tercio de tu vida.',
      'Soy el barco en el que viajas cada noche sin salir de tu cuarto. Mi vela es una sábana y mi puerto, la mañana.']
  },
  zapatero: {
    rimas: [
      'Aquí duermen por parejas\nlas botas y las demás.\nSi sales a dar un paseo,\nunas de aquí te pondrás.',
      'Siempre van de dos en dos\ny te abrigan los pies.\nBusca el mueble donde duermen,\nmira dentro y di qué ves.',
      'Deportivas y botas,\nsandalias en un rincón.\n¿Dónde se guardan todas\ncuando acaba la excursión?'],
    acertijos: [
      'Soy un hotel en el que solo se admiten parejas. Mis huéspedes tienen lengua, pero no hablan.',
      'Guardo pasos que nadie está dando. Mis habitantes salen a la calle pegados al suelo y vuelven cansados.',
      'Mis inquilinos tienen suela, lengua y cordones. La noche de Reyes, alguno sale a esperar regalos.']
  },
  mesa: {
    rimas: [
      'Tengo cuatro patas fuertes\ny no sé caminar.\nSobre mí ponen los platos\na la hora de cenar.',
      'Me ponen mantel y vasos,\ncuchara y tenedor.\nCuando coméis todos juntos,\nla comida sabe mejor.',
      'A mi lado os juntáis todos\npara comer y charlar.\nMira debajo del mantel,\nque algo vas a encontrar.'],
    acertijos: [
      'Me visten antes de comer y me desvisten después. Tengo patas y nunca he dado un paso.',
      'Cuanta más gente viene a verme, más platos me colocan, y yo nunca pruebo bocado.',
      'Me ponen y me quitan varias veces al día, pero nunca me muevo del comedor.']
  },
  silla: {
    rimas: [
      'Tengo patas y respaldo,\npero no soy un animal.\nSi te cansas de estar de pie,\nen mí te puedes sentar.',
      'En mí solo cabe uno,\nni dos, ni cuatro, ni tres.\nMe arrimas hasta la mesa\ny te descansan los pies.',
      'Para comer o hacer deberes\nsiempre me vas a buscar.\nMira debajo del asiento,\nque algo te quiero dar.'],
    acertijos: [
      'Tengo patas y no soy un animal. Cuando tú descansas, yo trabajo, y solo puedo con una persona a la vez.',
      'Hay un juego en el que siempre falta una como yo. Cuando la música se para, todos me quieren.',
      'Vivo alrededor de la mesa con mis hermanas, todas iguales. Nos arrastran y protestamos con un chirrido.']
  },
  alfombra: {
    rimas: [
      'Vivo tumbada en el suelo,\nsuave y de buen color.\nSi me pisas sin zapatos,\nnotarás mi calor.',
      'Todo el mundo me pisa\ny nunca me enfado yo.\nLevántame una esquinita:\n¡mira lo que apareció!',
      'En los cuentos voy volando\ncon un genio y un sultán.\nEn tu casa estoy en el suelo:\npor encima todos van.'],
    acertijos: [
      'En los cuentos vuelo. En tu casa, todos me pisan y yo ni me quejo.',
      'Estoy siempre tumbada y nunca tengo sueño. Abrigo el suelo para que no se te enfríen los pies.',
      'Si me enrollas, parezco un tubo. Si me extiendes, soy una isla blanda en medio de la habitación.']
  },
  mochila: {
    rimas: [
      'Me llevas siempre a la espalda\ncuando vas a estudiar.\nGuardo libros y un estuche\ny me abres al llegar.',
      'Con mis dos tirantes fuertes\nme cuelgas para salir.\nLlevo libros y un estuche,\n¡qué cargada voy así!',
      'Voy contigo de excursión,\nal cole también voy yo.\nAbre bien mi cremallera:\n¡mira lo que apareció!'],
    acertijos: [
      'Voy al colegio todos los días y nunca me ponen nota.',
      'Viajo a caballito de ti. Trago cuadernos por la mañana y los suelto por la tarde.',
      'Me parezco a la casa del caracol: vas conmigo a la espalda, pero no puedes dormir dentro.']
  },
  cesto: {
    rimas: [
      'La camiseta manchada\ny el calcetín sin lavar\nesperan aquí, en un montón,\na que los vengan a buscar.',
      'Cuando te quitas la ropa\nporque ya muy sucia está,\néchala en mi gran barriga,\nque pronto se lavará.',
      'Huelo un poco a calcetines\ny a camiseta sin lavar.\nMira dentro sin miedo,\nque algo vas a encontrar.'],
    acertijos: [
      'Soy la sala de espera antes del baño de espuma. Mis pacientes son calcetines y camisetas.',
      'Cuanto más juegas en el barro, más engordo. El día de la colada me quedo sin nada.',
      'Si encestas en mí, no ganas puntos, pero en casa se ponen contentos. Se me lanza ropa sucia, no balones.']
  },
  juguetes: {
    rimas: [
      'Muñecos, coches y pelotas\nviven juntos en mí.\nCuando terminas de jugar,\nlos guardas todos aquí.',
      'Cuando toca recoger,\nme llenas hasta arriba.\nDe piezas, coches y muñecos\ntengo llena la barriga.',
      'Dentro tengo diversión,\npiezas sueltas y un balón.\nBusca, busca en el montón:\n¡hay sorpresa en un rincón!'],
    acertijos: [
      'Guardo un zoo, un garaje y un castillo, y todo cabe en un rincón. Por la noche, todos callan.',
      'Te encanta vaciarme y te da pereza llenarme. Lo que llevo dentro solo sirve para pasarlo bien.',
      'Mi contenido nunca trabaja: solo se divierte. Si no me encuentras, sigue el rastro de piezas por el suelo.']
  },
  estanteria: {
    rimas: [
      'Tengo baldas y más baldas\ncon cuentos para leer.\nEscoge uno muy despacio\ny mira qué puedes ver.',
      'Los cuentos viven en fila\ny yo les doy un lugar.\nBusca en la balda de abajo,\nno te tienes que estirar.',
      'Dragones, hadas y lobos\nduermen aquí en papel.\nBusca abajo, entre los cuentos,\ny vuelve a mirar bien.'],
    acertijos: [
      'Sostengo mil aventuras sin leer ninguna. Mis vecinos tienen lomo, pero no son animales. Busca abajo.',
      'Tengo pisos y no ascensor. Mis vecinos tienen hojas y no son árboles. Quédate en la planta baja.',
      'En mí, los piratas viven pegados a los dinosaurios, separados solo por una tapa. No trepes: busca abajo.']
  },
  perchero: {
    rimas: [
      'Llevo abrigos y bufandas\ny no tengo frío jamás.\nBusca por los bolsillos,\nque algo encontrarás.',
      'Cuando llegas de la calle,\nme das tu abrigo a guardar.\nYo lo tengo bien colgado\nhasta que vuelvas a marchar.',
      'Parezco un árbol sin hojas\ncon abrigos de colores.\nMira cerca de sus bolsillos,\nlos pequeños y los mayores.'],
    acertijos: [
      'Soy un árbol que nunca da fruta: en invierno me salen abrigos y en verano me quedo sin nada.',
      'Llevo varias chaquetas a la vez y no tengo calor. Ninguna es mía.',
      'Tengo ganchos y no soy pirata. En cuanto llegas a casa, me quedo con tu abrigo.']
  },
  paraguero: {
    rimas: [
      'Cuando llueve y hace viento,\nalguien sale de mí.\nSi vuelve todo mojado,\nlo dejas secando aquí.',
      'Plic, plic, plic, ¡cómo llueve!\n¿Qué te vas a llevar?\nBusca en casa el rinconcito\ndonde se suele guardar.',
      'Soy un cubo alto y delgado\nque no sirve para jugar.\nGuardo lo que abres si llueve\npara no irte a mojar.'],
    acertijos: [
      'Los días de lluvia me quedo sin nada. Cuando sale el sol, me lleno de bastones con falda.',
      'Guardo techos plegados para una sola persona. Solo se acuerdan de mí cuando hay nubes negras.',
      'Mis inquilinos se abren cuando el cielo llora. Dicen que abrirlos dentro de casa trae mala suerte.']
  },
  pijama: {
    rimas: [
      'Cuando se acaba el día\ny te vas a descansar,\nbuscas aquí la ropita\nque te pones para soñar.',
      'Tira, tira despacito\ny mira en mi interior.\nLa ropa para dormir\nguardo con mucho amor.',
      'Ábreme al caer la noche,\nantes de irte a acostar.\nGuardo ropa muy blandita\nque te ayuda a soñar.'],
    acertijos: [
      'Guardo el único uniforme que se usa con los ojos cerrados.',
      'Salgo y entro sin tener pies. Dentro llevo lo primero que te quitas por la mañana.',
      'Dentro de mí está la ropa que mejor conoce tus sueños. Tira de mí cuando empieces a bostezar.']
  },
  toallas: {
    rimas: [
      'Cuando sales de la ducha\nchorreando y sin secar,\nsomos suaves y blanditas\ny te vamos a abrazar.',
      'Nos apilan bien dobladas\nen el baño, en un montón.\nTe secamos si te mojas:\n¡somos suaves de algodón!',
      'En la playa, sobre la arena;\nen el baño, en un montón.\nDonde hay agua, allí nos buscas\npara darte un achuchón.'],
    acertijos: [
      'Nuestro trabajo consiste en quitarte el agua, y siempre acabamos empapadas.',
      'Vamos a la playa y no nadamos. Vivimos en el baño y no nos duchamos.',
      'Damos abrazos a quien sale goteando. Después nos cuelgan, nos doblan y vuelta a empezar.']
  }
};
