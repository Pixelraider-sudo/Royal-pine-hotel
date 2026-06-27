import { useRef } from 'react'
import { motion, useInView } from 'framer-motion'
import {
  RiLeafLine, RiVipDiamondLine, RiHeartLine, RiShieldLine,
  RiBriefcaseLine, RiMapPinLine, RiWifiLine, RiRestaurantLine,
} from 'react-icons/ri'
import { WHY_US } from '../data/hotel'

const ICON_MAP: Record<string, React.ElementType> = {
  leaf: RiLeafLine,
  gem: RiVipDiamondLine,
  heart: RiHeartLine,
  shield: RiShieldLine,
  briefcase: RiBriefcaseLine,
  map: RiMapPinLine,
  wifi: RiWifiLine,
  utensils: RiRestaurantLine,
}

export default function WhyUs() {
  const ref = useRef<HTMLElement>(null)
  const inView = useInView(ref, { once: true, margin: '-80px' })

  return (
    <section id="why-us" ref={ref} className="py-24 bg-white relative overflow-hidden">
      {/* Background decoration */}
      <div className="absolute top-0 right-0 w-96 h-96 bg-pine-50 rounded-full -translate-y-1/2 translate-x-1/2 -z-0" />
      <div className="absolute bottom-0 left-0 w-64 h-64 bg-gold-300/10 rounded-full translate-y-1/2 -translate-x-1/2 -z-0" />

      <div className="relative max-w-7xl mx-auto px-4 sm:px-6">
        {/* Header */}
        <motion.div
          className="text-center max-w-2xl mx-auto mb-16"
          initial={{ opacity: 0, y: 24 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6 }}
        >
          <div className="text-gold-600 text-xs uppercase tracking-[0.3em] font-sans font-medium mb-3">
            Why Choose Us
          </div>
          <h2 className="section-title mb-4">
            What Makes Royal Pine<br />
            <span className="text-gradient">Different</span>
          </h2>
          <p className="section-subtitle">
            We don't just offer a room — we offer an experience worth returning to.
          </p>
        </motion.div>

        {/* Grid */}
        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-5">
          {WHY_US.map((item, i) => {
            const Icon = ICON_MAP[item.icon] ?? RiLeafLine
            return (
              <motion.div
                key={item.title}
                className="group p-6 rounded-2xl border border-cream-200 hover:border-pine-200 hover:bg-pine-50/50 transition-all duration-400 hover:shadow-md hover:-translate-y-0.5"
                initial={{ opacity: 0, y: 30 }}
                animate={inView ? { opacity: 1, y: 0 } : {}}
                transition={{ delay: i * 0.07, duration: 0.5 }}
              >
                <div className="w-10 h-10 bg-pine-100 group-hover:bg-pine-200 rounded-xl flex items-center justify-center mb-4 transition-colors duration-300">
                  <Icon className="text-pine-600 text-lg" />
                </div>
                <h3 className="font-serif font-semibold text-pine-900 text-base mb-2">{item.title}</h3>
                <p className="text-earth-500 text-sm font-sans leading-relaxed">{item.desc}</p>
              </motion.div>
            )
          })}
        </div>
      </div>
    </section>
  )
}
