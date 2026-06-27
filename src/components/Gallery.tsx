import { useRef, useState } from 'react'
import { motion, useInView, AnimatePresence } from 'framer-motion'
import { RiCloseLine, RiArrowLeftSLine, RiArrowRightSLine, RiZoomInLine } from 'react-icons/ri'

// Placeholder images — replace with actual hotel images at /images/gallery-N.jpg
const GALLERY = [
  { src: 'https://images.unsplash.com/photo-1582719478250-c89cae4dc85b?w=800&q=80', alt: 'Hotel exterior' },
  { src: 'https://images.unsplash.com/photo-1631049307264-da0ec9d70304?w=800&q=80', alt: 'Standard room' },
  { src: 'https://images.unsplash.com/photo-1596178065887-1198b6148b2b?w=800&q=80', alt: 'Restaurant dining area' },
  { src: 'https://images.unsplash.com/photo-1571896349842-33c89424de2d?w=800&q=80', alt: 'Swimming pool' },
  { src: 'https://images.unsplash.com/photo-1618773928121-c32242e63f39?w=800&q=80', alt: 'Deluxe room' },
  { src: 'https://images.unsplash.com/photo-1566073771259-6a8506099945?w=800&q=80', alt: 'Hotel lobby' },
  { src: 'https://images.unsplash.com/photo-1520250497591-112f2f40a3f4?w=800&q=80', alt: 'Garden view' },
  { src: 'https://images.unsplash.com/photo-1545324418-cc1a3fa10c00?w=800&q=80', alt: 'Family suite' },
  { src: 'https://images.unsplash.com/photo-1559599238-308793637427?w=800&q=80', alt: 'Breakfast spread' },
]

export default function Gallery() {
  const ref = useRef<HTMLElement>(null)
  const inView = useInView(ref, { once: true, margin: '-80px' })
  const [lightbox, setLightbox] = useState<number | null>(null)

  const prev = () => setLightbox(i => i !== null ? (i - 1 + GALLERY.length) % GALLERY.length : null)
  const next = () => setLightbox(i => i !== null ? (i + 1) % GALLERY.length : null)

  return (
    <section id="gallery" ref={ref} className="py-24 bg-pine-950">
      <div className="max-w-7xl mx-auto px-4 sm:px-6">
        {/* Header */}
        <motion.div
          className="text-center max-w-2xl mx-auto mb-14"
          initial={{ opacity: 0, y: 24 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6 }}
        >
          <div className="text-gold-500 text-xs uppercase tracking-[0.3em] font-sans font-medium mb-3">
            Photo Gallery
          </div>
          <h2 className="text-3xl md:text-4xl lg:text-5xl font-serif font-semibold text-white leading-tight mb-4">
            See Royal Pine<br />
            <span className="text-gold-400">Come Alive</span>
          </h2>
          <p className="text-pine-300 text-base font-sans font-light">
            A glimpse into the spaces, nature, and warmth that await you.
          </p>
        </motion.div>

        {/* Masonry Grid */}
        <div className="columns-2 sm:columns-3 lg:columns-4 gap-3 space-y-3">
          {GALLERY.map((img, i) => (
            <motion.div
              key={i}
              className="break-inside-avoid cursor-pointer group relative rounded-xl overflow-hidden"
              initial={{ opacity: 0, scale: 0.95 }}
              animate={inView ? { opacity: 1, scale: 1 } : {}}
              transition={{ delay: i * 0.06, duration: 0.5 }}
              onClick={() => setLightbox(i)}
            >
              <img
                src={img.src}
                alt={img.alt}
                className="w-full object-cover transition-transform duration-500 group-hover:scale-105"
                loading="lazy"
              />
              <div className="absolute inset-0 bg-pine-950/0 group-hover:bg-pine-950/40 transition-all duration-300 flex items-center justify-center">
                <RiZoomInLine className="text-white text-2xl opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
              </div>
            </motion.div>
          ))}
        </div>
      </div>

      {/* Lightbox */}
      <AnimatePresence>
        {lightbox !== null && (
          <motion.div
            className="fixed inset-0 z-50 bg-pine-950/95 backdrop-blur-lg flex items-center justify-center p-4"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setLightbox(null)}
          >
            <motion.div
              className="relative max-w-4xl w-full"
              initial={{ scale: 0.9 }}
              animate={{ scale: 1 }}
              exit={{ scale: 0.9 }}
              onClick={e => e.stopPropagation()}
            >
              <img
                src={GALLERY[lightbox].src.replace('w=800', 'w=1400')}
                alt={GALLERY[lightbox].alt}
                className="w-full max-h-[80vh] object-contain rounded-2xl shadow-2xl"
              />
              {/* Caption */}
              <div className="text-center text-white/60 text-sm font-sans mt-3">
                {GALLERY[lightbox].alt} · {lightbox + 1} / {GALLERY.length}
              </div>

              {/* Controls */}
              <button
                onClick={() => setLightbox(null)}
                className="absolute top-3 right-3 w-10 h-10 bg-white/10 hover:bg-white/20 text-white rounded-full flex items-center justify-center transition-colors"
              >
                <RiCloseLine size={20} />
              </button>
              <button
                onClick={prev}
                className="absolute left-3 top-1/2 -translate-y-1/2 w-10 h-10 bg-white/10 hover:bg-white/20 text-white rounded-full flex items-center justify-center transition-colors"
              >
                <RiArrowLeftSLine size={22} />
              </button>
              <button
                onClick={next}
                className="absolute right-3 top-1/2 -translate-y-1/2 w-10 h-10 bg-white/10 hover:bg-white/20 text-white rounded-full flex items-center justify-center transition-colors"
              >
                <RiArrowRightSLine size={22} />
              </button>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  )
}
