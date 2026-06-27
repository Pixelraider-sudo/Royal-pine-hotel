import { useRef } from 'react'
import { motion, useInView } from 'framer-motion'
import {
  RiMapPinLine, RiPhoneLine, RiMailLine, RiTimeLine,
  RiWhatsappLine, RiDirectionLine,
} from 'react-icons/ri'
import { HOTEL } from '../data/hotel'

const INFO = [
  {
    icon: RiMapPinLine,
    label: 'Address',
    value: `${HOTEL.address}, ${HOTEL.city}`,
  },
  {
    icon: RiPhoneLine,
    label: 'Phone',
    value: HOTEL.phone,
    href: `tel:${HOTEL.phoneRaw}`,
  },
  {
    icon: RiMailLine,
    label: 'Email',
    value: HOTEL.email,
    href: `mailto:${HOTEL.email}`,
  },
  {
    icon: RiTimeLine,
    label: 'Business Hours',
    value: 'Open 24 hours · Front desk always available',
  },
]

export default function Contact() {
  const ref = useRef<HTMLElement>(null)
  const inView = useInView(ref, { once: true, margin: '-80px' })

  return (
    <section id="contact" ref={ref} className="py-24 bg-cream-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6">
        {/* Header */}
        <motion.div
          className="text-center max-w-2xl mx-auto mb-16"
          initial={{ opacity: 0, y: 24 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6 }}
        >
          <div className="text-gold-600 text-xs uppercase tracking-[0.3em] font-sans font-medium mb-3">
            Get in Touch
          </div>
          <h2 className="section-title mb-4">
            We're Here to<br />
            <span className="text-gradient">Help You</span>
          </h2>
          <p className="section-subtitle">
            Have questions about your stay? Reach out — we respond quickly.
          </p>
        </motion.div>

        <div className="grid lg:grid-cols-2 gap-10">
          {/* Info cards */}
          <motion.div
            className="space-y-4"
            initial={{ opacity: 0, x: -30 }}
            animate={inView ? { opacity: 1, x: 0 } : {}}
            transition={{ duration: 0.6 }}
          >
            {INFO.map((item, i) => (
              <motion.div
                key={item.label}
                className="flex items-start gap-4 bg-white rounded-2xl p-5 shadow-sm border border-cream-200"
                initial={{ opacity: 0, y: 20 }}
                animate={inView ? { opacity: 1, y: 0 } : {}}
                transition={{ delay: i * 0.08 }}
              >
                <div className="w-10 h-10 bg-pine-100 rounded-xl flex items-center justify-center shrink-0">
                  <item.icon className="text-pine-600 text-lg" />
                </div>
                <div>
                  <div className="text-[10px] text-earth-400 uppercase tracking-widest font-sans mb-0.5">{item.label}</div>
                  {item.href ? (
                    <a href={item.href} className="text-pine-900 text-sm font-sans hover:text-pine-600 transition-colors">
                      {item.value}
                    </a>
                  ) : (
                    <div className="text-pine-900 text-sm font-sans">{item.value}</div>
                  )}
                </div>
              </motion.div>
            ))}

            {/* Action buttons */}
            <div className="flex flex-wrap gap-3 pt-2">
              <a
                href={`tel:${HOTEL.phoneRaw}`}
                className="btn-primary"
              >
                <RiPhoneLine /> Call Now
              </a>
              <a
                href={`https://wa.me/${HOTEL.whatsapp}`}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 bg-green-600 hover:bg-green-700 text-white px-6 py-3 rounded-full font-medium text-sm tracking-wide transition-all duration-300"
              >
                <RiWhatsappLine /> WhatsApp
              </a>
              <a
                href="https://www.google.com/maps/search/Royal+Pine+Cottage+Hotel+Ruiru"
                target="_blank"
                rel="noopener noreferrer"
                className="btn-outline"
              >
                <RiDirectionLine /> Directions
              </a>
            </div>
          </motion.div>

          {/* Map */}
          <motion.div
            className="rounded-3xl overflow-hidden shadow-xl border border-cream-200 min-h-[320px]"
            initial={{ opacity: 0, x: 30 }}
            animate={inView ? { opacity: 1, x: 0 } : {}}
            transition={{ duration: 0.6, delay: 0.1 }}
          >
            <iframe
              title="Royal Pine Cottage Hotel Location"
              src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d15954.0!2d36.961!3d-1.149!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x182f3f8d2b1c2a9b%3A0x0!2sRuiru+Sunrise+Estate%2C+Ruiru!5e0!3m2!1sen!2ske!4v1"
              width="100%"
              height="100%"
              style={{ border: 0, minHeight: '360px' }}
              allowFullScreen
              loading="lazy"
              referrerPolicy="no-referrer-when-downgrade"
            />
          </motion.div>
        </div>
      </div>
    </section>
  )
}
