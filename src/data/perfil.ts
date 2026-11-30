// Datos generales del portfolio.
// Los textos usan **doble asterisco** para resaltar en celeste
// y __doble guion bajo__ para resaltar y subrayar (ver RichText.vue).

export const perfil = {
  nombre: 'Juan Liguori Knoll',
  // TODO: completar con tu email de contacto
  email: '',
  // TODO: poner tu CV en public/cv.pdf
  cv: '/cv.pdf',
  linkMvp: 'https://proyectos-tic.ort.edu.ar/mvpexperience2026/',
  // Video de fondo de la sección gamer (ver public/video/LEEME.txt)
  videoGameplay: '/video/gameplay.mp4',
  // Estadísticas en tiempo real (PvPHQ)
  linkStats: 'https://pvphq.com/player/0c705afd-0051-4c2c-a9ec-acc271291303',
}

export const heroLaboral = {
  titulo: 'Juan Liguori Knoll',
  subtitulo: 'Programador **Backend** y **desarrollador de videojuegos**',
  texto:
    'Hola, soy Juan. Construyo sistemas sólidos del lado del servidor y llevo esa misma lógica a los juegos que desarrollo. Ya creé 2 videojuegos y aplicaciones web con back-end propio.',
}

export const heroPersonal = {
  titulo: 'Programador back-end apasionado por los videojuegos.',
  subtitulo: '',
  texto: heroLaboral.texto,
}

export const datosHero = [
  { valor: '2', etiqueta: 'Juegos desarrollados' },
  { valor: 'Back-end', etiqueta: 'Especialidad' },
  { valor: 'Web + Games', etiqueta: 'Enfoque' },
]

export const equipos = [
  { proyecto: 'Mediapp', texto: 'Equipo conformado por 3 integrantes' },
  { proyecto: 'Trucatro', texto: 'Equipo conformado por 5 integrantes' },
  { proyecto: 'CaveDepths', texto: 'Equipo conformado por 4 integrantes' },
]

export const experienciaDestacada = {
  categoria: 'Experiencia destacada',
  titulo: 'MVP Experience 26',
  descripcion:
    'Seleccionado para **MVP** Experience 2026, junto a Martín Safar y Felipe Novella, por el proyecto **Mediapp**.',
}

export const juegosFavoritos = ['Minecraft', 'Albion Online', 'Counter-Strike']

export const pasiones = {
  oratoria: {
    titulo: 'La oratoria',
    texto:
      'Empecé teniendo pánico escénico, pero con el tiempo le agarré el gusto a las presentaciones orales y, después, a la oratoria en general.',
    influencia:
      'Influenciado recientemente por MVP Experience, donde hablé con más de 30 inversores.',
  },
  videojuegos: {
    titulo: 'Videojuegos',
    texto:
      'Siempre me gustaron, pero me metí aún más en este mundo durante la pandemia. Hoy en día forman una gran parte de mi vida.',
    influencia:
      'Influenciado principalmente por YouTube, especialmente durante el período de la pandemia.',
  },
}
