import { motion } from 'framer-motion'
import { Star, Quote } from 'lucide-react'
import { testimonials } from '../data'

function TestimonialCard({ testimonial, index }: { testimonial: typeof testimonials[0]; index: number }) {
  return (
    <motion.article
      initial={{ opacity: 0, y: 30 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ duration: 0.5, delay: index * 0.15 }}
      className="relative bg-white border border-gray-100 rounded-2xl p-6 md:p-8"
    >
      <Quote className="w-8 h-8 text-primary/20 absolute top-6 right-6" />
      <div className="flex gap-1 mb-4">
        {Array.from({ length: 5 }).map((_, i) => (
          <Star
            key={i}
            size={16}
            className={i < testimonial.rating ? 'text-yellow-400 fill-yellow-400' : 'text-gray-200'}
          />
        ))}
      </div>
      <p className="text-gray text-sm md:text-base leading-relaxed mb-6">&ldquo;{testimonial.comment}&rdquo;</p>
      <div className="flex items-center gap-3">
        <div className="w-10 h-10 rounded-full bg-primary/10 flex items-center justify-center text-primary font-semibold text-sm">
          {testimonial.name.charAt(0)}
        </div>
        <div>
          <p className="font-semibold text-dark text-sm">{testimonial.name}</p>
          <p className="text-xs text-gray">Paciente verificada</p>
        </div>
      </div>
    </motion.article>
  )
}

export default function Testimonials() {
  return (
    <section id="testimonios" className="section-padding bg-light">
      <div className="section-container">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-center mb-16"
        >
          <span className="text-sm font-semibold text-primary uppercase tracking-widest">Testimonios</span>
          <h2 className="section-title mt-3">Lo Que Dicen Nuestros Pacientes</h2>
          <p className="section-subtitle">
            La satisfacción de nuestros pacientes es nuestro mejor respaldo.
          </p>
        </motion.div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          {testimonials.map((testimonial, index) => (
            <TestimonialCard key={testimonial.id} testimonial={testimonial} index={index} />
          ))}
        </div>
      </div>
    </section>
  )
}
