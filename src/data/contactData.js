export const initialContactState = [
  {
    id: 1,
    nombre: 'Pepe',
    ultima_conexion: 'Hoy 17:30',
    estado: 'Baila y se feliz que la vida es una.',
    mensajes: [
      { autor: 'YO', contenido: 'Hola!', estado: 'VISTO', fecha: 'Hoy a las 15:30' },
      { autor: 'Pepe', contenido: 'Hola!', estado: 'VISTO', fecha: 'Hoy a las 16:30' },
      { autor: 'YO', contenido: 'Que tal?', estado: 'RECIBIDO', fecha: 'Hoy a las 19:30' }
    ]
  },
  {
    id: 2,
    nombre: 'Maria',
    ultima_conexion: 'Hoy 14:30',
    estado: 'Siempre de dia',
    mensajes: [
      { autor: 'YO', contenido: 'Hola!', estado: 'VISTO', fecha: 'Hoy a las 13:00' },
      { autor: 'Maria', contenido: 'sigsag?', estado: 'RECIBIDO', fecha: 'Hoy a las 14:30' }
    ]
  },
  {
    id: 3,
    nombre: 'Familia',
    ultima_conexion: 'Ayer 20:15',
    estado: 'Sí, yo llevo la comida.',
    mensajes: [
      { autor: 'Familia', contenido: '¿Nos vemos mañana?', estado: 'RECIBIDO', fecha: 'Ayer a las 20:15' }
    ]
  }
]
