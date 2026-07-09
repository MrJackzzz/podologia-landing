import type { Service, BeforeAfter, Video, GalleryImage, Testimonial, FAQItem } from './types'

export const services: Service[] = [
  {
    icon: 'Sparkles',
    title: 'Higiene y Limpieza',
    description: 'Limpieza profunda de uñas y pies. Eliminación de impurezas y cuidado minucioso para mantener tus pies frescos y saludables.',
  },
  {
    icon: 'Scissors',
    title: 'Corte y Mantenimiento de Uñas',
    description: 'Corte correcto y prolijo de uñas, con la técnica adecuada para evitar molestias y mantener una forma natural y saludable.',
  },
  {
    icon: 'Droplets',
    title: 'Cuidado de Durezas',
    description: 'Reducción cuidadosa de durezas y callosidades, aliviando la presión y mejorando la comodidad al caminar.',
  },
  {
    icon: 'Feather',
    title: 'Limpieza de Talones',
    description: 'Tratamiento suave para talones agrietados y resecos, recuperando la suavidad y evitando molestias.',
  },
  {
    icon: 'HeartHandshake',
    title: 'Alivio de Molestias Comunes',
    description: 'Atención para uñas encarnadas simples y otras molestias cotidianas. Si el caso requiere atención médica, te orientamos con el profesional adecuado.',
  },
  {
    icon: 'User',
    title: 'Atención Personalizada',
    description: 'Seguimiento periódico adaptado a tus necesidades. Un trato cercano y dedicado para que tus pies reciban el cuidado que merecen.',
  },
]

export const beforeAfter: BeforeAfter[] = [
  {
    id: 1,
    before: 'https://images.unsplash.com/photo-1606107557195-0e29a4b5b4aa?w=600&q=80&fm=webp',
    after: 'https://images.unsplash.com/photo-1606107557195-0e29a4b5b4aa?w=600&q=80&fm=webp',
    title: 'Limpieza y Cuidado de Uñas',
  },
  {
    id: 2,
    before: 'https://images.unsplash.com/photo-1571019613454-1cb2f99b2d8b?w=600&q=80&fm=webp',
    after: 'https://images.unsplash.com/photo-1571019613454-1cb2f99b2d8b?w=600&q=80&fm=webp',
    title: 'Higiene de Pies',
  },
  {
    id: 3,
    before: 'https://images.unsplash.com/photo-1576091160550-2173dba999ef?w=600&q=80&fm=webp',
    after: 'https://images.unsplash.com/photo-1576091160550-2173dba999ef?w=600&q=80&fm=webp',
    title: 'Mantenimiento Periódico',
  },
]

export const videos: Video[] = [
  {
    id: 1,
    type: 'youtube',
    src: 'dQw4w9WgXcQ',
    thumbnail: '',
    title: 'Cuidado de Uñas',
  },
  {
    id: 2,
    type: 'youtube',
    src: 'dQw4w9WgXcQ',
    thumbnail: '',
    title: 'Higiene Profesional',
  },
  {
    id: 3,
    type: 'youtube',
    src: 'dQw4w9WgXcQ',
    thumbnail: '',
    title: 'Mantenimiento de Pies',
  },
  {
    id: 4,
    type: 'youtube',
    src: 'dQw4w9WgXcQ',
    thumbnail: '',
    title: 'Atención Personalizada',
  },
]

