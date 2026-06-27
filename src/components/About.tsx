import { motion } from 'framer-motion'
import { useInView } from 'framer-motion'
import { useRef } from 'react'
import { RiLeafLine, RiMapPinLine, RiAwardLine } from 'react-icons/ri'

const PLACEHOLDER = 'https://images.unsplash.com/photo-1520250497591-112f2f40a3f4?w=800&q=80'

const HIGHLIGHTS = [
  { icon: RiLeafLine, label: 'Peaceful garden estate setting' },
  { icon: RiMapPinLine, label: 'Minutes from Thika Road & Nairobi' },
  { icon: RiAwardLine, label: '4.2 ★ on Google · 115+ reviews' },
]

export default function About() {
  const ref = useRef<HTMLElement>(null)
  const inView = useInView(ref, { once: true, margin: '-80px' })

  return (
    <section id="about" ref={ref} className="py-24 bg-cream-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6">
        <div className="grid lg:grid-cols-2 gap-12 lg:gap-20 items-center">
          {/* Images */}
          <motion.div
            className="relative"
            initial={{ opacity: 0, x: -40 }}
            animate={inView ? { opacity: 1, x: 0 } : {}}
            transition={{ duration: 0.7 }}
          >
            <div className="relative rounded-3xl overflow-hidden aspect-[4/3] shadow-2xl">
              <img
                src={PLACEHOLDER}
                alt="Royal Pine Cottage Hotel exterior"
                className="w-full h-full object-cover"
                loading="lazy"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-pine-950/30 to-transparent" />
            </div>
            {/* Floating stat card */}
            <motion.div
              className="absolute -bottom-6 -right-4 sm:-right-8 card-glass p-4 sm:p-5 rounded-2xl shadow-xl"
              initial={{ opacity: 0, scale: 0.8 }}
              animate={inView ? { opacity: 1, scale: 1 } : {}}
              transition={{ delay: 0.4, duration: 0.5 }}
            >
              <div className="text-xs text-earth-500 uppercase tracking-widest font-sans mb-1">Starting from</div>
              <div className="font-serif text-2xl text-pine-900 font-semibold">KSh 2,589</div>
              <div className="text-xs text-earth-400 font-sans">per night · incl. breakfast</div>
            </motion.div>
            {/* Decorative green accent */}
            <div className="absolute -top-4 -left-4 w-24 h-24 bg-pine-100 rounded-full -z-10" />
          </motion.div>

          {/* Text */}
          <motion.div
            initial={{ opacity: 0, x: 40 }}
            animate={inView ? { opacity: 1, x: 0 } : {}}
            transition={{ duration: 0.7, delay: 0.1 }}
          >
            <div className="text-gold-600 text-xs uppercase tracking-[0.3em] font-sans font-medium mb-3">
              About Us
            </div>
            <h2 className="section-title mb-6">
              A Peaceful Escape<br />
              <span className="text-gradient-gold">in the Heart of Ruiru</span>
            </h2>
            <p className="text-earth-500 leading-relaxed text-base mb-4 font-sans">
              Nestled in the peaceful Ruiru Sunrise Estate, Royal Pine Cottage Hotel offers guests
              a relaxing stay with comfortable accommodation, modern amenities, delicious breakfast,
              and excellent hospitality.
            </p>
            <p className="text-earth-500 leading-relaxed text-base mb-8 font-sans">
              Whether travelling for business, leisure, or a weekend getaway, guests enjoy a quiet
              environment while remaining close to Ruiru town and Nairobi — the best of both worlds.
            </p>

            <div className="space-y-3 mb-10">
              {HIGHLIGHTS.map((item, i) => (
                <motion.div
                  key={i}
                  className="flex items-center gap-3"
                  initial={{ opacity: 0, x: 20 }}
                  animate={inView ? { opacity: 1, x: 0 } : {}}
                  transition={{ delay: 0.3 + i * 0.1 }}
                >
                  <div className="w-8 h-8 rounded-full bg-pine-100 flex items-center justify-center shrink-0">
                    <item.icon className="text-pine-600 text-sm" />
                  </div>
                  <span className="text-pine-800 text-sm font-sans">{item.label}</span>
                </motion.div>
              ))}
            </div>

            <div className="flex flex-wrap gap-3">
              <button
                onClick={() => document.getElementById('rooms')?.scrollIntoView({ behavior: 'smooth' })}
                className="btn-primary"
              >
                View Rooms
              </button>
              <button
                onClick={() => document.getElementById('booking')?.scrollIntoView({ behavior: 'smooth' })}
                className="btn-outline"
              >
                Book a Stay
              </button>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  )
}
