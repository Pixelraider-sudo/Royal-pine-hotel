import { useRef, useState } from 'react'
import { motion, useInView, AnimatePresence } from 'framer-motion'
import { RiAddLine, RiSubtractLine } from 'react-icons/ri'

const FAQS = [
  {
    q: 'What time is check-in and check-out?',
    a: 'Check-in is from 2:00 PM and check-out is by 11:00 AM. Early check-in or late check-out may be available on request, subject to room availability.',
  },
  {
    q: 'Is breakfast included in the room rate?',
    a: 'Yes! Complimentary breakfast is included with all room bookings. We serve a freshly prepared Kenyan and continental breakfast each morning.',
  },
  {
    q: 'Is there free parking at the hotel?',
    a: 'Yes, we offer free on-site secure parking for all guests. Our parking area is monitored 24/7 for your peace of mind.',
  },
  {
    q: 'How far is the hotel from Nairobi CBD?',
    a: 'Royal Pine Cottage Hotel is located in Ruiru Sunrise Estate, approximately 28–35 km from Nairobi CBD via Thika Superhighway. The drive typically takes 30–45 minutes depending on traffic.',
  },
  {
    q: 'Do you offer airport transfers?',
    a: 'Yes, airport shuttle services to and from Jomo Kenyatta International Airport (JKIA) are available on request. Please contact us in advance to arrange.',
  },
  {
    q: 'Are pets allowed at the hotel?',
    a: 'Yes, we are a pet-friendly establishment. Well-behaved pets are welcome. Please inform us in advance so we can make appropriate arrangements for your stay.',
  },
  {
    q: 'Is the hotel suitable for business travelers?',
    a: 'Absolutely. We offer high-speed Wi-Fi throughout the property, a business-friendly environment, conference facilities, and comfortable Executive Rooms with dedicated work spaces.',
  },
  {
    q: 'How can I make a reservation?',
    a: 'You can book directly via our website booking form, call us at +254 720 751195, or message us on WhatsApp for the fastest response.',
  },
]

function FAQItem({ q, a, i, inView }: { q: string; a: string; i: number; inView: boolean }) {
  const [open, setOpen] = useState(false)
  return (
    <motion.div
      className="border border-cream-200 rounded-2xl overflow-hidden bg-white"
      initial={{ opacity: 0, y: 20 }}
      animate={inView ? { opacity: 1, y: 0 } : {}}
      transition={{ delay: i * 0.06, duration: 0.5 }}
    >
      <button
        className="w-full flex items-center justify-between gap-4 px-6 py-4 text-left"
        onClick={() => setOpen(o => !o)}
      >
        <span className="font-sans font-semibold text-pine-900 text-sm leading-snug">{q}</span>
        <span className="shrink-0 w-7 h-7 rounded-full bg-pine-50 flex items-center justify-center text-pine-600 transition-colors">
          {open ? <RiSubtractLine size={14} /> : <RiAddLine size={14} />}
        </span>
      </button>
      <AnimatePresence initial={false}>
        {open && (
          <motion.div
            initial={{ height: 0 }}
            animate={{ height: 'auto' }}
            exit={{ height: 0 }}
            transition={{ duration: 0.3, ease: 'easeInOut' }}
            className="overflow-hidden"
          >
            <div className="px-6 pb-5 text-earth-500 text-sm font-sans leading-relaxed border-t border-cream-100 pt-3">
              {a}
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </motion.div>
  )
}

export default function FAQ() {
  const ref = useRef<HTMLElement>(null)
  const inView = useInView(ref, { once: true, margin: '-80px' })

  return (
    <section id="faq" ref={ref} className="py-24 bg-cream-50">
      <div className="max-w-3xl mx-auto px-4 sm:px-6">
        {/* Header */}
        <motion.div
          className="text-center mb-14"
          initial={{ opacity: 0, y: 24 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6 }}
        >
          <div className="text-gold-600 text-xs uppercase tracking-[0.3em] font-sans font-medium mb-3">
            FAQ
          </div>
          <h2 className="section-title mb-4">
            Frequently Asked<br />
            <span className="text-gradient-gold">Questions</span>
          </h2>
          <p className="section-subtitle">Everything you need to know before your stay.</p>
        </motion.div>

        <div className="space-y-3">
          {FAQS.map((item, i) => (
            <FAQItem key={i} q={item.q} a={item.a} i={i} inView={inView} />
          ))}
        </div>
      </div>
    </section>
  )
}