export const galleryImages: GalleryImage[] = [
  { id: 1, src: 'https://images.unsplash.com/photo-1571019613454-1cb2f99b2d8b?w=600&q=80&fm=webp', alt: 'Limpieza de uñas' },
  { id: 2, src: 'https://images.unsplash.com/photo-1606107557195-0e29a4b5b4aa?w=600&q=80&fm=webp', alt: 'Higiene de pies' },
  { id: 3, src: 'https://images.unsplash.com/photo-1576091160550-2173dba999ef?w=600&q=80&fm=webp', alt: 'Cuidado de durezas' },
  { id: 4, src: 'https://images.unsplash.com/photo-1615469039081-ab9c8f108b99?w=600&q=80&fm=webp', alt: 'Talones hidratados' },
  { id: 5, src: 'https://images.unsplash.com/photo-1551076805-e1869033e561?w=600&q=80&fm=webp', alt: 'Atención personalizada' },
  { id: 6, src: 'https://images.unsplash.com/photo-1581595219315-a187dd40c322?w=600&q=80&fm=webp', alt: 'Resultado de mantenimiento' },
  { id: 7, src: 'https://images.unsplash.com/photo-1579684385127-1ef15d508118?w=600&q=80&fm=webp', alt: 'Cuidado profesional' },
  { id: 8, src: 'https://images.unsplash.com/photo-1559757175-5700dde675bc?w=600&q=80&fm=webp', alt: 'Bienestar y confort' },
]

export const testimonials: Testimonial[] = [
  {
    id: 1,
    name: 'María García',
    comment: 'Silvia es muy cuidadosa y atenta. Mis pies quedaron impecables y me sentí súper cómoda durante toda la atención. Muy recomendable.',
    rating: 5,
  },
  {
    id: 2,
    name: 'Carlos López',
    comment: 'Desde que voy con Silvia, el mantenimiento de mis pies es constante y los resultados se notan. La higiene y la prolijidad son excelentes.',
    rating: 5,
  },
  {
    id: 3,
    name: 'Ana Martínez',
    comment: 'Me encanta la atención de Silvia. Es paciente, amable y realmente se nota que le pone dedicación a su trabajo. Súper conforme.',
    rating: 5,
  },
  {
    id: 4,
    name: 'Roberto Sánchez',
    comment: 'Tenía los talones muy resecos y después de unas sesiones con Silvia noté una gran mejora. Muy agradecido por su atención y calidez.',
    rating: 5,
  },
]

export const faqItems: FAQItem[] = [
  {
    id: 1,
    question: '¿Cómo solicito un turno?',
    answer: 'Podés pedir tu turno directamente por WhatsApp al 11 2345-6789. Te consulto horarios disponibles y coordinamos el día que mejor te quede. Es rápido y sin complicaciones.',
  },
  {
    id: 2,
    question: '¿Qué servicios realizás exactamente?',
    answer: 'Me dedico al cuidado, higiene y mantenimiento de los pies. Esto incluye limpieza profunda de uñas, corte correcto, reducción de durezas, limpieza de talones agrietados y alivio de molestias comunes como uñas encarnadas simples. Si surge algo que requiere atención médica, te lo indico y te oriento con el profesional correspondiente.',
  },
  {
    id: 3,
    question: '¿Cada cuánto tiempo se recomienda el mantenimiento?',
    answer: 'Depende de cada persona y sus necesidades. Por lo general, recomiendo venir cada 30 a 45 días para mantener los pies en buen estado. En la primera visita evaluamos juntos la frecuencia ideal para vos.',
  },
  {
    id: 4,
    question: '¿Qué pasa si mi problema requiere atención médica?',
    answer: 'Si durante la atención identifico algo que escapa a mi alcance (como una infección, una uña encarnada compleja o una condición que necesita evaluación médica), te lo voy a decir con total honestidad y te voy a recomendar consultar con el profesional de salud indicado. Lo más importante es tu bienestar.',
  },
  {
    id: 5,
    question: '¿Cómo es la atención?',
    answer: 'La atención es totalmente personalizada, tranquila y sin apuros. Me gusta que cada persona se sienta cómoda y confiada. Trabajo con higiene, prolijidad y mucho cuidado en cada detalle.',
  },
  {
    id: 6,
    question: '¿Atendés a domicilio?',
    answer: 'Sí, ofrezco atención a domicilio para quienes no puedan trasladarse. Consultame por WhatsApp y coordinamos según la zona.',
  },
]