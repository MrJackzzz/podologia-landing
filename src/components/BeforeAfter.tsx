import { useState, useRef, useCallback, useEffect } from 'react'
import { motion } from 'framer-motion'
import { beforeAfter } from '../data'

function ComparisonSlider({ image, index }: { image: typeof beforeAfter[0]; index: number }) {
  const containerRef = useRef<HTMLDivElement>(null)
  const [sliderPos, setSliderPos] = useState(50)
  const [isDragging, setIsDragging] = useState(false)

  const updatePosition = useCallback((clientX: number) => {
    const el = containerRef.current
    if (!el) return
    const rect = el.getBoundingClientRect()
    const x = Math.max(0, Math.min(clientX - rect.left, rect.width))
    setSliderPos((x / rect.width) * 100)
  }, [])

  const handleMouseDown = () => setIsDragging(true)
  const handleMouseUp = useCallback(() => setIsDragging(false), [])
  const handleMouseMove = useCallback((e: MouseEvent) => { if (isDragging) updatePosition(e.clientX) }, [isDragging, updatePosition])

  const handleTouchMove = useCallback((e: TouchEvent) => {
    if (isDragging) updatePosition(e.touches[0].clientX)
  }, [isDragging, updatePosition])

  useEffect(() => {
    window.addEventListener('mouseup', handleMouseUp)
    window.addEventListener('mousemove', handleMouseMove)
    window.addEventListener('touchmove', handleTouchMove)
    window.addEventListener('touchend', handleMouseUp)
    return () => {
      window.removeEventListener('mouseup', handleMouseUp)
      window.removeEventListener('mousemove', handleMouseMove)
      window.removeEventListener('touchmove', handleTouchMove)
      window.removeEventListener('touchend', handleMouseUp)
    }
  }, [handleMouseUp, handleMouseMove, handleTouchMove])

  return (
    <motion.div
      initial={{ opacity: 0, y: 30 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ duration: 0.6, delay: index * 0.2 }}
    >
      <div
        ref={containerRef}
        className="relative w-full aspect-[4/3] rounded-2xl overflow-hidden cursor-ew-reselect group select-none"
        onMouseDown={handleMouseDown}
        onTouchStart={() => setIsDragging(true)}
        role="slider"
        aria-label={`Comparación antes y después de ${image.title}`}
        aria-valuenow={Math.round(sliderPos)}
        tabIndex={0}
        onKeyDown={(e) => {
          if (e.key === 'ArrowRight') setSliderPos(p => Math.min(100, p + 5))
          if (e.key === 'ArrowLeft') setSliderPos(p => Math.max(0, p - 5))
        }}
      >
        <img
          src={image.before}
          alt={`Antes - ${image.title}`}
          className="absolute inset-0 w-full h-full object-cover"
          loading="lazy"
        />
        <div
          className="absolute inset-0 overflow-hidden"
          style={{ width: `${sliderPos}%` }}
        >
          <img
            src={image.after}
            alt={`Después - ${image.title}`}
            className="absolute top-0 left-0 w-full h-full object-cover"
            loading="lazy"
          />
        </div>
        <div
          className="absolute top-0 bottom-0 w-1 bg-white shadow-lg"
          style={{ left: `${sliderPos}%`, transform: 'translateX(-50%)' }}
        >
          <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-10 h-10 rounded-full bg-white shadow-lg flex items-center justify-center text-sm font-bold text-dark">
            ⟷
          </div>
        </div>
        <div className="absolute bottom-3 left-3 bg-black/50 text-white text-xs px-2 py-1 rounded-full">Antes</div>
        <div className="absolute bottom-3 right-3 bg-primary/80 text-white text-xs px-2 py-1 rounded-full">Después</div>
      </div>
      <h3 className="mt-4 text-center font-semibold text-dark">{image.title}</h3>
    </motion.div>
  )
}

export default function BeforeAfter() {
  return (
    <section id="resultados" className="section-padding bg-white">
      <div className="section-container">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-center mb-16"
        >
          <span className="text-sm font-semibold text-primary uppercase tracking-widest">Resultados Reales</span>
          <h2 className="section-title mt-3">Antes y Después</h2>
          <p className="section-subtitle">
            Resultados comprobables de nuestros tratamientos. La calidad de nuestro trabajo habla por sí sola.
          </p>
        </motion.div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {beforeAfter.map((item, index) => (
            <ComparisonSlider key={item.id} image={item} index={index} />
          ))}
        </div>
      </div>
    </section>
  )
}
