import { useRef } from 'react'
import { motion, useInView } from 'framer-motion'
import { RiCheckLine, RiCalendarLine } from 'react-icons/ri'
import { ROOMS, HOTEL } from '../data/hotel'

// Placeholder images per room type (will be replaced with actual hotel images)
const PLACEHOLDERS: Record<string, string> = {
  standard: 'https://images.unsplash.com/photo-1631049307264-da0ec9d70304?w=800&q=80',
  deluxe: 'https://images.unsplash.com/photo-1618773928121-c32242e63f39?w=800&q=80',
  executive: 'https://images.unsplash.com/photo-1566665797739-1674de7a421a?w=800&q=80',
  family: 'https://images.unsplash.com/photo-1545324418-cc1a3fa10c00?w=800&q=80',
}

const BADGE_COLORS: Record<string, string> = {
  'Best Value': 'bg-pine-600 text-white',
  'Popular': 'bg-gold-500 text-white',
  'Premium': 'bg-earth-500 text-white',
  'Family Pick': 'bg-pine-400 text-white',
}

export default function Rooms() {
  const ref = useRef<HTMLElement>(null)
  const inView = useInView(ref, { once: true, margin: '-80px' })

  const scrollToBooking = () => {
    document.getElementById('booking')?.scrollIntoView({ behavior: 'smooth' })
  }

  return (
    <section id="rooms" ref={ref} className="py-24 bg-cream-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6">
        {/* Header */}
        <motion.div
          className="text-center max-w-2xl mx-auto mb-16"
          initial={{ opacity: 0, y: 24 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6 }}
        >
          <div className="text-gold-600 text-xs uppercase tracking-[0.3em] font-sans font-medium mb-3">
            Accommodation
          </div>
          <h2 className="section-title mb-4">
            Choose Your<br />
            <span className="text-gradient">Perfect Room</span>
          </h2>
          <p className="section-subtitle">
            Each room is thoughtfully designed for comfort, whether you're here for a night or a week.
          </p>
        </motion.div>

        {/* Room Cards */}
        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {ROOMS.map((room, i) => (
            <motion.div
              key={room.id}
              className="group bg-white rounded-3xl overflow-hidden shadow-md hover:shadow-2xl transition-all duration-500 hover:-translate-y-1.5 flex flex-col"
              initial={{ opacity: 0, y: 40 }}
              animate={inView ? { opacity: 1, y: 0 } : {}}
              transition={{ delay: i * 0.1, duration: 0.6 }}
            >
              {/* Image */}
              <div className="relative overflow-hidden aspect-[4/3]">
                <img
                  src={PLACEHOLDERS[room.id] ?? PLACEHOLDERS.standard}
                  alt={room.name}
                  className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-108"
                  loading="lazy"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-pine-950/40 to-transparent" />
                {/* Badge */}
                <span className={`absolute top-3 left-3 text-[10px] font-semibold uppercase tracking-widest px-2.5 py-1 rounded-full ${BADGE_COLORS[room.badge] ?? 'bg-pine-600 text-white'}`}>
                  {room.badge}
                </span>
              </div>

              {/* Content */}
              <div className="p-5 flex flex-col flex-1">
                <h3 className="font-serif text-lg font-semibold text-pine-900 mb-2">{room.name}</h3>
                <p className="text-earth-500 text-xs leading-relaxed font-sans mb-4 flex-1">{room.desc}</p>

                {/* Features */}
                <div className="flex flex-wrap gap-1.5 mb-5">
                  {room.features.map(f => (
                    <span key={f} className="inline-flex items-center gap-1 bg-pine-50 text-pine-700 text-[10px] font-sans px-2 py-0.5 rounded-full">
                      <RiCheckLine className="text-pine-500" size={10} /> {f}
                    </span>
                  ))}
                </div>

                {/* Price + CTA */}
                <div className="flex items-center justify-between border-t border-cream-200 pt-4">
                  <div>
                    <div className="text-[10px] text-earth-400 uppercase tracking-widest font-sans">From</div>
                    <div className="font-serif text-xl font-semibold text-pine-900">
                      {HOTEL.currency} {room.price.toLocaleString()}
                      <span className="text-earth-400 text-xs font-sans font-normal">/night</span>
                    </div>
                  </div>
                  <button
                    onClick={scrollToBooking}
                    className="inline-flex items-center gap-1.5 bg-pine-600 hover:bg-pine-700 text-white text-xs font-medium px-4 py-2.5 rounded-full transition-all duration-300 hover:shadow-md"
                  >
                    <RiCalendarLine size={13} />
                    Book
                  </button>
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  )
}
