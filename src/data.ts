import type { Service, BeforeAfter, Video, GalleryImage, Testimonial, FAQItem } from './types'

export const services: Service[] = [
  {
    icon: 'Stethoscope',
    title: 'Podología Clínica',
    description: 'Diagnóstico y tratamiento de afecciones podológicas con técnicas avanzadas y atención personalizada.',
  },
  {
    icon: 'Scissors',
    title: 'Uñas Encarnadas',
    description: 'Tratamiento quirúrgico y conservador de uñas encarnadas con resultados definitivos.',
  },
  {
    icon: 'Heart',
    title: 'Pie Diabético',
    description: 'Cuidado especializado para pacientes diabéticos, prevención y tratamiento de complicaciones.',
  },
  {
    icon: 'Shield',
    title: 'Tratamientos Preventivos',
    description: 'Evaluación y cuidados preventivos para mantener la salud de tus pies en óptimas condiciones.',
  },
  {
    icon: 'Wand2',
    title: 'Reconstrucción Ungueal',
    description: 'Técnica reconstructiva para uñas dañadas utilizando materiales de última generación.',
  },
  {
    icon: 'UserCheck',
    title: 'Atención Personalizada',
    description: 'Planes de tratamiento individualizados adaptados a las necesidades específicas de cada paciente.',
  },
]

export const beforeAfter: BeforeAfter[] = [
  {
    id: 1,
    before: 'https://images.unsplash.com/photo-1606107557195-0e29a4b5b4aa?w=600&q=80',
    after: 'https://images.unsplash.com/photo-1606107557195-0e29a4b5b4aa?w=600&q=80',
    title: 'Reconstrucción Ungueal',
  },
  {
    id: 2,
    before: 'https://images.unsplash.com/photo-1571019613454-1cb2f99b2d8b?w=600&q=80',
    after: 'https://images.unsplash.com/photo-1571019613454-1cb2f99b2d8b?w=600&q=80',
    title: 'Tratamiento de Uña Encarnada',
  },
  {
    id: 3,
    before: 'https://images.unsplash.com/photo-1576091160550-2173dba999ef?w=600&q=80',
    after: 'https://images.unsplash.com/photo-1576091160550-2173dba999ef?w=600&q=80',
    title: 'Podología Preventiva',
  },
]

export const videos: Video[] = [
  {
    id: 1,
    src: 'https://www.w3schools.com/html/mov_bbb.mp4',
    thumbnail: 'https://images.unsplash.com/photo-1571019613454-1cb2f99b2d8b?w=400&q=80',
    title: 'Procedimiento de Reconstrucción',
  },
  {
    id: 2,
    src: 'https://www.w3schools.com/html/mov_bbb.mp4',
    thumbnail: 'https://images.unsplash.com/photo-1606107557195-0e29a4b5b4aa?w=400&q=80',
    title: 'Tratamiento de Uña Encarnada',
  },
  {
    id: 3,
    src: 'https://www.w3schools.com/html/mov_bbb.mp4',
    thumbnail: 'https://images.unsplash.com/photo-1576091160550-2173dba999ef?w=400&q=80',
    title: 'Cuidado del Pie Diabético',
  },
  {
    id: 4,
    src: 'https://www.w3schools.com/html/mov_bbb.mp4',
    thumbnail: 'https://images.unsplash.com/photo-1615469039081-ab9c8f108b99?w=400&q=80',
    title: 'Consulta Profesional',
  },
]

export const galleryImages: GalleryImage[] = [
  { id: 1, src: 'https://images.unsplash.com/photo-1571019613454-1cb2f99b2d8b?w=600&q=80', alt: 'Consulta podológica', width: 600, height: 800 },
  { id: 2, src: 'https://images.unsplash.com/photo-1606107557195-0e29a4b5b4aa?w=600&q=80', alt: 'Tratamiento especializado', width: 600, height: 600 },
  { id: 3, src: 'https://images.unsplash.com/photo-1576091160550-2173dba999ef?w=600&q=80', alt: 'Equipo profesional', width: 600, height: 700 },
  { id: 4, src: 'https://images.unsplash.com/photo-1615469039081-ab9c8f108b99?w=600&q=80', alt: 'Consultorio moderno', width: 600, height: 500 },
  { id: 5, src: 'https://images.unsplash.com/photo-1551076805-e1869033e561?w=600&q=80', alt: 'Atención personalizada', width: 600, height: 900 },
  { id: 6, src: 'https://images.unsplash.com/photo-1581595219315-a187dd40c322?w=600&q=80', alt: 'Resultado exitoso', width: 600, height: 650 },
  { id: 7, src: 'https://images.unsplash.com/photo-1579684385127-1ef15d508118?w=600&q=80', alt: 'Sala de espera', width: 600, height: 750 },
  { id: 8, src: 'https://images.unsplash.com/photo-1559757175-5700dde675bc?w=600&q=80', alt: 'Equipo médico', width: 600, height: 550 },
]

export const testimonials: Testimonial[] = [
  {
    id: 1,
    name: 'María García',
    comment: 'Excelente atención profesional. Resolvieron mi problema de uña encarnada de forma rápida y sin dolor. Muy recomendados.',
    rating: 5,
  },
  {
    id: 2,
    name: 'Carlos López',
    comment: 'Desde que empecé los tratamientos preventivos, mis pies nunca habían estado tan saludables. Un servicio de primera calidad.',
    rating: 5,
  },
  {
    id: 3,
    name: 'Ana Martínez',
    comment: 'El cuidado para mi pie diabético ha sido excepcional. El equipo es muy profesional y cálido. Agradezco su dedicación.',
    rating: 5,
  },
  {
    id: 4,
    name: 'Roberto Sánchez',
    comment: 'La reconstrucción ungueal superó mis expectativas. Resultados naturales y duraderos. Sin duda el mejor centro de podología.',
    rating: 5,
  },
]

export const faqItems: FAQItem[] = [
  {
    id: 1,
    question: '¿Cuánto dura una consulta de podología?',
    answer: 'Una consulta general tiene una duración aproximada de 30 a 45 minutos, dependiendo del tratamiento a realizar. Para procedimientos específicos como reconstrucción ungueal, puede extenderse hasta 60 minutos.',
  },
  {
    id: 2,
    question: '¿Duele el tratamiento de uña encarnada?',
    answer: 'Aplicamos anestesia local para garantizar que el procedimiento sea indoloro. La recuperación es rápida y con molestias mínimas que se controlan con analgésicos suaves.',
  },
  {
    id: 3,
    question: '¿Con qué frecuencia debo visitar al podólogo?',
    answer: 'Recomendamos una visita anual paraRevisiones de rutina. Sin embargo, si tienes condiciones como diabetes o problemas recurrentes, pueden ser necesarias visitas más frecuentes según tu plan de tratamiento.',
  },
  {
    id: 4,
    question: '¿Atienden obras sociales o prepagas?',
    answer: 'Trabajamos con las principales obras sociales y prepagas. Consúltanos tu cobertura específica y te asesoraremos sobre los beneficios disponibles.',
  },
  {
    id: 5,
    question: '¿Qué debo traer a mi primera consulta?',
    answer: 'Trae tus estudios médicos previos, lista de medicamentos que tomas, y si tienes orden médica o derivación. También es útil traer el calzado que usas frecuentemente.',
  },
  {
    id: 6,
    question: '¿Ofrecen atención a domicilio?',
    answer: 'Sí, contamos con servicio de atención a domicilio para pacientes con movilidad reducida o condiciones especiales que lo requieran. Consulta por disponibilidad en tu zona.',
  },
]
