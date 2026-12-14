/* TODO ES CONTENIDO DE EJEMPLO. Reemplaza estos 31 objetos con tus recuerdos.
 * Tipos: mensaje, foto, cupon, combinado, enlace. Mantén dia: 1 a 31, sin repetir.
 * {nombre} y {firma} se reemplazan con los valores de config.js.
 * Cambia ejemplo a false cuando hayas personalizado ese día.
 * Las rutas son relativas: img/mi-foto.jpg (sin / al principio).
 * El texto se trata como texto, no como HTML; puedes usar \n para párrafos.
 * En cualquier tipo puedes añadir un botón con estos campos opcionales:
 * enlace: "https://open.spotify.com/...",
 * textoEnlace: "Escucha esta canción ♡"
 * Agrega una coma al campo anterior. Sin enlace, no se muestra ningún botón.
 */
const CONTENIDO = [
  {
    dia: 1,
    tipo: "mensaje",
    ejemplo: false,
    titulo: "Diciembre solo empieza",
    mensaje: "El primer evento de este calendario es agradecerte, mi vida, por estar en otro diciembre junto a mí. Te amo demasiado, muchas gracias de verdad, mi vida.\nAún nos faltan muchos diciembres para disfrutar juntos, pero este recién empieza.🤎"
  },

  {
    dia: 2,
    tipo: "foto",
    ejemplo: false,
    titulo: "Una de mis fotos favoritas",
    imagen: "img/FotoFav.jpeg",
    alt: "El día anterior a Halloween.",
    pie: "Una de mis fotos favoritas de nosotros. Te amo.🤎"
  },

  {
    dia: 3,
    tipo: "cupon",
    ejemplo: false,
    titulo: "Una tarde de cine",
    detalle: "Tú eliges la película. Yo me encargo de las entradas.",
    condiciones: "Válido para una entrada de cine. Sin fecha de vencimiento."
  },

  {
    dia: 4,
    tipo: "combinado",
    ejemplo: false,
    titulo: "Nuestra última aventura vivida",
    imagen: "img/Nosotros2.jpeg",
    alt: "Foto día concierto",
    pie: "Un recuerdo que siempre tendré",
    mensaje: "Si pudiera volver a ese día, lo elegiría igual. Sobre todo porque estabas tú."
  },

  {
    dia: 5,
    tipo: "mensaje",
    ejemplo: false,
    titulo: "Una canción para ti",
    mensaje: "Esta canción me recuerda a ti siempre que la escucho, mi vida hermosa. 🤎",
    enlace: "https://www.youtube.com/watch?v=_3GKsIFtEoE",
    textoEnlace: "Escucha esta canción ♡"
  },

  {
    dia: 6,
    tipo: "enlace",
    ejemplo: false,
    titulo: "Por si estás aburrida",
    mensaje: "No es necesario que la veas, pero si estás aburrida, sí.",
    enlace: "https://www.youtube.com/watch?v=G6ID6U4Xd7k",
    textoEnlace: "Ver película 👀"
  },

  {
    dia: 7,
    tipo: "foto",
    ejemplo: false,
    titulo: "Nuestras últimas vacaciones juntos",
    imagen: "img/Nosotros.jpeg",
    alt: "Imagen de nuestras vacaciones",
    pie: "Nuestras vacaciones en Pichidangui, que son un recuerdo muy bonito. Te amo🤎"
  },

  {
    dia: 8,
    tipo: "mensaje",
    ejemplo: false,
    titulo: "Por si hoy lo necesitas",
    mensaje: "{nombre}, estoy orgulloso de ti. De lo que haces y también de cómo sigues adelante cuando cuesta. Hoy solo es un recordatorio de que te amo y que estoy muy orgulloso de ti.🤎"
  },

  {
    dia: 9,
    tipo: "mensaje",
    ejemplo: false,
    titulo: "Hoy el mensaje es mío, casi para mí",
    mensaje: "Hoy es mi último día de clases en la U de este semestre. Me gustó tener este proceso junto a ti, aunque a veces yo me comportara de manera irritable, lo siento. Te amo, mi vida hermosa.🤎 (Probablemente esté nervioso y estresado por la nota, perdón)"
  },

  {
    dia: 10,
    tipo: "cupon",
    ejemplo: false,
    titulo: "Un pastelito riquito",
    detalle: "Tú eliges el postre. Tú y yo de comerlo, jeje.",
    condiciones: "Válido para un postre en nuestra tienda favorita de pastelitos. Sin fecha de vencimiento."
  },

  {
    dia: 11,
    tipo: "mensaje",
    ejemplo: false,
    titulo: "Gracias por estar",
    mensaje: "Gracias por escucharme, por acompañarme y por hacerme un espacio en tus días. Tenerte cerca es uno de mis regalos favoritos."
  },

  {
    dia: 12,
    tipo: "mensaje",
    ejemplo: false,
    titulo: "Una canción para ti",
    mensaje: "Esta canción me recuerda a cuando estábamos recién empezando y me estabas encantando. 🤎",
    enlace: "https://open.spotify.com/intl-es/track/0pfpeTGQOWlGp6YUUbBD42?si=d7a2eaeca09a4537",
    textoEnlace: "Escucha esta canción ♡"
  },

  {
    dia: 13,
    tipo: "cupon",
    ejemplo: false,
    titulo: "Masajito y descanso",
    detalle: "Un masaje suave, la música que te gusta y un ratito para bajar el estrés.",
    condiciones: "Cuando tú tengas ganas. La comodidad va primero."
  },

  {
    dia: 14,
    tipo: "mensaje",
    ejemplo: false,
    titulo: "Gracias",
    mensaje: "Perdon por siempre hacerte enojar, pero gracias por siempre perdonarme. \n\nTe amo mucho🤎"
  },

  {
    dia: 15,
    tipo: "mensaje",
    ejemplo: false,
    titulo: "La mitad del camino",
    mensaje: "Ya vamos a la mitad de este diciembre amor. Y todavía me quedan muchas formas de decirte lo feliz que me hace compartir la vida contigo. \n\n Te amo mucho🤎"
  },

  {
    dia: 16,
    tipo: "foto",
    ejemplo: false,
    titulo: "Un saludito",
    imagen: "img/Kenny.jpeg",
    alt: "Foto Kennito",
    pie: "El Kenny te manda un saludito y te recuerda que te ama mucho porque cada vez que llegas llora mucho por verte. 🤎 \n\n (Y yo también te amo mucho mi vida hermosa🤎)"
  },

  {
    dia: 17,
    tipo: "cupon",
    ejemplo: false,
    titulo: "Un jueguito juntos",
    detalle: "Jugamos un juego de mesa o de cartas o de computador o lo que sea pero tu lo eliges y juegamos juntitos corazón.",
    condiciones: "Debe ser un juego que ya tengamos y que podamos jugar juntos. Sin fecha de vencimiento."
  },

  {
    dia: 18,
    tipo: "mensaje",
    ejemplo: false,
    titulo: "Momentos pequeñitos",
    mensaje: "Me encanta crear y guardar memorias contigo, aunque sean momentos pequeños o simples. Me gusta mucho tenerlos y saber que te tengo a ti para vivir mas de ellos. \n\nTe amo mucho mi vida hermosa🤎"
  },

  {
    dia: 19,
    tipo: "combinado",
    ejemplo: false,
    titulo: "Agradecido de tenerte",
    imagen: "img/AgradecidoDeTenerte.jpeg",
    alt: "Fotito Martinita",
    pie: "Con esta foto estoy agradecito de tenerte a mi lado🤎",
    mensaje: "Esta es una de las muchas fotos que tengo que digo: 'que afortunado soy de tenerla a mi lado' Te ves hermosa aunque vinieras de clases y cansada. \n\nTe amo mucho mi corazón🤎"
  },

  {
    dia: 20,
    tipo: "foto",
    ejemplo: false,
    titulo: "Otro saludito",
    imagen: "img/Lukito.jpeg",
    alt: "Una foto del Lukito",
    pie: "Mida el tambien te manda un saludito, dice que te ama muccho y gracias por ser una muy buena mamá jijij🤎"
  },

  {
    dia: 21,
    tipo: "mensaje",
    ejemplo: false,
    titulo: "Feliz año y 10 meses mi vida hermosa🤎",
    mensaje: "Un mes más junto a ti mi corazón, gracias por hacerme sentir tan feliz y amado. \n\nTe amo con todo mi corazón🤎\n\n (Ya nos queda poco para cumplir los dos años mi vida🤎🤎 jijiji)"
  },

  {
    dia: 22,
    tipo: "mensaje",
    ejemplo: false,
    titulo: "Mi parte favorita",
    mensaje: "Mi parte favorita de muchos días es contarte lo que me pasó y escuchar lo tuyo. Me gusta ser parte de tu mundo corazón \n\n Te amo muuuucho🤎."
  },

  {
    dia: 23,
    tipo: "mensaje",
    ejemplo: false,
    titulo: "Casi es navidad ",
    mensaje: "Ya falta poquitito para navidad pero me emociona saber que te tengo siempre conmigo. Aunque problemente no la pasemos juntos, me gusta saber que te tengo a ti y que nos tenemos para todo. \n\nTe amo mucho mi vida🤎"
  },
//FALTAAAAAAAAAAAAAAAAAAAAAAAAAAA 
  {
    dia: 24,
    tipo: "combinado",
    ejemplo: false,
    titulo: "Mi deseo de Nochebuena",
    imagen: "img/recuerdo-ejemplo.svg",
    alt: "Ilustración de ejemplo para nuestra foto especial de Nochebuena.",
    pie: "Una noche para estar cerquita.",
    mensaje: "Esta noche mi deseo es sencillo: que te sientas querida, acompañada y feliz. Gracias por ser parte de mi Navidad, {nombre}."
  },

  {
    dia: 25,
    tipo: "mensaje",
    ejemplo: false,
    titulo: "Feliz navidad corazón🤎",
    mensaje: "Feliz navidad mi vida, gracias por estar en mi vida y por hacerme sentir tan feliz.\nEsta es una de las muchas navidades que pasaremos juntos.\n\nTe amo con todo mi corazón🤎"
  },
//FALTAAAAAAAAAAAAAAAAAAAAAAAAAAA 
  {
    dia: 26,
    tipo: "foto",
    ejemplo: false,
    titulo: "Lo que queda de la fiesta",
    imagen: "img/recuerdo-ejemplo.svg",
    alt: "Ilustración de ejemplo para una foto de nuestra celebración.",
    pie: "Aquí irá una foto de esta Navidad. Un recuerdo recién estrenado."
  },

  {
    dia: 27,
    tipo: "mensaje",
    ejemplo: false,
    titulo: "Feliz NO cumpleaños",
    mensaje: "Hoy te quiero celebrar por un día mas de vida y NO cumpleaños \nQue tengas un dia hermoso \n\n Te amo muucho mi vida🤎"
  },

  {
    dia: 28,
    tipo: "cupon",
    ejemplo: false,
    titulo: "Una peliculita a tu elección",
    detalle: "Ahora te toca elegir la película y que la veamos juntitos jijij",
    condiciones: "Puede ser de cine o de streaming. Sin fecha de vencimiento."
  },
//FALTAAAAAAAAAAAAAAAAAAAAAAAAAAA 
  {
    dia: 29,
    tipo: "foto",
    ejemplo: false,
    titulo: "El recuerdo que eliges tú",
    imagen: "img/recuerdo-ejemplo.svg",
    alt: "Ilustración de ejemplo para el recuerdo favorito del año.",
    pie: "Reemplaza esta imagen por tu foto favorita de nosotros este año."
  },
//FALTAAAAAAAAAAAAAAAAAAAAAAAAAAA 
  {
    dia: 30,
    tipo: "combinado",
    ejemplo: false,
    titulo: "Todo lo que viene",
    imagen: "img/recuerdo-ejemplo.svg",
    alt: "Ilustración de ejemplo para una foto que represente nuestros próximos sueños.",
    pie: "Nuestros planes siguen creciendo.",
    mensaje: "No sé qué traerá el próximo año, pero me emociona pensar en las cosas que todavía podemos vivir juntos."
  },
//FALTAAAAAAAAAAAAAAAAAAAAAAAAAAA 
  {
    dia: 31,
    tipo: "mensaje",
    ejemplo: false,
    titulo: "Contigo, un año más",
    mensaje: "{nombre}, gracias por cada recuerdo de este año. Por las risas, los abrazos y los días sencillos que hiciste especiales.\nSe terminan las puertitas, pero las ganas de sorprenderte siguen. Que el próximo año nos encuentre construyendo más momentos bonitos.\nTe quiero, hoy y en todo lo que viene."
  },
];
