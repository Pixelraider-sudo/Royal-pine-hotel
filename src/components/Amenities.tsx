import { useRef } from 'react'
import { motion, useInView } from 'framer-motion'
import {
  RiWifiLine, RiCupLine, RiCarLine, RiDropLine,
  RiRestaurantLine, RiFlightTakeoffLine, RiHeartPulseLine,
  RiHeartLine, RiParentLine, RiBellLine,
} from 'react-icons/ri'
import { AMENITIES } from '../data/hotel'

const ICON_MAP: Record<string, React.ElementType> = {
  wifi: RiWifiLine,
  utensils: RiCupLine,
  car: RiCarLine,
  waves: RiDropLine,
  chef: RiRestaurantLine,
  plane: RiFlightTakeoffLine,
  dumbbell: RiHeartPulseLine,
  paw: RiHeartLine,
  baby: RiParentLine,
  bell: RiBellLine,
}

export default function Amenities() {
  const ref = useRef<HTMLElement>(null)
  const inView = useInView(ref, { once: true, margin: '-80px' })

  return (
    <section id="amenities" ref={ref} className="py-24 bg-earth-100/40">
      <div className="max-w-7xl mx-auto px-4 sm:px-6">
        {/* Header */}
        <motion.div
          className="text-center max-w-2xl mx-auto mb-16"
          initial={{ opacity: 0, y: 24 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6 }}
        >
          <div className="text-gold-600 text-xs uppercase tracking-[0.3em] font-sans font-medium mb-3">
            Hotel Amenities
          </div>
          <h2 className="section-title mb-4">
            Everything You Need,<br />All in One Place
          </h2>
          <p className="section-subtitle">
            From high-speed internet to a swimming pool — your stay is complete.
          </p>
        </motion.div>

        {/* Grid */}
        <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-5 gap-4">
          {AMENITIES.map((item, i) => {
            const Icon = ICON_MAP[item.icon] ?? RiBellLine
            return (
              <motion.div
                key={item.title}
                className="group bg-white rounded-2xl p-5 text-center shadow-sm hover:shadow-xl transition-all duration-400 hover:-translate-y-1 border border-cream-200/60 cursor-default"
                initial={{ opacity: 0, y: 30 }}
                animate={inView ? { opacity: 1, y: 0 } : {}}
                transition={{ delay: i * 0.07, duration: 0.5 }}
              >
                <div className="w-11 h-11 rounded-xl bg-pine-50 group-hover:bg-pine-100 flex items-center justify-center mx-auto mb-3 transition-colors duration-300">
                  <Icon className="text-pine-600 text-xl group-hover:text-pine-700 transition-colors" />
                </div>
                <div className="font-sans font-semibold text-pine-900 text-[13px] leading-tight mb-1.5">
                  {item.title}
                </div>
                <div className="text-earth-400 text-[11px] leading-relaxed font-sans hidden sm:block">
                  {item.desc}
                </div>
              </motion.div>
            )
          })}
        </div>
      </div>
    </section>
  )
}
