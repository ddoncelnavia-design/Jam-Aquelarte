import { CoreConcept, WorkLine, ExperienceItem, ActionRoute } from '../types';

export const CORE_CONCEPTS: CoreConcept[] = [
  {
    id: 'encuentro',
    title: 'Encuentro',
    description: 'La palabra como puente humano.',
    detail: 'Creamos espacios donde sentarse a escuchar, compartir versos y mirarse a los ojos sin apuros.'
  },
  {
    id: 'experimentacion',
    title: 'Experimentación',
    description: 'Cuerpo, ritmo y voz viva.',
    detail: 'Probamos cruces entre literatura, artes vivas, música y calle para explorar nuevas formas de decir.'
  },
  {
    id: 'cuidado',
    title: 'Cuidado',
    description: 'Espacios seguros y escucha mutua.',
    detail: 'Construimos comunidad desde la ternura, el respeto por las diferencias y el valor de cada voz.'
  },
  {
    id: 'circulacion',
    title: 'Circulación',
    description: 'Nuevas voces que caminan la ciudad.',
    detail: 'Llevamos la poesía fuera de los libros: a plazas, bibliotecas, veredas y esquinas de Cali.'
  },
  {
    id: 'memoria',
    title: 'Memoria',
    description: 'Registrar lo que pasa en los barrios.',
    detail: 'Imprimimos fanzines, recolectamos testimonios y guardamos la historia oral de quienes habitan el territorio.'
  },
  {
    id: 'sostenibilidad',
    title: 'Sostenibilidad',
    description: 'Construir en el tiempo.',
    detail: 'Trabajamos con amor y constancia para que los procesos culturales florezcan y perduren junto a la gente.'
  }
];

export const WORK_LINES: WorkLine[] = [
  {
    id: 'creacion',
    number: '01',
    title: 'Creación y Experimentación',
    shortDesc: 'Probamos otras maneras de escribir, decir, escuchar y crear. Talleres, spoken word, cuerpo, voz y cruces entre lenguajes artísticos.',
    includes: [
      'Laboratorios de escritura y oralidad',
      'Spoken word y poesía en escena',
      'Ejercicios de voz y cuerpo',
      'Creación colectiva de textos',
      'Exploración sonora y poética',
      'Encuentros con artistas invitadxs'
    ],
    developedWith: [
      'Jóvenes y creadorxs independientes',
      'Colectivos artísticos de Cali',
      'Centros culturales y teatros',
      'Universidades y escuelas de arte'
    ],
    color: '#893B68',
    bgClass: 'bg-[#893B68]',
    badgeText: 'Artes Vivas'
  },
  {
    id: 'circulacion',
    number: '02',
    title: 'Encuentro y Circulación',
    shortDesc: 'Ponemos la palabra en movimiento: jams, open mic, slam, borondos y encuentros donde cualquiera puede compartir lo que siente.',
    includes: [
      'Jams poéticos con música en vivo',
      'Micrófono abierto sin jueces ni filtros',
      'Torneos de slam poético',
      'Borondos y recitales a cielo abierto',
      'Participación en festivales y ferias',
      'Encuentros en plazas y parques'
    ],
    developedWith: [
      'Habitantes de Cali y visitantes',
      'Espacios culturales independientes',
      'Ferias del libro y festivales',
      'Bares y cafés de la ciudad'
    ],
    color: '#303069',
    bgClass: 'bg-[#303069]',
    badgeText: 'Tarima y Calle'
  },
  {
    id: 'lectura',
    number: '03',
    title: 'Lectura y Mediación',
    shortDesc: 'Nos sentamos en ronda a leer juntos, conversar y descubrir qué tienen que decirnos los libros sobre nuestras propias vidas.',
    includes: [
      'Clubes de lectura comunitarios',
      'Lecturas al aire libre',
      'Encuentros con primera infancia y familias',
      'Círculos de palabra y escucha',
      'Lectura en plazas, esquinas y veredas',
      'Conversaciones con autorxs'
    ],
    developedWith: [
      'Bibliotecas públicas y comunitarias',
      'Colegios y escuelas de Cali',
      'Familias y grupos de barrio',
      'Espacios comunitarios de cuidado'
    ],
    color: '#003909',
    bgClass: 'bg-[#003909]',
    badgeText: 'Comunidad y Ronda'
  },
  {
    id: 'editorial',
    number: '04',
    title: 'Editorial y Nuevas Voces',
    shortDesc: 'Acompañamos a quienes escriben para que sus palabras tomen forma en fanzines, plaquettes y publicaciones independientes.',
    includes: [
      'Lectura cercana de tus textos',
      'Edición y cuidado de contenidos',
      'Talleres de fanzine y costura artesanal',
      'Diseño y manufactura de plaquettes',
      'Lanzamientos y ferias gráficas',
      'Poner tus publicaciones a rodar'
    ],
    developedWith: [
      'Autorxs noveles y emergentes',
      'Colectivos editoriales autogestionados',
      'Talleres gráficos e imprentas independientes',
      'Proyectos de archivo comunitario'
    ],
    color: '#D8982A',
    bgClass: 'bg-[#D8982A]',
    badgeText: 'Tinta y Papel'
  },
  {
    id: 'gestion',
    number: '05',
    title: 'Gestión Cultural',
    shortDesc: 'Acompañamos procesos culturales desde la idea hasta el encuentro vivo con la gente, con claridad, cariño y rigor en el territorio.',
    includes: [
      'Ideación y puesta en marcha de procesos',
      'Coordinación de eventos y encuentros',
      'Talleres participativos y laboratorios',
      'Curaduría y programación artística',
      'Tejido de alianzas con otras organizaciones',
      'Memorias colectivas y archivos vivos'
    ],
    developedWith: [
      'Organizaciones comunitarias y sociales',
      'Bibliotecas y entidades culturales',
      'Universidades y centros de estudio',
      'Redes culturales que quieren sumar fuerzas'
    ],
    color: '#303069',
    bgClass: 'bg-[#303069]',
    badgeText: 'Tejido y Alianzas'
  }
];

