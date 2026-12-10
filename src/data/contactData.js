import fotoMiia from '../assets/contactos/miia.jpg'
import fotoOshiito from '../assets/contactos/oshiito.jpg'
import fotoLautii from '../assets/contactos/lautii.png'
import fotoWey from '../assets/contactos/wey.jpg'
import fotoLupita from '../assets/contactos/lupita.jpg'

export const initialContactState = [
  {
    nombre: 'Miia',
    foto: fotoMiia,
    mensajes_no_leidos: 0,
    id: 1,
    ultima_conexion: 'Hoy 12:30',
    estado: 'Siempre con una sonrisa',
    mensajes: [
      {
        id: 1,
        autor: 'YO',
        contenido: "Hola! hija de la mami",
        estado: "VISTO",
        fecha: "Hoy a las 11:30"
      },
      {
        id: 2,
        autor: 'Miia',
        contenido: "Ma, que paso?",
        estado: "VISTO",
        fecha: "Hoy a las 11:31"
      },
      {
        id: 3,
        autor: 'YO',
        contenido: "Tu papá que hace, que no atiende el cel",
        estado: "RECIBIDO",
        fecha: "Hoy a las 11:32"
      }
    ]
  },
  {
    nombre: 'oSHiiTo',
    foto: fotoOshiito,
    mensajes_no_leidos: 0,
    id: 2,
    ultima_conexion: 'Hoy 11:00',
    estado: 'Disponible',
    mensajes: [
      {
        id: 1,
        autor: 'YO',
        contenido: "Amor, ya sali, venime a buscar",
        estado: "VISTO",
        fecha: "Hoy a las 11:22"
      },
      {
        id: 2,
        autor: 'oSHiiTo',
        contenido: "Bueno ahi voy",
        estado: "VISTO",
        fecha: "Hoy a las 11:33"
      },
      {
        id: 3,
        autor: 'YO',
        contenido: "ok, te espero en la esquina",
        estado: "RECIBIDO",
        fecha: "Hoy a las 11:33"
      }
    ]
  },
  {
    nombre: 'LauTii',
    foto: fotoLautii,
    mensajes_no_leidos: 1,
    id: 3,
    ultima_conexion: 'Hoy 12:10',
    estado: 'Disponible',
    mensajes: [
      {
        id: 1,
        autor: 'LauTii',
        contenido: "Ma, me compras gomitas",
        estado: "VISTO",
        fecha: "Hoy a las 11:45"
      },
      {
        id: 2,
        autor: 'YO',
        contenido: "Bueno, ahi te llevo para postre",
        estado: "VISTO",
        fecha: "Hoy a las 11:50"
      },
      {
        id: 3,
        autor: 'LauTii',
        contenido: "Te amo ma",
        estado: "VISTO",
        fecha: "Hoy a las 12:05"
      }
    ]
  },
  {
    nombre: 'Wey',
    foto: fotoWey,
    mensajes_no_leidos: 1,
    id: 4,
    ultima_conexion: 'Hoy 06:45',
    estado: 'Dios esta en los pequeños detalles',
    mensajes: [
      {
        id: 1,
        autor: 'Wey',
        contenido: "Tenemos guardias juntas, estamos en Neo",
        estado: "VISTO",
        fecha: "Hoy 05:20"
      },
      {
        id: 2,
        autor: 'YO',
        contenido: "Buenisimo wey, hoy toca hacerle una percutanea a la gordi nueva de 26 semanas",
        estado: "VISTO",
        fecha: "Hoy 05:21"
      },
      {
        id: 3,
        autor: 'Wey',
        contenido: "okis",
        estado: "VISTO",
        fecha: "Hoy a las 05:22"
      }
    ]
  },
  {
    nombre: 'LuPiiTa PeRRiiHiija',
    foto: fotoLupita,
    mensajes_no_leidos: 1,
    id: 5,
    ultima_conexion: '26 de Septiembre, 10:02',
    estado: 'perrita que fue feliz en la tierra, y amada por su mama humana',
    mensajes: [
      {
        id: 1,
        autor: 'LuPiiTa PeRRiiHiija',
        contenido: "Buen dia! mama humana, mi gran amor, no quiero que llores, ya me tengo que ir con Diosito, te voy a cuidar desde donde este, estoy muy enferma y mi cuerpito de 13 años ya no aguanta el cancer",
        estado: "VISTO",
        fecha: "26 de Septiembre, 10:00"
      },
      {
        id: 2,
        autor: 'YO',
        contenido: "Hola hijita mia, no sabes la falta que me haces, desde que te fuiste, me es dificil un poco todo, tus hermanos te extrañan mucho,  la casa se siente difente, tengo tu ropita siempre a mano, me hice un collar con tu foto, pero se siente feo extrañarte tanto mi gran amor, se que ya estas bien, ya no te duele el cuerpo, pero desde ese 26 de septiembre tengo un dolor grande yo, un vacio enorme, te amo y te voy a amar toda la vida",
        estado: "VISTO",
        fecha: "Hoy a las 08:55"
      }
    ]
  }
]
