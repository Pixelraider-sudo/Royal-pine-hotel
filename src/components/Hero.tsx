import { useEffect, useRef } from 'react'
import { motion } from 'framer-motion'
import { RiCalendarLine, RiPhoneLine, RiWhatsappLine, RiStarFill } from 'react-icons/ri'
import { HOTEL } from '../data/hotel'

const PLACEHOLDER_IMG = 'https://images.unsplash.com/photo-1582719478250-c89cae4dc85b?w=1600&q=80'

export default function Hero() {
  const overlayRef = useRef<HTMLDivElement>(null)

  useEffect(() => {
    const onScroll = () => {
      if (overlayRef.current) {
        overlayRef.current.style.transform = `translateY(${window.scrollY * 0.4}px)`
      }
    }
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  const scrollTo = (id: string) => {
    document.getElementById(id)?.scrollIntoView({ behavior: 'smooth' })
  }

  return (
    <section id="hero" className="relative min-h-screen flex items-center overflow-hidden">
      {/* Background */}
      <div
        ref={overlayRef}
        className="absolute inset-0 bg-cover bg-center scale-110"
        style={{ backgroundImage: `url(${PLACEHOLDER_IMG})` }}
      />
      {/* Gradient overlay */}
      <div className="absolute inset-0 bg-gradient-to-b from-pine-950/75 via-pine-950/55 to-pine-950/85" />
      {/* Decorative bottom fade */}
      <div className="absolute bottom-0 left-0 right-0 h-32 bg-gradient-to-t from-cream-50 to-transparent" />

      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 pt-24 pb-32 w-full">
        <div className="max-w-3xl">
          {/* Badge */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.2 }}
            className="inline-flex items-center gap-2 bg-white/10 backdrop-blur-sm border border-white/20 rounded-full px-4 py-1.5 mb-6"
          >
            <div className="flex">
              {[...Array(5)].map((_, i) => (
                <RiStarFill key={i} className={`text-xs ${i < 4 ? 'text-gold-400' : 'text-gold-400/50'}`} />
              ))}
            </div>
            <span className="text-white/90 text-xs font-sans tracking-wide">{HOTEL.rating}/5 · {HOTEL.reviewCount}+ Reviews on Google</span>
          </motion.div>

          {/* Headline */}
          <motion.h1
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.35 }}
            className="text-4xl sm:text-5xl md:text-6xl lg:text-7xl font-serif font-semibold text-white leading-[1.08] mb-4"
          >
            Royal Pine<br />
            <em className="text-gold-300 not-italic">Cottage Hotel</em>
          </motion.h1>

          {/* Sub */}
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.5 }}
            className="text-white/75 text-base sm:text-lg font-sans font-light leading-relaxed mb-8 max-w-xl"
          >
            Experience comfort, convenience, and warm Kenyan hospitality in the peaceful surroundings of Ruiru.
          </motion.p>

          {/* Price callout */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.6 }}
            className="flex items-baseline gap-1 mb-10"
          >
            <span className="text-white/50 text-sm font-sans">From</span>
            <span className="text-gold-300 font-serif text-3xl font-semibold">KSh 2,589</span>
            <span className="text-white/50 text-sm font-sans">/ night</span>
          </motion.div>

          {/* CTAs */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.7 }}
            className="flex flex-wrap gap-3"
          >
            <button
              onClick={() => scrollTo('booking')}
              className="inline-flex items-center gap-2 bg-gold-500 hover:bg-gold-600 text-white px-7 py-4 rounded-full font-medium text-sm tracking-wide transition-all duration-300 hover:shadow-xl hover:-translate-y-1"
            >
              <RiCalendarLine />
              Book Your Stay
            </button>
            <a
              href={`tel:${HOTEL.phoneRaw}`}
              className="inline-flex items-center gap-2 bg-white/10 hover:bg-white/20 text-white border border-white/30 px-7 py-4 rounded-full font-medium text-sm tracking-wide transition-all duration-300 backdrop-blur-sm"
            >
              <RiPhoneLine />
              Call Now
            </a>
            <a
              href={`https://wa.me/${HOTEL.whatsapp}?text=Hello%2C%20I%20would%20like%20to%20book%20a%20room%20at%20Royal%20Pine%20Cottage%20Hotel`}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 bg-green-500 hover:bg-green-600 text-white px-7 py-4 rounded-full font-medium text-sm tracking-wide transition-all duration-300"
            >
              <RiWhatsappLine />
              WhatsApp
            </a>
          </motion.div>

          {/* Info strips */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.9 }}
            className="flex flex-wrap gap-6 mt-10 pt-8 border-t border-white/10"
          >
            {[
              { label: 'Check-in', value: HOTEL.checkIn },
              { label: 'Check-out', value: HOTEL.checkOut },
              { label: 'Location', value: 'Ruiru Sunrise Estate' },
            ].map(item => (
              <div key={item.label}>
                <div className="text-white/40 text-[10px] uppercase tracking-widest font-sans mb-0.5">{item.label}</div>
                <div className="text-white text-sm font-medium font-sans">{item.value}</div>
              </div>
            ))}
          </motion.div>
        </div>
      </div>

      {/* Scroll indicator */}
      <motion.div
        className="absolute bottom-10 left-1/2 -translate-x-1/2"
        animate={{ y: [0, 8, 0] }}
        transition={{ repeat: Infinity, duration: 2 }}
      >
        <div className="w-5 h-8 border-2 border-white/30 rounded-full flex justify-center pt-1.5">
          <div className="w-1 h-2 bg-white/50 rounded-full" />
        </div>
      </motion.div>
    </section>
  )
}
