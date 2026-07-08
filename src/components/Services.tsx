import { motion } from 'framer-motion'
import { Stethoscope, Scissors, Heart, Shield, Wand2, UserCheck } from 'lucide-react'
import { services } from '../data'
import type { Service } from '../types'

const iconMap: Record<string, React.ElementType> = {
  Stethoscope, Scissors, Heart, Shield, Wand2, UserCheck,
}

function ServiceCard({ service, index }: { service: Service; index: number }) {
  const Icon = iconMap[service.icon]

  return (
    <motion.article
      initial={{ opacity: 0, y: 40 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: '-50px' }}
      transition={{ duration: 0.5, delay: index * 0.1 }}
      className="group relative bg-white border border-gray-100 rounded-2xl p-6 md:p-8 transition-all duration-300 hover:border-primary/20 hover:shadow-xl hover:shadow-primary/5 hover:-translate-y-1"
    >
      <div className="w-12 h-12 rounded-xl bg-soft flex items-center justify-center mb-5 group-hover:bg-primary/10 transition-colors duration-300">
        {Icon && <Icon className="w-6 h-6 text-primary" />}
      </div>
      <h3 className="text-lg md:text-xl font-bold text-dark mb-3">{service.title}</h3>
      <p className="text-gray text-sm md:text-base leading-relaxed">{service.description}</p>
    </motion.article>
  )
}

export default function Services() {
  return (
    <section id="servicios" className="section-padding bg-light">
      <div className="section-container">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-center mb-16"
        >
          <span className="text-sm font-semibold text-primary uppercase tracking-widest">Nuestros Servicios</span>
          <h2 className="section-title mt-3">Cuidado Integral para tus Pies</h2>
          <p className="section-subtitle">
            Ofrecemos tratamientos avanzados con la más alta calidad profesional para cada necesidad.
          </p>
        </motion.div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6 md:gap-8">
          {services.map((service, index) => (
            <ServiceCard key={service.title} service={service} index={index} />
          ))}
        </div>
      </div>
    </section>
  )
}
