// =====================================================================
// CONTENIDO EDITABLE DE LEGACY CAMPS
// Cambia textos, imágenes y datos aquí sin tocar los componentes.
// =====================================================================

export interface Program {
  id: string
  code: string
  image: string
  audience: string
  title: string
  description: string
  /** Clase opcional para ajustar el encuadre de la imagen (ej. 'object-top'). */
  objectClass?: string
  /** Oculta la etiqueta de código cuando la foto ya trae el nombre impreso. */
  hideCode?: boolean
}

export const programs: Program[] = [
  {
    id: 'apex-72',
    code: 'APEX',
    image: '/assets/apex-program.png',
    objectClass: 'object-top',
    audience: 'Adultos · hombres y mujeres',
    title: 'El punto más allá del límite personal.',
    description:
      '72 horas para confrontar tus excusas, romper tu zona de confort y volver con una versión de ti que no sabías que existía.',
  },
  {
    id: 'ares',
    code: 'ARES',
    image: '/assets/ares-program.png',
    objectClass: 'object-top',
    audience: 'Padres e hijos',
    title: 'Masculinidad, carácter y legado.',
    description:
      'Una travesía diseñada para que padre e hijo se reten juntos, hablen sin máscaras y construyan una forma más sana, fuerte y consciente de vivir su masculinidad.',
  },
  {
    id: 'nexus',
    code: 'NEXUS',
    image: '/assets/nexus-program.png',
    objectClass: 'object-[center_35%]',
    audience: 'Padre / hija o madre / hijo',
    title: 'Un vínculo. Un reto.',
    description:
      'Una travesía diseñada para que un padre o una madre viva con su hijo o hija una experiencia de esfuerzo, confianza y carácter fuera de la comodidad diaria.',
  },
  {
    id: 'kairos',
    code: 'KAIROS',
    image: '/assets/youth.jpg',
    audience: 'Jóvenes',
    title: 'El momento decisivo donde se forma el carácter.',
    description:
      'Para los que están entre la infancia y la vida adulta. Disciplina, resiliencia e identidad antes de que el mundo los defina por ellos.',
  },
  {
    id: 'pactum',
    code: 'PACTUM',
    image: '/assets/teams.jpg',
    audience: 'Equipos',
    title: 'Confianza, compromiso y cohesión bajo presión.',
    description:
      'Experiencias para empresas y equipos que necesitan construir vínculo real —el que no se rompe en el primer conflicto.',
  },
  {
    id: 'ethos',
    code: 'ETHOS',
    image: '/assets/ethos.jpg',
    audience: 'Reencuentro personal',
    title: 'Carácter, filosofía y dirección de vida.',
    description:
      'Un espacio para detenerse, recalibrar y volver a tomar las riendas. Para quien siente que perdió el rumbo y quiere recuperarlo con claridad.',
  },
  {
    id: 'ignia',
    code: 'IGNIA',
    image: '/assets/ignia.jpg',
    audience: 'Mujeres',
    title: 'Fuego interior, fuerza y renacimiento.',
    description:
      'Una experiencia diseñada específicamente para mujeres que buscan reconectar con su poder, su voz y su versión más libre.',
  },
]

export interface Principle {
  number: string
  title: string
  description: string
}

export const principles: Principle[] = [
  {
    number: '01',
    title: 'Tus límites están más lejos de lo que crees.',
    description:
      'Lo que hoy llamas límite casi siempre es una frontera aprendida, una idea que aceptaste antes de ponerte realmente a prueba.',
  },
  {
    number: '02',
    title: 'El carácter aparece cuando se acaban las excusas.',
    description:
      'Cuando ya no hay comodidad, aplausos ni ganas, descubres quién eres por la forma en que decides seguir avanzando.',
  },
  {
    number: '03',
    title: 'La incomodidad dice la verdad.',
    description:
      'El esfuerzo muestra en unas horas lo que la rutina puede esconder durante años. Ahí aparece lo que realmente traes dentro.',
  },
  {
    number: '04',
    title: 'La fuerza no se descubre pensando. Se descubre avanzando.',
    description:
      'Hay una parte de ti que solo aparece cuando el cuerpo quiere parar, la mente empieza a negociar y aun así das otro paso.',
  },
  {
    number: '05',
    title: 'Built by the hard way.',
    description:
      'Es la marca de quienes dejaron de buscar el camino fácil y eligieron construirse donde otros se detienen.',
  },
]

export const forWhom: string[] = [
  'Jóvenes que necesitan descubrir de qué están hechos.',
  'Padres e hijos que quieren vivir algo que los una de verdad.',
  'Adultos que necesitan reconectar con su fuerza interior.',
  'Personas atravesando una etapa difícil.',
  'Equipos que necesitan confianza, carácter y cohesión.',
  'Hombres y mujeres que quieren probarse a sí mismos.',
  'Personas de 11 a 99 años con disposición a avanzar.',
]

export interface Moment {
  title: string
  description: string
}

export const moments: Moment[] = [
  { title: 'Esfuerzo físico', description: 'Retos adaptados al formato y edad. Diseñados, no improvisados.' },
  { title: 'Resistencia mental', description: 'Pruebas que entrenan lo que pasa cuando quieres rendirte.' },
  { title: 'Confianza', description: 'Dinámicas donde tu palabra y tu presencia importan.' },
  { title: 'Reflexión profunda', description: 'Silencio, escritura y conversaciones reales.' },
  { title: 'Naturaleza', description: 'Montaña, noche, fuego y amanecer como maestros.' },
  { title: 'Ceremonias simbólicas', description: 'Rituales de cierre que marcan un antes y un después.' },
  { title: 'Acompañamiento', description: 'Coaches y facilitadores con criterio y experiencia.' },
  { title: 'Comunidad', description: 'Integración a una red de graduados de por vida.' },
]

export const manifesto: string[] = [
  'Creemos que una persona descubre quién es cuando se queda sin excusas.',
  'Creemos que el miedo no se elimina: se atraviesa.',
  'Creemos que el legado no se hereda: se construye.',
  'Creemos que rendirse también se entrena —por eso entrenamos lo contrario.',
  'Creemos que tus límites están más lejos de lo que crees.',
]

export interface SafetyItem {
  title: string
  description: string
}

export const safetyItems: SafetyItem[] = [
  { title: 'Diseño por edad', description: 'Cada formato se adapta al rango etario y físico de los participantes.' },
  { title: 'Progresión', description: 'Retos diseñados con curva, no improvisados ni gratuitos.' },
  { title: 'Acompañamiento', description: 'Coaches, facilitadores y equipo de soporte presentes en cada etapa.' },
  { title: 'Supervisión', description: 'Protocolos de seguridad, hidratación, descanso y atención médica.' },
]