export const EXPERIENCES_CATALOG: ExperienceItem[] = [
  {
    id: 'jam-poetico',
    name: 'Jam Poético',
    lineId: 'circulacion',
    lineName: 'Encuentro y Circulación',
    formatDescription: 'Un micrófono, música en vivo y la palabra abierta para que poetas con trayectoria y nuevas voces compartan lo que sienten sin distancias.',
    targetAudience: 'Para cualquier persona con ganas de escuchar, sentir y compartir poesía en un ambiente cálido.',
    potentialHosts: ['Centros culturales', 'Festivales', 'Espacios independientes', 'Cafés y plazas'],
    actionType: 'both'
  },
  {
    id: 'open-mic',
    name: 'Open Mic (Micrófono Abierto)',
    lineId: 'circulacion',
    lineName: 'Encuentro y Circulación',
    formatDescription: 'Tarima abierta donde no hay jueces ni exámenes: solo ganas de decir tus propios textos o leer los de tus autorxs favoritxs.',
    targetAudience: 'Para quienes escriben en silencio, estudiantes o curiosxs que quieren dar el salto a compartir su voz.',
    potentialHosts: ['Universidades', 'Bibliotecas', 'Espacios juveniles', 'Plazas de barrio'],
    actionType: 'both'
  },
  {
    id: 'borondo-poetico',
    name: 'Borondo Poético',
    lineId: 'circulacion',
    lineName: 'Encuentro y Circulación',
    formatDescription: 'Caminamos juntos la ciudad compartiendo poemas, escuchando historias del barrio y habitando las calles de Cali a cielo abierto.',
    targetAudience: 'Para caminantes urbanxs, vecinxs del barrio y amantes de recorrer la ciudad con otros ojos.',
    potentialHosts: ['Colectivos barriales', 'Espacios comunitarios', 'Festivales de ciudad', 'Organizaciones aliadas'],
    actionType: 'both'
  },
  {
    id: 'slam-spoken-word',
    name: 'Slam & Spoken Word',
    lineId: 'creacion',
    lineName: 'Creación y Experimentación',
    formatDescription: 'La voz y el cuerpo toman la escena. Poesía dicha con fuerza, ritmo y presencia para conectar directamente con quienes escuchan.',
    targetAudience: 'Para jóvenes creadorxs, poetas de tarima y amantes de las artes vivas.',
    potentialHosts: ['Teatros', 'Ferias del libro', 'Auditorios', 'Espacios artísticos'],
    actionType: 'contract'
  },
  {
    id: 'lecturas-incendiar',
    name: 'Lecturas para incendiar la cabeza',
    lineId: 'lectura',
    lineName: 'Lectura y Mediación',
    formatDescription: 'Leemos textos que conmueven, que cuestionan y que abren conversaciones necesarias entre todxs lxs presentes.',
    targetAudience: 'Para grupos de lectura, semilleros y personas que buscan lecturas con sentido crítico y humano.',
    potentialHosts: ['Bibliotecas comunitarias', 'Clubes de lectura', 'Centros culturales'],
    actionType: 'both'
  },
  {
    id: 'laboratorios-creacion',
    name: 'Laboratorios de Creación y Escritura',
    lineId: 'creacion',
    lineName: 'Creación y Experimentación',
    formatDescription: 'Probamos maneras distintas de escribir y decir. Jugamos con la voz, el ritmo y el papel para descubrir qué historias queremos contar.',
    targetAudience: 'Para quienes quieren soltar la mano, explorar su voz o experimentar con nuevos lenguajes.',
    potentialHosts: ['Colegios', 'Bibliotecas', 'Universidades', 'Organizaciones sociales'],
    actionType: 'contract'
  },
  {
    id: 'acompanamiento-editorial',
    name: 'Acompañamiento Editorial & Fanzines',
    lineId: 'editorial',
    lineName: 'Editorial y Nuevas Voces',
    formatDescription: 'Te acompañamos a darle forma a tu libro o fanzine: desde corregir las primeras líneas hasta el papel impreso y cosido a mano.',
    targetAudience: 'Para autorxs que quieren publicar por primera vez y colectivos que guardan historias por compartir.',
    potentialHosts: ['Autorxs independientes', 'Colectivos comunitarios', 'Proyectos autogestionados'],
    actionType: 'contract'
  },
  {
    id: 'circulos-palabra-cuidado',
    name: 'Círculos de Palabra y Cuidado',
    lineId: 'lectura',
    lineName: 'Lectura y Mediación',
    formatDescription: 'Nos sentamos en ronda a conversar, escuchar y cuidarnos a través de los libros, el arte y la memoria compartida.',
    targetAudience: 'Para mujeres, jóvenes, personas cuidadoras y comunidades que buscan un espacio seguro de encuentro.',
    potentialHosts: ['Organizaciones sociales', 'Espacios comunitarios', 'Bibliotecas barriales'],
    actionType: 'contract'
  }
];

