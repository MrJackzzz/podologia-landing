import { useState, useRef } from 'react'
import { motion } from 'framer-motion'
import { Play } from 'lucide-react'
import { videos } from '../data'

function VideoCard({ video, index }: { video: typeof videos[0]; index: number }) {
  const [isPlaying, setIsPlaying] = useState(false)
  const videoRef = useRef<HTMLVideoElement>(null)

  const handlePlay = () => {
    if (videoRef.current) {
      videoRef.current.play()
      setIsPlaying(true)
    }
  }

  const handlePause = () => {
    if (videoRef.current) {
      videoRef.current.pause()
      setIsPlaying(false)
    }
  }

  return (
    <motion.div
      initial={{ opacity: 0, y: 30 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ duration: 0.5, delay: index * 0.1 }}
      className="group relative aspect-[9/16] rounded-2xl overflow-hidden bg-gray-100 cursor-pointer"
      onMouseEnter={handlePlay}
      onMouseLeave={handlePause}
    >
      <video
        ref={videoRef}
        src={video.src}
        poster={video.thumbnail}
        className="w-full h-full object-cover"
        loop
        muted
        playsInline
        preload="none"
        aria-label={video.title}
      />
      {!isPlaying && (
        <div className="absolute inset-0 flex items-center justify-center bg-black/20 group-hover:bg-black/10 transition-colors duration-300">
          <div className="w-14 h-14 rounded-full bg-white/90 flex items-center justify-center shadow-lg group-hover:scale-110 transition-transform duration-300">
            <Play className="w-6 h-6 text-primary ml-0.5" fill="currentColor" />
          </div>
        </div>
      )}
      <div className="absolute bottom-0 left-0 right-0 p-4 bg-gradient-to-t from-black/60 to-transparent">
        <h3 className="text-white font-semibold text-sm">{video.title}</h3>
      </div>
    </motion.div>
  )
}

export default function VideoShowcase() {
  return (
    <section id="videos" className="section-padding bg-light">
      <div className="section-container">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-center mb-16"
        >
          <span className="text-sm font-semibold text-primary uppercase tracking-widest">Video Showcase</span>
          <h2 className="section-title mt-3">Procedimientos en Acción</h2>
          <p className="section-subtitle">
            Mira de cerca nuestros procedimientos y la calidad de atención que ofrecemos.
          </p>
        </motion.div>

        <div className="grid grid-cols-2 md:grid-cols-4 gap-4 md:gap-6">
          {videos.map((video, index) => (
            <VideoCard key={video.id} video={video} index={index} />
          ))}
        </div>
      </div>
    </section>
  )
}
