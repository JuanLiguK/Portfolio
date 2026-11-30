import imgCaveDepths from '@/assets/img/proyecto-cavedepths.png'
import imgTrucatro from '@/assets/img/proyecto-trucatro.png'
import imgMediapp from '@/assets/img/proyecto-mediapp.png'

export interface Proyecto {
  slug: string
  orden: string
  titulo: string
  categoria: string
  imagen: string
  /** Texto de la tarjeta en la grilla */
  resumen: string
  stack: string
  /** Página de detalle (admite **resaltado**) */
  integrantes: string
  historia: string[]
  anio: number
}

export const proyectos: Proyecto[] = [
  {
    slug: 'cavedepths',
    orden: 'Primer proyecto',
    titulo: 'CaveDepths',
    categoria: 'Videojuego',
    imagen: imgCaveDepths,
    resumen:
      'Juego de exploración y aventura en cuevas. Diseñé las mecánicas, el flujo de partida y la interfaz del menú.',
    stack: 'Lógica de juego · Mecánicas · UI',
    integrantes: '**Juan Liguori**, Gonzalo Rey, Martín Safar, Noah Marabi',
    historia: [
      '**Desarrollado en 2024**, CaveDepths fue el primer proyecto que desarrollé. Mi rol fue el de **back-end** y funcionalidades lógicas de la aplicación.',
      'El proyecto resultó imposible de completar debido a las limitaciones del lenguaje de programación que habíamos elegido, pero fue una gran base, donde aprendí a **trabajar en equipo** y cómo son las **etapas de desarrollo** de un proyecto.',
    ],
    anio: 2024,
  },
  {
    slug: 'trucatro',
    orden: 'Segundo proyecto',
    titulo: 'Trucatro',
    categoria: 'Videojuego',
    imagen: imgTrucatro,
    resumen:
      'Versión digital del clásico juego de cartas argentino, con reglas, turnos y puntuación automatizados.',
    stack: 'Reglas de juego · Turnos · IA rival',
    integrantes:
      '**Juan Liguori**, Joan Guerson, Federico Zonis, Tobías Etbul, Nicolás Fuksman',
    historia: [
      '**Desarrollado en 2025**, Trucatro fue el segundo proyecto que desarrollé. Mi rol fue el de **back-end, lógica e IA**.',
      'El proyecto fue un éxito a medias: funcionó, pero tuvo fallos menores, mayormente debidos a la cantidad de cambios que tuvimos que hacer a último momento.',
      'Al igual que CaveDepths, fue una buena experiencia, donde no solo trabajé con un **grupo más grande**, sino que aprendí qué hacer cuando algo sale mal y cómo arreglarlo desde la **organización del equipo**.',
    ],
    anio: 2025,
  },
  {
    slug: 'mediapp',
    orden: 'Tercer proyecto',
    titulo: 'Mediapp',
    categoria: 'Back-end web',
    imagen: imgMediapp,
    resumen:
      'Herramienta para profesionales con login social, calendario y gestión de usuarios sobre base de datos propia.',
    stack: 'API REST · Base de datos · Autenticación',
    integrantes: '**Juan Liguori**, Martín Safar, Felipe Novella',
    historia: [
      '**Desarrollado en 2026**, Mediapp fue el tercer y más reciente proyecto que desarrollé. Mi rol fue el de **back-end**.',
      'El proyecto fue un gran éxito: funcionó y nuestro grupo fue nominado a **MVP Experience**.',
      'Considero que fue la **mejor experiencia** que tuve con cualquier proyecto: un trabajo constante y muy bien organizado a lo largo de todo el año, usando lo que había **aprendido de mis proyectos anteriores**.',
    ],
    anio: 2026,
  },
]

export const buscarProyecto = (slug: string) => proyectos.find((p) => p.slug === slug)
