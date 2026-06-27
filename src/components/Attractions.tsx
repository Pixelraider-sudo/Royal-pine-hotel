import { useRef } from 'react'
import { motion, useInView } from 'framer-motion'
import {
  RiBuildingLine, RiGraduationCapLine, RiRoadMapLine,
  RiShoppingBagLine, RiTrophyLine, RiFlightTakeoffLine,
} from 'react-icons/ri'
import { ATTRACTIONS } from '../data/hotel'

const ICON_MAP: Record<string, React.ElementType> = {
  building: RiBuildingLine,
  graduation: RiGraduationCapLine,
  road: RiRoadMapLine,
  shopping: RiShoppingBagLine,
  trophy: RiTrophyLine,
  plane: RiFlightTakeoffLine,
}

export default function Attractions() {
  const ref = useRef<HTMLElement>(null)
  const inView = useInView(ref, { once: true, margin: '-80px' })

  return (
    <section id="attractions" ref={ref} className="py-24 bg-earth-100/30">
      <div className="max-w-7xl mx-auto px-4 sm:px-6">
        {/* Header */}
        <motion.div
          className="text-center max-w-2xl mx-auto mb-16"
          initial={{ opacity: 0, y: 24 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6 }}
        >
          <div className="text-gold-600 text-xs uppercase tracking-[0.3em] font-sans font-medium mb-3">
            Nearby Attractions
          </div>
          <h2 className="section-title mb-4">
            Explore What's<br />
            <span className="text-gradient">Around You</span>
          </h2>
          <p className="section-subtitle">
            Ruiru Sunrise Estate puts you minutes from everything worth seeing.
          </p>
        </motion.div>

        {/* Cards */}
        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-5">
          {ATTRACTIONS.map((item, i) => {
            const Icon = ICON_MAP[item.icon] ?? RiBuildingLine
            return (
              <motion.div
                key={item.name}
                className="group flex items-start gap-4 bg-white rounded-2xl p-5 shadow-sm hover:shadow-lg transition-all duration-400 hover:-translate-y-0.5 border border-cream-200"
                initial={{ opacity: 0, y: 30 }}
                animate={inView ? { opacity: 1, y: 0 } : {}}
                transition={{ delay: i * 0.08, duration: 0.5 }}
              >
                <div className="w-12 h-12 rounded-xl bg-pine-50 group-hover:bg-pine-100 flex items-center justify-center shrink-0 transition-colors duration-300">
                  <Icon className="text-pine-600 text-xl" />
                </div>
                <div className="flex-1 min-w-0">
                  <div className="flex items-start justify-between gap-2 mb-1">
                    <h3 className="font-sans font-semibold text-pine-900 text-sm leading-tight">{item.name}</h3>
                    <span className="shrink-0 text-[10px] font-sans bg-gold-50 text-gold-700 px-2 py-0.5 rounded-full border border-gold-200">
                      {item.distance}
                    </span>
                  </div>
                  <p className="text-earth-500 text-xs font-sans leading-relaxed">{item.desc}</p>
                </div>
              </motion.div>
            )
          })}
        </div>
      </div>
    </section>
  )
}
