export interface Service {
  icon: string
  title: string
  description: string
}

export interface BeforeAfter {
  id: number
  before: string
  after: string
  title: string
}

export interface Video {
  id: number
  type: 'youtube' | 'upload'
  src: string
  thumbnail: string
  title: string
}

export interface GalleryImage {
  id: number
  src: string
  alt: string
}

export interface Testimonial {
  id: number
  name: string
  comment: string
  rating: number
  avatar?: string
}

export interface FAQItem {
  id: number
  question: string
  answer: string
}
