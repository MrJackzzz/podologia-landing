import { motion } from 'framer-motion'
import { MessageCircle, MapPin, Clock } from 'lucide-react'

const contactInfo = [
  {
    icon: MessageCircle,
    label: 'WhatsApp',
    value: '+54 9 11 2345-6789',
    href: 'https://wa.me/5491123456789',
    target: '_blank',
  },
  {
    icon: MapPin,
    label: 'Dirección',
    value: 'Consultar por WhatsApp',
    href: 'https://wa.me/5491123456789',
    target: '_blank',
  },
  {
    icon: Clock,
    label: 'Horarios',
    value: 'Lun a Vie: 9:00 - 19:00 | Sáb: 9:00 - 13:00',
  },
  {
    icon: 'Instagram',
    label: 'Instagram',
    value: '@silviamendoza.pies',
    href: 'https://instagram.com',
    target: '_blank',
  },
]

function ContactIcon({ icon }: { icon: typeof contactInfo[0]['icon'] }) {
  if (icon === 'Instagram') {
    return (
      <svg className="w-5 h-5 text-primary" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
        <rect x="2" y="2" width="20" height="20" rx="5" ry="5"/>
        <path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z"/>
        <line x1="17.5" y1="6.5" x2="17.51" y2="6.5"/>
      </svg>
    )
  }
  const IconComponent = icon
  return <IconComponent className="w-5 h-5 text-primary" />
}

function ContactCard({ item, index }: { item: typeof contactInfo[0]; index: number }) {
  const content = (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ duration: 0.4, delay: index * 0.1 }}
      className="flex items-start gap-4 p-5 rounded-xl bg-light hover:bg-soft transition-colors duration-300"
    >
      <div className="w-10 h-10 rounded-lg bg-primary/10 flex items-center justify-center shrink-0">
        <ContactIcon icon={item.icon} />
      </div>
      <div>
        <p className="text-xs text-gray uppercase tracking-wider font-medium">{item.label}</p>
        <p className="text-sm md:text-base font-semibold text-dark mt-0.5">{item.value}</p>
      </div>
    </motion.div>
  )

  if (item.href) {
    return (
      <a href={item.href} target={item.target} rel="noopener noreferrer">
        {content}
      </a>
    )
  }
  return content
}

export default function Contact() {
  return (
    <section id="contacto" className="section-padding bg-white">
      <div className="section-container">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-center mb-16"
        >
          <span className="text-sm font-semibold text-primary uppercase tracking-widest">Contacto</span>
          <h2 className="section-title mt-3">Hablemos, Agenda tu Turno</h2>
          <p className="section-subtitle">
            Consultame por WhatsApp sin compromiso. Te respondo personalmente y coordinamos el día que mejor te quede.
          </p>
        </motion.div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 lg:gap-12 items-start">
          <div className="space-y-4">
            {contactInfo.map((item, index) => (
              <ContactCard key={item.label} item={item} index={index} />
            ))}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.4, delay: 0.4 }}
              className="mt-6"
            >
              <a
                href="https://wa.me/5491123456789"
                target="_blank"
                rel="noopener noreferrer"
                className="btn-primary w-full justify-center"
              >
                <MessageCircle size={20} />
                Consultar por WhatsApp
              </a>
            </motion.div>
          </div>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5, delay: 0.3 }}
            className="w-full h-[300px] md:h-[400px] rounded-2xl overflow-hidden shadow-lg"
          >
            <iframe
              src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3284.016887889448!2d-58.38375908477037!3d-34.60373888045945!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x4aa9f0a6da5edb%3A0x11bead4e234e558b!2sObelisco!5e0!3m2!1ses-419!2sar!4v1690000000000"
              width="100%"
              height="100%"
              style={{ border: 0 }}
              allowFullScreen
              loading="lazy"
              referrerPolicy="no-referrer-when-downgrade"
              title="Ubicación"
              aria-label="Mapa de ubicación"
            />
          </motion.div>
        </div>
      </div>
    </section>
  )
}