export const ACTION_ROUTES: ActionRoute[] = [
  {
    id: 'participa',
    title: 'Participa',
    subtitle: 'Comunidad y Encuentros',
    description: 'Súmate a nuestros Jams Poéticos, clubes de lectura, talleres abiertos, micrófonos abiertos y borondos por Cali. Siempre hay un lugar para ti.',
    audience: 'Para cualquier persona con ganas de leer, escribir, escuchar o compartir su voz.',
    primaryCta: 'Quiero participar en actividades'
  },
  {
    id: 'contrata',
    title: 'Lleva una experiencia a tu espacio',
    subtitle: 'Bibliotecas, Colegios y Organizaciones',
    description: 'Programemos un Jam Poético, un taller de escritura, un ciclo de lectura o un Borondo diseñado especialmente para tu comunidad o espacio.',
    audience: 'Para centros culturales, colegios, universidades y entidades que quieren crear momentos vivos.',
    primaryCta: 'Conversemos para programar'
  },
  {
    id: 'aliado',
    title: 'Creemos algo juntxs',
    subtitle: 'Alianzas y Procesos',
    description: 'Unamos fuerzas para soñar, diseñar y poner en marcha procesos culturales de largo aliento con comunidades de Cali y la región.',
    audience: 'Para organizaciones, fundaciones y entidades interesadas en trabajar en equipo.',
    primaryCta: 'Cuéntanos tu propuesta'
  },
  {
    id: 'voluntariado',
    title: 'Suma tu voz y tus manos',
    subtitle: 'Voluntariado y Apoyo',
    description: 'Si quieres apoyar en la logística de los jams, la producción gráfica de fanzines o el acompañamiento de lecturas, te damos la bienvenida.',
    audience: 'Para personas solidarias y apasionadas por la cultura viva comunitaria.',
    primaryCta: 'Quiero ser voluntarix'
  },
  {
    id: 'apoya',
    title: 'Apoya a Aquelarte',
    subtitle: 'Cuidado Comunitario',
    description: 'Tu respaldo permite que las lecturas en veredas, los fanzines gratuitos y los micrófonos abiertos sigan siendo libres y accesibles para todxs.',
    audience: 'Para personas y organizaciones que creen en el poder de la palabra como lugar de encuentro.',
    primaryCta: 'Quiero apoyar este camino'
  }
];
