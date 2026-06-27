import { useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { RiWhatsappLine, RiPhoneLine, RiCalendarLine, RiAddLine } from 'react-icons/ri'
import { HOTEL } from '../data/hotel'

const ACTIONS = [
  {
    label: 'Book Room',
    icon: RiCalendarLine,
    className: 'bg-gold-500 hover:bg-gold-600',
    onClick: () => document.getElementById('booking')?.scrollIntoView({ behavior: 'smooth' }),
  },
  {
    label: 'Call Now',
    icon: RiPhoneLine,
    className: 'bg-pine-600 hover:bg-pine-700',
    href: `tel:${HOTEL.phoneRaw}`,
  },
  {
    label: 'WhatsApp',
    icon: RiWhatsappLine,
    className: 'bg-green-600 hover:bg-green-700',
    href: `https://wa.me/${HOTEL.whatsapp}?text=Hello%2C%20I%20would%20like%20to%20book%20a%20room%20at%20Royal%20Pine%20Cottage%20Hotel`,
    target: '_blank',
  },
]

export default function FloatingButtons() {
  const [open, setOpen] = useState(false)

  return (
    <div className="fixed bottom-4 right-4 sm:right-6 z-40 flex flex-col items-end gap-3">
      {/* Action buttons */}
      <AnimatePresence>
        {open && ACTIONS.map((action, i) => {
          const Icon = action.icon
          const content = (
            <div className="flex items-center gap-2">
              <span className="text-white text-xs font-sans font-medium bg-pine-900/70 backdrop-blur-sm px-2.5 py-1 rounded-full shadow">
                {action.label}
              </span>
              <div className={`w-11 h-11 rounded-full flex items-center justify-center text-white shadow-lg transition-all duration-200 ${action.className}`}>
                <Icon size={20} />
              </div>
            </div>
          )

          return (
            <motion.div
              key={action.label}
              initial={{ opacity: 0, y: 20, scale: 0.8 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              exit={{ opacity: 0, y: 10, scale: 0.8 }}
              transition={{ delay: i * 0.05, type: 'spring', damping: 20 }}
            >
              {action.href ? (
                <a href={action.href} target={action.target} rel="noopener noreferrer">
                  {content}
                </a>
              ) : (
                <button onClick={action.onClick}>{content}</button>
              )}
            </motion.div>
          )
        })}
      </AnimatePresence>

      {/* Toggle button */}
      <motion.button
        className="w-14 h-14 bg-pine-700 hover:bg-pine-600 text-white rounded-full shadow-2xl flex items-center justify-center transition-colors duration-300"
        onClick={() => setOpen(o => !o)}
        whileTap={{ scale: 0.93 }}
        aria-label="Toggle quick actions"
      >
        <motion.div animate={{ rotate: open ? 45 : 0 }} transition={{ duration: 0.2 }}>
          <RiAddLine size={24} />
        </motion.div>
      </motion.button>
    </div>
  )
}
