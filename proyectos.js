/* ============================================================
   PROYECTOS DE IGLESIAS — aquí se añade una iglesia nueva.
   Para agregar un proyecto: copie un bloque, cambie el "slug",
   los textos y la lista de fotos. No hay que tocar el diseño.
   La página proyecto.html?p=SLUG lo muestra sola.
   Regla: solo datos confirmados. Lo desconocido va como null.
   ============================================================ */
window.PROYECTOS=[
{
  slug:"san-pablo",
  folder:"proyectos/san-pablo/",
  name:{es:"Iglesia Congregación San Pablo",en:"San Pablo Congregation Church"},
  place:{es:"Bogotá, Colombia",en:"Bogotá, Colombia"},
  intro:{
    es:"Vitrales de la Iglesia Congregación San Pablo, en Bogotá: dos ventanas de arco con figuras y cuatro escenas circulares de la vida del apóstol, rodeadas de un entramado de color.",
    en:"Stained glass of the San Pablo Congregation Church in Bogotá: two arched windows with figures and four circular scenes from the life of the apostle, framed by a weave of colour."
  },
  cover:"01-san-pablo-apostol.jpg",coverPos:"50% 30%",coverLayout:"tall",cardPos:"50% 35%",
  ficha:{ year:null, technique:null, size:null, authorship:null },
  photos:[
    {f:"01-san-pablo-apostol.jpg",w:1199,h:1600,
     t:{es:"San Pablo Apóstol",en:"Saint Paul the Apostle"},
     d:{es:"Figura de cuerpo entero con espada y libro, sobre un fondo de rayos amarillos. Bajo ella, la inscripción «San Pablo Apóstol».",en:"Full-length figure with sword and book against a background of yellow rays. Below it, the inscription “San Pablo Apóstol”."},
     alt:{es:"Ventana de arco con San Pablo Apóstol, con aureola, espada y libro",en:"Arched window with Saint Paul the Apostle, haloed, with sword and book"}},
    {f:"02-maria-reina-de-los-apostoles.jpg",w:1199,h:1600,
     t:{es:"María, Reina de los Apóstoles",en:"Mary, Queen of the Apostles"},
     d:{es:"La Virgen con el Niño, con inscripciones de estilo icónico y la leyenda «María Reina de los Apóstoles».",en:"The Virgin and Child, with icon-style inscriptions and the legend “María Reina de los Apóstoles”."},
     alt:{es:"Ventana de arco con la Virgen y el Niño sobre fondo amarillo",en:"Arched window with the Virgin and Child on a yellow background"}},
    {f:"03-escena-pablo-caido.jpg",w:1199,h:1600,
     t:{es:"Escena de la vida de San Pablo · I",en:"Scene from the life of Saint Paul · I"},
     d:{es:"Un hombre caído en el suelo se cubre el rostro; dos figuras lo acompañan y unos rayos de luz descienden desde lo alto.",en:"A man fallen on the ground covers his face; two figures stand beside him and rays of light descend from above."},
     alt:{es:"Medallón circular de vitral: un hombre caído en el suelo, dos figuras de pie y rayos de luz",en:"Circular stained-glass medallion: a man fallen on the ground, two standing figures and rays of light"}},
    {f:"04-escena-pablo-oyentes.jpg",w:1199,h:1600,
     t:{es:"Escena de la vida de San Pablo · II",en:"Scene from the life of Saint Paul · II"},
     d:{es:"Una figura con un rollo en la mano habla ante un grupo de oyentes, entre columnas azules.",en:"A figure holding a scroll speaks to a group of listeners, among blue columns."},
     alt:{es:"Medallón circular de vitral: una figura con un rollo habla ante un grupo, entre columnas azules",en:"Circular stained-glass medallion: a figure with a scroll speaks to a group among blue columns"}},
    {f:"05-escena-pablo-escribiendo.jpg",w:1199,h:1600,
     t:{es:"Escena de la vida de San Pablo · III",en:"Scene from the life of Saint Paul · III"},
     d:{es:"Una figura con aureola escribe sobre un rollo en una celda de piedra; una cadena sujeta su pie.",en:"A haloed figure writes on a scroll in a stone cell; a chain holds his foot."},
     alt:{es:"Medallón circular de vitral: una figura con aureola escribe en una celda, con una cadena en el pie",en:"Circular stained-glass medallion: a haloed figure writes in a cell, with a chain at his foot"}},
    {f:"06-escena-pablo-arrodillado.jpg",w:1199,h:1600,
     t:{es:"Escena de la vida de San Pablo · IV",en:"Scene from the life of Saint Paul · IV"},
     d:{es:"Una figura arrodillada abraza un rollo ante una ciudad amurallada; una espada cae sobre ella.",en:"A kneeling figure embraces a scroll before a walled city; a sword falls upon it."},
     alt:{es:"Medallón circular de vitral: una figura arrodillada con un rollo ante una ciudad amurallada y una espada",en:"Circular stained-glass medallion: a kneeling figure with a scroll before a walled city, and a sword"}}
  ]
},
{
  slug:"catedral-de-chia",
  folder:"proyectos/catedral-chia/",
  name:{es:"Catedral de Chía",en:"Chía Cathedral"},
  place:{es:"Chía, Cundinamarca, Colombia",en:"Chía, Cundinamarca, Colombia"},
  intro:{
    es:"Vitrales de la Catedral de Chía: una vista de la nave con sus ventanas de arco y, uno por uno, los cuatro evangelistas, San Juan Diego y Santa Laura Montoya.",
    en:"Stained glass of Chía Cathedral: a view of the nave with its arched windows and, one by one, the four evangelists, Saint Juan Diego and Saint Laura Montoya."
  },
  cover:"01-interior-nave.jpg",coverPos:"78% 50%",coverLayout:"wide",card:"04-san-lucas-evangelista.jpg",cardPos:"50% 45%",
  ficha:{ year:null, technique:null, size:null, authorship:null },
  photos:[
    {f:"01-interior-nave.jpg",w:1600,h:720,
     t:{es:"Interior de la catedral",en:"Cathedral interior"},
     d:{es:"Vista de la nave: columnas de piedra clara y, sobre el muro lateral, los vitrales encendidos por la luz.",en:"View of the nave: pale stone columns and, on the side wall, the windows lit by daylight."},
     alt:{es:"Interior de la catedral con arcos, columnas y vitrales iluminados en el muro lateral",en:"Cathedral interior with arches, columns and lit stained-glass windows on the side wall"}},
    {f:"02-san-juan-evangelista.jpg",w:721,h:1600,
     t:{es:"San Juan Evangelista",en:"Saint John the Evangelist"},
     d:{es:"Ventana de arco con marco de rombos de color; la figura sostiene un libro y una pluma, con un águila a sus pies.",en:"Arched window framed by coloured diamonds; the figure holds a book and a quill, with an eagle at his feet."},
     alt:{es:"Ventana de arco con San Juan Evangelista sobre un muro de azulejos azules",en:"Arched window with Saint John the Evangelist on a wall of blue tiles"}},
    {f:"03-san-juan-detalle.jpg",w:1200,h:1600,
     t:{es:"San Juan Evangelista, detalle",en:"Saint John the Evangelist, detail"},
     d:{es:"El rostro, el libro y el águila, vistos de cerca.",en:"The face, the book and the eagle, seen up close."},
     alt:{es:"Detalle de San Juan Evangelista con aureola, libro abierto y águila",en:"Detail of Saint John the Evangelist with halo, open book and eagle"}},
    {f:"04-san-lucas-evangelista.jpg",w:720,h:1600,
     t:{es:"San Lucas Evangelista",en:"Saint Luke the Evangelist"},
     d:{es:"Con un buey alado a sus pies y un lienzo sobre un caballete al fondo. Sobre su cabeza, una paloma.",en:"With a winged ox at his feet and a canvas on an easel behind. Above his head, a dove."},
     alt:{es:"Ventana de arco con San Lucas Evangelista, un buey alado y una paloma",en:"Arched window with Saint Luke the Evangelist, a winged ox and a dove"}},
    {f:"05-san-marcos.jpg",w:720,h:1600,
     t:{es:"San Marcos",en:"Saint Mark"},
     d:{es:"Con un león alado a sus pies; al fondo, una barca y una pirámide.",en:"With a winged lion at his feet; behind him, a boat and a pyramid."},
     alt:{es:"Ventana de arco con San Marcos y un león alado",en:"Arched window with Saint Mark and a winged lion"}},
    {f:"06-san-mateo-evangelista.jpg",w:720,h:1600,
     t:{es:"San Mateo Evangelista",en:"Saint Matthew the Evangelist"},
     d:{es:"Con un libro abierto y un ángel a sus pies; junto a él, un cofre con monedas.",en:"With an open book and an angel at his feet; beside him, a chest of coins."},
     alt:{es:"Ventana de arco con San Mateo Evangelista, un libro abierto y un ángel",en:"Arched window with Saint Matthew the Evangelist, an open book and an angel"}},
    {f:"07-san-juan-diego.jpg",w:1199,h:1600,
     t:{es:"San Juan Diego",en:"Saint Juan Diego"},
     d:{es:"Sostiene una tilma llena de flores, entre nopales y agaves. Bajo él, la inscripción «San Juan Diego».",en:"He holds a cloak full of flowers, among prickly pears and agaves. Below him, the inscription “San Juan Diego”."},
     alt:{es:"Ventana de arco con San Juan Diego, una tilma con flores, nopales y agaves",en:"Arched window with Saint Juan Diego, a cloak with flowers, prickly pears and agaves"}},
    {f:"08-santa-laura-montoya.jpg",w:1199,h:1600,
     t:{es:"Santa Laura Montoya",en:"Saint Laura Montoya"},
     d:{es:"Con un ramo de flores y un bastón, ante una casa de balcón y una bandera tricolor. Bajo ella, la inscripción «Santa Laura Montoya».",en:"With a bouquet of flowers and a staff, before a balconied house and a tricolour flag. Below her, the inscription “Santa Laura Montoya”."},
     alt:{es:"Ventana de arco con Santa Laura Montoya, un ramo de flores, un bastón y una casa con balcón",en:"Arched window with Saint Laura Montoya, a bouquet of flowers, a staff and a balconied house"}}
  ]
}
,
{
  slug:"cajica",
  folder:"proyectos/cajica/",
  name:{es:"Cajicá",en:"Cajicá"},
  place:{es:"Cajicá, Cundinamarca, Colombia",en:"Cajicá, Cundinamarca, Colombia"},
  intro:{
    es:"San José lleva al Niño en brazos por un paisaje de desierto, con pirámides al fondo. Un borde azul con cruces de vidrio dorado enmarca la escena. Fotografía tomada en el taller.",
    en:"Saint Joseph carries the Child in his arms through a desert landscape, with pyramids in the distance. A blue border with golden glass crosses frames the scene. Photographed in the workshop."
  },
  cover:"01-san-jose-con-el-nino.jpg",coverPos:"50% 30%",coverLayout:"none",cardPos:"50% 30%",
  ficha:{ church:null, year:null, technique:null, size:null, authorship:null },
  photos:[
    {f:"01-san-jose-con-el-nino.jpg",w:1200,h:1600,
     t:{es:"San José con el Niño",en:"Saint Joseph with the Child"},
     d:{es:"San José, con aureola, sostiene al Niño dormido sobre su pecho y lleva un cordel en la mano. Cielo azul, agua, pirámides y arbustos completan el paisaje.",en:"Saint Joseph, haloed, holds the sleeping Child against his chest and a cord in his hand. Blue sky, water, pyramids and shrubs complete the landscape."},
     alt:{es:"Vitral de San José con el Niño en brazos, con pirámides al fondo y un borde azul con cruces",en:"Stained glass of Saint Joseph carrying the Child, with pyramids behind and a blue border with crosses"}}
  ]
}
,
{
  slug:"capilla-carcel-de-barne",
  folder:"proyectos/capilla-barne/",
  name:{es:"Capilla de la Cárcel de Barne",en:"Chapel of the Barne Prison"},
  place:{es:"Boyacá, Colombia",en:"Boyacá, Colombia"},
  intro:{
    es:"Una tira de vitral con la huida a Egipto: la Virgen sobre un burro y San José con el Niño en brazos, entre dos paneles azules con rombos de color.",
    en:"A strip of stained glass showing the flight into Egypt: the Virgin on a donkey and Saint Joseph carrying the Child, between two blue panels with coloured diamonds."
  },
  cover:"01-huida-a-egipto.jpg",coverPos:"50% 50%",coverLayout:"none",cardPos:"50% 50%",
  ficha:{ year:null, technique:null, size:null, authorship:null },
  photos:[
    {f:"01-huida-a-egipto.jpg",w:1600,h:720,
     t:{es:"La huida a Egipto",en:"The flight into Egypt"},
     d:{es:"La Virgen, con un saquito en las manos, va sobre un burro gris; San José camina a su lado con el Niño en brazos. Dos cintas con textos escritos enmarcan los extremos.",en:"The Virgin, holding a small bundle, rides a grey donkey; Saint Joseph walks beside her carrying the Child. Two ribbons with written texts frame the ends."},
     alt:{es:"Vitral ancho de la huida a Egipto: la Virgen sobre un burro y San José con el Niño, con pirámides al fondo",en:"Wide stained-glass window of the flight into Egypt: the Virgin on a donkey and Saint Joseph with the Child, pyramids behind"}}
  ]
}
,
{
  slug:"duitama",
  folder:"proyectos/duitama/",
  name:{es:"Duitama",en:"Duitama"},
  place:{es:"Duitama, Boyacá, Colombia",en:"Duitama, Boyacá, Colombia"},
  intro:{
    es:"Un santo con hábito pardo recibe en la mano una paloma blanca y sostiene una flor, entre follaje verde y un cielo azul.",
    en:"A saint in a brown habit receives a white dove in his hand and holds a flower, among green foliage and a blue sky."
  },
  cover:"01-san-francisco.jpg",coverPos:"50% 50%",coverLayout:"none",cardPos:"45% 50%",
  ficha:{ church:null, year:null, technique:null, size:null, authorship:null },
  photos:[
    {f:"01-san-francisco.jpg",w:1600,h:721,
     t:{es:"San Francisco",en:"Saint Francis"},
     d:{es:"Con aureola y hábito pardo, mira la paloma que se posa en su mano. A los lados, hojas de vidrio verde y un ave roja entre las ramas.",en:"Haloed and in a brown habit, he looks at the dove resting on his hand. At the sides, leaves of green glass and a red bird among the branches."},
     alt:{es:"Vitral de un santo con hábito pardo, una paloma en la mano y una flor, entre árboles verdes",en:"Stained glass of a saint in a brown habit with a dove on his hand and a flower, among green trees"}}
  ]
}
,
{
  slug:"florian",
  folder:"proyectos/florian/",
  name:{es:"Florián",en:"Florián"},
  place:{es:"Florián, Santander, Colombia",en:"Florián, Santander, Colombia"},
  intro:{
    es:"La presentación del Niño en el templo: San José con una paloma, la Virgen con el Niño, un sacerdote de barba larga y una mujer mayor, bajo un arco de piedra y una cortina morada.",
    en:"The presentation of the Child in the temple: Saint Joseph with a dove, the Virgin with the Child, a long-bearded priest and an elderly woman, beneath a stone arch and a purple curtain."
  },
  cover:"01-presentacion-del-nino.jpg",coverPos:"50% 30%",coverLayout:"none",cardPos:"50% 35%",
  ficha:{ church:null, year:null, technique:null, size:null, authorship:null },
  photos:[
    {f:"01-presentacion-del-nino.jpg",w:1200,h:1600,
     t:{es:"La presentación del Niño en el templo",en:"The presentation of the Child in the temple"},
     d:{es:"A la derecha, una mesa cubierta con una vela encendida. En la esquina inferior izquierda, una inscripción registra a los donantes de la obra.",en:"On the right, a draped table with a lit candle. In the lower left corner, an inscription records the donors of the work."},
     alt:{es:"Vitral de la presentación del Niño: San José, la Virgen con el Niño, un sacerdote y una mujer mayor, junto a una mesa con una vela",en:"Stained glass of the presentation of the Child: Saint Joseph, the Virgin with the Child, a priest and an elderly woman, beside a table with a candle"}}
  ]
}

];
